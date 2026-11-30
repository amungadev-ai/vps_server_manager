
export function initialize(consoleBindings,host={}){
const location=host.location;
const engines = ['MySQL', 'PostgreSQL'];
const definitions = {
  MySQL: [["alter", "Alter", "ALTER"], ["alter_routine", "Alter Routine", "ALTER ROUTINE"], ["create", "Create", "CREATE"], ["create_routine", "Create Routine", "CREATE ROUTINE"], ["create_temp_table", "Create Temp Table", "CREATE TEMPORARY TABLES"], ["create_view", "Create View", "CREATE VIEW"], ["delete", "Delete", "DELETE"], ["drop", "Drop", "DROP"], ["event", "Event", "EVENT"], ["execute", "Execute", "EXECUTE"], ["index", "Index", "INDEX"], ["insert", "Insert", "INSERT"], ["lock_tables", "Lock Tables", "LOCK TABLES"], ["references", "References", "REFERENCES"], ["select", "Select", "SELECT"], ["show_view", "Show View", "SHOW VIEW"], ["trigger", "Trigger", "TRIGGER"], ["update", "Update", "UPDATE"]],
  PostgreSQL: [['select', 'Read rows', 'SELECT on tables'], ['insert', 'Add rows', 'INSERT on tables'], ['update', 'Update rows', 'UPDATE on tables'], ['delete', 'Delete rows', 'DELETE on tables'], ['create', 'Create tables', 'CREATE on schema'], ['sequences', 'Use sequences', 'USAGE on sequences']]
};
const roles = {
  reader: {
    name: 'Read only',
    description: 'View data without changing it.'
  },
  writer: {
    name: 'Read & write',
    description: 'Read, add, update and delete rows.'
  },
  manager: {
    name: 'Manage database',
    description: 'Manage this database and its objects. No server administration.'
  },
  custom: {
    name: 'Custom privileges',
    description: 'Choose individual permissions.'
  }
};
const id = prefix => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
const fail = message => {
  throw new Error(message);
};
const serviceId = engine => engine === 'MySQL' ? 'mysql' : 'postgres';
const userFor = (state, userId) => state.databaseUsers.find(user => user.id === userId);
const databaseFor = (state, databaseId) => state.databases.find(db => db.id === databaseId);
const serviceFor = (state, value) => state.databaseServices.find(service => service.id === (typeof value === 'string' ? value : value.serviceId));
function privileges(engine, role = 'writer', selected = []) {
  if (!roles[role]) fail('Choose a valid database access level.');
  const allowed = definitions[engine]?.map(item => item[0]);
  if (!allowed) fail('Choose MySQL or PostgreSQL.');
  if (role === 'custom') {
    if (selected.some(item => !allowed.includes(item))) fail('A selected privilege is not available for this database engine.');
    return [...new Set(selected)];
  }
  if (role === 'reader') return ['select'];
  if (role === 'writer') return ['select', 'insert', 'update', 'delete', ...(engine === 'PostgreSQL' ? ['sequences'] : [])];
  return allowed;
}
function samplePassword() {
  const bytes = new Uint8Array(12);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) crypto.getRandomValues(bytes);else for (let i = 0; i < bytes.length; i++) bytes[i] = Math.random() * 256;
  return 'demo_' + Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
}
function hydrate(state) {
  state.databaseServices ||= [];
  state.databaseUsers ||= [];
  for (const engine of engines) {
    if (!state.databaseServices.some(service => service.engine === engine)) state.databaseServices.push({
      id: serviceId(engine),
      engine,
      host: engine === 'MySQL' ? 'mysql.internal' : 'postgres.internal',
      port: engine === 'MySQL' ? 3306 : 5432,
      publicHost: 'db.example.com',
      remote: {
        mode: 'private',
        allowedSources: [],
        tls: true
      }
    });
  }
  for (const db of state.databases) {
    db.serviceId ||= serviceId(db.engine);
    db.port ||= db.engine === 'MySQL' ? 3306 : 5432;
    if (db.usersMigrated) continue;
    const user = {
      id: id('dbuser'),
      name: (db.database.replace(/[^a-zA-Z0-9_]/g, '_').slice(0, 24) || 'app') + '_user',
      serviceId: db.serviceId,
      password: 'demo_password',
      grants: []
    };
    const existing = state.databaseUsers.find(item => item.name === user.name && item.serviceId === user.serviceId);
    const account = existing || user;
    if (!existing) state.databaseUsers.push(account);
    if (!account.grants.some(grant => grant.databaseId === db.id)) account.grants.push({
      databaseId: db.id,
      role: 'writer',
      privileges: privileges(db.engine, 'writer')
    });
    db.usersMigrated = true;
  }
}
function createUser(state, values) {
  if (values.engine && !engines.includes(values.engine)) fail('Choose MySQL or PostgreSQL.');
  const service = serviceFor(state, values.serviceId || serviceId(values.engine));
  if (!service) fail('Choose an available database engine.');
  const name = String(values.name || '').trim();
  if (!/^[a-zA-Z_][a-zA-Z0-9_]{0,31}$/.test(name)) fail('Use a username with up to 32 letters, numbers and underscores, starting with a letter or underscore.');
  if (state.databaseUsers.some(user => user.name === name && user.serviceId === service.id)) fail('That username already exists for this database engine.');
  const password = String(values.password || '');
  if (password.length < 12) fail('Use a sample password with at least 12 characters.');
  const user = {
    id: id('dbuser'),
    name,
    serviceId: service.id,
    password,
    grants: []
  };
  state.databaseUsers.push(user);
  return user;
}
function grant(state, userId, databaseId, role = 'writer', selected = []) {
  const user = userFor(state, userId),
    db = databaseFor(state, databaseId);
  if (!user || !db) fail('Choose an existing user and database.');
  if (user.serviceId !== db.serviceId) fail('A user can only be assigned databases on the same database service.');
  const permission = {
    databaseId,
    role,
    privileges: privileges(db.engine, role, selected),
    ownerRole: db.engine === 'PostgreSQL' && role === 'manager'
  };
  if (!permission.privileges.length) fail('Select at least one database permission.');
  const existing = user.grants.findIndex(item => item.databaseId === databaseId);
  if (existing >= 0) user.grants[existing] = permission;else user.grants.push(permission);
  return permission;
}
function revoke(state, userId, databaseId) {
  const user = userFor(state, userId);
  if (!user) fail('That user could not be found.');
  user.grants = user.grants.filter(permission => permission.databaseId !== databaseId);
}
function createDatabase(state, values) {
  const engine = values.engine;
  if (!engines.includes(engine)) fail('Choose MySQL or PostgreSQL.');
  const name = String(values.name || '').trim();
  if (!/^[a-zA-Z_][a-zA-Z0-9_]{0,62}$/.test(name)) fail('Use a database name with up to 63 letters, numbers and underscores.');
  const sid = serviceId(engine);
  if (state.databases.some(db => db.database === name && db.serviceId === sid)) fail('That database already exists on this database service.');
  let user;
  if (values.userId) {
    user = userFor(state, values.userId);
    if (!user || user.serviceId !== sid) fail('Choose a user from the same database engine.');
  } else {
    const username = String(values.username || name.slice(0, 24) + '_user');
    if (!/^[a-zA-Z_][a-zA-Z0-9_]{0,31}$/.test(username) || state.databaseUsers.some(item => item.name === username && item.serviceId === sid)) fail('Choose a unique database username with up to 32 letters, numbers and underscores.');
    if (String(values.password || '').length < 12) fail('Use a sample password with at least 12 characters.');
  }
  const role = values.role || 'writer';
  if (!privileges(engine, role, values.privileges || []).length) fail('Select at least one database permission.');
  if (!user) user = createUser(state, {
    name: values.username || name.slice(0, 24) + '_user',
    password: values.password,
    serviceId: sid
  });
  const db = {
    id: id('db'),
    name,
    database: name,
    engine,
    serviceId: sid,
    port: engine === 'MySQL' ? 3306 : 5432,
    app: '',
    size: '0 MB',
    usersMigrated: true
  };
  state.databases.push(db);
  grant(state, user.id, db.id, role, values.privileges || []);
  return {
    database: db,
    user
  };
}
function allowedSource(value) {
  const text = String(value).trim();
  if (!text || text === '%' || text === '*') fail('Enter a specific IPv4 or IPv6 address, optionally with a CIDR range.');
  const pieces = text.split('/');
  if (pieces.length > 2) fail('Enter one IP address or CIDR range per line.');
  const [address, bits] = pieces;
  let max,
    normalized = address;
  if (address.includes(':')) {
    try {
      normalized = new URL('http://[' + address + ']/').hostname.slice(1, -1);
    } catch {
      fail('Enter a valid IPv6 address.');
    }
    max = 128;
  } else {
    const octets = address.split('.');
    if (octets.length !== 4 || octets.some(part => !/^\d{1,3}$/.test(part) || Number(part) > 255 || part.length > 1 && part.startsWith('0'))) fail('Enter a valid IPv4 address, such as 203.0.113.25.');
    max = 32;
  }
  if (bits !== undefined && (!/^\d+$/.test(bits) || Number(bits) > max || Number(bits) < 1)) fail('Use a specific address or network. Allowing every IP is not supported in this prototype.');
  return normalized + '/' + (bits === undefined ? max : Number(bits));
}
function setRemote(state, sid, values) {
  const service = serviceFor(state, sid);
  if (!service) fail('Database service not found.');
  if (!['private', 'ssh', 'direct'].includes(values.mode)) fail('Choose a valid connection method.');
  const sources = values.mode === 'direct' ? [...new Set(String(values.allowedSources || '').split(/[\n,]+/).map(value => value.trim()).filter(Boolean).map(allowedSource))] : service.remote.allowedSources;
  if (values.mode === 'direct' && !sources.length) fail('Add at least one allowed IP address before enabling direct access.');
  service.remote = {
    mode: values.mode,
    allowedSources: sources,
    tls: true
  };
  return service.remote;
}
function connection(state, databaseId, userId, method = 'internal') {
  if (!['internal', 'ssh', 'direct'].includes(method)) fail('Choose a valid database connection method.');
  const db = databaseFor(state, databaseId),
    user = userFor(state, userId);
  if (!db || !user || !user.grants.some(permission => permission.databaseId === databaseId)) fail('This user does not have access to that database.');
  const service = serviceFor(state, db);
  if (method === 'direct' && service.remote.mode !== 'direct') fail('Configure restricted direct access before using an external endpoint.');
  if (method === 'ssh' && service.remote.mode === 'private') fail('Choose SSH tunnel access in Remote access first.');
  const host = method === 'direct' ? service.publicHost : method === 'ssh' ? '127.0.0.1' : service.host;
  const port = method === 'ssh' ? db.engine === 'MySQL' ? 13306 : 15432 : service.port;
  const protocol = db.engine === 'MySQL' ? 'mysql' : 'postgresql';
  return {
    host,
    port,
    username: user.name,
    password: user.password,
    database: db.database,
    url: `${protocol}://${encodeURIComponent(user.name)}:${encodeURIComponent(user.password)}@${host}:${port}/${encodeURIComponent(db.database)}`,
    tls: method === 'direct',
    ssh: `ssh -N -L ${port}:127.0.0.1:${service.port} deploy@192.0.2.10`,
    method
  };
}
function linkApplication(state, databaseId, userId, appId, variable = 'DATABASE_URL') {
  const app = state.apps.find(item => item.id === appId);
  if (!app) fail('Choose an existing application.');
  if (!/^[_a-zA-Z][_a-zA-Z0-9]*$/.test(variable)) fail('Choose a valid environment variable name.');
  const details = connection(state, databaseId, userId);
  const existing = app.env.find(item => item.key === variable);
  if (existing) existing.value = details.url;else app.env.push({
    key: variable,
    value: details.url
  });
  app.databaseBinding = {
    databaseId,
    userId,
    variable
  };
  databaseFor(state, databaseId).app = app.name;
}
function resetPassword(state, userId, password) {
  const user = userFor(state, userId);
  if (!user) fail('User not found.');
  if (String(password).length < 12) fail('Use a sample password with at least 12 characters.');
  user.password = password;
  for (const app of state.apps) {
    const binding = app.databaseBinding;
    if (binding?.userId === userId && user.grants.some(permission => permission.databaseId === binding.databaseId)) {
      const entry = app.env.find(item => item.key === binding.variable);
      if (entry) entry.value = connection(state, binding.databaseId, userId).url;
    }
  }
}
consoleBindings.PortsideDatabases = Object.freeze({
  engines,
  definitions,
  roles,
  hydrate,
  serviceId,
  serviceFor,
  userFor,
  databaseFor,
  privileges,
  samplePassword,
  createUser,
  createDatabase,
  grant,
  revoke,
  allowedSource,
  setRemote,
  connection,
  linkApplication,
  resetPassword
});
}
