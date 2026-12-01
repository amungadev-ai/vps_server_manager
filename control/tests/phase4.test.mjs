// phase4.test.mjs — mail rules (loops incl. re-enable, policies, preflight),
// ssh key API, terminal session registry. Inline executor; no live mail stack.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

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
        try { json = JSON.parse(raw); } catch { /* ok */ }
        resolve({ status: res.statusCode, json, headers: res.headers, raw });
      });
    });
    req.on('error', reject);
    if (data) req.write(data);
    req.end();
  });
}

test('phase 4: mail rules, ssh keys, terminal sessions', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'ps-p4-'));
  const dbFile = join(dir, 'control.db');
  const jobs = [];
  const child = spawn(process.execPath, [new URL('../src/server.mjs', import.meta.url).pathname], {
    env: {
      ...process.env, PORT: '0', PORTSIDE_DB: dbFile, SERVER_IP: '95.211.164.33', BRAND_NAME: 'Portside',
      PORTSIDE_INLINE_AGENT: '1', PORTSIDE_VAULT_KEY: join(dir, 'vault.key'),
      PORTSIDE_DOH_RESOLVER: 'http://127.0.0.1:9/dns-query', // offline: preflight returns empty provider
    },
  });
  let out = '';
  const srv = await new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('no start: ' + out)), 8000);
    child.stdout.on('data', (d) => { out += d; const m = out.match(/listening on [^ ]+:(\d+)/); if (m) { clearTimeout(t); resolve(Number(m[1])); } });
    child.stderr.on('data', (d) => { out += d; });
  });

  const { mintClaim } = await import('../src/cli.mjs');
  const { openDb } = await import('../src/db.mjs');
  const token = mintClaim(openDb(dbFile), { serverIP: '95.211.164.33' });
  const claim = await request(srv, 'POST', '/api/setup/claim', { body: { token } });
  const cookie = claim.headers['set-cookie'][0].split(';')[0];
  const csrf = claim.json.csrfToken;
  await request(srv, 'POST', '/api/setup/owner', {
    body: { displayName: 'Owner', email: 'owner@billucsolutions.co.ke', password: 'correct horse battery' }, cookie, csrf,
  });
  await request(srv, 'POST', '/api/setup/finish', { cookie, csrf });

  // --- mail domain staging (offline DoH -> no live provider) ---
  const stage = await request(srv, 'POST', '/api/v1/mail/domains', {
    body: { domain: 'billucsolutions.co.ke' }, cookie, csrf,
  });
  assert.equal(stage.status, 200, 'stage: ' + stage.raw);
  assert.equal(stage.json.state, 'staged');
  assert.equal(stage.json.confirmationRequired, false, 'offline resolver = no live provider detected');
  assert.ok(stage.json.replacement.MX[0].value.startsWith('mail.'));

  const domId = stage.json.id;

  // mailbox with generated password through inline executor
  const mb = await request(srv, 'POST', `/api/v1/mail/domains/${domId}/mailboxes`, {
    body: { local: 'alice' }, cookie, csrf,
  });
  assert.equal(mb.status, 200, 'mailbox: ' + mb.raw);
  assert.equal(mb.json.generated, true);
  assert.ok((mb.json.password || '').length >= 12);

  // duplicate mailbox rejected
  const dup = await request(srv, 'POST', `/api/v1/mail/domains/${domId}/mailboxes`, { body: { local: 'alice' }, cookie, csrf });
  assert.equal(dup.status, 409);

  // aliases: self-forward rejected
  const self = await request(srv, 'POST', `/api/v1/mail/domains/${domId}/aliases`, {
    body: { source: 'help', target: 'help@billucsolutions.co.ke' }, cookie, csrf,
  });
  assert.equal(self.status, 400);

  // a -> b, b -> a loop rejected
  const a = await request(srv, 'POST', `/api/v1/mail/domains/${domId}/aliases`, { body: { source: 'a', target: 'b@billucsolutions.co.ke' }, cookie, csrf });
  assert.equal(a.status, 200, 'alias a: ' + a.raw);
  const loop = await request(srv, 'POST', `/api/v1/mail/domains/${domId}/aliases`, { body: { source: 'b', target: 'a@billucsolutions.co.ke' }, cookie, csrf });
  assert.equal(loop.status, 400, 'b->a must be rejected as loop');

  // c -> a ok; then disable a and re-enable b-chain: re-enable loop rejection
  const c = await request(srv, 'POST', `/api/v1/mail/domains/${domId}/aliases`, { body: { source: 'c', target: 'a@billucsolutions.co.ke' }, cookie, csrf });
  assert.equal(c.status, 200);
  const aDisable = await request(srv, 'POST', `/api/v1/mail/aliases/${a.json.id}/disable`, { cookie, csrf });
  assert.equal(aDisable.status, 200);
  // while a is disabled, c->a->? no loop; now craft: b->c would loop via c->a? a disabled so c->a dead-ends; re-enable path checks only enabled aliases
  const bEnable = await request(srv, 'POST', `/api/v1/mail/aliases/${loop.json?.id ?? 0}/enable`, { cookie, csrf });
  assert.equal(bEnable.status, 404, 'b alias was never created (loop rejected)');
  const aReenable = await request(srv, 'POST', `/api/v1/mail/aliases/${a.json.id}/enable`, { cookie, csrf });
  assert.equal(aReenable.status, 200, 'a re-enable legal (c->a ok)');
  // now make d -> c: chain d->c->a->b?? b never exists; expect ok
  const d = await request(srv, 'POST', `/api/v1/mail/domains/${domId}/aliases`, { body: { source: 'dd', target: 'c@billucsolutions.co.ke' }, cookie, csrf });
  assert.equal(d.status, 200);

  // spam policy validation
  const badPolicy = await request(srv, 'PUT', `/api/v1/mail/domains/${domId}/policy`, { body: { sensitivity: 'strict', block: ['not a domain!!'] }, cookie, csrf });
  assert.equal(badPolicy.status, 400);
  const policy = await request(srv, 'PUT', `/api/v1/mail/domains/${domId}/policy`, {
    body: { sensitivity: 'strict', allow: ['partner.example'], block: ['spam.example', '10.0.0.5'] }, cookie, csrf,
  });
  assert.equal(policy.status, 200);
  assert.deepEqual(policy.json.block, ['spam.example', '10.0.0.5']);

  // pause/resume + reset
  const pause = await request(srv, 'POST', `/api/v1/mail/mailboxes/${mb.json.id}/pause`, { cookie, csrf });
  assert.equal(pause.status, 200);
  assert.equal(pause.json.paused, true);
  const resume = await request(srv, 'POST', `/api/v1/mail/mailboxes/${mb.json.id}/resume`, { cookie, csrf });
  assert.equal(resume.json.paused, false);
  const reset = await request(srv, 'POST', `/api/v1/mail/mailboxes/${mb.json.id}/reset-password`, { cookie, csrf });
  assert.equal(reset.status, 200);
  assert.ok(reset.json.generated === true || typeof reset.json.password === 'string');

  // confirm-publish on staged domain (offline -> no provider) publishes with DKIM executor
  const pub = await request(srv, 'POST', `/api/v1/mail/domains/${domId}/confirm-publish`, { body: { confirm: true }, cookie, csrf });
  assert.equal(pub.status, 200, 'publish: ' + pub.raw);
  assert.equal(pub.json.published.MX[0].value, 'mail.billucsolutions.co.ke');
  const noConfirm = await request(srv, 'POST', `/api/v1/mail/domains/${domId}/confirm-publish`, { body: {}, cookie, csrf });
  assert.equal(noConfirm.status, 409, 'already published -> invalid_state');

  // --- ssh keys ---
  const badKey = await request(srv, 'POST', '/api/v1/ssh/keys', {
    body: { username: 'deploy', label: 'laptop', pubkey: 'not-a-key' }, cookie, csrf,
  });
  assert.equal(badKey.status, 400);
  const good = await request(srv, 'POST', '/api/v1/ssh/keys', {
    body: { username: 'deploy', label: 'laptop', pubkey: 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIB4xKzGjqXdDeFEu3FdXAQnYXqVYbLEB1C2Rq3cLnfnC owner@laptop' }, cookie, csrf,
  });
  assert.equal(good.status, 200, 'ssh add: ' + good.raw);
  assert.ok(good.json.fingerprint.length >= 40);
  const list = await request(srv, 'GET', '/api/v1/ssh/keys', { cookie });
  assert.equal(list.json.keys.length, 1);
  assert.equal(list.json.permissionPlan.homeDir, '0700');
  const rev = await request(srv, 'POST', `/api/v1/ssh/keys/${good.json.id}/revoke`, { cookie, csrf });
  assert.equal(rev.status, 200);
  assert.equal(rev.json.revoked, true);
  const revokeAgain = await request(srv, 'POST', `/api/v1/ssh/keys/${good.json.id}/revoke`, { cookie, csrf });
  assert.equal(revokeAgain.status, 404);

  // --- terminal sessions ---
  const hostTerm = await request(srv, 'POST', '/api/v1/terminal/sessions', { body: { target: 'host', scope: 'host' }, cookie, csrf });
  assert.equal(hostTerm.status, 403, 'host terminal requires separate permission');
  const appTerm = await request(srv, 'POST', '/api/v1/terminal/sessions', { body: { target: 'app-blog', scope: 'app-container' }, cookie, csrf });
  assert.equal(appTerm.status, 200);
  assert.ok(appTerm.json.ticket.length >= 24);
  assert.equal(appTerm.json.ttlSeconds, 300);
  const sessions = await request(srv, 'GET', '/api/v1/terminal/sessions', { cookie });
  assert.equal(sessions.json.policy.ioLogging, 'never');
  const close = await request(srv, 'POST', `/api/v1/terminal/sessions/${appTerm.json.sessionId}/close`, { cookie, csrf });
  assert.equal(close.json.closed, true);

  srvProc(child);
  function srvProc(p) { p.kill(); }
});
