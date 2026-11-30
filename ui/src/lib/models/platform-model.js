
export function initialize(consoleBindings,host={}){
const location=host.location;
const fail = message => {
  throw new Error(message);
};
const id = prefix => prefix + '-' + crypto.randomUUID();
const apiScopes = ['apps:read', 'logs:read', 'deployments:write'];
const webhookEvents = ['deployment.succeeded', 'deployment.failed', 'application.stopped', 'certificate.expiring'];
const appFor = (state, appId) => state.apps.find(app => app.id === appId);
function hydrate(state) {
  state.workspace ||= {};
  state.workspace.name ||= 'My workspace';
  state.workspace.apiTokens ||= [];
  state.workspace.webhook ||= {
    enabled: false,
    url: '',
    events: ['deployment.failed']
  };
  state.preferences ||= {};
  state.preferences.sidebarCollapsed ??= false;
  for (const app of state.apps) {
    const port = Number(app.env?.find(item => item.key === 'PORT')?.value);
    app.runtimePolicy ||= {
      port: Number.isInteger(port) && port > 0 && port <= 65535 ? port : 3000,
      healthPath: '/',
      memoryMB: 256,
      restartOnFailure: true
    };
  }
  for (const item of [...(state.deployments || []), ...(state.jobs || [])]) item.appId ||= state.apps.find(app => app.name === item.app)?.id || '';
}
function renameApplication(state, appId, value) {
  const app = appFor(state, appId);
  if (!app) fail('Application not found.');
  const name = String(value || '').trim();
  if (!/^[a-zA-Z0-9][a-zA-Z0-9-]{0,62}$/.test(name)) fail('Use up to 63 letters, numbers and hyphens.');
  if (state.apps.some(other => other.id !== appId && other.name.toLowerCase() === name.toLowerCase())) fail('An application already uses that name.');
  const old = app.name;
  app.name = name;
  for (const deployment of state.deployments || []) if (deployment.appId === appId || deployment.app === old) {
    deployment.appId = appId;
    deployment.app = name;
  }
  for (const job of state.jobs || []) if (job.appId === appId || job.app === old) {
    job.appId = appId;
    job.app = name;
  }
  for (const db of state.databases || []) if (db.app === old) db.app = name;
  consoleBindings.PortsideDomains.sync(state);
  return app;
}
function saveGitSource(state, appId, values) {
  const app = appFor(state, appId);
  if (!app || app.source !== 'github') fail('This application does not use GitHub.');
  const repo = String(values.repo || '').trim(),
    branch = String(values.branch || '').trim();
  if (!/^[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+$/.test(repo)) fail('Use a repository name such as my-workspace/portfolio.');
  if (!/^[a-zA-Z0-9][a-zA-Z0-9_.\/-]*$/.test(branch) || branch.includes('..') || branch.includes('//') || /[/.]$/.test(branch) || branch.split('/').some(part => part.endsWith('.lock'))) fail('Use a branch name with letters, numbers, hyphens, underscores, dots or slashes.');
  Object.assign(app, {
    repo,
    branch,
    autoDeploy: !!values.autoDeploy
  });
  return app;
}
function saveRuntimePolicy(state, appId, values) {
  const app = appFor(state, appId);
  if (!app) fail('Application not found.');
  const port = Number(values.port),
    memoryMB = Number(values.memoryMB),
    healthPath = String(values.healthPath || '').trim();
  if (!Number.isInteger(port) || port < 1 || port > 65535) fail('Use a port between 1 and 65535.');
  if (!Number.isInteger(memoryMB) || memoryMB < 64 || memoryMB > 1024) fail('Use a demo memory limit between 64 and 1024 MB.');
  if (!/^\/(?!\/)[^\s]*$/.test(healthPath) || healthPath.length > 200) fail('Use a relative health-check path such as / or /api/health.');
  const variable = app.env.find(item => item.key === 'PORT');
  if (app.databaseBinding?.variable === 'PORT') fail('PORT is linked to a database. Choose another database variable before changing this setting.');
  app.runtimePolicy = {
    port,
    memoryMB,
    healthPath,
    restartOnFailure: !!values.restartOnFailure
  };
  if (variable) variable.value = String(port);else app.env.push({
    key: 'PORT',
    value: String(port)
  });
  return app;
}
function deleteApplication(state, appId, confirmation) {
  const app = appFor(state, appId);
  if (!app) fail('Application not found.');
  if (confirmation !== app.name) fail('Type the application name exactly to confirm deletion.');
  if (['Building', 'Starting', 'Stopping', 'Restarting'].includes(app.status)) fail('Wait for the current application operation to finish.');
  const custom = state.domains.filter(route => route.destination?.kind === 'application' && route.destination.appId === appId && !route.automatic);
  for (const route of custom) consoleBindings.PortsideDomains.assign(state, route.id, {
    kind: 'none'
  });
  state.domains = state.domains.filter(route => !(route.automatic && route.destination?.appId === appId));
  const paused = (state.jobs || []).filter(job => job.appId === appId || job.app === app.name);
  for (const job of paused) {
    job.enabled = false;
    job.app = '';
    job.appId = '';
  }
  const history = (state.deployments || []).filter(deployment => deployment.appId === appId || deployment.app === app.name);
  state.deployments = (state.deployments || []).filter(deployment => !history.includes(deployment));
  state.apps = state.apps.filter(item => item.id !== appId);
  for (const db of state.databases || []) if (db.app === app.name) db.app = state.apps.find(other => other.databaseBinding?.databaseId === db.id)?.name || '';
  consoleBindings.PortsideDomains.sync(state);
  return {
    app,
    detached: custom.length,
    pausedJobs: paused.length,
    deployments: history.length
  };
}
function saveWorkspace(state, values) {
  const name = String(values.name || '').trim();
  if (!name || name.length > 50) fail('Use a workspace name from 1 to 50 characters.');
  state.workspace.name = name;
  return state.workspace;
}
function createAPIToken(state, values) {
  const name = String(values.name || '').trim(),
    days = Number(values.days),
    scopes = [...new Set(values.scopes || [])];
  if (!name || name.length > 60) fail('Enter a token name up to 60 characters.');
  if (![7, 30, 90].includes(days)) fail('Choose a 7, 30 or 90 day expiry.');
  if (!scopes.length || scopes.some(scope => !apiScopes.includes(scope))) fail('Choose at least one available permission.');
  const secret = 'demo_ps_' + crypto.randomUUID().replaceAll('-', ''),
    token = {
      id: id('api-token'),
      name,
      scopes,
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + days * 86400000).toISOString(),
      suffix: secret.slice(-6),
      revoked: false
    };
  state.workspace.apiTokens.unshift(token);
  return {
    token,
    secret
  };
}
function revokeAPIToken(state, tokenId) {
  const token = state.workspace.apiTokens.find(item => item.id === tokenId);
  if (!token) fail('Token not found.');
  token.revoked = true;
  return token;
}
function saveWebhook(state, values) {
  const enabled = !!values.enabled,
    text = String(values.url || '').trim(),
    events = [...new Set(values.events || [])];
  let url = '';
  if (text) {
    let parsed;
    try {
      parsed = new URL(text);
    } catch {
      fail('Enter a full HTTP or HTTPS webhook URL.');
    }
    if (!['http:', 'https:'].includes(parsed.protocol) || parsed.username || parsed.password) fail('Use an HTTP or HTTPS URL without embedded credentials.');
    url = parsed.href;
  }
  if (events.some(event => !webhookEvents.includes(event))) fail('Choose an available event.');
  if (enabled && (!url || !events.length)) fail('Provide a URL and select at least one event before enabling webhooks.');
  state.workspace.webhook = {
    enabled,
    url,
    events
  };
  return state.workspace.webhook;
}
consoleBindings.PortsidePlatform = Object.freeze({
  hydrate,
  appFor,
  renameApplication,
  saveGitSource,
  saveRuntimePolicy,
  deleteApplication,
  saveWorkspace,
  apiScopes,
  createAPIToken,
  revokeAPIToken,
  webhookEvents,
  saveWebhook
});
}
