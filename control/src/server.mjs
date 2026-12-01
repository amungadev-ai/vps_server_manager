// server.mjs — HTTP entrypoint: routing, JSON body handling, request IDs,
// static UI serving (with the live-bridge script injected at serve-time),
// vault bootstrap. Route modules: setup, databases, dns, agent, state.
import http from 'node:http';
import crypto from 'node:crypto';
import { openDb, audit } from './db.mjs';
import { ApiError, routes as setupRoutes, readSession } from './setup.mjs';
import { requireCsrf } from './session.mjs';
import { databaseRoutes, makeExecutor } from './databases.mjs';
import { dnsRoutes, pdnsClient } from './dns.mjs';
import { agentRoutes } from './agentapi.mjs';
import { stateRoutes } from './state.mjs';
import { mailRoutes } from './mail.mjs';
import { accessRoutes } from './access.mjs';
import { openVault } from './vault.mjs';
import { hashToken } from './session.mjs';
import { readFile } from 'node:fs/promises';
import { existsSync, statSync } from 'node:fs';
import { join, extname, normalize, dirname } from 'node:path';

const env = process.env;
const PORT = env.PORT === '0' ? 0 : Number(env.PORT || 8080);
const HOST = env.HOST || '127.0.0.1';
const DB_PATH = env.PORTSIDE_DB || join(process.cwd(), 'data', 'control.db');
const UI_DIR = env.PORTSIDE_UI_DIR || ''; // built SvelteKit output (adapter-static)
const VAULT_KEY = env.PORTSIDE_VAULT_KEY || join(dirname(DB_PATH), 'vault.key');
const PDNS_BASE = env.PORTSIDE_PDNS_API || 'http://127.0.0.1:8081/api/v1/servers/localhost';
const PDNS_KEY = env.PORTSIDE_PDNS_KEY || '';
const LIVE_JS = join(process.cwd(), 'public', 'portside-live.js');
const BODY_LIMIT = 2 * 1024 * 1024;

const db = openDb(DB_PATH);
openVault(VAULT_KEY);

// One-time bootstrap of the public server IP (installer passes it explicitly).
if (env.SERVER_IP) {
  db.prepare("UPDATE instances SET server_ip = ? WHERE id = 1 AND (server_ip = '' OR server_ip IS NULL)").run(env.SERVER_IP);
}

const executor = makeExecutor(db, { inline: env.PORTSIDE_INLINE_AGENT === '1' ? (async () => ({})) : undefined });
const pdns = pdnsClient({ base: PDNS_BASE, key: PDNS_KEY });
const allRoutes = [
  ...setupRoutes,
  ...databaseRoutes(env, executor),
  ...dnsRoutes(env, pdns),
  ...agentRoutes(env),
  ...stateRoutes(env),
  ...mailRoutes(env, executor),
  ...accessRoutes(env, executor),
];

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json',
};

function agentAuthorized(req) {
  const m = String(req.headers.authorization || '').match(/^Bearer\s+(.+)$/i);
  if (!m) return false;
  const row = db.prepare('SELECT id FROM agent_credentials WHERE token_hash = ? AND revoked_at IS NULL AND enrolled_at IS NOT NULL').get(hashToken(m[1]));
  return !!row;
}

