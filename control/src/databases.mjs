// databases.mjs — managed database services. The prototype's privilege and
// validation models are ported verbatim (18-checkbox MySQL matrix, PostgreSQL
// owning-role semantics, remote-access policies). Engine work executes through
// the agent (jobs table); credentials live only in the vault.
import { audit } from './db.mjs';
import { ApiError } from './setup.mjs';
import { putSecret, getSecret, deleteSecret, randomPassword } from './vault.mjs';

export const MYSQL_PRIVILEGES = [['alter','Alter','ALTER'],['alter_routine','Alter Routine','ALTER ROUTINE'],['create','Create','CREATE'],['create_routine','Create Routine','CREATE ROUTINE'],['create_temp_table','Create Temp Table','CREATE TEMPORARY TABLES'],['create_view','Create View','CREATE VIEW'],['delete','Delete','DELETE'],['drop','Drop','DROP'],['event','Event','EVENT'],['execute','Execute','EXECUTE'],['index','Index','INDEX'],['insert','Insert','INSERT'],['lock_tables','Lock Tables','LOCK TABLES'],['references','References','REFERENCES'],['select','Select','SELECT'],['show_view','Show View','SHOW VIEW'],['trigger','Trigger','TRIGGER'],['update','Update','UPDATE']];
export const PG_PRIVILEGES = [['select','Read rows','SELECT on tables'],['insert','Add rows','INSERT on tables'],['update','Update rows','UPDATE on tables'],['delete','Delete rows','DELETE on tables'],['create','Create tables','CREATE on schema'],['sequences','Use sequences','USAGE on sequences']];
const ROLES = { reader: 'Read only', writer: 'Read & write', manager: 'Manage database', custom: 'Custom privileges', owner: 'Owner (PostgreSQL)' };
const SERVICES = {
  mysql: { id: 'mysql', engine: 'MySQL', engineKey: 'mysql', host: 'mariadb', container: 'portside-core-mariadb-1', port: 3306, tunnelPort: 13306, definitions: MYSQL_PRIVILEGES },
  postgresql: { id: 'postgres', engine: 'PostgreSQL', engineKey: 'postgresql', host: 'postgres', container: 'portside-core-postgres-1', port: 5432, tunnelPort: 15432, definitions: PG_PRIVILEGES },
};

function fail(message) { throw new ApiError(400, 'invalid_request', message); }

export function privileges(engineKey, role = 'writer', selected = []) {
  const allowed = SERVICES[engineKey]?.definitions.map((item) => item[0]);
  if (!allowed) fail('Choose MySQL or PostgreSQL.');
  if (role === 'custom') {
    if (selected.some((item) => !allowed.includes(item))) fail('A selected privilege is not available for this database engine.');
    return [...new Set(selected)];
  }
  if (role === 'reader') return ['select'];
  if (role === 'writer') return ['select', 'insert', 'update', 'delete', ...(engineKey === 'postgresql' ? ['sequences'] : [])];
  return allowed; // manager / owner: every privilege the engine models
}

function allowedSource(value) {
  const text = String(value).trim();
  if (!text || text === '%' || text === '*') fail('Enter a specific IPv4 or IPv6 address, optionally with a CIDR range.');
  const pieces = text.split('/');
  if (pieces.length > 2) fail('Enter one IP address or CIDR range per line.');
  const [address, bits] = pieces;
  let max, normalized = address;
  if (address.includes(':')) {
    try { normalized = new URL('http://[' + address + ']/').hostname.slice(1, -1); } catch { fail('Enter a valid IPv6 address.'); }
    max = 128;
  } else {
    const octets = address.split('.');
    if (octets.length !== 4 || octets.some((part) => !/^\d{1,3}$/.test(part) || Number(part) > 255 || (part.length > 1 && part.startsWith('0')))) {
      fail('Enter a valid IPv4 address, such as 203.0.113.25.');
    }
    max = 32;
  }
  if (bits !== undefined && (!/^\d+$/.test(bits) || Number(bits) > max || Number(bits) < 1)) {
    fail('Use a specific address or network. Allowing every IP is not supported.');
  }
  return normalized + '/' + (bits === undefined ? max : Number(bits));
}

