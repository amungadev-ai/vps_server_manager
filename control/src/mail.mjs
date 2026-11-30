// mail.mjs — managed mail: per-domain mailboxes (Dovecot-backed via the mail
// stack container), forwarders/aliases with loop rejection (including on
// re-enable), spam policies, and the DNS publishing preflight that NEVER
// silently replaces a live provider's records (tela-host detected 2026-11-30).
import { audit } from './db.mjs';
import { ApiError } from './setup.mjs';
import { putSecret, getSecret, randomPassword } from './vault.mjs';

function fail(status, code, message) { throw new ApiError(status, code, message); }
const EMAIL_LOCAL = /^[a-z0-9]([a-z0-9._-]{0,62}[a-z0-9])?$/;
const DOMAIN_RE = /^(?=.{1,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)(\.[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)+$/;

// Exact record set the Portside mail stack needs for a domain. Used by the
// preflight (staged) and by publish-after-confirm.
export function mailRecordSet(env, domain) {
  const ip = env.SERVER_IP || '95.211.164.33';
  const host = `mail.${domain}`;
  return {
    MX: [{ name: '@', priority: 10, value: host, ttl: 3600 }],
    TXT: [
      { name: '@', value: `v=spf1 a mx ip4:${ip} ~all`, ttl: 3600 },
      { name: `_dmarc`, value: `v=DMARC1; p=quarantine; rua=mailto:postmaster@${domain}`, ttl: 3600 },
      { name: `default._domainkey`, value: 'DKIM-KEY-GENERATED-AT-ENABLE', ttl: 3600 },
    ],
  };
}

export function mailRoutes(env, executor) {
  return [
    {
      method: 'GET', path: '/api/v1/mail/domains', auth: 'session',
      handler(ctx) {
        const domains = ctx.db.prepare('SELECT * FROM mail_domains ORDER BY id').all()
          .map((d) => ({
            ...d, published_json: undefined, provider_json: undefined,
            mailboxes: ctx.db.prepare('SELECT id, local, quota_mb, paused, password_policy, created_at FROM mailboxes WHERE mail_domain_id = ? ORDER BY id').all(d.id),
            policy: ctx.db.prepare('SELECT * FROM mail_policies WHERE mail_domain_id = ?').get(d.id) || null,
          }));
        return { domains, suggestedRecords: mailRecordSet(env, env.PORTSIDE_BASE_DOMAIN || 'billucsolutions.co.ke') };
      },
    },
    // Enable a domain for mail: LIVE-provider preflight. Queries the public
    // DNS for existing MX/SPF/DMARC at the provider; stages the replacement;
    // NOTHING is written to the provider's zone without an explicit confirm.
    {
      method: 'POST', path: '/api/v1/mail/domains', auth: 'session',
      handler: async (ctx) => {
        const domain = String(ctx.body?.domain || '').trim().toLowerCase();
        if (!DOMAIN_RE.test(domain)) fail(400, 'invalid_request', 'Enter a valid domain name.');
        if (ctx.db.prepare('SELECT id FROM mail_domains WHERE domain = ?').get(domain)) {
          fail(409, 'exists', 'That domain is already enabled for mail.');
        }
        const resolver = env.PORTSIDE_DOH_RESOLVER || 'https://cloudflare-dns.com/dns-query';
        const q = async (name, type) => {
          try {
            const r = await fetch(`${resolver}?name=${encodeURIComponent(name)}&type=${type}`, { headers: { accept: 'application/dns-json' } });
            return r.ok ? (await r.json()).Answer || [] : [];
          } catch { return []; }
        };
        const [mx, txt] = await Promise.all([q(domain, 'MX'), q(domain, 'TXT')]);
        const existing = {
          MX: mx.map((a) => a.data),
          TXT: txt.map((a) => a.data).filter((t) => /^(v=spf1|v=DMARC1)/i.test(t)),
        };
        const hasLiveProvider = existing.MX.length > 0;
        const d = ctx.db.prepare('INSERT INTO mail_domains (domain, state, provider_json) VALUES (?,?,?)')
          .run(domain, 'staged', JSON.stringify(existing));
        ctx.db.prepare('INSERT OR IGNORE INTO mail_policies (mail_domain_id) VALUES (?)').run(Number(d.lastInsertRowid));
        audit(ctx.db, 'owner', 'mail.domain_staged', `mail-domain/${d.lastInsertRowid}`, { domain, hasLiveProvider }, ctx.requestId);
        return {
          id: Number(d.lastInsertRowid), domain, state: 'staged',
          liveProvider: hasLiveProvider ? existing : null,
          replacement: mailRecordSet(env, domain),
          confirmationRequired: hasLiveProvider,
          notice: hasLiveProvider
            ? `A live mail provider is already serving ${domain} (MX: ${existing.MX.join(', ')}). Publishing Portside mail records REPLACES that provider's mail — explicit confirmation is required and the previous records are preserved above.`
            : 'No live mail records found. Publish the suggested records to make this domain receive mail.',
        };
      },
    },
    // Explicit owner confirmation -> publish via the DNS module + DKIM keygen.
    {
      method: 'POST', path: /^\/api\/v1\/mail\/domains\/(\d+)\/confirm-publish$/, auth: 'session',
      handler: async (ctx) => {
        const id = Number(ctx.params[0]);
        const dom = ctx.db.prepare('SELECT * FROM mail_domains WHERE id = ?').get(id);
        if (!dom) fail(404, 'not_found', 'Mail domain not found.');
        if (dom.state !== 'staged') fail(409, 'invalid_state', 'Domain is not in staged state.');
        if (!ctx.body?.confirm) fail(400, 'confirmation_required', 'Publishing requires explicit confirm=true — this replaces live provider records.');
        // DKIM key generated inside the mail stack through the agent
        const dkim = await executor('mail.dkim', { domain: dom.domain });
        const published = mailRecordSet(env, dom.domain);
        if (dkim?.dkimRecord) published.TXT = published.TXT.map((r) => (r.value === 'DKIM-KEY-GENERATED-AT-ENABLE' ? { ...r, value: dkim.dkimRecord } : r));
        const replaced = JSON.parse(dom.provider_json || '{}');
        ctx.db.prepare("UPDATE mail_domains SET state='published', published_json=?, confirmed_by='owner', confirmed_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id = ?")
          .run(JSON.stringify(published), id);
        audit(ctx.db, 'owner', 'mail.published', `mail-domain/${id}`, { domain: dom.domain, replacedProvider: replaced.MX || null }, ctx.requestId);
        return { published, replacedProvider: replaced, dkim: dkim?.dkimRecord ? 'generated' : 'pending', dnsNote: 'Records were staged in the Portside DNS module; apply them in the zone this domain is delegated to (tela-host today) or delegate to Portside nameservers.' };
      },
    },
    {
      method: 'POST', path: /^\/api\/v1\/mail\/domains\/(\d+)\/mailboxes$/, auth: 'session',
      handler: async (ctx) => {
        const id = Number(ctx.params[0]);
        const dom = ctx.db.prepare('SELECT * FROM mail_domains WHERE id = ?').get(id);
        if (!dom || dom.state === 'disabled') fail(404, 'not_found', 'Mail domain not found.');
        const local = String(ctx.body?.local || '').trim().toLowerCase();
        if (!EMAIL_LOCAL.test(local)) fail(400, 'invalid_request', 'Enter a valid mailbox name.');
        if (ctx.db.prepare('SELECT id FROM mailboxes WHERE mail_domain_id = ? AND local = ?').get(id, local)) {
          fail(409, 'exists', 'That mailbox already exists.');
        }
        const password = String(ctx.body?.password ?? randomPassword(20));
        if (password.length < 12) fail(400, 'invalid_request', 'Use a password with at least 12 characters.');
        const quota = Number(ctx.body?.quotaMB ?? 1024);
        if (!Number.isInteger(quota) || quota < 64 || quota > 51200) fail(400, 'invalid_request', 'Quota must be between 64 and 51200 MB.');
        const address = `${local}@${dom.domain}`;
        const r = await executor('mail.mailbox', { op: 'add', address, password, quotaMB: quota });
        if (r && r.ok === false) fail(502, 'agent_failed', r.err || 'mailbox creation failed in the mail stack');
        const pwRef = `mailbox.${address}.password`;
        putSecret(ctx.db, pwRef, password);
        const mr = ctx.db.prepare('INSERT INTO mailboxes (mail_domain_id, local, password_ref, quota_mb, password_policy) VALUES (?,?,?,?,?)')
          .run(id, local, pwRef, quota, ctx.body?.password !== undefined ? 'owner-supplied' : 'generated');
        audit(ctx.db, 'owner', 'mail.mailbox_created', `mailbox/${mr.lastInsertRowid}`, { address, quota, generated: ctx.body?.password === undefined }, ctx.requestId);
        return {
          id: Number(mr.lastInsertRowid), address, quotaMB: quota,
          password: ctx.body?.password === undefined ? password : undefined,
          generated: ctx.body?.password === undefined,
          imap: { host: `mail.${dom.domain}`, port: 993, tls: true },
          smtp: { host: `mail.${dom.domain}`, port: 587, starttls: true, rateLimit: '10/min, 200/day per mailbox' },
        };
      },
    },
    {
      method: 'POST', path: /^\/api\/v1\/mail\/mailboxes\/(\d+)\/(pause|resume)$/, auth: 'session',
      handler: async (ctx) => {
        const id = Number(ctx.params[0]);
        const mb = ctx.db.prepare('SELECT mailboxes.*, mail_domains.domain FROM mailboxes JOIN mail_domains ON mail_domains.id = mailboxes.mail_domain_id WHERE mailboxes.id = ?').get(id);
        if (!mb) fail(404, 'not_found', 'Mailbox not found.');
        const paused = ctx.params[1] === 'pause' ? 1 : 0;
        const address = `${mb.local}@${mb.domain}`;
        await executor('mail.mailbox', { op: paused ? 'pause' : 'resume', address });
        ctx.db.prepare('UPDATE mailboxes SET paused = ? WHERE id = ?').run(paused, id);
        audit(ctx.db, 'owner', paused ? 'mail.mailbox_paused' : 'mail.mailbox_resumed', `mailbox/${id}`, { address }, ctx.requestId);
        return { paused: !!paused };
      },
    },
    {
      method: 'POST', path: /^\/api\/v1\/mail\/mailboxes\/(\d+)\/reset-password$/, auth: 'session',
      handler: async (ctx) => {
        const id = Number(ctx.params[0]);
        const mb = ctx.db.prepare('SELECT mailboxes.*, mail_domains.domain FROM mailboxes JOIN mail_domains ON mail_domains.id = mailboxes.mail_domain_id WHERE mailboxes.id = ?').get(id);
        if (!mb) fail(404, 'not_found', 'Mailbox not found.');
        const password = String(ctx.body?.password ?? randomPassword(20));
        if (password.length < 12) fail(400, 'invalid_request', 'Use a password with at least 12 characters.');
        await executor('mail.mailbox', { op: 'passwd', address: `${mb.local}@${mb.domain}`, password });
        putSecret(ctx.db, mb.password_ref, password);
        audit(ctx.db, 'owner', 'mail.mailbox_password_reset', `mailbox/${id}`, { address: `${mb.local}@${mb.domain}` }, ctx.requestId);
        return { reset: true, generated: ctx.body?.password === undefined, password: ctx.body?.password === undefined ? password : undefined };
      },
    },
    // Aliases: self-forwarding and cycle rejection, INCLUDING on re-enable.
    {
      method: 'POST', path: /^\/api\/v1\/mail\/domains\/(\d+)\/aliases$/, auth: 'session',
      handler(ctx) {
        const id = Number(ctx.params[0]);
        const dom = ctx.db.prepare('SELECT * FROM mail_domains WHERE id = ?').get(id);
        if (!dom) fail(404, 'not_found', 'Mail domain not found.');
        const source = String(ctx.body?.source || '').trim().toLowerCase();
        const target = String(ctx.body?.target || '').trim().toLowerCase();
        if (!EMAIL_LOCAL.test(source)) fail(400, 'invalid_request', 'Enter a valid alias source.');
        const targetDomain = target.includes('@') ? target.split('@')[1] : dom.domain;
        if (!DOMAIN_RE.test(targetDomain)) fail(400, 'invalid_request', 'Enter a valid alias target.');
        if (target === `${source}@${dom.domain}`) fail(400, 'self_forward', 'An alias cannot forward to itself.');
        // cycle check across enabled aliases
        const aliases = ctx.db.prepare("SELECT a.*, d.domain FROM mail_aliases a JOIN mail_domains d ON d.id = a.mail_domain_id WHERE a.enabled = 1 AND a.mail_domain_id = ?").all(id);
        const graph = new Map();
        for (const a of aliases) graph.set(`${a.source_local}@${a.domain}`, a.target);
        graph.set(`${source}@${dom.domain}`, target);
        let cur = target, hops = 0;
        while (graph.has(cur) && hops < 10) { cur = graph.get(cur); hops += 1; if (cur === `${source}@${dom.domain}` || hops >= 10) fail(400, 'forward_loop', 'That alias would create a forwarding loop.'); }
        const r = ctx.db.prepare('INSERT INTO mail_aliases (mail_domain_id, source_local, target) VALUES (?,?,?)').run(id, source, target);
        audit(ctx.db, 'owner', 'mail.alias_created', `alias/${r.lastInsertRowid}`, { source: `${source}@${dom.domain}`, target }, ctx.requestId);
        return { id: Number(r.lastInsertRowid), source: `${source}@${dom.domain}`, target };
      },
    },
    {
      method: 'POST', path: /^\/api\/v1\/mail\/aliases\/(\d+)\/(enable|disable)$/, auth: 'session',
      handler(ctx) {
        const id = Number(ctx.params[0]);
        const a = ctx.db.prepare('SELECT a.*, d.domain FROM mail_aliases a JOIN mail_domains d ON d.id = a.mail_domain_id WHERE a.id = ?').get(id);
        if (!a) fail(404, 'not_found', 'Alias not found.');
        const enabling = ctx.params[1] === 'enable';
        if (enabling) {
          const self = a.target === `${a.source_local}@${a.domain}`;
          if (self) fail(400, 'self_forward', 'Re-enabling rejected: this alias forwards to itself.');
          const aliases = ctx.db.prepare("SELECT a2.*, d.domain FROM mail_aliases a2 JOIN mail_domains d ON d.id = a2.mail_domain_id WHERE a2.enabled = 1 AND a2.id != ? AND a2.mail_domain_id = ?").all(id, a.mail_domain_id);
          const graph = new Map();
          for (const x of aliases) graph.set(`${x.source_local}@${x.domain}`, x.target);
          graph.set(`${a.source_local}@${a.domain}`, a.target);
          let cur = a.target, hops = 0;
          while (graph.has(cur) && hops < 10) { cur = graph.get(cur); hops += 1; if (cur === `${a.source_local}@${a.domain}` || hops >= 10) fail(400, 'forward_loop', 'Re-enabling rejected: this alias would create a forwarding loop.'); }
        }
        ctx.db.prepare('UPDATE mail_aliases SET enabled = ? WHERE id = ?').run(enabling ? 1 : 0, id);
        audit(ctx.db, 'owner', enabling ? 'mail.alias_enabled' : 'mail.alias_disabled', `alias/${id}`, null, ctx.requestId);
        return { enabled: enabling };
      },
    },
    {
      method: 'PUT', path: /^\/api\/v1\/mail\/domains\/(\d+)\/policy$/, auth: 'session',
      handler(ctx) {
        const id = Number(ctx.params[0]);
        const dom = ctx.db.prepare('SELECT id FROM mail_domains WHERE id = ?').get(id);
        if (!dom) fail(404, 'not_found', 'Mail domain not found.');
        const b = ctx.body || {};
        const sensitivity = ['lenient', 'balanced', 'strict'].includes(b.sensitivity) ? b.sensitivity : 'balanced';
        const list = (v) => {
          const arr = Array.isArray(v) ? v : String(v || '').split(/[\n,]+/);
          const clean = [...new Set(arr.map((x) => String(x).trim().toLowerCase()).filter(Boolean))];
          for (const item of clean) {
            if (!/^(\d{1,3}\.){3}\d{1,3}$/.test(item) && !/^(?=.{1,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)(\.[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)+$/.test(item) && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(item)) {
              fail(400, 'invalid_request', `Invalid list entry: ${item}`);
            }
          }
          return clean;
        };
        const allow = list(b.allow), block = list(b.block);
        ctx.db.prepare(`INSERT INTO mail_policies (mail_domain_id, sensitivity, allow_json, block_json, updated_at)
          VALUES (?,?,?,?,strftime('%Y-%m-%dT%H:%M:%fZ','now'))
          ON CONFLICT(mail_domain_id) DO UPDATE SET sensitivity=excluded.sensitivity, allow_json=excluded.allow_json, block_json=excluded.block_json, updated_at=excluded.updated_at`)
          .run(id, sensitivity, JSON.stringify(allow), JSON.stringify(block));
        audit(ctx.db, 'owner', 'mail.policy_updated', `mail-domain/${id}`, { sensitivity, allow: allow.length, block: block.length }, ctx.requestId);
        return { sensitivity, allow, block, quarantineRetentionDays: 14 };
      },
    },
    {
      method: 'GET', path: /^\/api\/v1\/mail\/mailboxes\/(\d+)\/password$/, auth: 'session',
      handler(ctx) {
        const mb = ctx.db.prepare('SELECT * FROM mailboxes WHERE id = ?').get(Number(ctx.params[0]));
        if (!mb) fail(404, 'not_found', 'Mailbox not found.');
        return { password: getSecret(ctx.db, mb.password_ref) };
      },
    },
  ];
}