async function serveStatic(urlPath) {
  if (!UI_DIR || !existsSync(UI_DIR)) return null;
  const clean = normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, '');
  let file = join(UI_DIR, clean === '/' ? 'index.html' : clean);
  try {
    if (!statSync(file).isFile()) file = join(UI_DIR, clean, 'index.html');
  } catch {
    // fall through to fallbacks
  }
  const tryFiles = [file, join(UI_DIR, '404.html')];
  for (const f of tryFiles) {
    try {
      let data = await readFile(f);
      // Live bridge: inject the shim script into served HTML (build output only;
      // the frozen ui/ source is never touched).
      if (f.endsWith('.html')) {
        const tag = Buffer.from('<script src="/portside-live.js"></script>');
        const idx = data.lastIndexOf(Buffer.from('</head>'));
        if (idx >= 0) data = Buffer.concat([data.subarray(0, idx), tag, data.subarray(idx)]);
      }
      return {
        status: f.endsWith('404.html') ? 404 : 200, data,
        type: TYPES[extname(f)] || 'application/octet-stream',
        // HTML must never be heuristically cached: it bootstraps the chunk set
        // and the live bridge, and a stale document hangs the console on a
        // rebuilt bundle. Content-hashed chunks are immutable and cache forever.
        cache: f.endsWith('.html')
          ? 'no-store'
          : (urlPath.startsWith('/_app/immutable/') ? 'public, max-age=31536000, immutable' : 'public, max-age=3600'),
      };
    } catch { /* next */ }
  }
  return null;
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > BODY_LIMIT) { reject(new ApiError(413, 'payload_too_large', 'body too large')); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

async function handle(req, res) {
  const requestId = crypto.randomUUID();
  const url = new URL(req.url, 'http://internal');
  const resHeaders = [];
  const ctx = { db, req, body: {}, session: null, requestId, resHeaders, env, secure: false, params: null, query: url.searchParams, agent: null };

  try {
    const route = allRoutes.find((r) => {
      if (r.method !== req.method) return false;
      if (typeof r.path === 'string') return r.path === url.pathname;
      const m = url.pathname.match(r.path);
      if (m) ctx.params = m.slice(1);
      return !!m;
    });
    if (route) {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        const raw = await readBody(req);
        if (raw.length) {
          try { ctx.body = JSON.parse(raw.toString('utf8')); } catch { throw new ApiError(400, 'invalid_json', 'body is not valid JSON'); }
        }
      }
      if (route.auth === 'agent') {
        if (!agentAuthorized(req)) throw new ApiError(401, 'unauthorized', 'agent token required');
      } else if (route.auth !== 'none') {
        ctx.session = readSession(db, req.headers.cookie);
        if (!ctx.session) throw new ApiError(401, 'unauthorized', 'sign in required');
        if (req.method !== 'GET' && req.method !== 'HEAD' && !requireCsrf(req, ctx.session)) {
          throw new ApiError(403, 'csrf_invalid', 'CSRF header missing or wrong');
        }
      } else {
        ctx.session = readSession(db, req.headers.cookie);
      }
      const result = await route.handler(ctx);
      const head = { 'Content-Type': 'application/json', 'X-Request-Id': requestId };
      for (const [k, v] of resHeaders) head[k] = v;
      res.writeHead(200, head);
      res.end(JSON.stringify(result ?? {}));
      if (req.method !== 'GET') audit(db, 'http', 'api.request', url.pathname, { requestId }, requestId);
      return;
    }
    if (url.pathname === '/portside-live.js') {
      const data = await readFile(LIVE_JS).catch(() => null);
      if (data) {
        res.writeHead(200, { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-store', 'X-Request-Id': requestId });
        res.end(data);
        return;
      }
    }
    if (url.pathname.startsWith('/api/')) throw new ApiError(404, 'not_found', 'unknown API route');
    const static_ = await serveStatic(url.pathname);
    if (static_) {
      res.writeHead(static_.status, { 'Content-Type': static_.type, 'Cache-Control': static_.cache, 'X-Request-Id': requestId });
      res.end(static_.data);
      return;
    }
    throw new ApiError(404, 'not_found', 'not found');
  } catch (e) {
    const status = e instanceof ApiError ? e.status : 500;
    const code = e instanceof ApiError ? e.code : 'internal_error';
    if (!(e instanceof ApiError)) console.error(`[req ${requestId}]`, e);
    res.writeHead(status, { 'Content-Type': 'application/json', 'X-Request-Id': requestId });
    res.end(JSON.stringify({ code, message: e instanceof ApiError ? e.message : 'internal error', requestId }));
  }
}

const server = http.createServer((req, res) => { handle(req, res).catch(() => {}); });
server.listen(PORT, HOST, () => {
  const { address, port } = server.address();
  console.log(`portside-control listening on ${address}:${port} (db: ${DB_PATH}${UI_DIR ? `, ui: ${UI_DIR}` : ''})`);
});
