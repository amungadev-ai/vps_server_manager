// server.mjs — HTTP entrypoint: routing, JSON body handling, request IDs, static UI serving.
import http from 'node:http';
import crypto from 'node:crypto';
import { openDb, audit } from './db.mjs';
import { ApiError, routes, readSession } from './setup.mjs';
import { readFile } from 'node:fs/promises';
import { existsSync, statSync } from 'node:fs';
import { join, extname, normalize } from 'node:path';

const env = process.env;
const PORT = env.PORT === '0' ? 0 : Number(env.PORT || 8080);
const HOST = env.HOST || '127.0.0.1';
const DB_PATH = env.PORTSIDE_DB || join(process.cwd(), 'data', 'control.db');
const UI_DIR = env.PORTSIDE_UI_DIR || ''; // built SvelteKit output (adapter-static)
const BODY_LIMIT = 1024 * 1024;

const db = openDb(DB_PATH);

// One-time bootstrap of the public server IP (installer passes it explicitly).
if (env.SERVER_IP) {
  db.prepare("UPDATE instances SET server_ip = ? WHERE id = 1 AND (server_ip = '' OR server_ip IS NULL)").run(env.SERVER_IP);
}

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json',
};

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
      const data = await readFile(f);
      return { status: f.endsWith('404.html') ? 404 : 200, data, type: TYPES[extname(f)] || 'application/octet-stream' };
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
  const ctx = { db, req, body: {}, session: null, requestId, resHeaders, env, secure: false };

  try {
    const route = routes.find((r) => r.method === req.method && r.path === url.pathname);
    if (route) {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        const raw = await readBody(req);
        if (raw.length) {
          try { ctx.body = JSON.parse(raw.toString('utf8')); } catch { throw new ApiError(400, 'invalid_json', 'body is not valid JSON'); }
        }
      }
      ctx.session = readSession(db, req.headers.cookie);
      const result = await route.handler(ctx);
      const head = { 'Content-Type': 'application/json', 'X-Request-Id': requestId };
      for (const [k, v] of resHeaders) head[k] = v;
      res.writeHead(200, head);
      res.end(JSON.stringify(result ?? {}));
      if (req.method !== 'GET') audit(db, 'http', 'api.request', url.pathname, { requestId }, requestId);
      return;
    }
    if (url.pathname.startsWith('/api/')) throw new ApiError(404, 'not_found', 'unknown API route');
    const static_ = await serveStatic(url.pathname);
    if (static_) {
      res.writeHead(static_.status, { 'Content-Type': static_.type, 'X-Request-Id': requestId });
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
