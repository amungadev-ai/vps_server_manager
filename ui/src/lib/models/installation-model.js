
export function initialize(consoleBindings,host={}){
const location=host.location;
const fail = message => {
    throw new Error(message);
  },
  now = () => Date.now(),
  text = new TextEncoder();
const digest = async value => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', text.encode(value)))).map(byte => byte.toString(16).padStart(2, '0')).join('');
function hydrate(state) {
  state.installation ||= {
    serverIP: consoleBindings.PlatformConfig.setupServerIP || '192.0.2.10',
    addressMode: 'ip',
    requestedDomain: '',
    domainState: 'Not configured',
    certificateState: 'Not verified'
  };
  state.onboarding.mfaRequired = false;
  state.onboarding.mfaState ||= 'Not configured';
}
function parseFragment(hash) {
  const value = String(hash || '');
  let encoded = '';
  if (/^#claim(?:=|\/|$)/.test(value)) encoded = value.replace(/^#claim(?:=|\/)?/, '');else if (/^#[A-Za-z0-9._~-]{32,2048}$/.test(value)) encoded = value.slice(1);else return {
    recognized: false
  };
  try {
    const token = decodeURIComponent(encoded);
    return {
      recognized: true,
      token: /^[A-Za-z0-9._~-]{32,2048}$/.test(token) ? token : '',
      invalid: !/^[A-Za-z0-9._~-]{32,2048}$/.test(token)
    };
  } catch {
    return {
      recognized: true,
      token: '',
      invalid: true
    };
  }
}
function urlForIP(ip) {
  return 'https://' + (ip.includes(':') ? '[' + ip + ']' : ip);
}
async function issueDemo(state, clock = now) {
  hydrate(state);
  const bytes = crypto.getRandomValues(new Uint8Array(32)),
    token = 'demo_' + btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  state.installation.claimDemo = {
    id: crypto.randomUUID(),
    digest: await digest(token),
    expiresAt: new Date(clock() + 15 * 60000).toISOString(),
    usedAt: null
  };
  state.onboarding.completed = false;
  state.onboarding.adminPlanned = false;
  return token;
}
async function redeemDemo(state, token, clock = now) {
  if (!/^demo_[A-Za-z0-9_-]{43}$/.test(token)) fail('This link needs the VPS setup service. Use the installation preview to try a demo claim.');
  const record = state.installation?.claimDemo;
  if (!record) fail('This demo claim belongs to another browser or has been replaced. Generate a new preview link.');
  if (record.usedAt) fail('This claim link has already been used. Generate a new link from the installer.');
  if (!Number.isFinite(new Date(record.expiresAt).getTime()) || new Date(record.expiresAt).getTime() <= clock()) fail('This claim link has expired. Generate a new link from the installer.');
  const fingerprint = await digest(token);
  if (state.installation.claimDemo !== record || record.usedAt || new Date(record.expiresAt).getTime() <= clock()) fail('This claim is no longer available. Generate a new preview link.');
  if (fingerprint !== record.digest) fail('This claim link is invalid. Generate a new link from the installer.');
  record.usedAt = new Date(clock()).toISOString();
  return {
    id: record.id,
    demo: true,
    expiresAt: clock() + 30 * 60000,
    ownerPlanned: false,
    finished: false
  };
}
function checkGrant(state, grant, clock = now) {
  if (!grant?.demo || grant.finished || !Number.isFinite(grant.expiresAt) || grant.expiresAt <= clock() || state.installation.claimDemo?.id !== grant.id || !state.installation.claimDemo.usedAt) fail('The setup session has ended. Generate a new claim link.');
}
function ownerDetails(values) {
  const ownerName = String(values.ownerName || '').trim(),
    email = String(values.email || '').trim().toLowerCase();
  if (!ownerName || ownerName.length > 60 || /[\u0000-\u001f]/.test(ownerName)) fail('Enter your name using up to 60 characters.');
  if (email.length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) || /[\r\n]/.test(email)) fail('Enter a valid administrator email address.');
  consoleBindings.PlatformCredentials.validatePassword(values.password);
  if (values.password !== values.confirmPassword) fail('The passwords do not match.');
  return {
    ownerName,
    email
  };
}
function saveOwner(state, values, grant, clock = now) {
  checkGrant(state, grant, clock);
  if (grant.ownerPlanned) fail('The administrator step is already complete. Continue to the dashboard address.');
  const details = ownerDetails(values);
  state.onboarding.ownerName = details.ownerName;
  state.onboarding.ownerEmail = details.email;
  state.onboarding.adminPlanned = true;
  state.onboarding.mfaRequired = false;
  grant.ownerPlanned = true;
  consoleBindings.PlatformOperations.audit(state, 'setup.admin.previewed', details.ownerName, 'Account details only; no password retained or login created');
  return details;
}
function addressDetails(state, values) {
  const mode = String(values.addressMode || '');
  if (!['ip', 'domain'].includes(mode)) fail('Choose the server IP or a custom dashboard domain.');
  const domain = mode === 'domain' ? consoleBindings.PortsideDomains.hostname(values.domain) : '';
  if (domain && /^\d+(?:\.\d+){3}$/.test(domain)) fail('Enter a domain name, or choose the server IP option.');
  if (domain && state.domains.some(address => address.name === domain && address.destination?.kind !== 'none')) fail('This address already serves an application. Choose a separate dashboard domain.');
  return {
    addressMode: mode,
    requestedDomain: domain,
    domainState: domain ? 'Pending DNS & HTTPS' : 'Not configured',
    activeURL: urlForIP(state.installation.serverIP)
  };
}
function saveAddress(state, values, {
  grant,
  finish = false,
  clock = now
} = {}) {
  if (finish) {
    checkGrant(state, grant, clock);
    if (!grant.ownerPlanned) fail('Create the administrator account preview first.');
  }
  const details = addressDetails(state, values);
  Object.assign(state.installation, details);
  consoleBindings.PlatformOperations.audit(state, 'setup.address.planned', details.requestedDomain || state.installation.serverIP, 'Current origin is unchanged; verification requires the server');
  if (finish) {
    grant.finished = true;
    state.onboarding.completed = true;
    state.onboarding.setupVersion = 2;
    state.onboarding.agentState = 'Not connected';
    state.onboarding.mfaRequired = false;
    consoleBindings.PlatformOperations.audit(state, 'setup.preview.completed', state.serverName, 'No VPS installation or real authentication performed');
  }
  return details;
}
consoleBindings.PlatformInstallation = Object.freeze({
  hydrate,
  parseFragment,
  urlForIP,
  issueDemo,
  redeemDemo,
  checkGrant,
  ownerDetails,
  saveOwner,
  addressDetails,
  saveAddress
});
}
