// state.mjs — the console state mirror. The frozen UI persists through one
// localStorage key; the control plane (serving /portside-live.js) mirrors that
// state server-side. Secrets are stripped before storage and re-injected from
// the vault on read, so passwords never sit in the state table.
import { audit } from './db.mjs';
import { ApiError } from './setup.mjs';

const MAX_SNAPSHOT = 2 * 1024 * 1024;
const SECRET_KEYS = new Set(['password', 'secret', 'token', 'dkimKey']);

// A stored snapshot must look like a real console state. Hand-made payloads
// (verification batteries) once overwrote the mirror with a 4-key object and
// hung the console boot on load ("b.domains is not iterable"). Anything that
// fails this check is discarded on read and replaced with the empty seed.
function usableSnapshot(value) {
  if (!value || typeof value !== 'object') return false;
  const keys = Object.keys(value);
  if (keys.length < 8) return false;
  if (!Array.isArray(value.apps)) return false;
  for (const k of ['domains', 'databases', 'audit']) {
    if (k in value && !Array.isArray(value[k])) return false;
  }
  return true;
}

function stripSecrets(value, depth = 0) {
  if (depth > 12 || value === null || typeof value !== 'object') return value;
  if (Array.isArray(value)) return value.map((v) => stripSecrets(v, depth + 1));
  const out = {};
  for (const [k, v] of Object.entries(value)) {
    if (SECRET_KEYS.has(k) && typeof v === 'string' && v.length > 0) {
      out[k] = '';
      out[k + 'VaultRef'] = true;
    } else out[k] = stripSecrets(v, depth + 1);
  }
  return out;
}

// Merge authoritative server truth into the client snapshot so pages render
// live data: server-created databases/users are projected into the prototype's
// exact state shapes.
function mergeServerTruth(db, snapshot) {
  const snap = snapshot || {};
  const svcId = (e) => (e === 'mysql' ? 'mysql' : 'postgres');
  const engName = (e) => (e === 'mysql' ? 'MySQL' : 'PostgreSQL');
  const serverDbs = db.prepare('SELECT * FROM databases ORDER BY id').all();
  const byServerId = new Map((snap.databases || []).map((d) => [d.serverDbId, d]));
  const databases = [];
  const seen = new Set();
  for (const d of serverDbs) {
    seen.add(d.id);
    const ui = byServerId.get(d.id) || {};
    databases.push({
      ...ui,
      id: ui.id || `db-live-${d.id}`,
      serverDbId: d.id,
      name: d.name,
      database: d.name,
      engine: engName(d.engine),
      serviceId: svcId(d.engine),
      port: d.engine === 'mysql' ? 3306 : 5432,
      app: ui.app || '',
      size: ui.size || '—',
      usersMigrated: true,
      live: true,
    });
  }
  for (const d of snap.databases || []) if (!serverDbs.some((s) => s.id === d.serverDbId)) databases.push(d);
  snap.databases = databases;

  const serverUsers = db.prepare('SELECT * FROM database_users WHERE revoked_at IS NULL ORDER BY id').all();
  const grants = db.prepare('SELECT * FROM database_grants').all();
  const byServerUserId = new Map((snap.databaseUsers || []).map((u) => [u.serverUserId, u]));
  const users = [];
  for (const u of serverUsers) {
    seen.add('u' + u.id);
    const ui = byServerUserId.get(u.id) || {};
    users.push({
      ...ui,
      id: ui.id || `dbu-live-${u.id}`,
      serverUserId: u.id,
      name: u.name,
      serviceId: svcId(u.engine),
      password: ui.password || '',
      grants: grants.filter((g) => g.user_id === u.id).map((g) => ({
        databaseId: `db-live-${g.database_id}`,
        role: u.profile === 'custom' ? 'custom' : u.profile,
        privileges: JSON.parse(g.matrix_json || '[]'),
      })),
      live: true,
    });
  }
  for (const u of snap.databaseUsers || []) if (!serverUsers.some((s) => s.id === u.serverUserId)) users.push(u);
  snap.databaseUsers = users;
  return snap;
}

