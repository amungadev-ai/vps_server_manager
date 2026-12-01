// phase3.test.mjs — e2e for databases, DNS, agent channel, state mirror, auth.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

function startMockPdns() {
  const rrsets = {};
  const srv = http.createServer((req, res) => {
    let raw = '';
    req.on('data', (c) => (raw += c));
    req.on('end', () => {
      res.setHeader('Content-Type', 'application/json');
      const url = new URL(req.url, 'http://x');
      if (req.method === 'GET' && url.pathname === '/api/v1/servers/localhost/zones') {
        res.end(JSON.stringify([{ name: 'billucsolutions.co.ke.', kind: 'Master', dnssec: false, serial: 1 }]));
      } else if (req.method === 'GET' && url.pathname.startsWith('/api/v1/servers/localhost/zones/')) {
        const zone = decodeURIComponent(url.pathname.split('/')[6]);
        res.end(JSON.stringify({ name: zone, rrsets: rrsets[zone] || [] }));
      } else if (req.method === 'PATCH' && url.pathname.startsWith('/api/v1/servers/localhost/zones/')) {
        const zone = decodeURIComponent(url.pathname.split('/')[6]);
        const body = JSON.parse(raw || '{}');
        for (const rr of body.rrsets || []) {
          rrsets[zone] = (rrsets[zone] || []).filter((x) => !(x.name === rr.name && x.type === rr.type));
          if (rr.changetype === 'REPLACE') rrsets[zone].push(rr);
        }
        res.end('{}');
      } else { res.statusCode = 404; res.end('{}'); }
    });
  });
  return new Promise((resolve) => srv.listen(0, '127.0.0.1', () => resolve({ srv, port: srv.address().port, rrsets })));
}

function startMockDoh() {
  const srv = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://x');
    const type = url.searchParams.get('type');
    res.setHeader('Content-Type', 'application/dns-json');
    if (type === 'NS') {
      res.end(JSON.stringify({ Answer: [{ data: 'ns1.billucsolutions.co.ke.' }, { data: 'ns2.billucsolutions.co.ke.' }] }));
    } else if (type === 'A') {
      res.end(JSON.stringify({ Answer: [{ data: '95.211.164.33' }] }));
    } else if (type === 'SOA') {
      res.end(JSON.stringify({ Answer: [{ data: 'ns1.billucsolutions.co.ke. hostmaster.billucsolutions.co.ke. 1' }] }));
    } else res.end('{}');
  });
  return new Promise((resolve) => srv.listen(0, '127.0.0.1', () => resolve({ srv, port: srv.address().port })));
}

function startServer(env) {
  const child = spawn(process.execPath, [new URL('../src/server.mjs', import.meta.url).pathname], {
    env: { ...process.env, PORT: '0', ...env },
  });
  let out = '';
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('server did not start: ' + out)), 8000);
    child.stdout.on('data', (d) => {
      out += d.toString();
      const m = out.match(/listening on [^ ]+:(\d+)/);
      if (m) { clearTimeout(t); resolve({ proc: child, port: Number(m[1]) }); }
    });
    child.stderr.on('data', (d) => { out += d.toString(); });
  });
}

function request(port, method, path, { body, cookie, csrf, bearer } = {}) {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : null;
    const headers = {};
    if (data) { headers['Content-Type'] = 'application/json'; headers['Content-Length'] = Buffer.byteLength(data); }
    if (cookie) headers.Cookie = cookie;
    if (csrf) headers['X-CSRF-Token'] = csrf;
    if (bearer) headers.Authorization = `Bearer ${bearer}`;
    const req = http.request({ host: '127.0.0.1', port, method, path, headers }, (res) => {
      let raw2 = '';
      res.on('data', (c) => (raw2 += c));
      res.on('end', () => {
        let json = null;
        try { json = JSON.parse(raw2); } catch { /* empty ok */ }
        resolve({ status: res.statusCode, json, headers: res.headers, raw: raw2 });
      });
    });
    req.on('error', reject);
    if (data) req.write(data);
    req.end();
  });
}

