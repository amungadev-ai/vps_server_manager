// setup.test.mjs — end-to-end test of the setup contract flow (node:test, zero deps).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

function startServer(env) {
  return new Promise((resolve) => {
    const proc = spawn(process.execPath, [new URL('../src/server.mjs', import.meta.url).pathname], {
      env: { ...process.env, ...env, PORT: '0', PORTSIDE_DB: ':memory:' },
    });
    let out = '';
    proc.stdout.on('data', (d) => {
      out += d.toString();
      const m = out.match(/listening on [^ ]+:(\d+)/);
      if (m) resolve({ proc, port: Number(m[1]) });
    });
  });
}

function request(port, method, path, { body, cookie, csrf } = {}) {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : null;
    const headers = {};
    if (data) { headers['Content-Type'] = 'application/json'; headers['Content-Length'] = Buffer.byteLength(data); }
    if (cookie) headers.Cookie = cookie;
    if (csrf) headers['X-CSRF-Token'] = csrf;
    const req = http.request({ host: '127.0.0.1', port, method, path, headers }, (res) => {
      let raw = '';
      res.on('data', (c) => (raw += c));
      res.on('end', () => {
        let json = null;
        try { json = JSON.parse(raw); } catch { /* empty body is valid (owner returns {}) */ }
        resolve({ status: res.statusCode, json, headers: res.headers, raw });
      });
    });
    req.on('error', reject);
    if (data) req.write(data);
    req.end();
  });
}