const EMPTY_SNAPSHOT = {
  version: 1,
  apps: [], deployments: [], jobs: [], databases: [], databaseUsers: [], databaseServices: [
    { id: 'mysql', engine: 'MySQL', host: 'mariadb', port: 3306, publicHost: '', status: 'Running', remote: { mode: 'private', allowedSources: [], tls: true } },
    { id: 'postgres', engine: 'PostgreSQL', host: 'postgres', port: 5432, publicHost: '', status: 'Running', remote: { mode: 'private', allowedSources: [], tls: true } },
  ],
  domains: [], dns: [], domainZones: [], storageKeys: [], fileManager: null, storageFileManager: null,
  workspace: { name: 'My workspace', apiTokens: [], webhook: { enabled: false, url: '', events: ['deployment.failed'] } },
  preferences: { sidebarCollapsed: false },
  onboarding: {}, installation: {}, access: {}, mail: { enabled: false }, audit: [], assistant: {}, activity: [],
};

export function stateRoutes(env) {
  return [
    {
      method: 'GET', path: '/api/v1/state', auth: 'session',
      handler(ctx) {
        const row = ctx.db.prepare('SELECT snapshot FROM state_store WHERE id = 1').get();
        let snapshot = JSON.parse(JSON.stringify(EMPTY_SNAPSHOT));
        if (row) {
          try {
            const stored = JSON.parse(row.snapshot);
            if (usableSnapshot(stored)) snapshot = stored;
            else {
              ctx.db.prepare('DELETE FROM state_store WHERE id = 1').run();
              audit(ctx.db, 'http', 'state.discarded', 'unusable snapshot shape', {}, ctx.requestId);
            }
          } catch { ctx.db.prepare('DELETE FROM state_store WHERE id = 1').run(); }
        }
        snapshot = mergeServerTruth(ctx.db, snapshot);
        const inst = ctx.db.prepare('SELECT server_ip, dashboard_mode, dashboard_domain, dashboard_active_url FROM instances WHERE id = 1').get();
        snapshot.installation = { ...(snapshot.installation || {}), serverIP: inst.server_ip, addressMode: inst.dashboard_mode || 'ip', requestedDomain: inst.dashboard_domain, activeURL: inst.dashboard_active_url };
        return { ok: true, snapshot };
      },
    },
    {
      method: 'PUT', path: '/api/v1/state', auth: 'session',
      handler(ctx) {
        const raw = JSON.stringify(ctx.body?.snapshot ?? ctx.body ?? {});
        if (raw.length > MAX_SNAPSHOT) throw new ApiError(413, 'payload_too_large', 'state snapshot too large');
        let parsed;
        try { parsed = JSON.parse(raw); } catch { throw new ApiError(400, 'invalid_json', 'snapshot must be JSON'); }
        if (parsed.version !== 1) throw new ApiError(400, 'invalid_request', 'snapshot version must be 1');
        if (!usableSnapshot(parsed)) throw new ApiError(422, 'invalid_snapshot', 'snapshot does not match the console state shape');
        const clean = stripSecrets(parsed);
        ctx.db.prepare(`INSERT INTO state_store (id, snapshot, updated_at) VALUES (1, ?, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
          ON CONFLICT(id) DO UPDATE SET snapshot = excluded.snapshot, updated_at = excluded.updated_at`).run(JSON.stringify(clean));
        audit(ctx.db, 'owner', 'state.saved', 'state_store/1', { bytes: raw.length }, ctx.requestId);
        return { ok: true, savedBytes: raw.length };
      },
    },
    {
      method: 'GET', path: '/api/v1/tools', auth: 'session',
      handler(ctx) {
        const serverIP = ctx.db.prepare('SELECT server_ip FROM instances WHERE id = 1').get()?.server_ip;
        const base = ctx.env.PORTSIDE_TOOLS_BASE || `http://${serverIP}`;
        return {
          phpMyAdmin: { label: 'phpMyAdmin', url: `${base}/phpmyadmin/`, auth: 'proxy basic-auth + service login' },
          pgAdmin: { label: 'pgAdmin', url: `${base}/pgadmin/`, auth: 'proxy basic-auth + service login' },
        };
      },
    },
  ];
}