test('phase 3: databases, dns, agent channel, state mirror, auth', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'ps-p3-'));
  const dbFile = join(dir, 'control.db');
  const pdns = await startMockPdns();
  const doh = await startMockDoh();

  const { mintClaim } = await import('../src/cli.mjs');
  const { enrollJoinToken } = await import('../src/agentapi.mjs');
  const { openDb } = await import('../src/db.mjs');

  const srv = await startServer({
    PORTSIDE_DB: dbFile,
    SERVER_IP: '95.211.164.33',
    BRAND_NAME: 'Portside',
    PORTSIDE_INLINE_AGENT: '1',
    PORTSIDE_PDNS_API: `http://127.0.0.1:${pdns.port}/api/v1/servers/localhost`,
    PORTSIDE_PDNS_KEY: 'test-key',
    PORTSIDE_DOH_RESOLVER: `http://127.0.0.1:${doh.port}/dns-query`,
    PORTSIDE_VAULT_KEY: join(dir, 'vault.key'),
  });

  // owner session via claim -> owner -> finish
  const token = mintClaim(openDb(dbFile), { serverIP: '95.211.164.33' });
  const claim = await request(srv.port, 'POST', '/api/setup/claim', { body: { token } });
  const cookie = claim.headers['set-cookie'][0].split(';')[0];
  const csrf = claim.json.csrfToken;
  assert.ok(claim.headers['set-cookie'].some((c) => c.startsWith('ps_csrf=')), 'csrf companion cookie set');
  await request(srv.port, 'POST', '/api/setup/owner', {
    body: { displayName: 'Owner', email: 'owner@billucsolutions.co.ke', password: 'correct horse battery' },
    cookie, csrf,
  });
  await request(srv.port, 'POST', '/api/setup/finish', { cookie, csrf });

  // --- databases ---
  const dbs0 = await request(srv.port, 'GET', '/api/v1/databases', { cookie });
  assert.equal(dbs0.status, 200);
  assert.equal(dbs0.json.services.length, 2);
  assert.equal(dbs0.json.definitions.MySQL.length, 18, 'MySQL matrix has 18 privileges');
  assert.equal(dbs0.json.definitions.PostgreSQL.length, 6);

  const created = await request(srv.port, 'POST', '/api/v1/databases', {
    body: { engine: 'MySQL', name: 'app_db', role: 'writer' }, cookie, csrf,
  });
  assert.equal(created.status, 200, 'database created: ' + created.raw);
  assert.match(created.json.connection.url, /^mysql:\/\/app_db_user:[^@]+@mariadb:3306\/app_db$/);

  const dbId = created.json.database.id;
  const userId = created.json.user.id;

  // duplicate rejected
  const dup = await request(srv.port, 'POST', '/api/v1/databases', { body: { engine: 'MySQL', name: 'app_db' }, cookie, csrf });
  assert.equal(dup.status, 400);

  // bad custom privilege rejected
  const badPriv = await request(srv.port, 'POST', '/api/v1/databases', {
    body: { engine: 'MySQL', name: 'other_db', role: 'custom', privileges: ['nonexistent'] }, cookie, csrf,
  });
  assert.equal(badPriv.status, 400);

  // short password rejected
  const shortPw = await request(srv.port, 'POST', '/api/v1/databases', {
    body: { engine: 'MySQL', name: 'other_db', username: 'u1', password: 'short', role: 'writer' }, cookie, csrf,
  });
  assert.equal(shortPw.status, 400);

  // remote policy validation
  const badRemote = await request(srv.port, 'PUT', `/api/v1/databases/${dbId}/remote`, {
    body: { mode: 'direct', allowedSources: '' }, cookie, csrf,
  });
  assert.equal(badRemote.status, 400);
  const badSource = await request(srv.port, 'PUT', `/api/v1/databases/${dbId}/remote`, {
    body: { mode: 'direct', allowedSources: '0.0.0.0/0' }, cookie, csrf,
  });
  assert.equal(badSource.status, 400);
  const remote = await request(srv.port, 'PUT', `/api/v1/databases/${dbId}/remote`, {
    body: { mode: 'direct', allowedSources: '41.90.64.10, 197.232.56.0/24' }, cookie, csrf,
  });
  assert.equal(remote.status, 200);
  assert.deepEqual(remote.json.allowedSources, ['41.90.64.10/32', '197.232.56.0/24']);

  // connection methods
  const connInt = await request(srv.port, 'GET', `/api/v1/databases/${dbId}/connection?userId=${userId}&method=internal`, { cookie });
  assert.equal(connInt.json.host, 'mariadb');
  const connSsh = await request(srv.port, 'GET', `/api/v1/databases/${dbId}/connection?userId=${userId}&method=ssh`, { cookie });
  assert.equal(connSsh.json.port, 13306);
  const connDir = await request(srv.port, 'GET', `/api/v1/databases/${dbId}/connection?userId=${userId}&method=direct`, { cookie });
  assert.equal(connDir.json.host, '95.211.164.33');
  assert.equal(connDir.json.tls, true);

  // reset password
  const reset = await request(srv.port, 'POST', `/api/v1/database-users/${userId}/reset-password`, {
    body: { password: 'a-fresh-long-password' }, cookie, csrf,
  });
  assert.equal(reset.status, 200);
  assert.equal(reset.json.redeployToApply, true);

  // app link requires existing app
  const noApp = await request(srv.port, 'POST', `/api/v1/databases/${dbId}/link`, { body: { appId: 999, userId }, cookie, csrf });
  assert.equal(noApp.status, 400);

  // --- DNS ---
  const dnsInfo = await request(srv.port, 'GET', '/api/v1/dns', { cookie });
  assert.equal(dnsInfo.status, 200);
  assert.equal(dnsInfo.json.nameservers.length, 2);
  assert.equal(dnsInfo.json.ipv4, '95.211.164.33');

  const rec = await request(srv.port, 'POST', '/api/v1/dns/zones/billucsolutions.co.ke/records', {
    body: { type: 'A', name: '@', value: '95.211.164.33', ttl: 3600 }, cookie, csrf,
  });
  assert.equal(rec.status, 200, 'record created: ' + rec.raw);

  const cnameApex = await request(srv.port, 'POST', '/api/v1/dns/zones/billucsolutions.co.ke/records', {
    body: { type: 'CNAME', name: '@', value: 'example.com' }, cookie, csrf,
  });
  assert.equal(cnameApex.status, 400);

  const badTtl = await request(srv.port, 'POST', '/api/v1/dns/zones/billucsolutions.co.ke/records', {
    body: { type: 'A', name: 'www', value: '192.0.2.1', ttl: 1 }, cookie, csrf,
  });
  assert.equal(badTtl.status, 400);

  const apexNs = await request(srv.port, 'POST', '/api/v1/dns/zones/billucsolutions.co.ke/records', {
    body: { type: 'NS', name: '@', value: 'ns1.example.com' }, cookie, csrf,
  });
  assert.equal(apexNs.status, 400);

  const srvRec = await request(srv.port, 'POST', '/api/v1/dns/zones/billucsolutions.co.ke/records', {
    body: { type: 'SRV', name: '_sip._tcp', value: 'sipserver.example.com', port: 5060, weight: 10, priority: 20 }, cookie, csrf,
  });
  assert.equal(srvRec.status, 200, 'SRV record created');

  const caa = await request(srv.port, 'POST', '/api/v1/dns/zones/billucsolutions.co.ke/records', {
    body: { type: 'CAA', name: '@', tag: 'issue', value: 'letsencrypt.org' }, cookie, csrf,
  });
  assert.equal(caa.status, 200);

  const del = await request(srv.port, 'DELETE', '/api/v1/dns/zones/billucsolutions.co.ke/records', {
    body: { type: 'A', name: '@' }, cookie, csrf,
  });
  assert.equal(del.status, 200);

  // delegation check against mock resolver
  const deleg = await request(srv.port, 'GET', '/api/v1/dns/delegation-check', { cookie });
  assert.equal(deleg.status, 200);
  assert.equal(deleg.json.delegated, true);
  assert.equal(deleg.json.glueOk, true);
  assert.equal(deleg.json.next, 'ready-for-tls');

  // --- agent channel ---
  const joinToken = enrollJoinToken(openDb(dbFile), { name: 'host-agent' });
  const unauth = await request(srv.port, 'POST', '/api/agent/poll', { bearer: 'bogus' });
  assert.equal(unauth.status, 401);
  const enrolled = await request(srv.port, 'POST', '/api/agent/enroll', { body: { joinToken, pubkey: 'ed25519-placeholder' } });
  assert.equal(enrolled.status, 200);
  const agentToken = enrolled.json.agentToken;
  assert.ok(agentToken.length >= 32);
  // join token single-use
  const reuse = await request(srv.port, 'POST', '/api/agent/enroll', { body: { joinToken } });
  assert.equal(reuse.status, 409);

  const noJob = await request(srv.port, 'POST', '/api/agent/poll', { bearer: agentToken });
  assert.deepEqual(noJob.json, { job: null });

  // queue a job directly, agent polls and completes it
  const { DatabaseSync } = await import('node:sqlite');
  const adb = new DatabaseSync(dbFile);
  adb.prepare("INSERT INTO jobs (kind, payload) VALUES ('engine.status', '{}')").run();
  const polled = await request(srv.port, 'POST', '/api/agent/poll', { bearer: agentToken });
  assert.equal(polled.json.job.kind, 'engine.status');
  const jobId = polled.json.job.id;
  const result = await request(srv.port, 'POST', `/api/agent/jobs/${jobId}/result`, {
    bearer: agentToken, body: { ok: true, result: { engines: ['mysql', 'postgresql'] } },
  });
  assert.equal(result.status, 200);
  assert.equal(adb.prepare('SELECT status FROM jobs WHERE id = ?').get(jobId).status, 'done');

  const agents = await request(srv.port, 'GET', '/api/v1/agents', { cookie });
  assert.equal(agents.status, 200);
  assert.equal(agents.json.agents.length, 1);
  assert.equal(agents.json.agents[0].name, 'host-agent');

  // --- state mirror ---
  const put = await request(srv.port, 'PUT', '/api/v1/state', {
    body: { snapshot: { version: 1, apps: [], domains: [], databases: [], audit: [], access: { keys: [], sessions: [] }, mail: { enabled: false }, preferences: { sidebarCollapsed: false } } }, cookie, csrf,
  });
  assert.equal(put.status, 200);
  const got = await request(srv.port, 'GET', '/api/v1/state', { cookie });
  assert.equal(got.status, 200);
  assert.equal(got.json.snapshot.version, 1);
  const liveDb = got.json.snapshot.databases.find((d) => d.serverDbId === dbId);
  assert.ok(liveDb, 'server database projected into mirror');
  assert.equal(liveDb.engine, 'MySQL');
  assert.equal(liveDb.serviceId, 'mysql');
  assert.ok(got.json.snapshot.databases.find((d) => d.serverDbId === dbId).live);
  const liveUser = got.json.snapshot.databaseUsers.find((u) => u.serverUserId === userId);
  assert.ok(liveUser);
  assert.equal(liveUser.password, '', 'passwords stripped from stored snapshot');

  // unauthenticated state access denied
  const anon = await request(srv.port, 'GET', '/api/v1/state');
  assert.equal(anon.status, 401);

  // --- auth login/logout ---
  const badLogin = await request(srv.port, 'POST', '/api/auth/login', {
    body: { email: 'owner@billucsolutions.co.ke', password: 'wrong-wrong-wrong-wrong' },
  });
  assert.equal(badLogin.status, 401);
  const logout = await request(srv.port, 'POST', '/api/auth/logout', { cookie, csrf });
  assert.equal(logout.status, 200);
  const afterLogout = await request(srv.port, 'GET', '/api/v1/databases', { cookie });
  assert.equal(afterLogout.status, 401);
  const login = await request(srv.port, 'POST', '/api/auth/login', {
    body: { email: 'owner@billucsolutions.co.ke', password: 'correct horse battery' },
  });
  assert.equal(login.status, 200);
  assert.ok(login.headers['set-cookie'].some((c) => c.startsWith('ps_session=')));

  srv.proc.kill();
  pdns.srv.close();
  doh.srv.close();
});
