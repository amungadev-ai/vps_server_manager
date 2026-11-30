// access.mjs — SSH key management (agent-mediated authorized_keys writes with
// the prototype's permission plan) and the terminal gateway session registry.
// Terminal I/O is NEVER logged verbatim: only open/close metadata lands in audit.
import { audit } from './db.mjs';
import { ApiError } from './setup.mjs';
import crypto from 'node:crypto';

function fail(status, code, message) { throw new ApiError(status, code, message); }

const MANAGED_USERS = /^(deploy|portside|[a-z][a-z0-9_-]{1,31})$/;
const SSH_KEY_RE = /^(ssh-ed25519|ssh-rsa|ecdsa-sha2-nistp256) [A-Za-z0-9+/=]{40,700}( [^\s]{0,80})?$/;

export function fingerprint(pubkey) {
  const b64 = String(pubkey).trim().split(/\s+/)[1];
  return crypto.createHash('sha256').update(Buffer.from(b64 || '', 'base64')).digest('base64');
}

export function accessRoutes(env, executor) {
  return [
    {
      method: 'GET', path: '/api/v1/ssh/keys', auth: 'session',
      handler(ctx) {
        return {
          keys: ctx.db.prepare('SELECT id, username, label, fingerprint, state, created_at, revoked_at FROM ssh_keys ORDER BY id DESC').all(),
          // prototype permission plan for managed users
          permissionPlan: { homeDir: '0700', authorizedKeys: '0600', publicKeyExports: '0644' },
        };
      },
    },
    {
      method: 'POST', path: /^\/api\/v1\/ssh\/keys$/, auth: 'session',
      handler: async (ctx) => {
        const username = String(ctx.body?.username || '').trim();
        const label = String(ctx.body?.label || '').trim().slice(0, 80);
        const pubkey = String(ctx.body?.pubkey || '').trim();
        if (!MANAGED_USERS.test(username)) fail(400, 'invalid_request', 'Enter a managed Linux user name.');
        if (!label) fail(400, 'invalid_request', 'Give the key a label.');
        if (!SSH_KEY_RE.test(pubkey)) fail(400, 'invalid_request', 'Enter a valid OpenSSH public key (ed25519/rsa/ecdsa).');
        const fp = fingerprint(pubkey);
        if (ctx.db.prepare('SELECT id FROM ssh_keys WHERE fingerprint = ? AND state = ?').get(fp, 'active')) {
          fail(409, 'exists', 'That key is already installed.');
        }
        const r = await executor('ssh.key', { op: 'install', username, pubkey, label, fingerprint: fp });
        if (r && r.ok === false) fail(502, 'agent_failed', r.err || 'key installation failed on the host');
        const ir = ctx.db.prepare('INSERT INTO ssh_keys (username, label, pubkey, fingerprint, added_by) VALUES (?,?,?,?,?)')
          .run(username, label, pubkey, fp, ctx.session?.displayName || 'owner');
        audit(ctx.db, 'owner', 'ssh.key_installed', `ssh-key/${ir.lastInsertRowid}`, { username, label, fingerprint: fp }, ctx.requestId);
        return { id: Number(ir.lastInsertRowid), fingerprint: fp, installed: true };
      },
    },
    // Revocation: removes the key AND blocks subsequent authentication — the
    // agent rewrites authorized_keys atomically (tmp+rename) with 0700/0600/0644.
    {
      method: 'POST', path: /^\/api\/v1\/ssh\/keys\/(\d+)\/revoke$/, auth: 'session',
      handler: async (ctx) => {
        const id = Number(ctx.params[0]);
        const key = ctx.db.prepare('SELECT * FROM ssh_keys WHERE id = ? AND state = ?').get(id, 'active');
        if (!key) fail(404, 'not_found', 'Active key not found.');
        const r = await executor('ssh.key', { op: 'revoke', username: key.username, fingerprint: key.fingerprint, pubkey: key.pubkey });
        if (r && r.ok === false) fail(502, 'agent_failed', r.err || 'revocation failed on the host');
        ctx.db.prepare("UPDATE ssh_keys SET state='revoked', revoked_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id = ?").run(id);
        audit(ctx.db, 'owner', 'ssh.key_revoked', `ssh-key/${id}`, { username: key.username, fingerprint: key.fingerprint }, ctx.requestId);
        return { revoked: true };
      },
    },
    {
      method: 'GET', path: /^\/api\/v1\/ssh\/users\/([^/]+)\/authorized-keys$/, auth: 'session',
      handler: async (ctx) => {
        const username = ctx.params[0];
        if (!MANAGED_USERS.test(username)) fail(400, 'invalid_request', 'Enter a managed Linux user name.');
        const r = await executor('ssh.list', { username });
        return { username, keys: r?.keys || [], modes: r?.modes || null };
      },
    },
    // Terminal session registry: short-lived, scoped, metadata-only audit.
    {
      method: 'POST', path: '/api/v1/terminal/sessions', auth: 'session',
      handler(ctx) {
        const target = String(ctx.body?.target || '').trim();
        const scope = ctx.body?.scope === 'host' ? 'host' : 'app-container';
        if (scope === 'app-container' && !/^[a-z0-9][a-z0-9-]{1,62}$/.test(target)) {
          fail(400, 'invalid_request', 'Terminal target must be an application container name.');
        }
        if (scope === 'host' && !(ctx.session?.flags || '').includes('host-terminal')) {
          // host-level access is a separate explicit permission
          fail(403, 'host_terminal_not_granted', 'Host-level terminal requires the separate host-terminal permission.');
        }
        const token = crypto.randomBytes(24).toString('base64url'); // short-lived ws ticket
        const r = ctx.db.prepare('INSERT INTO terminal_sessions (target, scope) VALUES (?,?)').run(target, scope);
        ctx.db.prepare("UPDATE terminal_sessions SET created_at = created_at WHERE id = ?").run(Number(r.lastInsertRowid));
        audit(ctx.db, 'owner', 'terminal.session_opened', `terminal/${r.lastInsertRowid}`, { target, scope, ttlSeconds: 300 }, ctx.requestId);
        return { sessionId: Number(r.lastInsertRowid), ticket: token, ttlSeconds: 300, scope, target };
      },
    },
    {
      method: 'POST', path: /^\/api\/v1\/terminal\/sessions\/(\d+)\/close$/, auth: 'session',
      handler(ctx) {
        const id = Number(ctx.params[0]);
        ctx.db.prepare("UPDATE terminal_sessions SET closed_at = strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id = ? AND closed_at IS NULL").run(id);
        const s = ctx.db.prepare('SELECT * FROM terminal_sessions WHERE id = ?').get(id);
        audit(ctx.db, 'owner', 'terminal.session_closed', `terminal/${id}`, { durationOpen: s ? 'recorded' : 'unknown' }, ctx.requestId);
        return { closed: true };
      },
    },
    {
      method: 'GET', path: '/api/v1/terminal/sessions', auth: 'session',
      handler(ctx) {
        return {
          sessions: ctx.db.prepare('SELECT id, target, scope, created_at, closed_at FROM terminal_sessions ORDER BY id DESC LIMIT 25').all(),
          policy: { ttlSeconds: 300, scopeDefault: 'app-container', ioLogging: 'never', hostScope: 'separate explicit permission' },
        };
      },
    },
  ];
}
