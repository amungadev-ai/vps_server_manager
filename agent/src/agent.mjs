// agent.mjs — Portside host agent. Enrolls with a one-time join token, then
// polls the control plane for jobs and executes bounded host operations
// (database engine work via docker exec). Never exposes the docker socket;
// never runs anything the control plane did not queue.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, chmodSync, existsSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const CONTROL_URL = (process.env.PORTSIDE_CONTROL_URL || 'http://127.0.0.1:8090').replace(/\/$/, '');
const SECRETS_DIR = process.env.PORTSIDE_SECRETS_DIR || '/opt/portside/secrets';
const JOIN_FILE = process.env.PORTSIDE_JOIN_FILE || `${SECRETS_DIR}/agent.join`;
const CRED_FILE = process.env.PORTSIDE_CRED_FILE || `${SECRETS_DIR}/agent.cred`;
const MARIADB_ROOT_FILE = `${SECRETS_DIR}/mariadb_root`;

function sh(cmd, args, opts = {}) {
  try {
    return { ok: true, out: execFileSync(cmd, args, { encoding: 'utf8', timeout: 30000, ...opts }) };
  } catch (e) {
    return { ok: false, out: String(e.stdout || ''), err: String(e.stderr || e.message || '') };
  }
}

function engineContainer(service) {
  const r = sh('docker', ['ps', '--filter', `name=${service}`, '--format', '{{.Names}}']);
  return r.ok ? r.out.split('\n')[0].trim() : '';
}

function dbExec(engine, sql) {
  const service = engine === 'mysql' ? 'mariadb' : 'postgres';
  const container = engineContainer(service);
  if (!container) return { ok: false, err: `${service} container not running` };
  if (engine === 'mysql') {
    const root = existsSync(MARIADB_ROOT_FILE) ? readFileSync(MARIADB_ROOT_FILE, 'utf8').trim() : '';
    // docker exec does not forward host env: pass the root secret via -e explicitly
    return sh('docker', ['exec', '-i', '-e', `P=${root}`, container, 'sh', '-c', 'mariadb -uroot -p"$P"'], { input: sql });
  }
  return sh('docker', ['exec', '-i', container, 'sh', '-c', 'psql -U postgres -v ON_ERROR_STOP=1'], { input: sql });
}