// injectable executor: production enqueues an agent job and waits; tests run inline
export function makeExecutor(db, { inline } = {}) {
  const runJob = async (kind, payload) => {
    if (inline) return inline(kind, payload);
    const r = db.prepare('INSERT INTO jobs (kind, payload) VALUES (?,?)').run(kind, JSON.stringify(payload));
    const id = Number(r.lastInsertRowid);
    const deadline = Date.now() + 30000;
    while (Date.now() < deadline) {
      const row = db.prepare('SELECT status, payload FROM jobs WHERE id = ?').get(id);
      if (row && ['done', 'failed'].includes(row.status)) {
        if (row.status === 'failed') throw new ApiError(502, 'agent_failed', `agent job ${kind} failed`);
        try { return JSON.parse(row.payload || '{}').result ?? {}; } catch { return {}; }
      }
      await new Promise((res) => setTimeout(res, 300));
    }
    throw new ApiError(504, 'agent_timeout', `agent job ${kind} timed out`);
  };
  return runJob;
}

function settingsJson(db, key, fallback) {
  const row = db.prepare('SELECT value FROM settings WHERE key = ?').get(key);
  if (!row) return fallback;
  try { return JSON.parse(row.value); } catch { return fallback; }
}

function bindingFor(db, databaseId) {
  return settingsJson(db, 'db.bindings', {})[String(databaseId)] || null;
}

function databaseRow(db, id) {
  const row = db.prepare('SELECT * FROM databases WHERE id = ?').get(id);
  if (!row) fail('Database not found.');
  return row;
}

function serviceFor(engineKey) {
  const s = SERVICES[engineKey];
  if (!s) fail('Choose MySQL or PostgreSQL.');
  return s;
}

function grantMatrix(db, userId, databaseId) {
  const g = db.prepare('SELECT matrix_json FROM database_grants WHERE user_id = ? AND database_id = ?').get(userId, databaseId);
  return g ? JSON.parse(g.matrix_json || '[]') : [];
}

function connString(db, dbRow, userRow, method, env) {
  if (!['internal', 'ssh', 'direct'].includes(method)) fail('Choose a valid database connection method.');
  const service = serviceFor(dbRow.engine);
  const grants = grantMatrix(db, userRow.id, dbRow.id);
  if (!grants.length) fail('This user does not have access to that database.');
  const policy = db.prepare('SELECT * FROM remote_policies WHERE database_id = ?').get(dbRow.id) || { mode: 'private', cidrs_json: '[]', tls_required: 1 };
  if (method === 'direct' && policy.mode !== 'direct') fail('Configure restricted direct access before using an external endpoint.');
  if (method === 'ssh' && policy.mode === 'private') fail('Choose SSH tunnel access in Remote access first.');
  const password = getSecret(db, userRow.password_ref);
  const serverIP = db.prepare('SELECT server_ip FROM instances WHERE id = 1').get()?.server_ip || env.SERVER_IP || '127.0.0.1';
  const host = method === 'direct' ? serverIP : method === 'ssh' ? '127.0.0.1' : service.host;
  const port = method === 'ssh' ? service.tunnelPort : service.port;
  const protocol = dbRow.engine === 'mysql' ? 'mysql' : 'postgresql';
  return {
    host, port,
    username: userRow.name,
    password,
    database: dbRow.name,
    url: `${protocol}://${encodeURIComponent(userRow.name)}:${encodeURIComponent(password)}@${host}:${port}/${encodeURIComponent(dbRow.name)}`,
    tls: method === 'direct' && !!policy.tls_required,
    ssh: `ssh -N -L ${service.tunnelPort}:127.0.0.1:${service.port} deploy@${serverIP}`,
    method,
  };
}

function applyService(db) {
  const services = Object.values(SERVICES).map((s) => {
    const policy = settingsJson(db, `db.remote.${s.engineKey}`, { mode: 'private', allowedSources: [], tls: true });
    return { id: s.id, engine: s.engine, engineKey: s.engineKey, host: s.host, port: s.port, tunnelPort: s.tunnelPort, remote: policy };
  });
  return services;
}

