
export function initialize(consoleBindings,host={}){
const location=host.location;
const platform = {
  ipv4: '192.0.2.10',
  ipv6: '2001:db8::10',
  nameservers: ['ns1.portside.example', 'ns2.portside.example']
};
const types = ['A', 'AAAA', 'CNAME', 'MX', 'TXT', 'CAA', 'NS', 'SRV'];
const id = prefix => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
const now = () => new Date().toISOString();
const fail = message => {
  throw new Error(message);
};
function hostname(value) {
  let text = String(value || '').trim().replace(/\.$/, '');
  if (/^https?:\/\//i.test(text)) {
    let url;
    try {
      url = new URL(text);
    } catch {
      fail('Enter a domain such as example.com.');
    }
    if (url.username || url.password || url.port || url.pathname !== '/' || url.search || url.hash) fail('Enter the domain without a path, port or query.');
    text = url.hostname;
  }
  if (/[\s\/:@*?#\\%]/.test(text)) fail('Enter a hostname such as example.com or api.example.com.');
  try {
    text = new URL('https://' + text).hostname.toLowerCase();
  } catch {
    fail('Enter a valid domain name.');
  }
  if (text.length > 253 || !text.includes('.') || text.split('.').some(label => !label.length || label.length > 63 || !/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(label))) fail('Use a domain with valid labels, such as example.com.');
  if (text.split('.').every(label => /^\d+$/.test(label))) fail('Enter a domain name rather than an IP address.');
  return text;
}
const zoneFor = (state, zoneId) => state.domainZones.find(zone => zone.id === zoneId);
const routeFor = (state, routeId) => state.domains.find(route => route.id === routeId);
const bestZone = (state, name) => state.domainZones.filter(zone => name === zone.name || name.endsWith('.' + zone.name)).sort((a, b) => b.name.length - a.name.length)[0];
const relative = (zone, name) => name === zone.name ? '@' : name.slice(0, -zone.name.length - 1);
function recordName(zone, value) {
  const raw = String(value || '@').trim().toLowerCase();
  if (raw.endsWith('.') && raw.slice(0, -1) !== zone.name && !raw.slice(0, -1).endsWith('.' + zone.name)) fail('A fully qualified record name must belong to this domain.');
  let name = raw.replace(/\.$/, '');
  if (name === zone.name || name === '@') return '@';
  if (name.endsWith('.' + zone.name)) name = relative(zone, name);
  if (name.length + zone.name.length + 1 > 253 || name.split('.').some((label, index) => !label.length || label.length > 63 || !(label === '*' && index === 0) && !/^[a-z0-9_](?:[a-z0-9_-]*[a-z0-9_])?$/.test(label))) fail('Use @ for the root, or a record name inside this domain such as www or _acme-challenge.');
  return name;
}
function ipv4(value) {
  const parts = value.split('.');
  if (parts.length !== 4 || parts.some(part => !/^\d{1,3}$/.test(part) || Number(part) > 255 || part.length > 1 && part.startsWith('0'))) fail('Enter an IPv4 address such as 192.0.2.10.');
  return value;
}
function ipv6(value) {
  if (!value.includes(':')) fail('Enter an IPv6 address.');
  try {
    return new URL('https://[' + value + ']/').hostname.slice(1, -1);
  } catch {
    fail('Enter a valid IPv6 address.');
  }
}
function integer(value, min, max, label) {
  const text = String(value);
  if (!/^\d+$/.test(text) || Number(text) < min || Number(text) > max) fail(`${label} must be between ${min} and ${max}.`);
  return Number(text);
}
function normalizeRecord(state, values, recordId = '') {
  const old = state.dns.find(record => record.id === recordId);
  const zone = zoneFor(state, values.zoneId || old?.zoneId);
  if (!zone) fail('Choose a domain for this DNS record.');
  const type = String(values.type || '').toUpperCase();
  if (!types.includes(type)) fail('Choose a supported DNS record type.');
  const name = recordName(zone, values.name),
    ttl = integer(values.ttl ?? 3600, 60, 604800, 'TTL');
  let value = String(values.value ?? '').trim();
  const record = {
    id: recordId || id('dns'),
    zoneId: zone.id,
    type,
    name,
    value,
    ttl,
    origin: old?.origin || values.origin || 'manual'
  };
  if (type === 'A') record.value = ipv4(value);else if (type === 'AAAA') record.value = ipv6(value);else if (['CNAME', 'MX', 'NS'].includes(type)) {
    record.value = hostname(value);
    if (type === 'CNAME' && name === '@') fail('Use an A or AAAA record for the root domain. CNAME records are supported for subdomains here.');
    if (type === 'CNAME' && record.value === (name === '@' ? zone.name : name + '.' + zone.name)) fail('A CNAME cannot point back to itself.');
    if (type === 'MX') record.priority = integer(values.priority ?? 10, 0, 65535, 'Priority');
  } else if (type === 'TXT') {
    record.value = String(values.value ?? '');
    if (!record.value || new TextEncoder().encode(record.value).length > 4096) fail('Enter TXT content up to 4,096 bytes.');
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
  const siblings = state.dns.filter(item => item.id !== recordId && item.zoneId === zone.id && item.name === name);
  if (type === 'CNAME' && siblings.length || type !== 'CNAME' && siblings.some(item => item.type === 'CNAME')) fail('A CNAME cannot share a name with other records. Edit or remove the existing record first.');
  if (siblings.some(item => item.type === type && item.value === record.value && Number(item.priority || 0) === Number(record.priority || 0) && String(item.tag || '') === String(record.tag || '') && Number(item.port || 0) === Number(record.port || 0) && Number(item.weight || 0) === Number(record.weight || 0) && Number(item.flags || 0) === Number(record.flags || 0))) fail('That DNS record already exists.');
  return record;
}
function saveRecord(state, values, recordId = '') {
  const record = normalizeRecord(state, values, recordId);
  const zone = zoneFor(state, record.zoneId);
  const old = state.dns.find(item => item.id === recordId);
  if (old?.type === 'NS' && old.name === '@' && old.origin === 'system' || record.type === 'NS' && record.name === '@') fail('Platform nameservers are configured at server level. Use NS records here to delegate a child zone.');
  if (zone.dnsMode !== 'managed') fail('DNS records for this domain are managed elsewhere. Use the suggested records or switch DNS hosting.');
  if (recordId) {
    const index = state.dns.findIndex(item => item.id === recordId);
    if (index < 0) fail('That record no longer exists.');
    state.dns[index] = record;
  } else state.dns.push(record);
  zone.checkedAt = null;
  return record;
}
function removeRecord(state, recordId) {
  const record = state.dns.find(item => item.id === recordId);
  if (!record) fail('Record not found.');
  if (record.type === 'NS' && record.name === '@' && record.origin === 'system') fail('Platform nameservers are configured at server level.');
  if (zoneFor(state, record.zoneId)?.dnsMode !== 'managed') fail('DNS is managed elsewhere for this domain.');
  state.dns = state.dns.filter(item => item.id !== recordId);
  return record;
}
function defaultAddress(state, route) {
  const zone = zoneFor(state, route.zoneId);
  if (!zone || zone.dnsMode !== 'managed' || route.automatic) return;
  const name = relative(zone, route.name);
  if (!state.dns.some(record => record.zoneId === zone.id && record.name === name && ['A', 'AAAA', 'CNAME'].includes(record.type))) state.dns.push({
    id: id('dns'),
    zoneId: zone.id,
    type: 'A',
    name,
    value: platform.ipv4,
    ttl: 3600,
    origin: 'application'
  });
}
function destination(state, values = {
  kind: 'none'
}) {
  const kind = values.kind || 'none';
  if (kind === 'application') {
    const app = state.apps.find(item => item.id === values.appId);
    if (!app) fail('Choose an existing application.');
    return {
      kind,
      appId: app.id
    };
  }
  if (kind === 'storage' || kind === 'none') return {
    kind
  };
  if (kind === 'redirect') {
    let url;
    try {
      url = new URL(values.url);
    } catch {
      fail('Enter a full redirect URL, such as https://example.com.');
    }
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) fail('Use an HTTP or HTTPS redirect URL.');
    return {
      kind,
      url: url.href,
      status: Number(values.status) === 302 ? 302 : 301
    };
  }
  fail('Choose an application, stored files, redirect or configure later.');
}
function destinationLabel(state, route) {
  return route.destination?.kind === 'application' ? state.apps.find(app => app.id === route.destination.appId)?.name || 'Application unavailable' : route.destination?.kind === 'storage' ? 'Stored files' : route.destination?.kind === 'redirect' ? route.destination.url : 'Choose a destination';
}
function sslActive(route) {
  const cert = route.certificate;
  return cert?.state === 'active' && (!cert.expiresAt || new Date(cert.expiresAt).getTime() > Date.now());
}
function sync(state) {
  for (const route of state.domains) {
    const zone = bestZone(state, route.name);
    route.zoneId = zone?.id || null;
    route.forceHTTPS ??= true;
    if (!route.destination) {
      const app = state.apps.find(item => item.name === route.app);
      route.destination = app ? {
        kind: 'application',
        appId: app.id
      } : route.app === 'Stored files' ? {
        kind: 'storage'
      } : {
        kind: 'none'
      };
    }
    route.app = route.destination.kind === 'application' ? state.apps.find(app => app.id === route.destination.appId)?.name || '' : route.destination.kind === 'storage' ? 'Stored files' : route.destination.kind === 'redirect' ? 'Redirect' : '';
    route.certificate ||= {
      state: route.ssl ? 'active' : 'pending',
      expiresAt: route.ssl ? new Date(Date.now() + 60 * 86400000).toISOString() : null
    };
    route.ssl = sslActive(route);
  }
}
function attachHostname(state, name, target, options = {}) {
  name = hostname(name);
  const dest = destination(state, target);
  if (dest.kind === 'redirect' && new URL(dest.url).hostname === name) fail('An address cannot redirect back to itself.');
  let route = state.domains.find(item => item.name === name);
  if (!route) {
    route = {
      id: id('domain'),
      name,
      destination: dest,
      automatic: !!options.automatic,
      ssl: !!options.automatic,
      certificate: {
        state: options.automatic ? 'active' : 'pending',
        expiresAt: options.automatic ? new Date(Date.now() + 60 * 86400000).toISOString() : null
      }
    };
    state.domains.push(route);
  } else route.destination = dest;
  sync(state);
  defaultAddress(state, route);
  const zone = zoneFor(state, route.zoneId);
  if (zone && zone.dnsMode === 'external') zone.externalMatches = false;
  return route;
}
function addZone(state, values) {
  const name = hostname(values.name);
  if (state.domainZones.some(zone => zone.name === name)) fail('This domain is already in your workspace.');
  if (state.domains.some(route => route.automatic && route.name === name)) fail('Automatic application URLs do not need to be added as domains.');
  const dest = destination(state, values.destination || {
    kind: 'none'
  });
  if (dest.kind === 'redirect' && [name, ...(values.www ? ['www.' + name] : [])].includes(new URL(dest.url).hostname)) fail('An address cannot redirect back to itself.');
  const mode = values.dnsMode || 'managed';
  if (!['managed', 'external'].includes(mode)) fail('Choose where this domain’s DNS is managed.');
  const zone = {
    id: id('zone'),
    name,
    dnsMode: mode,
    delegationConfirmed: false,
    externalMatches: false,
    checkedAt: null,
    createdAt: now()
  };
  state.domainZones.push(zone);
  for (const ns of platform.nameservers) state.dns.push({
    id: id('dns'),
    zoneId: zone.id,
    type: 'NS',
    name: '@',
    value: ns,
    ttl: 3600,
    origin: 'system'
  });
  const existing = state.domains.find(route => route.name === name);
  const apex = existing ? assign(state, existing.id, dest) : attachHostname(state, name, dest);
  sync(state);
  defaultAddress(state, apex);
  if (values.www && !state.domains.some(route => route.name === 'www.' + name)) {
    const www = attachHostname(state, 'www.' + name, dest);
    if (mode === 'managed') {
      state.dns = state.dns.filter(record => !(record.zoneId === zone.id && record.name === 'www' && record.type === 'A' && record.origin === 'application'));
      state.dns.push({
        id: id('dns'),
        zoneId: zone.id,
        type: 'CNAME',
        name: 'www',
        value: name,
        ttl: 3600,
        origin: 'application'
      });
    }
    www.zoneId = zone.id;
  }
  sync(state);
  return zone;
}
function addSubdomain(state, zoneId, label, target) {
  const zone = zoneFor(state, zoneId);
  if (!zone) fail('Choose a parent domain.');
  label = String(label || '').trim().toLowerCase().replace(/\.$/, '');
  if (!label || label === '@' || label === zone.name) fail('Enter a subdomain such as api or shop.');
  const name = hostname(label.endsWith('.' + zone.name) ? label : label + '.' + zone.name);
  if (name === zone.name || !name.endsWith('.' + zone.name)) fail('Enter a subdomain inside the selected parent domain.');
  if (state.domains.some(route => route.name === name)) fail('This address already exists.');
  return attachHostname(state, name, target);
}
function assign(state, routeId, target) {
  const route = routeFor(state, routeId);
  if (!route) fail('Choose an existing address.');
  const dest = destination(state, target);
  if (route.automatic && (dest.kind !== 'application' || dest.appId !== route.destination.appId)) fail('Automatic URLs remain assigned to their application. Add a custom address for another destination.');
  if (dest.kind === 'redirect' && new URL(dest.url).hostname === route.name) fail('An address cannot redirect back to itself.');
  for (const app of state.apps) if (app.domain === route.name && (dest.kind !== 'application' || dest.appId !== app.id)) app.domain = app.defaultDomain;
  route.destination = dest;
  sync(state);
  defaultAddress(state, route);
  return route;
}
function makePrimary(state, routeId) {
  const route = routeFor(state, routeId);
  if (route?.destination?.kind !== 'application') fail('Choose an address assigned to an application.');
  const app = state.apps.find(item => item.id === route.destination.appId);
  app.domain = route.name;
  return app;
}
function addressReady(state, zone, name, seen = new Set()) {
  if (seen.has(name) || seen.size > 10) return false;
  seen.add(name);
  const records = state.dns.filter(record => record.zoneId === zone.id && record.name === name);
  const a = records.filter(record => record.type === 'A'),
    aaaa = records.filter(record => record.type === 'AAAA');
  if (a.length || aaaa.length) return a.every(record => record.value === platform.ipv4) && aaaa.every(record => record.value === platform.ipv6);
  const alias = records.find(record => record.type === 'CNAME');
  if (!alias) return false;
  if (alias.value === zone.name || alias.value.endsWith('.' + zone.name)) return addressReady(state, zone, relative(zone, alias.value), seen);
  return false;
}
function routeStatus(state, route) {
  if (route.automatic) return {
    label: 'Connected',
    tone: 'green',
    dnsReady: true,
    hint: consoleBindings.PlatformBrand.text('Automatic application URL managed by Portside.')
  };
  const zone = zoneFor(state, route.zoneId);
  if (!zone) return {
    label: 'Needs setup',
    tone: 'amber',
    dnsReady: false,
    hint: 'Add the parent domain to manage this address.'
  };
  const delegated = zone.dnsMode === 'managed' ? zone.delegationConfirmed : zone.externalMatches;
  if (!delegated) return {
    label: 'Needs DNS',
    tone: 'amber',
    dnsReady: false,
    hint: zone.dnsMode === 'managed' ? 'Set the domain’s nameservers at your registrar.' : 'Add the suggested records at your existing DNS host.'
  };
  const ready = zone.dnsMode === 'external' ? zone.externalMatches : addressReady(state, zone, relative(zone, route.name));
  if (!ready) return {
    label: 'Needs DNS',
    tone: 'amber',
    dnsReady: false,
    hint: 'The address record does not point to the example VPS. Review A, AAAA or CNAME records.'
  };
  if (route.destination.kind === 'none') return {
    label: 'Choose destination',
    tone: 'gray',
    dnsReady: true,
    hint: 'Choose the application, stored files or redirect this address should open.'
  };
  if (!sslActive(route)) return route.certificate.state === 'active' ? {
    label: 'SSL expired',
    tone: 'red',
    dnsReady: true,
    hint: 'The example certificate has expired. Renew it in SSL & HTTPS.'
  } : {
    label: 'SSL pending',
    tone: 'blue',
    dnsReady: true,
    hint: 'DNS is ready. Request a certificate in SSL & HTTPS.'
  };
  return {
    label: 'Connected',
    tone: 'green',
    dnsReady: true,
    hint: 'DNS, destination and example SSL are ready.'
  };
}
function zoneStatus(state, zone) {
  if (!(zone.dnsMode === 'managed' ? zone.delegationConfirmed : zone.externalMatches)) return {
    label: 'Needs DNS',
    tone: 'amber'
  };
  const routes = state.domains.filter(route => route.zoneId === zone.id && !route.automatic);
  const problem = routes.map(route => routeStatus(state, route)).find(status => status.label !== 'Connected');
  return problem || {
    label: 'Connected',
    tone: 'green'
  };
}
function simulateCheck(state, zoneId) {
  const zone = zoneFor(state, zoneId);
  if (!zone) fail('Domain not found.');
  if (zone.dnsMode === 'managed') zone.delegationConfirmed = true;else zone.externalMatches = true;
  zone.checkedAt = now();
  for (const route of state.domains.filter(item => item.zoneId === zone.id)) {
    if (routeStatus(state, route).dnsReady && route.destination.kind !== 'none' && !sslActive(route) && route.certificate.source !== 'custom' && route.certificate.autoRenew !== false) {
      route.certificate = {
        state: 'active',
        source: 'automatic',
        issuer: "Let's Encrypt (demo)",
        autoRenew: true,
        issuedAt: now(),
        expiresAt: new Date(Date.now() + 90 * 86400000).toISOString()
      };
      route.ssl = true;
    }
  }
  const routes = state.domains.filter(route => route.zoneId === zone.id && !route.automatic);
  return {
    connected: routes.filter(route => routeStatus(state, route).label === 'Connected').length,
    attention: routes.filter(route => routeStatus(state, route).label !== 'Connected').length
  };
}
function setDnsMode(state, zoneId, mode) {
  const zone = zoneFor(state, zoneId);
  if (!zone || !['managed', 'external'].includes(mode)) fail('Choose a valid DNS hosting mode.');
  if (zone.dnsMode !== mode) {
    zone.dnsMode = mode;
    zone.delegationConfirmed = false;
    zone.externalMatches = false;
    zone.checkedAt = null;
  }
  return zone;
}
function repairAddress(state, routeId) {
  const route = routeFor(state, routeId),
    zone = zoneFor(state, route?.zoneId);
  if (!route || !zone || zone.dnsMode !== 'managed') fail(consoleBindings.PlatformBrand.text('Manage DNS on Portside to update this record.'));
  const name = relative(zone, route.name);
  state.dns = state.dns.filter(record => !(record.zoneId === zone.id && record.name === name && ['A', 'AAAA', 'CNAME'].includes(record.type)));
  defaultAddress(state, route);
  return route;
}
function removeRoute(state, routeId) {
  const route = routeFor(state, routeId);
  if (!route) fail('Address not found.');
  if (route.automatic) fail('Automatic application URLs are retained by the platform.');
  const zone = zoneFor(state, route.zoneId);
  state.domains = state.domains.filter(item => item.id !== routeId);
  if (zone) state.dns = state.dns.filter(record => !(record.zoneId === zone.id && record.name === relative(zone, route.name) && record.origin === 'application'));
  for (const app of state.apps) if (app.domain === route.name) app.domain = app.defaultDomain;
  return route;
}
function removeZone(state, zoneId) {
  const zone = zoneFor(state, zoneId);
  if (!zone) fail('Domain not found.');
  for (const route of [...state.domains.filter(item => item.zoneId === zoneId && !item.automatic)]) removeRoute(state, route.id);
  state.domainZones = state.domainZones.filter(item => item.id !== zoneId);
  state.dns = state.dns.filter(record => record.zoneId !== zoneId);
  sync(state);
  return zone;
}
function sslConfig(state, zoneId) {
  const zone = zoneFor(state, zoneId);
  if (!zone) fail('Domain not found.');
  const routes = state.domains.filter(route => route.zoneId === zoneId && !route.automatic),
    stored = zone.sslConfig || {};
  const defaults = routes.filter(route => route.destination.kind !== 'none').map(route => route.id);
  if (!defaults.length && routes[0]) defaults.push(routes[0].id);
  return {
    selectedIds: (stored.selectedIds || defaults).filter(routeId => routes.some(route => route.id === routeId)),
    autoRenew: stored.autoRenew !== false,
    forceHTTPS: stored.forceHTTPS ?? routes.every(route => route.forceHTTPS)
  };
}
function sslTargets(state, zoneId, selectedIds) {
  if (!zoneFor(state, zoneId)) fail('Domain not found.');
  if (!Array.isArray(selectedIds) || !selectedIds.length) fail('Select at least one domain name to protect.');
  return [...new Set(selectedIds)].map(routeId => {
    const route = routeFor(state, routeId);
    if (!route || route.zoneId !== zoneId || route.automatic) fail('Select domain names belonging to this domain.');
    return route;
  });
}
function sslEvent(state, zoneId, operation, status, routes, details) {
  const zone = zoneFor(state, zoneId),
    event = {
      id: id('ssl-event'),
      at: now(),
      operation,
      status,
      names: routes.map(route => route.name),
      details
    };
  zone.sslEvents = [event, ...(zone.sslEvents || [])].slice(0, 12);
  return event;
}
function installDemoSSL(routes, source, autoRenew, forceHTTPS) {
  const certificate = {
    id: id('ssl'),
    state: 'active',
    source,
    issuer: source === 'custom' ? 'Custom certificate (demo)' : "Let's Encrypt (demo)",
    autoRenew: source === 'automatic' && autoRenew,
    issuedAt: now(),
    expiresAt: new Date(Date.now() + 90 * 86400000).toISOString(),
    names: routes.map(route => route.name)
  };
  for (const route of routes) {
    route.certificate = structuredClone(certificate);
    route.ssl = true;
    route.forceHTTPS = forceHTTPS;
  }
  return certificate;
}
function requestSSL(state, zoneId, values) {
  const targets = sslTargets(state, zoneId, values.selectedIds),
    zone = zoneFor(state, zoneId);
  const autoRenew = !!values.autoRenew,
    forceHTTPS = !!values.forceHTTPS;
  const problems = targets.flatMap(route => {
    const status = routeStatus(state, route);
    return !status.dnsReady ? [{
      name: route.name,
      reason: 'Connect DNS before requesting SSL.'
    }] : route.destination.kind === 'none' ? [{
      name: route.name,
      reason: 'Connect an application or destination first.'
    }] : [];
  });
  zone.sslConfig = {
    selectedIds: targets.map(route => route.id),
    autoRenew,
    forceHTTPS
  };
  if (problems.length) {
    const event = sslEvent(state, zoneId, 'Automatic SSL', 'blocked', targets, problems);
    sync(state);
    return {
      ok: false,
      event
    };
  }
  const certificate = installDemoSSL(targets, 'automatic', autoRenew, forceHTTPS),
    event = sslEvent(state, zoneId, 'Automatic SSL', 'success', targets, [{
      message: 'Example certificate installed. No certificate authority was contacted.'
    }]);
  return {
    ok: true,
    event,
    certificate
  };
}
function installCustomSSL(state, zoneId, values) {
  const targets = sslTargets(state, zoneId, values.selectedIds);
  const certificate = installDemoSSL(targets, 'custom', false, !!values.forceHTTPS);
  const event = sslEvent(state, zoneId, 'Custom certificate', 'success', targets, [{
    message: 'Sample installation preview saved. No PEM content or private key was stored.'
  }]);
  return {
    ok: true,
    event,
    certificate
  };
}
function recordDisplay(record) {
  return record.type === 'MX' ? `${record.priority} ${record.value}` : record.type === 'SRV' ? `${record.priority} ${record.weight} ${record.port} ${record.value}` : record.type === 'CAA' ? `${record.flags} ${record.tag} "${record.value}"` : record.value;
}
function hydrate(state) {
  state.domainZones ||= [{
    id: 'zone-example',
    name: 'example.com',
    dnsMode: 'managed',
    delegationConfirmed: true,
    externalMatches: false,
    checkedAt: now(),
    createdAt: now()
  }];
  for (const record of state.dns) {
    record.zoneId ||= state.domainZones[0]?.id;
    record.ttl = Number(record.ttl) || 3600;
    record.origin ||= 'manual';
  }
  sync(state);
  for (const app of state.apps) {
    const automatic = state.domains.find(route => route.name === app.defaultDomain);
    if (automatic) {
      automatic.automatic = true;
      automatic.destination = {
        kind: 'application',
        appId: app.id
      };
    }
  }
  if (!state.domainModelVersion) {
    const sample = state.domainZones.find(zone => zone.name === 'example.com');
    if (sample) {
      for (const ns of platform.nameservers) if (!state.dns.some(record => record.zoneId === sample.id && record.type === 'NS' && record.value === ns)) state.dns.push({
        id: id('dns'),
        zoneId: sample.id,
        type: 'NS',
        name: '@',
        value: ns,
        ttl: 3600,
        origin: 'system'
      });
      const app = state.apps.find(item => item.name === 'portfolio') || state.apps[0];
      for (const host of ['example.com', 'www.example.com']) if (!state.domains.some(route => route.name === host)) {
        const route = attachHostname(state, host, app ? {
          kind: 'application',
          appId: app.id
        } : {
          kind: 'none'
        });
        route.certificate = {
          state: 'active',
          expiresAt: new Date(Date.now() + 60 * 86400000).toISOString()
        };
        route.ssl = true;
      }
    }
    for (const route of state.domains) if (route.zoneId && !route.automatic) defaultAddress(state, route);
    state.domainModelVersion = 1;
  }
  for (const app of state.apps) if (app.defaultDomain && !state.domains.some(route => route.name === app.defaultDomain)) attachHostname(state, app.defaultDomain, {
    kind: 'application',
    appId: app.id
  }, {
    automatic: true
  });
  sync(state);
}
consoleBindings.PortsideDomains = Object.freeze({
  platform,
  types,
  hostname,
  zoneFor,
  routeFor,
  bestZone,
  relative,
  recordName,
  normalizeRecord,
  saveRecord,
  removeRecord,
  attachHostname,
  addZone,
  addSubdomain,
  assign,
  makePrimary,
  destinationLabel,
  sync,
  hydrate,
  routeStatus,
  zoneStatus,
  simulateCheck,
  setDnsMode,
  repairAddress,
  removeRoute,
  removeZone,
  sslActive,
  sslConfig,
  requestSSL,
  installCustomSSL,
  recordDisplay
});
}