test('full setup flow: claim -> owner -> address -> finish -> settings, with guards and audit', async () => {
  const { proc, port } = await startServer({ SERVER_IP: '95.211.164.33', BRAND_NAME: 'Portside' });

  // mint a claim through the CLI against the same running server process? The CLI uses its own DB,
  // so instead mint directly by importing the function with a fresh DB share? Simpler: the server
  // seeds no claim; test mints via CLI with PORTSIDE_DB pointing at a file the server uses.
  // For an isolated in-memory run, we mint by calling the server's own module path:
  proc.kill();
  const dir = mkdtempSync(join(tmpdir(), 'ps-test-'));
  const dbFile = join(dir, 'control.db');

  const { mintClaim } = await import('../src/cli.mjs');
  // start server on the shared file DB
  const srv = await (async () => {
    const child = spawn(process.execPath, [new URL('../src/server.mjs', import.meta.url).pathname], {
      env: { ...process.env, PORT: '0', PORTSIDE_DB: dbFile, SERVER_IP: '95.211.164.33', BRAND_NAME: 'Portside' },
    });
    let out = '';
    return new Promise((resolve) => {
      child.stdout.on('data', (d) => {
        out += d.toString();
        const m = out.match(/listening on [^ ]+:(\d+)/);
        if (m) resolve({ proc: child, port: Number(m[1]) });
      });
    });
  })();
  const token = mintClaim((await import('../src/db.mjs')).openDb(dbFile), { serverIP: '95.211.164.33' });
  assert.equal(token.length, 48);

  // config + status before setup
  const cfg = await request(srv.port, 'GET', '/api/config');
  assert.equal(cfg.status, 200);
  assert.equal(cfg.json.brand.name, 'Portside');
  assert.equal(cfg.json.instance.serverIP, '95.211.164.33');

  const st0 = await request(srv.port, 'GET', '/api/setup/status');
  assert.equal(st0.json.state, 'unclaimed');
  assert.equal(st0.json.serverIP, '95.211.164.33');
  assert.equal(st0.json.https, 'pending');

  // claim guards: bad token rejected
  const bad = await request(srv.port, 'POST', '/api/setup/claim', { body: { token: 'x'.repeat(40) } });
  assert.equal(bad.status, 409);
  assert.equal(bad.json.code, 'claim_invalid');

  // unknown field rejected (additionalProperties: false)
  const unknown = await request(srv.port, 'POST', '/api/setup/claim', { body: { token: token, extra: 1 } });
  assert.equal(unknown.status, 400);

  // good claim
  const claim = await request(srv.port, 'POST', '/api/setup/claim', { body: { token } });
  assert.equal(claim.status, 200);
  assert.equal(claim.json.next, '/setup/owner');
  const cookie = claim.headers['set-cookie'][0].split(';')[0];
  const csrf = claim.json.csrfToken;
  assert.ok(csrf.length >= 32);

  // claim reuse rejected
  const reuse = await request(srv.port, 'POST', '/api/setup/claim', { body: { token } });
  assert.equal(reuse.status, 409);

  // owner requires csrf
  const noCsrf = await request(srv.port, 'POST', '/api/setup/owner', {
    body: { displayName: 'Owner', password: 'correct horse battery' }, cookie,
  });
  assert.equal(noCsrf.status, 403);

  // short password rejected
  const shortPw = await request(srv.port, 'POST', '/api/setup/owner', {
    body: { displayName: 'Owner', password: 'short' }, cookie, csrf,
  });
  assert.equal(shortPw.status, 400);

  // create owner
  const owner = await request(srv.port, 'POST', '/api/setup/owner', {
    body: { displayName: 'Billu Admin', email: 'admin@billucsolutions.co.ke', password: 'correct horse battery' },
    cookie, csrf,
  });
  assert.equal(owner.status, 200);
  assert.deepEqual(owner.json, {});

  // address (IP mode)
  const addr = await request(srv.port, 'PUT', '/api/setup/address', { body: { mode: 'ip' }, cookie, csrf });
  assert.equal(addr.status, 200);
  assert.equal(addr.json.mode, 'ip');
  assert.equal(addr.json.activeURL, 'http://95.211.164.33');
  assert.equal(addr.json.verification, 'active');

  // invalid domain rejected
  const badDomain = await request(srv.port, 'PUT', '/api/setup/address', { body: { mode: 'domain', domain: 'not a domain' }, cookie, csrf });
  assert.equal(badDomain.status, 400);

  // domain mode -> pending_dns
  const dom = await request(srv.port, 'PUT', '/api/setup/address', {
    body: { mode: 'domain', domain: 'dashboard.billucsolutions.co.ke' }, cookie, csrf,
  });
  assert.equal(dom.json.verification, 'pending_dns');
  assert.equal(dom.json.activeURL, 'https://dashboard.billucsolutions.co.ke');

  // finish
  const fin = await request(srv.port, 'POST', '/api/setup/finish', { cookie, csrf });
  assert.equal(fin.status, 200);
  assert.equal(fin.json.state, 'ready');
  assert.equal(fin.json.next, '/overview');

  // settings after setup
  const addrGet = await request(srv.port, 'GET', '/api/settings/dashboard-address', { cookie });
  assert.equal(addrGet.json.requestedDomain, 'dashboard.billucsolutions.co.ke');
  const sec = await request(srv.port, 'GET', '/api/settings/security', { cookie });
  assert.equal(sec.json.mfaEnabled, false);
  assert.equal(sec.json.mfaEnrollmentAvailable, true);

  const st1 = await request(srv.port, 'GET', '/api/setup/status');
  assert.equal(st1.json.state, 'ready');

  // unauthenticated access to settings rejected
  const noAuth = await request(srv.port, 'GET', '/api/settings/dashboard-address');
  assert.equal(noAuth.status, 401);

  // unknown API route -> structured error
  const nf = await request(srv.port, 'GET', '/api/nope');
  assert.equal(nf.status, 404);
  assert.equal(nf.json.code, 'not_found');

  // audit trail captured the flow
  const { DatabaseSync } = await import('node:sqlite');
  const db = new DatabaseSync(dbFile);
  const actions = db.prepare('SELECT action FROM audit_log ORDER BY id').all().map((r) => r.action);
  assert.ok(actions.includes('claim.minted'));
  assert.ok(actions.includes('setup.claimed'));
  assert.ok(actions.includes('setup.owner_created'));
  assert.ok(actions.includes('setup.address_set'));
  assert.ok(actions.includes('setup.finished'));

  srv.proc.kill();
  proc.kill();
});
