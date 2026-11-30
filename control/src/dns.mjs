// dns.mjs — managed DNS via the PowerDNS API. domain-model.js validation is
// ported verbatim (types, TTL bounds, CNAME rules, apex-NS system records,
// CAA/SRV/MX field rules). Record changes are audited and reconciled into
// PowerDNS; the delegation check drives the dashboard-domain flow.
import { audit } from './db.mjs';
import { ApiError } from './setup.mjs';

const TYPES = ['A', 'AAAA', 'CNAME', 'MX', 'NS', 'TXT', 'CAA', 'SRV'];
const DEFAULT_NAMESERVERS = ['ns1.billucsolutions.co.ke', 'ns2.billucsolutions.co.ke'];

function fail(message) { throw new ApiError(400, 'invalid_request', message); }

function ipv4(value) {
  const parts = value.split('.');
  if (parts.length !== 4 || parts.some((part) => !/^\d{1,3}$/.test(part) || Number(part) > 255 || (part.length > 1 && part.startsWith('0')))) {
    fail('Enter an IPv4 address such as 192.0.2.10.');
  }
  return value;
}
function ipv6(value) {
  if (!value.includes(':')) fail('Enter an IPv6 address.');
  try { return new URL('https://[' + value + ']/').hostname.slice(1, -1); } catch { fail('Enter a valid IPv6 address.'); }
}
function integer(value, min, max, label) {
  const text = String(value);
  if (!/^\d+$/.test(text) || Number(text) < min || Number(text) > max) fail(`${label} must be between ${min} and ${max}.`);
  return Number(text);
}
function hostname(value) {
  const text = String(value || '').trim().toLowerCase();
  if (!/^(?=.{1,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)(\.[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)+\.?$/.test(text)) {
    fail('Enter a valid hostname.');
  }
  return text;
}
function recordName(zone, value) {
  const raw = String(value || '').trim().toLowerCase();
  if (!raw || raw === '@' || raw === zone.name) return '@';
  const bare = raw.endsWith('.' + zone.name) ? raw.slice(0, -(zone.name.length + 1)) : raw;
  if (!/^[a-z0-9_]([a-z0-9_-]{0,61}[a-z0-9_])?(\.[a-z0-9_]([a-z0-9_-]{0,61}[a-z0-9_])?)*$/.test(bare)) {
    fail('Enter a valid record name.');
  }
  return bare;
}

// Ported from domain-model.js normalizeRecord — same messages, same rules.
export function normalizeRecord(zone, existing, values) {
  const type = String(values.type || '').toUpperCase();
  if (!TYPES.includes(type)) fail('Choose a supported DNS record type.');
  const name = recordName(zone, values.name);
  const ttl = integer(values.ttl ?? 3600, 60, 604800, 'TTL');
  const value = String(values.value ?? '').trim();
  const record = { type, name, value, ttl, origin: existing?.origin || values.origin || 'manual' };
  if (type === 'A') record.value = ipv4(value);
  else if (type === 'AAAA') record.value = ipv6(value);
  else if (['CNAME', 'MX', 'NS'].includes(type)) {
    record.value = hostname(value);
    if (type === 'CNAME' && name === '@') fail('Use an A or AAAA record for the root domain. CNAME records are supported for subdomains here.');
    if (type === 'CNAME' && record.value === (name === '@' ? zone.name : name + '.' + zone.name)) fail('A CNAME cannot point back to itself.');
    if (type === 'MX') record.priority = integer(values.priority ?? 10, 0, 65535, 'Priority');
  } else if (type === 'TXT') {
    record.value = String(values.value ?? '');
    if (!record.value || Buffer.byteLength(record.value, 'utf8') > 4096) fail('Enter TXT content up to 4,096 bytes.');
  } else if (type === 'CAA') {
    record.flags = integer(values.flags ?? 0, 0, 255, 'Flags');
    record.tag = String(values.tag || 'issue');
    if (!['issue', 'issuewild', 'iodef'].includes(record.tag)) fail('Choose a valid CAA tag.');
    if (!value) fail('Enter the CAA value.');
  } else if (type === 'SRV') {
    record.value = value === '.' ? '.' : hostname(value);
    record.priority = integer(values.priority ?? 10, 0, 65535, 'Priority');
    record.weight = integer(values.weight ?? 0, 0, 65535, 'Weight');
    record.port = integer(values.port ?? 443, 0, 65535, 'Port');
    if (!/^_[^.]+\._(?:tcp|udp)(?:\.|$)/.test(name)) fail('Use a service record name such as _sip._tcp.');
  }
  return record;
}

// Minimal PowerDNS API client (fetch). base e.g. http://127.0.0.1:8081/api/v1
export function pdnsClient({ base, key }) {
  const req = async (method, path, body) => {
    const res = await fetch(base + path, {
      method,
      headers: { 'X-API-Key': key, 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!res.ok && res.status !== 204) {
      const errBody = await res.text().catch(() => '');
      throw new ApiError(502, 'pdns_error', `PowerDNS ${method} ${path} -> ${res.status}: ${errBody.slice(0, 300)}`);
    }
    return res.status === 204 ? null : res.json().catch(() => null);
  };
  return {
    zones: () => req('GET', '/zones'),
    zone: (zoneId) => req('GET', `/zones/${encodeURIComponent(zoneId)}`),
    createZone: (body) => req('POST', '/zones?rrsets=false', body),
    patchRRSet: (zoneId, name, type, ttl, records, changetype) =>
      req('PATCH', `/zones/${encodeURIComponent(zoneId)}`, { rrsets: [{ name, type, ttl, changetype, records }] }),
  };
}

const pdnsName = (zone, name) => {
  const z = zone.replace(/\.$/, '');
  return (name === '@' || name === z) ? z + '.' : name.endsWith('.') ? name : `${name}.${z}.`;
};
const pdnsContent = (record) => {
  let content = record.value.endsWith('.') || record.type === 'TXT' || record.type === 'A' || record.type === 'AAAA' || record.type === 'CAA' ? record.value : record.value + '.';
  if (record.type === 'CAA') content = `${record.flags ?? 0} ${record.tag} "${record.value}"`;
  else if (record.type === 'SRV') content = `${record.priority ?? 10} ${record.weight ?? 0} ${record.port ?? 443} ${record.value === '.' ? '.' : record.value + '.'}`;
  else if (record.type === 'TXT') content = `"${record.value.replace(/"/g, '\\"')}"`;
  else if (record.type === 'MX') content = `${record.priority ?? 10} ${content}`;
  return content;
};

export function dnsRoutes(env, pdns) {
  const baseDomain = env.PORTSIDE_BASE_DOMAIN || 'billucsolutions.co.ke';
  const nameservers = (env.PORTSIDE_NAMESERVERS || DEFAULT_NAMESERVERS.join(',')).split(',').map((s) => s.trim());

  const ensureZone = async (zoneName) => {
    const zones = await pdns.zones().catch(() => []);
    const found = (zones || []).find((z) => z.name === zoneName + '.' || z.name === zoneName);
    if (found) return found;
    return pdns.createZone({ name: zoneName + '.', kind: 'Master', nameservers: nameservers.map((n) => n + '.') });
  };

  return [
    {
      method: 'GET', path: '/api/v1/dns', auth: 'session',
      handler: async (ctx) => {
        const zones = await pdns.zones().catch(() => []);
        const serverIP = ctx.db.prepare('SELECT server_ip FROM instances WHERE id = 1').get()?.server_ip;
        return {
          baseDomain,
          serverIP,
          ipv4: serverIP,
          nameservers,
          supportedTypes: TYPES,
          zones: (zones || []).map((z) => ({ name: z.name.replace(/\.$/, ''), kind: z.kind, dnssec: z.dnssec, serial: z.serial, dnsMode: 'managed' })),
        };
      },
    },
    {
      method: 'GET', path: /^\/api\/v1\/dns\/zones\/([^/]+)\/records$/, auth: 'session',
      handler: async (ctx) => {
        const zone = ctx.params[0];
        const data = await pdns.zone(zone + '.');
        const records = [];
        for (const rr of data?.rrsets || []) {
          const type = rr.type;
          if (!TYPES.includes(type)) continue; // SOA etc are system records
          for (const r of rr.records || []) {
            records.push({
              type, name: rr.name === zone + '.' ? '@' : rr.name.replace(new RegExp('\\.' + zone.replace(/\./g, '\\.') + '\\.$'), ''),
              ttl: rr.ttl,
              raw: r.content,
              disabled: !!r.disabled,
              origin: type === 'NS' && rr.name === zone + '.' && nameservers.some((n) => r.content === n + '.') ? 'system' : 'manual',
            });
          }
        }
        return { zone, records };
      },
    },
    {
      method: 'POST', path: /^\/api\/v1\/dns\/zones\/([^/]+)\/records$/, auth: 'session',
      handler: async (ctx) => {
        const zone = ctx.params[0];
        const existing = await (async () => {
          const data = await pdns.zone(zone + '.').catch(() => null);
          return (data?.rrsets || []).flatMap((rr) => (rr.records || []).map((r) => ({ type: rr.type, name: rr.name, content: r.content })));
        })();
        const record = normalizeRecord({ name: zone }, null, ctx.body || {});
        // apex NS is a system record set at the registrar/platform level
        if (record.type === 'NS' && record.name === '@') fail('Platform nameservers are configured at server level. Use NS records here to delegate a child zone.');
        // CNAME conflict + duplicate checks against live zone data
        const cnameSelf = record.value === (record.name === '@' ? zone : record.name + '.' + zone);
        if (cnameSelf) fail('A CNAME cannot point back to itself.');
        const siblName = pdnsName(zone, record.name);
        const siblings = existing.filter((e) => e.name === siblName && !(e.type === record.type && e.content === pdnsContent(record)));
        if (record.type === 'CNAME' && siblings.length) fail('A CNAME cannot share a name with other records. Edit or remove the existing record first.');
        if (record.type !== 'CNAME' && siblings.some((e) => e.type === 'CNAME')) fail('A CNAME cannot share a name with other records. Edit or remove the existing record first.');
        const dup = existing.some((e) => e.name === siblName && e.type === record.type && e.content === pdnsContent(record));
        if (dup) fail('That DNS record already exists.');
        await pdns.patchRRSet(zone + '.', siblName, record.type, record.ttl, [{ content: pdnsContent(record), disabled: false }], 'REPLACE');
        audit(ctx.db, 'owner', 'dns.record_created', `zone/${zone}`, { ...record }, ctx.requestId);
        return { created: true, record };
      },
    },
    {
      method: 'DELETE', path: /^\/api\/v1\/dns\/zones\/([^/]+)\/records$/, auth: 'session',
      handler: async (ctx) => {
        const zone = ctx.params[0];
        const b = ctx.body || {};
        const type = String(b.type || '').toUpperCase();
        if (!TYPES.includes(type)) fail('Choose a supported DNS record type.');
        if (type === 'NS' && recordName(zone, b.name) === '@') fail('Platform nameservers are configured at server level.');
        const siblName = pdnsName(zone, recordName(zone, b.name));
        const data = await pdns.zone(zone + '.').catch(() => null);
        const rrset = (data?.rrsets || []).find((r) => r.name === siblName && r.type === type);
        if (!rrset) fail('Record not found.');
        await pdns.patchRRSet(zone + '.', siblName, type, rrset.ttl, [], 'DELETE');
        audit(ctx.db, 'owner', 'dns.record_deleted', `zone/${zone}`, { type, name: b.name }, ctx.requestId);
        return { deleted: true };
      },
    },
    // --- dashboard-domain / delegation flow (INSTALLATION_FLOW contract) ---
    {
      method: 'GET', path: '/api/v1/dns/delegation-check', auth: 'session',
      handler: async (ctx) => {
        const resolver = env.PORTSIDE_DOH_RESOLVER || 'https://cloudflare-dns.com/dns-query';
        const q = async (name, type) => {
          const res = await fetch(`${resolver}?name=${encodeURIComponent(name)}&type=${type}`, { headers: { accept: 'application/dns-json' } });
          if (!res.ok) throw new ApiError(502, 'resolver_error', `resolver query failed for ${name}/${type}`);
          return res.json();
        };
        const ns = await q(baseDomain, 'NS').catch((e) => { throw e; });
        const foundNS = (ns.Answer || []).map((a) => a.data.replace(/\.$/, '').toLowerCase());
        const delegated = nameservers.every((n) => foundNS.includes(n.toLowerCase())) && foundNS.length > 0;
        let glueOk = null, soaHere = null;
        if (delegated) {
          const glue = await q(nameservers[0], 'A').catch(() => null);
          const serverIP = ctx.db.prepare('SELECT server_ip FROM instances WHERE id = 1').get()?.server_ip;
          glueOk = (glue?.Answer || []).some((a) => a.data === serverIP);
          const own = await fetch(`${resolver}?name=${encodeURIComponent(baseDomain)}&type=SOA`, { headers: { accept: 'application/dns-json' } }).then((r) => r.json()).catch(() => null);
          soaHere = (own?.Answer || []).some((a) => String(a.data).toLowerCase().includes(nameservers[0].toLowerCase()));
        }
        audit(ctx.db, 'owner', 'dns.delegation_check', `zone/${baseDomain}`, { delegated }, ctx.requestId);
        return {
          baseDomain,
          expectedNameservers: nameservers,
          observedNameservers: foundNS,
          delegated,
          glueOk,
          soaHere,
          next: delegated ? (glueOk && soaHere ? 'ready-for-tls' : 'check-glue-and-soa') : 'waiting-on-registrar',
        };
      },
    },
    {
      method: 'POST', path: /^\/api\/v1\/dns\/zones\/([^/]+)\/suggested$/, auth: 'session',
      handler: (ctx) => {
        const serverIP = ctx.db.prepare('SELECT server_ip FROM instances WHERE id = 1').get()?.server_ip;
        const zone = ctx.params[0];
        return {
          zone,
          records: [
            { type: 'A', name: '@', value: serverIP, ttl: 3600 },
            { type: 'NS', name: '@', value: nameservers[0], ttl: 3600, origin: 'system' },
            { type: 'NS', name: '@', value: nameservers[1], ttl: 3600, origin: 'system' },
            { type: 'CAA', name: '@', tag: 'issue', value: 'letsencrypt.org', ttl: 3600, flags: 0 },
          ],
        };
      },
    },
  ];
}

export { DEFAULT_NAMESERVERS, TYPES, pdnsContent };