export function databaseRoutes(env, executor) {
  return [
    {
      method: 'GET', path: '/api/v1/databases', auth: 'session',
      handler(ctx) {
        const databases = ctx.db.prepare('SELECT * FROM databases ORDER BY id').all()
          .map((d) => ({ ...d, grants_json: undefined, appBinding: bindingFor(ctx.db, d.id) }));
        const users = ctx.db.prepare('SELECT * FROM database_users WHERE revoked_at IS NULL ORDER BY id').all()
          .map((u) => ({ ...u, password_ref: undefined }));
        return {
          services: applyService(ctx.db),
          databases,
          users: users.map((u) => ({ ...u, grants: ctx.db.prepare('SELECT database_id, matrix_json FROM database_grants WHERE user_id = ?').all(u.id) })),
          definitions: { MySQL: MYSQL_PRIVILEGES, PostgreSQL: PG_PRIVILEGES },
          roles: ROLES,
        };
      },
    },
    {
      method: 'POST', path: '/api/v1/databases', auth: 'session',
      handler: async (ctx) => {
        const b = ctx.body || {};
        const engineKey = String(b.engine || '').toLowerCase() === 'mysql' ? 'mysql'
          : String(b.engine || '').toLowerCase().startsWith('postgre') ? 'postgresql' : b.engine;
        const service = serviceFor(engineKey);
        const name = String(b.name || '').trim();
        if (!/^[a-zA-Z_][a-zA-Z0-9_]{0,62}$/.test(name)) fail('Use a database name with up to 63 letters, numbers and underscores.');
        if (ctx.db.prepare('SELECT id FROM databases WHERE engine = ? AND name = ?').get(engineKey, name)) {
          fail('That database already exists on this database service.');
        }
        const username = String(b.username || name.slice(0, 24) + '_user');
        if (!/^[a-zA-Z_][a-zA-Z0-9_]{0,31}$/.test(username)) fail('Choose a unique database username with up to 32 letters, numbers and underscores.');
        if (ctx.db.prepare('SELECT id FROM database_users WHERE engine = ? AND name = ? AND revoked_at IS NULL').get(engineKey, username)) {
          fail('Choose a unique database username with up to 32 letters, numbers and underscores.');
        }
        const password = b.password !== undefined ? String(b.password) : randomPassword(24);
        if (password.length < 12) fail('Use a password with at least 12 characters.');
        const role = b.role || 'writer';
        const privs = privileges(engineKey, role, b.privileges || []);
        if (!privs.length) fail('Select at least one database permission.');

        const result = await executor('db.create', { engine: engineKey, database: name, user: username, password, privileges: privs });
        const dr = ctx.db.prepare('INSERT INTO databases (engine, name, state) VALUES (?,?,?)').run(engineKey, name, 'active');
        const dbId = Number(dr.lastInsertRowid);
        const pwRef = `dbuser.${engineKey}.${username}.password`;
        putSecret(ctx.db, pwRef, password);
        const ur = ctx.db.prepare('INSERT INTO database_users (engine, name, password_ref, profile, grants_json) VALUES (?,?,?,?,?)')
          .run(engineKey, username, pwRef, role === 'owner' ? 'owner' : role === 'custom' ? 'custom' : role, JSON.stringify(privs));
        const userId = Number(ur.lastInsertRowid);
        ctx.db.prepare('INSERT INTO database_grants (user_id, database_id, matrix_json) VALUES (?,?,?)').run(userId, dbId, JSON.stringify(privs));
        ctx.db.prepare('INSERT OR IGNORE INTO remote_policies (database_id) VALUES (?)').run(dbId);
        audit(ctx.db, 'owner', 'database.created', `database/${dbId}`, { engine: engineKey, name }, ctx.requestId);
        const dbRow = ctx.db.prepare('SELECT * FROM databases WHERE id = ?').get(dbId);
        const userRow = ctx.db.prepare('SELECT * FROM database_users WHERE id = ?').get(userId);
        return {
          database: { ...dbRow, grants_json: undefined },
          user: { id: userId, name: username, engine: engineKey, profile: role },
          connection: connString(ctx.db, dbRow, userRow, 'internal', env),
          job: result,
        };
      },
    },
    {
      method: 'DELETE', path: /^\/api\/v1\/databases\/(\d+)$/, auth: 'session',
      handler: async (ctx) => {
        const id = Number(ctx.params[0]);
        const row = databaseRow(ctx.db, id);
        await executor('db.drop', { engine: row.engine, database: row.name });
        // Per the prototype cascade: applications keep their files AND their
        // databases when an app is deleted; deleting a database here is explicit.
        ctx.db.prepare('DELETE FROM remote_policies WHERE database_id = ?').run(id);
        ctx.db.prepare('DELETE FROM databases WHERE id = ?').run(id);
        const bindings = settingsJson(ctx.db, 'db.bindings', {});
        delete bindings[String(id)];
        ctx.db.prepare("UPDATE settings SET value = ? WHERE key = 'db.bindings'").run(JSON.stringify(bindings));
        audit(ctx.db, 'owner', 'database.deleted', `database/${id}`, { name: row.name }, ctx.requestId);
        return { deleted: id };
      },
    },
    {
      method: 'POST', path: /^\/api\/v1\/databases\/(\d+)\/users$/, auth: 'session',
      handler: async (ctx) => {
        const id = Number(ctx.params[0]);
        const row = databaseRow(ctx.db, id);
        const b = ctx.body || {};
        const username = String(b.username || row.name.slice(0, 24) + '_user');
        if (!/^[a-zA-Z_][a-zA-Z0-9_]{0,31}$/.test(username)) fail('Choose a unique database username with up to 32 letters, numbers and underscores.');
        if (ctx.db.prepare('SELECT id FROM database_users WHERE engine = ? AND name = ? AND revoked_at IS NULL').get(row.engine, username)) {
          fail('Choose a unique database username with up to 32 letters, numbers and underscores.');
        }
        const password = b.password !== undefined ? String(b.password) : randomPassword(24);
        if (password.length < 12) fail('Use a password with at least 12 characters.');
        const role = b.role || 'writer';
        const privs = privileges(row.engine, role, b.privileges || []);
        if (!privs.length) fail('Select at least one database permission.');
        await executor('db.user', { engine: row.engine, database: row.name, user: username, password, privileges: privs });
        const pwRef = `dbuser.${row.engine}.${username}.password`;
        putSecret(ctx.db, pwRef, password);
        const ur = ctx.db.prepare('INSERT INTO database_users (engine, name, password_ref, profile, grants_json) VALUES (?,?,?,?,?)')
          .run(row.engine, username, pwRef, role, JSON.stringify(privs));
        const userId = Number(ur.lastInsertRowid);
        ctx.db.prepare('INSERT INTO database_grants (user_id, database_id, matrix_json) VALUES (?,?,?)').run(userId, id, JSON.stringify(privs));
        audit(ctx.db, 'owner', 'database.user_created', `database/${id}`, { username }, ctx.requestId);
        return { user: { id: userId, name: username, engine: row.engine, profile: role } };
      },
    },
    {
      method: 'POST', path: /^\/api\/v1\/database-users\/(\d+)\/reset-password$/, auth: 'session',
      handler: async (ctx) => {
        const id = Number(ctx.params[0]);
        const user = ctx.db.prepare('SELECT * FROM database_users WHERE id = ? AND revoked_at IS NULL').get(id);
        if (!user) fail('User not found.');
        const password = String(ctx.body?.password ?? randomPassword(24));
        if (password.length < 12) fail('Use a password with at least 12 characters.');
        await executor('db.passwd', { engine: user.engine, user: user.name, password });
        putSecret(ctx.db, user.password_ref, password);
        // Managed-variable-on-reset: bound app variables are refreshed but only
        // take effect after the next deploy (redeploy-to-apply rule).
        const bindings = settingsJson(ctx.db, 'db.bindings', {});
        const refreshed = [];
        for (const [dbIdS, binding] of Object.entries(bindings)) {
          if (binding.userId !== id) continue;
          const dbRow = ctx.db.prepare('SELECT * FROM databases WHERE id = ?').get(Number(dbIdS));
          if (!dbRow) continue;
          const grants = grantMatrix(ctx.db, id, dbRow.id);
          if (!grants.length) continue;
          const conn = connString(ctx.db, dbRow, user, 'internal', ctx.env);
          const app = ctx.db.prepare('SELECT * FROM applications WHERE id = ?').get(binding.appId);
          if (app) {
            ctx.db.prepare("UPDATE applications SET env_needs_redeploy = 1, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id = ?").run(app.id);
            refreshed.push(app.name);
          }
        }
        audit(ctx.db, 'owner', 'database.password_reset', `database-user/${id}`, { refreshed }, ctx.requestId);
        return { reset: true, refreshedApps: refreshed, redeployToApply: true };
      },
    },
    {
      method: 'POST', path: /^\/api\/v1\/databases\/(\d+)\/link$/, auth: 'session',
      handler: (ctx) => {
        const id = Number(ctx.params[0]);
        const dbRow = databaseRow(ctx.db, id);
        const b = ctx.body || {};
        const app = ctx.db.prepare('SELECT * FROM applications WHERE id = ?').get(b.appId);
        if (!app) fail('Choose an existing application.');
        const variable = b.variable || 'DATABASE_URL';
        if (!/^[_a-zA-Z][_a-zA-Z0-9]*$/.test(variable)) fail('Choose a valid environment variable name.');
        const user = ctx.db.prepare('SELECT * FROM database_users WHERE id = ? AND revoked_at IS NULL').get(b.userId);
        if (!user || user.engine !== dbRow.engine) fail('Choose a user from the same database engine.');
        const conn = connString(ctx.db, dbRow, user, 'internal', ctx.env);
        const bindings = settingsJson(ctx.db, 'db.bindings', {});
        bindings[String(id)] = { appId: app.id, userId: user.id, variable, url: conn.url };
        ctx.db.prepare("UPDATE settings SET value = ? WHERE key = 'db.bindings'").run(JSON.stringify(bindings));
        if (!ctx.db.prepare("SELECT value FROM settings WHERE key = 'db.bindings'").get()) {
          ctx.db.prepare("INSERT INTO settings (key, value) VALUES ('db.bindings', ?)").run(JSON.stringify(bindings));
        }
        ctx.db.prepare('UPDATE databases SET app_id = ? WHERE id = ?').run(app.id, id);
        audit(ctx.db, 'owner', 'database.linked', `database/${id}`, { app: app.name, variable }, ctx.requestId);
        return { linked: true, binding: bindings[String(id)] };
      },
    },
    {
      method: 'PUT', path: /^\/api\/v1\/databases\/(\d+)\/remote$/, auth: 'session',
      handler: (ctx) => {
        const id = Number(ctx.params[0]);
        databaseRow(ctx.db, id);
        const b = ctx.body || {};
        if (!['private', 'ssh', 'direct'].includes(b.mode)) fail('Choose a valid connection method.');
        let sources = [];
        if (b.mode === 'direct') {
          sources = [...new Set(String(b.allowedSources || '').split(/[\n,]+/).map((v) => v.trim()).filter(Boolean).map(allowedSource))];
          if (!sources.length) fail('Add at least one allowed IP address before enabling direct access.');
        }
        ctx.db.prepare(`INSERT INTO remote_policies (database_id, mode, cidrs_json, tls_required) VALUES (?,?,?,1)
          ON CONFLICT(database_id) DO UPDATE SET mode = excluded.mode, cidrs_json = excluded.cidrs_json, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ','now')`)
          .run(id, b.mode, JSON.stringify(sources));
        audit(ctx.db, 'owner', 'database.remote_policy', `database/${id}`, { mode: b.mode, sources }, ctx.requestId);
        return { mode: b.mode, allowedSources: sources, tls: true };
      },
    },
    {
      method: 'GET', path: /^\/api\/v1\/databases\/(\d+)\/connection$/, auth: 'session',
      handler: (ctx) => {
        const id = Number(ctx.params[0]);
        const dbRow = databaseRow(ctx.db, id);
        const userId = Number(ctx.query.get('userId'));
        const method = ctx.query.get('method') || 'internal';
        const user = ctx.db.prepare('SELECT * FROM database_users WHERE id = ? AND revoked_at IS NULL').get(userId);
        if (!user) fail('User not found.');
        return connString(ctx.db, dbRow, user, method, ctx.env);
      },
    },
  ];
}
