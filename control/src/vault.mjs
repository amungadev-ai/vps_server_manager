// vault.mjs — AES-256-GCM secret store. Master key lives OUTSIDE the database
// (file with 0600, provided by the installer); values are sealed per-record.
import crypto from 'node:crypto';
import { readFileSync, existsSync, writeFileSync, mkdirSync, chmodSync } from 'node:fs';
import { dirname } from 'node:path';

let KEY = null;

export function openVault(keyFile) {
  if (!existsSync(keyFile)) {
    mkdirSync(dirname(keyFile), { recursive: true });
    writeFileSync(keyFile, crypto.randomBytes(32), { mode: 0o600 });
    chmodSync(keyFile, 0o600);
  }
  KEY = readFileSync(keyFile);
  if (KEY.length !== 32) throw new Error('vault master key must be 32 bytes');
}

export function seal(plaintext) {
  if (!KEY) throw new Error('vault not opened');
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', KEY, iv);
  const enc = Buffer.concat([cipher.update(String(plaintext), 'utf8'), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), enc]);
}

export function open(blob) {
  if (!KEY) throw new Error('vault not opened');
  const buf = Buffer.isBuffer(blob) ? blob : Buffer.from(blob);
  const iv = buf.subarray(0, 12), tag = buf.subarray(12, 28), data = buf.subarray(28);
  const decipher = crypto.createDecipheriv('aes-256-gcm', KEY, iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(data), decipher.final()]).toString('utf8');
}

// convenience CRUD against the vault table
export function putSecret(db, key, value) {
  db.prepare(`INSERT INTO vault (key, value, updated_at) VALUES (?, ?, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
              ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`)
    .run(key, seal(value));
}

export function getSecret(db, key) {
  const row = db.prepare('SELECT value FROM vault WHERE key = ?').get(key);
  return row ? open(row.value) : null;
}

export function deleteSecret(db, key) {
  db.prepare('DELETE FROM vault WHERE key = ?').run(key);
}

export function randomPassword(length = 24) {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
  const bytes = crypto.randomBytes(length);
  return [...bytes].map((b) => alphabet[b % alphabet.length]).join('');
}