const q = (id) => '`' + String(id).replace(/`/g, '``') + '`'; // mysql identifier
const qi = (id) => '"' + String(id).replace(/"/g, '""') + '"'; // pg identifier
const ql = (v) => "'" + String(v).replace(/\\/g, '\\\\').replace(/'/g, "''") + "'"; // literal

const MYSQL_PRIV = {
  alter: 'ALTER', alter_routine: 'ALTER ROUTINE', create: 'CREATE', create_routine: 'CREATE ROUTINE',
  create_temp_table: 'CREATE TEMPORARY TABLES', create_view: 'CREATE VIEW', delete: 'DELETE', drop: 'DROP',
  event: 'EVENT', execute: 'EXECUTE', index: 'INDEX', insert: 'INSERT', lock_tables: 'LOCK TABLES',
  references: 'REFERENCES', select: 'SELECT', show_view: 'SHOW VIEW', trigger: 'TRIGGER', update: 'UPDATE',
};

function mysqlGrantSql({ database, user, password, privileges = [] }) {
  const isAll = privileges.includes('all') || privileges.length >= Object.keys(MYSQL_PRIV).length;
  const grants = isAll ? 'ALL PRIVILEGES' : [...new Set(privileges.map((p) => MYSQL_PRIV[p] || p))].join(', ');
  return [
    `CREATE DATABASE IF NOT EXISTS ${q(database)} CHARACTER SET utf8mb4;`,
    `CREATE USER IF NOT EXISTS ${ql(user)}@'%' IDENTIFIED BY ${ql(password)};`,
    `ALTER USER ${ql(user)}@'%' IDENTIFIED BY ${ql(password)};`,
    `GRANT ${grants} ON ${q(database)}.* TO ${ql(user)}@'%';`,
    'FLUSH PRIVILEGES;',
  ].join('\n');
}

function pgGrantSql({ database, user, password, privileges = [] }) {
  const owner = privileges.includes('owner');
  const manager = privileges.includes('all') || privileges.includes('manager');
  const writer = privileges.includes('insert');
  const safeDb = database.replace(/['\\]/g, '');
  const safeUser = user.replace(/'/g, "''");
  return [
    `SELECT 'CREATE DATABASE ${safeDb}' WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = '${safeDb}')\\gexec`,
    `DO $$ BEGIN IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = '${safeUser}') THEN CREATE ROLE ${qi(user)} LOGIN PASSWORD ${ql(password)}; ELSE ALTER ROLE ${qi(user)} WITH LOGIN PASSWORD ${ql(password)}; END IF; END $$;`,
    `GRANT CONNECT ON DATABASE ${qi(database)} TO ${qi(user)};`,
    owner || manager ? `ALTER DATABASE ${qi(database)} OWNER TO ${qi(user)};` : '',
    !(owner || manager) ? `\\c "${database}"\nGRANT USAGE ON SCHEMA public TO ${qi(user)};` +
      (writer ? `GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO ${qi(user)}; GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO ${qi(user)}; ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO ${qi(user)}; ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO ${qi(user)};`
        : `GRANT SELECT ON ALL TABLES IN SCHEMA public TO ${qi(user)}; ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT ON TABLES TO ${qi(user)};`) : '',
  ].filter(Boolean).join('\n');
}

async function execute(job) {
  const p = job.payload || {};
  switch (job.kind) {
    case 'db.create':
    case 'db.user': {
      const sql = p.engine === 'mysql' ? mysqlGrantSql(p) : pgGrantSql(p);
      const r = dbExec(p.engine, sql);
      return { ok: r.ok, err: r.err || undefined };
    }
    case 'db.drop': {
      const safeDb = String(p.database).replace(/['\\]/g, '');
      const sql = p.engine === 'mysql'
        ? `DROP DATABASE IF EXISTS ${q(p.database)};`
        : `SELECT 'DROP DATABASE ${safeDb}' WHERE EXISTS (SELECT FROM pg_database WHERE datname = '${safeDb}')\\gexec`;
      const r = dbExec(p.engine, sql);
      return { ok: r.ok, err: r.err || undefined };
    }
    case 'db.passwd': {
      const sql = p.engine === 'mysql'
        ? `ALTER USER ${ql(p.user)}@'%' IDENTIFIED BY ${ql(p.password)}; FLUSH PRIVILEGES;`
        : `ALTER ROLE ${qi(p.user)} WITH LOGIN PASSWORD ${ql(p.password)};`;
      const r = dbExec(p.engine, sql);
      return { ok: r.ok, err: r.err || undefined };
    }
    case 'engine.status': {
      const out = {};
      for (const [key, service] of [['mysql', 'mariadb'], ['postgresql', 'postgres']]) {
        const container = engineContainer(service);
        const ping = container ? dbExec(key, 'SELECT 1;') : { ok: false };
        out[key] = { container, up: ping.ok };
      }
      return { ok: true, result: out };
    }
    default:
      return { ok: false, err: `unknown job kind ${job.kind}` };
  }
}

async function enroll() {
  if (existsSync(CRED_FILE)) return readFileSync(CRED_FILE, 'utf8').trim();
  const joinToken = readFileSync(JOIN_FILE, 'utf8').trim();
  const res = await fetch(`${CONTROL_URL}/api/agent/enroll`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ joinToken, pubkey: null }),
  });
  const body = await res.json();
  if (!res.ok || !body.agentToken) throw new Error(`enrollment failed: ${res.status} ${body.message || ''}`);
  mkdirSync(dirname(CRED_FILE), { recursive: true });
  writeFileSync(CRED_FILE, body.agentToken, { mode: 0o600 });
  chmodSync(CRED_FILE, 0o600);
  console.log('[agent] enrolled');
  return body.agentToken;
}

async function poll(agentToken) {
  const res = await fetch(`${CONTROL_URL}/api/agent/poll`, {
    method: 'POST', headers: { Authorization: `Bearer ${agentToken}` },
  });
  if (!res.ok) throw new Error(`poll failed: ${res.status}`);
  return res.json();
}

async function report(agentToken, jobId, outcome) {
  await fetch(`${CONTROL_URL}/api/agent/jobs/${jobId}/result`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${agentToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(outcome),
  });
}

const agentToken = await enroll();
console.log(`[agent] connected to ${CONTROL_URL}; polling every 2s`);
let backoff = 2000;
for (;;) {
  try {
    const { job } = await poll(agentToken);
    backoff = 2000;
    if (job) {
      console.log(`[agent] job ${job.id} ${job.kind}`);
      let outcome;
      try { outcome = await execute(job); } catch (e) { outcome = { ok: false, err: String(e.message || e) }; }
      await report(agentToken, job.id, outcome);
      console.log(`[agent] job ${job.id} ${outcome.ok ? 'done' : 'failed'}${outcome.err ? `: ${outcome.err}` : ''}`);
    }
  } catch (e) {
    console.warn(`[agent] ${e.message}; retrying`);
    backoff = Math.min(backoff * 2, 30000);
  }
  await new Promise((r) => setTimeout(r, backoff));
}
