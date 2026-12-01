// session.mjs — cookie sessions, CSRF, password hashing (scrypt). Uses the sessions/users tables.
import crypto from 'node:crypto';

const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
export const COOKIE_NAME = 'ps_session';
export const CSRF_HEADER = 'x-csrf-token';

const b64 = (buf) => Buffer.from(buf).toString('base64url');

export function hashToken(token) {
  return crypto.createHash('sha256').update(String(token)).digest('hex');
}

export function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const N = 16384, r = 8, p = 1;
  const hash = crypto.scryptSync(String(password), salt, 64, { N, r, p });
  return `scrypt$${N}$${r}$${p}$${salt.toString('base64')}$${hash.toString('base64')}`;
}

export function verifyPassword(password, stored) {
  const [scheme, N, r, p, saltB64, hashB64] = String(stored).split('$');
  if (scheme !== 'scrypt') return false;
  const salt = Buffer.from(saltB64, 'base64');
  const expected = Buffer.from(hashB64, 'base64');
  const actual = crypto.scryptSync(String(password), salt, expected.length, { N: +N, r: +r, p: +p });
  return actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
}

function expiryIso(ms = SESSION_TTL_MS) {
  return new Date(Date.now() + ms).toISOString();
}

export function createSession(db, userId = null) {
  const token = b64(crypto.randomBytes(32));
  const csrf = b64(crypto.randomBytes(32));
  db.prepare('INSERT INTO sessions (token_hash, user_id, csrf_token, expires_at) VALUES (?,?,?,?)')
    .run(hashToken(token), userId, csrf, expiryIso());
  return { token, csrf, expiresAt: expiryIso() };
}

export function readSession(db, cookieHeader) {
  if (!cookieHeader) return null;
  const m = String(cookieHeader).match(new RegExp(`${COOKIE_NAME}=([^;\\s]+)`));
  if (!m) return null;
  const row = db.prepare('SELECT * FROM sessions WHERE token_hash = ?').get(hashToken(m[1]));
  if (!row || row.expires_at < new Date().toISOString()) return null;
  return row;
}

export function requireCsrf(req, session) {
  const header = String(req.headers[CSRF_HEADER] || '');
  return header.length > 0 && header === session.csrf_token;
}

export function cookieHeader(session, secure) {
  const flags = [`${COOKIE_NAME}=${session.token}`, 'Path=/', 'HttpOnly', 'SameSite=Lax', `Max-Age=${SESSION_TTL_MS / 1000}`];
  if (secure) flags.push('Secure');
  // JS-readable CSRF companion cookie: the live bridge reads it and echoes it
  // in X-CSRF-Token; the server compares it with the stored session csrf.
  // createSession returns `csrf` while session rows carry `csrf_token` — accept
  // both, otherwise the cookie is literally "ps_csrf=undefined" and every
  // bridge push fails CSRF validation.
  const csrf = session.csrf ?? session.csrf_token;
  const csrfFlags = [`ps_csrf=${csrf}`, 'Path=/', 'SameSite=Strict', `Max-Age=${SESSION_TTL_MS / 1000}`];
  if (secure) csrfFlags.push('Secure');
  return [flags.join('; '), csrfFlags.join('; ')];
}
