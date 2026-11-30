// cli.mjs — operator commands: mint/revoke setup claims (the installer calls mint).
// Usage: node src/cli.mjs <command> [args]
import crypto from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { openDb, audit } from './db.mjs';
import { enrollJoinToken } from './agentapi.mjs';

const DB_PATH = process.env.PORTSIDE_DB || new URL('../../data/control.db', import.meta.url).pathname;
const db = openDb(DB_PATH);

export function mintClaim(db2, { ttlHours = 72, serverIP } = {}) {
  const token = crypto.randomBytes(36).toString('base64url'); // 48 chars, well above the 32-char minimum
  db2.prepare('UPDATE claims SET revoked_at = strftime(\'%Y-%m-%dT%H:%M:%fZ\',\'now\') WHERE claimed_at IS NULL AND revoked_at IS NULL').run();
  const expires = new Date(Date.now() + ttlHours * 3600 * 1000).toISOString();
  db2.prepare('INSERT INTO claims (token_hash, expires_at) VALUES (?,?)')
    .run(crypto.createHash('sha256').update(token).digest('hex'), expires);
  if (serverIP) db2.prepare('UPDATE instances SET server_ip = ? WHERE id = 1').run(serverIP);
  audit(db2, 'operator', 'claim.minted', 'claims', { ttlHours });
  return token;
}

export function revokeClaims(db2) {
  const r = db2.prepare("UPDATE claims SET revoked_at = strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE claimed_at IS NULL AND revoked_at IS NULL").run();
  audit(db2, 'operator', 'claim.revoked_all', 'claims', { count: r.changes });
  return r.changes;
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
const [cmd] = process.argv.slice(2);
if (isMain) {
  if (cmd === 'claim-mint') {
    const token = mintClaim(db, { ttlHours: Number(process.env.PORTSIDE_CLAIM_TTL_HOURS || 72), serverIP: process.env.SERVER_IP });
    if (process.env.PORTSIDE_CLAIM_FILE) {
      const { writeFileSync, chmodSync } = await import('node:fs');
      writeFileSync(process.env.PORTSIDE_CLAIM_FILE, token + '\n');
      chmodSync(process.env.PORTSIDE_CLAIM_FILE, 0o600);
    }
    console.log(token);
  } else if (cmd === 'claim-revoke') {
    console.log(`revoked ${revokeClaims(db)} unclaimed claim(s)`);
  } else if (cmd === 'agent-join-token') {
    console.log(enrollJoinToken(db, { name: process.argv[3] || 'host-agent' }));
  } else if (cmd === 'state') {
    console.log(JSON.stringify(db.prepare('SELECT state, server_ip, dashboard_mode, dashboard_domain, dashboard_active_url FROM instances WHERE id = 1').get(), null, 2));
  } else {
    console.error('usage: node src/cli.mjs <claim-mint|claim-revoke|agent-join-token|state>');
    process.exit(2);
  }
}
