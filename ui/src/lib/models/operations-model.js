
export function initialize(consoleBindings,host={}){
const location=host.location;
const id = prefix => `${prefix}-${crypto.randomUUID()}`,
  now = () => new Date().toISOString(),
  fail = message => {
    throw new Error(message);
  };
const timezones = ['UTC', 'Africa/Nairobi'];
function audit(state, action, target, detail = '') {
  state.audit ||= [];
  state.audit.unshift({
    id: id('event'),
    at: now(),
    actor: state.onboarding?.ownerName || 'Server admin',
    action,
    target,
    detail,
    demo: true
  });
  state.audit = state.audit.slice(0, 200);
}
function hydrate(state) {
  state.onboarding ||= {
    step: 0,
    completed: false,
    profile: 'core',
    ownerName: 'Server admin',
    mfaRequired: false,
    agentState: 'Not connected'
  };
  state.access ||= {
    keys: [],
    sessions: []
  };
  for (const key of state.access.keys) {
    key.keyId ||= key.name?.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 60) || 'imported_key';
    key.comment ||= '';
    key.authorizationRequested ??= !key.revoked;
    key.size ||= key.type === 'ssh-ed25519' ? 256 : 0;
  }
  state.mail ||= {
    enabled: false,
    domains: [],
    mailboxes: [],
    aliases: [],
    messages: []
  };
  state.mail.forwarders ||= [];
  state.mail.spam ||= {
    engine: 'spamassassin',
    enabled: false,
    sensitivity: 'balanced',
    quarantine: true,
    allow: [],
    block: []
  };
  state.audit ||= [];
  state.assistant ||= {
    mode: 'guided',
    provider: 'Not configured'
  };
  for (const job of state.jobs) {
    job.timezone ||= 'UTC';
    job.runs ||= [];
    job.timeoutSeconds ||= 300;
    job.overlap ||= 'skip';
    job.retries ||= 0;
    job.notifyOnFailure ??= true;
    job.label ||= job.schedule ? 'Custom schedule' : 'Schedule not configured';
    if (!job.schedule) job.enabled = false;
  }
}
function validProductName(value) {
  const name = String(value || '').trim();
  if (!name || name.length > 40 || /[\u0000-\u001f<>]/.test(name)) fail('Use a platform name of 1–40 characters, without angle brackets or control characters.');
  return name;
}
function parseCron(value) {
  const expression = String(value || '').trim().replace(/\s+/g, ' '),
    parts = expression.split(' '),
    ranges = [[0, 59], [0, 23], [1, 31], [1, 12], [0, 7]];
  if (parts.length !== 5) fail('Use a five-part cron expression.');
  const fields = parts.map((part, index) => {
    const [minimum, maximum] = ranges[index],
      values = new Set();
    for (const piece of part.split(',')) {
      const [base, stepText, ...extra] = piece.split('/');
      if (extra.length || !base || stepText !== undefined && !/^\d+$/.test(stepText)) fail('Use numbers, ranges, lists, * and positive steps.');
      const step = stepText === undefined ? 1 : Number(stepText);
      if (!Number.isInteger(step) || step < 1 || step > 100000) fail('Cron steps must be positive integers.');
      let from, to;
      if (base === '*') {
        from = minimum;
        to = maximum;
      } else {
        const pair = base.split('-');
        if (pair.length > 2 || pair.some(n => !/^\d+$/.test(n))) fail('Use a valid numeric cron range.');
        from = Number(pair[0]);
        to = pair.length === 2 ? Number(pair[1]) : stepText !== undefined ? maximum : from;
      }
      if (from < minimum || to > maximum || from > to) fail('A cron value is outside its field range.');
      for (let n = from; n <= to; n += step) values.add(index === 4 && n === 7 ? 0 : n);
    }
    if (!values.size) fail('This schedule contains an empty field.');
    return values;
  });
  return {
    expression,
    fields,
    domAny: parts[2] === '*',
    dowAny: parts[4] === '*'
  };
}
function nextRuns(expression, timezone = 'UTC', after = new Date(), count = 3) {
  if (!timezones.includes(timezone)) fail('Choose UTC or Africa/Nairobi.');
  const parsed = parseCron(expression),
    offset = timezone === 'Africa/Nairobi' ? 180 : 0,
    local = new Date(+after + offset * 60000),
    results = [];
  const base = Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate());
  const [minutes, hours, days, months, weekdays] = parsed.fields;
  for (let day = 0; day < 366 * 5 && results.length < count; day++) {
    const date = new Date(base + day * 86400000),
      dom = days.has(date.getUTCDate()),
      dow = weekdays.has(date.getUTCDay());
    const dayMatches = parsed.domAny && parsed.dowAny ? true : parsed.domAny ? dow : parsed.dowAny ? dom : dom || dow;
    if (!months.has(date.getUTCMonth() + 1) || !dayMatches) continue;
    for (const hour of [...hours].sort((a, b) => a - b)) for (const minute of [...minutes].sort((a, b) => a - b)) {
      const when = +date + hour * 3600000 + minute * 60000 - offset * 60000;
      if (when > +after) {
        results.push(new Date(when).toISOString());
        if (results.length === count) return results;
      }
    }
  }
  return results;
}
function schedule(values) {
  if (values.frequency && !['daily', 'weekly', 'monthly', 'hourly', 'interval', 'custom'].includes(values.frequency)) fail('Choose a supported repeat pattern.');
  const time = String(values.time || '02:00').match(/^(\d{2}):(\d{2})$/);
  if (values.frequency !== 'custom' && (!time || Number(time[1]) > 23 || Number(time[2]) > 59)) fail('Choose a valid time.');
  const hour = time ? Number(time[1]) : 2,
    minute = time ? Number(time[2]) : 0;
  let expression, label;
  switch (values.frequency) {
    case 'interval':
      {
        const every = Number(values.interval || 15);
        if (![5, 10, 15, 30].includes(every)) fail('Choose a supported interval.');
        expression = `*/${every} * * * *`;
        label = `Every ${every} minutes`;
        break;
      }
    case 'hourly':
      {
        const at = values.minute === undefined ? minute : Number(values.minute);
        if (!Number.isInteger(at) || at < 0 || at > 59) fail('Choose a minute from 0 to 59.');
        expression = `${at} * * * *`;
        label = `Hourly at minute ${String(at).padStart(2, '0')}`;
        break;
      }
    case 'weekly':
      {
        const weekday = Number(values.weekday);
        if (!Number.isInteger(weekday) || weekday < 0 || weekday > 6) fail('Choose a weekday.');
        expression = `${minute} ${hour} * * ${weekday}`;
        label = `Every ${['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][weekday]} at ${values.time}`;
        break;
      }
    case 'monthly':
      {
        const day = Number(values.day);
        if (!Number.isInteger(day) || day < 1 || day > 28) fail('Use day 1–28 so the monthly schedule exists every month.');
        expression = `${minute} ${hour} ${day} * *`;
        label = `Monthly on day ${day} at ${values.time}`;
        break;
      }
    case 'custom':
      expression = parseCron(values.schedule).expression;
      label = 'Custom schedule';
      break;
    default:
      expression = `${minute} ${hour} * * *`;
      label = `Every day at ${values.time || '02:00'}`;
  }
  const timezone = values.timezone || 'UTC';
  if (!timezones.includes(timezone)) fail('Choose a supported timezone.');
  if (!nextRuns(expression, timezone).length) fail('This expression has no run in the next five years.');
  return {
    schedule: expression,
    label,
    timezone
  };
}
function saveJob(state, values, jobId = '') {
  const app = state.apps.find(app => app.id === values.appId || app.name === values.app);
  if (!app) fail('Choose an application.');
  const name = String(values.name || '').trim(),
    command = String(values.command || '').trim();
  if (!name || name.length > 70 || !command || command.length > 2000 || /[\u0000]/.test(command)) fail('Enter a job name and a command.');
  const config = schedule(values),
    timeoutSeconds = Number(values.timeoutSeconds || 300),
    retries = Number(values.retries || 0);
  if (!Number.isInteger(timeoutSeconds) || timeoutSeconds < 5 || timeoutSeconds > 86400 || !Number.isInteger(retries) || retries < 0 || retries > 3) fail('Choose a timeout of 5–86400 seconds and up to 3 retries.');
  const job = jobId ? state.jobs.find(job => job.id === jobId) : {
    id: id('job'),
    last: 'Not run yet',
    result: 'Pending',
    runs: []
  };
  if (!job) fail('The scheduled task no longer exists.');
  Object.assign(job, {
    name,
    command,
    appId: app.id,
    app: app.name,
    ...config,
    frequency: values.frequency || 'daily',
    time: values.time || '02:00',
    minute: values.minute || '0',
    weekday: values.weekday || '1',
    interval: values.interval || '15',
    day: values.day || '1',
    timeoutSeconds,
    retries,
    overlap: 'skip',
    notifyOnFailure: !!values.notifyOnFailure,
    enabled: values.enabled === undefined ? job.enabled ?? true : values.enabled === true
  });
  if (!jobId) state.jobs.push(job);
  audit(state, jobId ? 'schedule.updated' : 'schedule.created', name, `${config.label} · ${config.timezone}`);
  return job;
}
async function parsePublicKey(value) {
  const text = String(value || '').trim();
  if (text.includes('PRIVATE KEY') || /[\r\n]/.test(text)) fail('Paste one OpenSSH public key, never a private key.');
  const match = text.match(/^(ssh-ed25519|ssh-rsa|ecdsa-sha2-nistp(?:256|384|521)) ([A-Za-z0-9+/]+={0,2})(?: (.{0,120}))?$/);
  if (!match) fail('Use an Ed25519, RSA or ECDSA OpenSSH public key.');
  let bytes;
  try {
    bytes = Uint8Array.from(atob(match[2]), char => char.charCodeAt(0));
  } catch {
    fail('The public key encoding is invalid.');
  }
  const view = new DataView(bytes.buffer);
  let cursor = 0,
    size = 0;
  const read = () => {
    if (cursor + 4 > bytes.length) fail('This public key is incomplete.');
    const length = view.getUint32(cursor);
    cursor += 4;
    if (length > bytes.length - cursor) fail('This public key is truncated.');
    const field = bytes.slice(cursor, cursor + length);
    cursor += length;
    return field;
  };
  if (new TextDecoder().decode(read()) !== match[1]) fail('The key type and payload do not match.');
  if (match[1] === 'ssh-ed25519') {
    if (read().length !== 32) fail('An Ed25519 public key must contain 32 key bytes.');
    size = 256;
  } else if (match[1] === 'ssh-rsa') {
    const exponent = read(),
      modulus = read();
    const significant = modulus[0] === 0 ? modulus.slice(1) : modulus,
      bits = significant.length ? (significant.length - 1) * 8 + (32 - Math.clz32(significant[0])) : 0;
    size = bits;
    if (!exponent.length || bits < 2048 || bits > 16384) fail('Use an RSA public key of at least 2048 bits.');
  } else {
    const curve = new TextDecoder().decode(read()),
      point = read(),
      sizes = {
        nistp256: 65,
        nistp384: 97,
        nistp521: 133
      };
    size = Number(curve.replace('nistp', ''));
    if (match[1] !== 'ecdsa-sha2-' + curve || point.length !== sizes[curve] || point[0] !== 4) fail('The ECDSA curve and public point do not match.');
  }
  if (cursor !== bytes.length) fail('The public key contains trailing binary data.');
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)),
    base64 = btoa(String.fromCharCode(...hash)).replace(/=+$/, '');
  return {
    type: match[1],
    size,
    comment: match[3] || '',
    publicKey: match[1] + ' ' + match[2],
    fingerprint: 'SHA256:' + base64
  };
}
async function addKey(state, values) {
  const name = String(values.name || values.keyId || '').trim(),
    keyId = String(values.keyId || name.replace(/[^a-zA-Z0-9_-]/g, '_')).trim(),
    username = String(values.username || 'deploy').trim();
  if (!name || name.length > 60 || !/^[a-zA-Z0-9_-]{1,60}$/.test(keyId) || ['authorized_keys', 'known_hosts', 'config', 'environment'].includes(keyId) || !/^[a-z_][a-z0-9_-]{0,31}$/.test(username) || username === 'root') fail('Use a key filename with letters, numbers, _ or -, and a non-root Linux username.');
  const parsed = await parsePublicKey(values.publicKey);
  if (values.isCurrent && !values.isCurrent()) fail('The key form was closed. Open it again to import or create a key.');
  const sameName = state.access.keys.find(key => key.username === username && key.keyId === keyId),
    duplicate = state.access.keys.find(key => key.fingerprint === parsed.fingerprint && !key.revoked);
  const comment = String(values.comment ?? parsed.comment).trim();
  if (comment.length > 120 || /[\u0000-\u001f]/.test(comment)) fail('Use a comment of up to 120 characters without line breaks.');
  if (sameName && values.restorePrivate && values.hasPrivateKey && sameName.fingerprint === parsed.fingerprint) {
    sameName.hasPrivateKey = true;
    sameName.comment = comment;
    sameName.origin = 'Private import';
    authorizeKey(state, sameName.id, values.authorize !== false);
    audit(state, 'ssh.private.export.restored', sameName.keyId, 'Encrypted export in current tab only');
    return sameName;
  }
  if (sameName) fail('This key filename already exists for that Linux user.');
  if (duplicate) fail('This public key is already listed.');
  const key = {
    id: id('key'),
    name,
    keyId,
    username,
    ...parsed,
    comment,
    publicKey: parsed.publicKey,
    origin: values.origin || 'Public import',
    hasPrivateKey: !!values.hasPrivateKey,
    authorizationRequested: values.authorize !== false,
    addedAt: now(),
    revoked: false,
    state: values.authorize === false ? 'Not authorised' : 'Pending agent authorisation'
  };
  state.access.keys.push(key);
  audit(state, 'ssh.key.added', keyId, username + ' · Public key metadata only');
  return key;
}
function authorizeKey(state, keyId, requested = true) {
  const key = state.access.keys.find(key => key.id === keyId);
  if (!key) fail('Key not found.');
  key.revoked = false;
  key.authorizationRequested = requested;
  key.state = requested ? 'Pending agent authorisation' : 'Not authorised';
  audit(state, requested ? 'ssh.authorisation.requested' : 'ssh.authorisation.removed', key.keyId, 'Local plan; server agent not connected');
  return key;
}
function deleteKey(state, keyId) {
  const key = state.access.keys.find(key => key.id === keyId);
  if (!key) fail('Key not found.');
  state.access.keys = state.access.keys.filter(key => key.id !== keyId);
  audit(state, 'ssh.key.deleted', key.keyId, 'Local metadata and transient private export removed');
}
function homeFiles(state, username = 'deploy') {
  if (!/^[a-z_][a-z0-9_-]{0,31}$/.test(username) || username === 'root') fail('Choose a non-root Linux user.');
  const root = '/home/' + username,
    keys = state.access.keys.filter(key => key.username === username),
    entries = [{
      name: '.ssh',
      path: root + '/.ssh',
      kind: 'folder',
      mode: '0700'
    }];
  for (const key of keys) {
    entries.push({
      name: key.keyId + '.pub',
      path: root + '/.ssh/' + key.keyId + '.pub',
      kind: 'public',
      keyId: key.id,
      mode: '0644'
    });
    if (key.hasPrivateKey) entries.push({
      name: key.keyId,
      path: root + '/.ssh/' + key.keyId,
      kind: 'private',
      keyId: key.id,
      mode: '0600'
    });
  }
  entries.push({
    name: 'authorized_keys',
    path: root + '/.ssh/authorized_keys',
    kind: 'authorized',
    mode: '0600',
    count: keys.filter(key => key.authorizationRequested && !key.revoked).length
  });
  return {
    root,
    username,
    entries
  };
}
function revokeKey(state, keyId) {
  const key = state.access.keys.find(key => key.id === keyId);
  if (!key) fail('Public key not found.');
  key.revoked = true;
  key.authorizationRequested = false;
  key.state = 'Revoked in demo';
  audit(state, 'ssh.key.revoked', key.name, 'The real agent must remove the server authorisation.');
}
function session(state, context) {
  const app = context.appId ? state.apps.find(app => app.id === context.appId) : null;
  if (context.appId && !app) fail('Choose an existing application.');
  if (app?.status === 'Stopped') fail('Start the application before opening its container terminal.');
  let path = app ? '/app' : context.path || consoleBindings.PlatformConfig.projectRoot;
  if (!app) {
    const fs = consoleBindings.PortsideFiles,
      store = path.startsWith('/storage') ? state.storageFileManager : state.fileManager;
    path = fs.normalize(path, store.root);
    if (fs.get(store, path)?.kind !== 'folder') fail('Choose an existing workspace folder.');
  }
  const item = {
    id: id('session'),
    appId: app?.id || '',
    path,
    username: app ? 'app' : 'deploy',
    openedAt: now(),
    expiresAt: new Date(Date.now() + 15 * 60000).toISOString(),
    closed: false,
    demo: true
  };
  state.access.sessions.unshift(item);
  audit(state, 'terminal.opened', app?.name || 'Workspace', 'Simulated session · 15-minute lifetime');
  return item;
}
function closeSession(state, sessionId) {
  const item = state.access.sessions.find(item => item.id === sessionId);
  if (!item) fail('Session not found.');
  item.closed = true;
  audit(state, 'terminal.closed', item.id);
}
function emailDomain(state, zoneId) {
  const zone = consoleBindings.PortsideDomains.zoneFor(state, zoneId);
  if (!zone) fail('Choose an existing domain.');
  let entry = state.mail.domains.find(domain => domain.zoneId === zoneId);
  if (!entry) {
    entry = {
      id: id('mail-domain'),
      zoneId,
      hostname: 'mail.' + zone.name,
      dkimSelector: 'mail',
      state: 'Needs server verification',
      ratePerHour: 100
    };
    state.mail.domains.push(entry);
    audit(state, 'email.domain.added', zone.name, 'Domain email plan only');
  }
  return {
    entry,
    zone
  };
}
function createMailbox(state, values) {
  const zone = consoleBindings.PortsideDomains.zoneFor(state, values.zoneId);
  if (!zone) fail('Choose an existing domain.');
  const local = String(values.local || '').trim().toLowerCase(),
    quotaMB = Number(values.quotaMB || 256);
  if (!/^[a-z0-9][a-z0-9._-]{0,63}$/.test(local) || !Number.isInteger(quotaMB) || quotaMB < 32 || quotaMB > 10240) fail('Use a mailbox name with letters/numbers/dots, and a quota of 32–10240 MB.');
  const address = local + '@' + zone.name;
  if (state.mail.mailboxes.some(box => box.zoneId === zone.id && box.local === local)) fail('This mailbox already exists.');
  emailDomain(state, values.zoneId);
  const box = {
    id: id('mailbox'),
    zoneId: zone.id,
    local,
    address,
    quotaMB,
    usedBytes: 0,
    enabled: true,
    credentialPlanned: !!values.credentialPlanned,
    createdAt: now()
  };
  state.mail.mailboxes.push(box);
  audit(state, 'email.mailbox.created', address, 'Demo mailbox · Authentication setup pending');
  return box;
}
function draft(state, values) {
  const box = state.mail.mailboxes.find(box => box.id === values.mailboxId && box.enabled);
  if (!box || !consoleBindings.PortsideDomains.zoneFor(state, box.zoneId)) fail('Choose an active mailbox on an existing domain.');
  const to = String(values.to || '').trim(),
    subject = String(values.subject || '').trim(),
    body = String(values.body || '');
  if (to && !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(to) || /[\r\n]/.test(to + subject) || subject.length > 200 || body.length > 100000) fail('Use one valid recipient and a subject without line breaks.');
  const message = {
    id: id('message'),
    mailboxId: box.id,
    folder: 'drafts',
    from: box.address,
    to,
    subject,
    body,
    createdAt: now(),
    read: true,
    demo: true
  };
  state.mail.messages.unshift(message);
  audit(state, 'email.draft.saved', box.address, 'Draft only · No SMTP request');
  return message;
}
function emailRecords(state, zoneId) {
  const zone = consoleBindings.PortsideDomains.zoneFor(state, zoneId);
  if (!zone) fail('Choose an existing domain.');
  const entry = state.mail.domains.find(domain => domain.zoneId === zoneId) || {
    hostname: 'mail.' + zone.name,
    dkimSelector: 'mail'
  };
  return [{
    type: 'A',
    name: 'mail',
    value: consoleBindings.PortsideDomains.platform.ipv4,
    note: 'Documentation IP; configure your actual mail server.'
  }, {
    type: 'MX',
    name: '@',
    value: `10 ${entry.hostname}`,
    note: 'Incoming mail destination.'
  }, {
    type: 'TXT',
    name: '@',
    value: `v=spf1 ip4:${consoleBindings.PortsideDomains.platform.ipv4} -all`,
    note: 'Review all legitimate senders before publishing SPF.'
  }, {
    type: 'TXT',
    name: entry.dkimSelector + '._domainkey',
    value: '<public DKIM record generated by your mail server>',
    note: 'A real per-domain signing key is generated and retained by the server.'
  }, {
    type: 'TXT',
    name: '_dmarc',
    value: `v=DMARC1; p=none; rua=mailto:dmarc@${zone.name}`,
    note: 'Create a reporting mailbox before using this reporting address; review reports before tightening policy.'
  }];
}
function saveForwarder(state, values, ruleId = '') {
  const box = state.mail.mailboxes.find(box => box.id === values.mailboxId),
    to = String(values.to || '').trim().toLowerCase();
  if (!box || !consoleBindings.PortsideDomains.zoneFor(state, box.zoneId)) fail('Choose a mailbox on an existing domain.');
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(to) || /[\r\n]/.test(to) || to === box.address.toLowerCase()) fail('Choose another valid destination email address.');
  if (state.mail.forwarders.some(rule => rule.mailboxId === box.id && rule.id !== ruleId)) fail('This mailbox already has a forwarding rule. Edit that rule.');
  const routes = new Map(state.mail.forwarders.filter(rule => rule.id !== ruleId && rule.enabled).map(rule => [state.mail.mailboxes.find(box => box.id === rule.mailboxId)?.address.toLowerCase(), rule.to.toLowerCase()]));
  const existing = ruleId ? state.mail.forwarders.find(rule => rule.id === ruleId) : null,
    enabled = values.enabled === undefined ? existing?.enabled ?? true : !!values.enabled;
  if (enabled) routes.set(box.address.toLowerCase(), to);
  let cursor = box.address.toLowerCase();
  const seen = new Set();
  while (routes.has(cursor)) {
    if (seen.has(cursor)) fail('This rule would create a forwarding loop.');
    seen.add(cursor);
    cursor = routes.get(cursor);
  }
  const rule = ruleId ? state.mail.forwarders.find(rule => rule.id === ruleId) : {
    id: id('forwarder'),
    enabled: true
  };
  if (!rule) fail('Forwarder not found.');
  Object.assign(rule, {
    mailboxId: box.id,
    zoneId: box.zoneId,
    to,
    keepCopy: !!values.keepCopy,
    enabled
  });
  if (!ruleId) state.mail.forwarders.push(rule);
  audit(state, 'email.forwarder.planned', box.address, to);
  return rule;
}
function saveSpam(state, values) {
  if (!['spamassassin', 'rspamd'].includes(values.engine) || !['relaxed', 'balanced', 'strict'].includes(values.sensitivity)) fail('Choose a filter engine and sensitivity.');
  const parse = value => [...new Set(String(value || '').split(/[\n,]/).map(value => value.trim().toLowerCase()).filter(Boolean))];
  const allow = parse(values.allow),
    block = parse(values.block);
  for (const value of [...allow, ...block]) {
    if (value.includes('@')) {
      if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(value)) fail('Use valid sender addresses or domains.');
    } else consoleBindings.PortsideDomains.hostname(value);
  }
  if (allow.some(value => block.includes(value))) fail('A sender or domain cannot be both allowed and blocked.');
  state.mail.spam = {
    engine: values.engine,
    enabled: !!values.enabled,
    sensitivity: values.sensitivity,
    quarantine: !!values.quarantine,
    allow,
    block
  };
  audit(state, 'email.spam.policy.planned', values.engine);
  return state.mail.spam;
}
function setup(state, values) {
  const workspace = String(values.workspace || state.workspace.name).trim().slice(0, 50),
    server = String(values.serverName || state.serverName).trim().slice(0, 60);
  if (!workspace || !server) fail('Enter workspace and server names.');
  state.workspace.name = workspace;
  state.serverName = server;
  state.onboarding.ownerName = String(values.ownerName || state.onboarding.ownerName || 'Server admin').trim().slice(0, 60);
  state.onboarding.profile = values.profile === 'email' ? 'email' : 'core';
  state.onboarding.mfaRequired = false;
  state.onboarding.completed = true;
  state.onboarding.agentState = 'Not connected';
  audit(state, 'setup.plan.saved', state.serverName, 'No server enrollment, authentication or installation performed.');
}
const functions = Object.freeze([{
  id: 'apps.create',
  name: 'Deploy an application',
  description: 'Choose GitHub, a ZIP or an existing project folder.'
}, {
  id: 'apps.logs',
  name: 'Review application logs',
  description: 'Open runtime or deployment logs for an application.'
}, {
  id: 'domains.create',
  name: 'Create a domain',
  description: 'Prepare a domain and review it before adding.'
}, {
  id: 'domains.add_subdomain',
  name: 'Create a subdomain',
  description: 'Choose its parent and review the address.'
}, {
  id: 'domains.check',
  name: 'Review DNS setup',
  description: 'Find the nameservers or records this domain needs.'
}, {
  id: 'jobs.create',
  name: 'Create a scheduled task',
  description: 'Build a schedule for a selected application.'
}, {
  id: 'projects.explain',
  name: 'Explain project checks',
  description: 'Understand detected evidence and server verification.'
}, {
  id: 'databases.connect',
  name: 'Connect a database',
  description: 'Review connection details and application bindings.'
}, {
  id: 'email.delivery',
  name: 'Review email delivery',
  description: 'Review domain authentication and mail-server requirements.'
}, {
  id: 'email.forwarders',
  name: 'Manage forwarding',
  description: 'Create or review mailbox forwarding rules.'
}, {
  id: 'email.spam',
  name: 'Configure spam protection',
  description: 'Choose a filter and review sender policies.'
}, {
  id: 'access.keys',
  name: 'Set up an SSH key',
  description: 'Generate or import a key for a Linux user.'
}, {
  id: 'storage.review',
  name: 'Manage protected files',
  description: 'Organise stored files and review token/API access.'
}]);
function planDomain(state, values) {
  const name = consoleBindings.PortsideDomains.hostname(values.name);
  if (state.domainZones.some(zone => zone.name === name)) fail('This domain already exists.');
  return {
    id: id('plan'),
    function: 'domains.create',
    name,
    workspace: state.workspace.name,
    summary: `Add ${name} with no application destination. DNS mode remains a separate setting.`
  };
}
function planSubdomain(state, values) {
  const zone = consoleBindings.PortsideDomains.zoneFor(state, values.zoneId);
  if (!zone) fail('Choose a parent domain.');
  const label = String(values.label || '').trim().toLowerCase();
  if (!label || label.includes('.')) fail('Use one subdomain label, such as api.');
  const name = consoleBindings.PortsideDomains.hostname(label + '.' + zone.name);
  if (state.domains.some(route => route.name === name)) fail('This subdomain already exists.');
  return {
    id: id('plan'),
    function: 'domains.add_subdomain',
    zoneId: zone.id,
    label,
    name,
    workspace: state.workspace.name,
    summary: `Add ${name} without a destination. Connect an application afterwards.`
  };
}
function applyPlan(state, plan) {
  if (!plan || plan.workspace !== state.workspace.name) fail('Recreate this plan for the current workspace.');
  let result;
  if (plan.function === 'domains.create') result = consoleBindings.PortsideDomains.addZone(state, {
    name: plan.name
  });else if (plan.function === 'domains.add_subdomain') {
    const zone = consoleBindings.PortsideDomains.zoneFor(state, plan.zoneId);
    if (!zone || consoleBindings.PortsideDomains.hostname(plan.label + '.' + zone.name) !== plan.name) fail('The parent domain changed. Review this action again.');
    consoleBindings.PortsideDomains.addSubdomain(state, zone.id, plan.label, {
      kind: 'none'
    });
    result = zone;
  } else fail('This function is not allowed.');
  audit(state, 'assistant.function.applied', plan.name, plan.function + ' · User reviewed the proposed change');
  return result;
}
consoleBindings.PlatformOperations = Object.freeze({
  hydrate,
  audit,
  validProductName,
  timezones,
  parseCron,
  nextRuns,
  schedule,
  saveJob,
  parsePublicKey,
  addKey,
  authorizeKey,
  deleteKey,
  homeFiles,
  revokeKey,
  session,
  closeSession,
  emailDomain,
  createMailbox,
  draft,
  emailRecords,
  saveForwarder,
  saveSpam,
  setup,
  functions,
  planDomain,
  planSubdomain,
  applyPlan
});
}
