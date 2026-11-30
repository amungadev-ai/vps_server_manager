// setup.mjs — the setup contract from contracts/setup.openapi.json, plus settings, config and health.
// Every handler returns via the helpers below; mutations are audited.
import { audit } from './db.mjs';
import { createSession, readSession, requireCsrf, cookieHeader, hashToken, hashPassword, verifyPassword, COOKIE_NAME } from './session.mjs';
import { publicConfig, brandName } from './config.mjs';

export class ApiError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

const HOSTNAME_RE = /^(?=.{1,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)(\.[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)+$/;

function exactKeys(body, spec) {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    throw new ApiError(400, 'invalid_request', 'JSON object body required');
  }
  for (const k of Object.keys(body)) if (!(k in spec)) throw new ApiError(400, 'invalid_request', `unknown field: ${k}`);
  for (const [k, t] of Object.entries(spec)) {
    const v = body[k];
    if (t.required && (v === undefined || v === null)) throw new ApiError(400, 'invalid_request', `missing field: ${k}`);
    if (v === undefined) continue;
    if (t.min !== undefined && String(v).length < t.min) throw new ApiError(400, 'invalid_request', `field too short: ${k}`);
    if (t.max !== undefined && String(v).length > t.max) throw new ApiError(400, 'invalid_request', `field too long: ${k}`);
  }
  return body;
}

function instance(db) {
  return db.prepare('SELECT * FROM instances WHERE id = 1').get();
}

function dashboardAddress(inst) {
  const mode = inst.dashboard_mode || 'ip';
  const serverIP = inst.server_ip;
  const domain = inst.dashboard_domain || null;
  const verification = inst.address_verification || 'active';
  const activeURL = inst.dashboard_active_url || `http://${serverIP}`;
  return { mode, serverIP, activeURL, requestedDomain: mode === 'domain' ? domain : null, verification, problem: null };
}

function sessionGuard(ctx, { csrf = true } = {}) {
  if (!ctx.session) throw new ApiError(401, 'unauthorized', 'sign in required');
  if (csrf && !requireCsrf(ctx.req, ctx.session)) throw new ApiError(403, 'csrf_invalid', 'CSRF header missing or wrong');
}

function setCookieHeader(ctx, session, secure) {
  ctx.resHeaders.push(['Set-Cookie', cookieHeader(session, secure)]);
}

function touchState(db, patch) {
  const sets = Object.keys(patch).map((k) => `${k} = ?`).join(', ');
  db.prepare(`UPDATE instances SET ${sets}, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id = 1`)
    .run(...Object.values(patch));
}

export const routes = [
  // ---- setup contract ----
  {
    method: 'GET', path: '/api/setup/status', auth: 'none',
    handler(ctx) {
      const inst = instance(ctx.db);
      const https = inst.dashboard_mode === 'domain' && inst.address_verification === 'active' ? 'valid' : 'pending';
      return { state: inst.state, serverIP: inst.server_ip, https, mfaRequired: false };
    },
  },
  {
    method: 'POST', path: '/api/setup/claim', auth: 'none',
    handler(ctx) {
      const { token } = exactKeys(ctx.body, { token: { required: true, min: 32, max: 2048 } });
      const inst = instance(ctx.db);
      if (inst.state !== 'unclaimed') throw new ApiError(409, 'state_conflict', 'instance is not awaiting a claim');
      const row = ctx.db.prepare('SELECT * FROM claims WHERE token_hash = ?').get(hashToken(token));
      if (!row || row.revoked_at || row.claimed_at || row.expires_at < new Date().toISOString()) {
        throw new ApiError(409, 'claim_invalid', 'claim token invalid, expired or already used');
      }
      ctx.db.prepare('UPDATE claims SET claimed_at = strftime(\'%Y-%m-%dT%H:%M:%fZ\',\'now\') WHERE id = ?').run(row.id);
      touchState(ctx.db, { state: 'claimed' });
      const session = createSession(ctx.db, null);
      setCookieHeader(ctx, session, ctx.secure);
      audit(ctx.db, 'anonymous', 'setup.claimed', 'instance/1', null, ctx.requestId);
      return { next: '/setup/owner', expiresAt: session.expiresAt, csrfToken: session.csrf };
    },
  },
  {
    method: 'POST', path: '/api/setup/owner', auth: 'session',
    handler(ctx) {
      sessionGuard(ctx);
      if (instance(ctx.db).state !== 'claimed') throw new ApiError(409, 'state_conflict', 'no open claim session');
      const body = exactKeys(ctx.body, {
        displayName: { required: true, min: 1, max: 60 },
        email: { max: 254 },
        password: { required: true, min: 12, max: 128 },
      });
      if (body.email !== undefined && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
        throw new ApiError(400, 'invalid_request', 'email is not valid');
      }
      ctx.db.prepare('INSERT INTO users (display_name, email, password_hash, role) VALUES (?,?,?,?)')
        .run(body.displayName, body.email ?? null, hashPassword(body.password), 'owner');
      touchState(ctx.db, { state: 'owner_created' });
      audit(ctx.db, 'anonymous', 'setup.owner_created', 'user', { displayName: body.displayName }, ctx.requestId);
      return {};
    },
  },
  {
    method: 'PUT', path: '/api/setup/address', auth: 'session',
    handler(ctx) {
      sessionGuard(ctx);
      const state = instance(ctx.db).state;
      if (state !== 'claimed' && state !== 'owner_created') throw new ApiError(409, 'state_conflict', 'setup already finished');
      return applyAddress(ctx);
    },
  },
  {
    method: 'POST', path: '/api/setup/finish', auth: 'session',
    handler(ctx) {
      sessionGuard(ctx);
      if (instance(ctx.db).state !== 'owner_created') throw new ApiError(409, 'state_conflict', 'owner must be created first');
      touchState(ctx.db, { state: 'ready' });
      audit(ctx.db, 'setup', 'setup.finished', 'instance/1', null, ctx.requestId);
      return { state: 'ready', next: '/overview' };
    },
  },

  // ---- settings ----
  {
    method: 'GET', path: '/api/settings/dashboard-address', auth: 'session',
    handler(ctx) {
      sessionGuard(ctx, { csrf: false });
      return dashboardAddress(instance(ctx.db));
    },
  },
  {
    method: 'PUT', path: '/api/settings/dashboard-address', auth: 'session',
    handler(ctx) {
      sessionGuard(ctx);
      return applyAddress(ctx);
    },
  },
  {
    method: 'GET', path: '/api/settings/security', auth: 'session',
    handler(ctx) {
      sessionGuard(ctx, { csrf: false });
      const user = ctx.db.prepare('SELECT mfa_enabled FROM users WHERE role = ? ORDER BY id LIMIT 1').get('owner');
      return { mfaEnabled: !!user?.mfa_enabled, mfaEnrollmentAvailable: true };
    },
  },

  // ---- configuration API (serves BRAND_NAME to the UI's PlatformBrand binding) ----
  {
    method: 'GET', path: '/api/config', auth: 'none',
    handler(ctx) { return publicConfig(ctx.db, ctx.env); },
  },
  {
    method: 'GET', path: '/api/health', auth: 'none',
    handler(ctx) { return { ok: true, brand: brandName(ctx.db, ctx.env), state: instance(ctx.db).state }; },
  },

  // ---- owner login/logout (returning sessions; the setup claim issued the first) ----
  {
    method: 'POST', path: '/api/auth/login', auth: 'none',
    handler(ctx) {
      const body = exactKeys(ctx.body, { email: { required: true, max: 254 }, password: { required: true, min: 12, max: 128 } });
      const user = ctx.db.prepare('SELECT * FROM users WHERE email = ?').get(String(body.email).toLowerCase());
      if (!user || !verifyPassword(body.password, user.password_hash)) {
        throw new ApiError(401, 'invalid_credentials', 'email or password is wrong');
      }
      const session = createSession(ctx.db, user.id);
      setCookieHeader(ctx, session, ctx.secure);
      audit(ctx.db, user.display_name, 'auth.login', `user/${user.id}`, null, ctx.requestId);
      return { ok: true, displayName: user.display_name, csrfToken: session.csrf };
    },
  },
  {
    method: 'POST', path: '/api/auth/logout', auth: 'session',
    handler(ctx) {
      if (ctx.session) {
        ctx.db.prepare('DELETE FROM sessions WHERE id = ?').run(ctx.session.id);
        audit(ctx.db, 'owner', 'auth.logout', `session/${ctx.session.id}`, null, ctx.requestId);
      }
      ctx.resHeaders.push(['Set-Cookie', `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`]);
      ctx.resHeaders.push(['Set-Cookie', 'ps_csrf=; Path=/; SameSite=Strict; Max-Age=0']);
      return { ok: true };
    },
  },
];

function applyAddress(ctx) {
  const body = exactKeys(ctx.body, { mode: { required: true }, domain: {} });
  if (body.mode !== 'ip' && body.mode !== 'domain') throw new ApiError(400, 'invalid_request', 'mode must be ip or domain');
  let domain = null, verification = 'active', activeURL;
  const serverIP = instance(ctx.db).server_ip;
  if (body.mode === 'domain') {
    domain = String(body.domain ?? '').toLowerCase().trim();
    if (!domain || domain.length > 253 || !HOSTNAME_RE.test(domain)) {
      throw new ApiError(400, 'invalid_request', 'domain must be a valid hostname');
    }
    verification = 'pending_dns';
    activeURL = `https://${domain}`;
  } else {
    activeURL = `http://${serverIP}`;
  }
  touchState(ctx.db, {
    dashboard_mode: body.mode, dashboard_domain: domain,
    dashboard_active_url: activeURL, address_verification: verification,
  });
  audit(ctx.db, 'setup', 'setup.address_set', 'instance/1', { mode: body.mode, domain }, ctx.requestId);
  return dashboardAddress(instance(ctx.db));
}

// Helpers shared with the server and tests.
export { readSession, instance, dashboardAddress };
