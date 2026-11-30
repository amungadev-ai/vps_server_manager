// db.mjs — SQLite (node:sqlite) with ordered migrations. Zero dependencies.
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const MIGRATIONS = [
  {
    id: '0001_init',
    sql: `
      CREATE TABLE instances (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        state TEXT NOT NULL DEFAULT 'unclaimed'
          CHECK (state IN ('unclaimed','claimed','owner_created','ready')),
        server_ip TEXT NOT NULL DEFAULT '',
        brand_name TEXT NOT NULL DEFAULT '',
        dashboard_mode TEXT,
        dashboard_domain TEXT,
        dashboard_active_url TEXT,
        address_verification TEXT,
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
        updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
      );
      INSERT INTO instances (id) VALUES (1);

      CREATE TABLE users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        display_name TEXT NOT NULL,
        email TEXT UNIQUE,
        password_hash TEXT NOT NULL,
        role TEXT NOT NULL DEFAULT 'owner',
        mfa_secret TEXT,
        mfa_enabled INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
      );

      CREATE TABLE sessions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        token_hash TEXT UNIQUE NOT NULL,
        user_id INTEGER REFERENCES users(id),
        csrf_token TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
        expires_at TEXT NOT NULL
      );

      CREATE TABLE claims (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        token_hash TEXT UNIQUE NOT NULL,
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
        expires_at TEXT NOT NULL,
        claimed_at TEXT,
        revoked_at TEXT
      );

      CREATE TABLE audit_log (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        ts TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
        actor TEXT NOT NULL,
        action TEXT NOT NULL,
        target TEXT,
        meta TEXT,
        request_id TEXT
      );

      CREATE TABLE applications (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        slug TEXT UNIQUE NOT NULL,
        runtime TEXT,
        status TEXT NOT NULL DEFAULT 'unassigned',
        port INTEGER,
        memory_mb INTEGER,
        health_path TEXT,
        restart_policy TEXT,
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
        updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
      );

      CREATE TABLE application_domains (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        app_id INTEGER NOT NULL REFERENCES applications(id) ON DELETE CASCADE,
        kind TEXT NOT NULL CHECK (kind IN ('automatic','custom')),
        hostname TEXT UNIQUE NOT NULL,
        verification TEXT NOT NULL DEFAULT 'pending_dns',
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
      );

      CREATE TABLE databases (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        engine TEXT NOT NULL CHECK (engine IN ('mysql','postgresql')),
        name TEXT NOT NULL,
        app_id INTEGER REFERENCES applications(id),
        state TEXT NOT NULL DEFAULT 'active',
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
        UNIQUE (engine, name)
      );

      CREATE TABLE files_metadata (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        app_id INTEGER NOT NULL REFERENCES applications(id) ON DELETE CASCADE,
        path TEXT NOT NULL,
        size INTEGER,
        mtime TEXT,
        content_ref TEXT,
        UNIQUE (app_id, path)
      );

      CREATE TABLE releases (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        app_id INTEGER NOT NULL REFERENCES applications(id) ON DELETE CASCADE,
        version TEXT NOT NULL,
        digest TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'built',
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
        promoted_at TEXT
      );

      CREATE TABLE jobs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        kind TEXT NOT NULL,
        app_id INTEGER REFERENCES applications(id),
        payload TEXT,
        status TEXT NOT NULL DEFAULT 'queued',
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
        updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
      );

      CREATE TABLE settings (
        key TEXT PRIMARY KEY,
        value TEXT
      );

      CREATE INDEX idx_audit_ts ON audit_log(ts);
      CREATE INDEX idx_audit_action ON audit_log(action);
    `,
  },
  {
    id: '0002_databases_dns_agent',
    sql: `
      CREATE TABLE agent_credentials (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        pubkey TEXT,
        token_hash TEXT UNIQUE NOT NULL,
        enrolled_at TEXT,
        revoked_at TEXT,
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
      );

      CREATE TABLE vault (
        key TEXT PRIMARY KEY,
        value BLOB NOT NULL,
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
        updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
      );

      CREATE TABLE database_users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        engine TEXT NOT NULL CHECK (engine IN ('mysql','postgresql')),
        name TEXT NOT NULL,
        password_ref TEXT NOT NULL,
        profile TEXT NOT NULL DEFAULT 'writer'
          CHECK (profile IN ('reader','writer','manager','owner')),
        grants_json TEXT,
        revoked_at TEXT,
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
        UNIQUE (engine, name)
      );

      CREATE TABLE database_grants (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL REFERENCES database_users(id) ON DELETE CASCADE,
        database_id INTEGER NOT NULL REFERENCES databases(id) ON DELETE CASCADE,
        matrix_json TEXT,
        UNIQUE (user_id, database_id)
      );

      CREATE TABLE remote_policies (
        database_id INTEGER PRIMARY KEY REFERENCES databases(id) ON DELETE CASCADE,
        mode TEXT NOT NULL DEFAULT 'private'
          CHECK (mode IN ('private','tunnel','direct')),
        cidrs_json TEXT,
        tls_required INTEGER NOT NULL DEFAULT 1,
        updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
      );

      CREATE TABLE state_store (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        snapshot TEXT NOT NULL,
        updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
      );

      CREATE INDEX idx_databases_app ON databases(app_id);
    `,
  },
  {
    id: '0003_app_env_flag',
    sql: `ALTER TABLE applications ADD COLUMN env_needs_redeploy INTEGER NOT NULL DEFAULT 0;`,
  },
  {
    id: '0004_mail_ssh_terminal',
    sql: `
      CREATE TABLE mail_domains (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        domain TEXT UNIQUE NOT NULL,
        state TEXT NOT NULL DEFAULT 'staged'
          CHECK (state IN ('staged','published','disabled')),
        published_json TEXT,
        provider_json TEXT,
        confirmed_by TEXT,
        confirmed_at TEXT,
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
      );

      CREATE TABLE mailboxes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        mail_domain_id INTEGER NOT NULL REFERENCES mail_domains(id) ON DELETE CASCADE,
        local TEXT NOT NULL,
        password_ref TEXT NOT NULL,
        quota_mb INTEGER NOT NULL DEFAULT 1024,
        paused INTEGER NOT NULL DEFAULT 0,
        password_policy TEXT NOT NULL DEFAULT 'generated',
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
        UNIQUE (mail_domain_id, local)
      );

      CREATE TABLE mail_aliases (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        mail_domain_id INTEGER NOT NULL REFERENCES mail_domains(id) ON DELETE CASCADE,
        source_local TEXT NOT NULL,
        target TEXT NOT NULL,
        enabled INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
        UNIQUE (mail_domain_id, source_local, target)
      );

      CREATE TABLE mail_policies (
        mail_domain_id INTEGER PRIMARY KEY REFERENCES mail_domains(id) ON DELETE CASCADE,
        sensitivity TEXT NOT NULL DEFAULT 'balanced'
          CHECK (sensitivity IN ('lenient','balanced','strict')),
        allow_json TEXT NOT NULL DEFAULT '[]',
        block_json TEXT NOT NULL DEFAULT '[]',
        quarantine_retention_days INTEGER NOT NULL DEFAULT 14,
        updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
      );

      CREATE TABLE ssh_keys (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL,
        label TEXT NOT NULL,
        pubkey TEXT NOT NULL,
        fingerprint TEXT NOT NULL,
        state TEXT NOT NULL DEFAULT 'active' CHECK (state IN ('active','revoked')),
        added_by TEXT,
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
        revoked_at TEXT
      );

      CREATE TABLE terminal_sessions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        target TEXT NOT NULL,
        scope TEXT NOT NULL CHECK (scope IN ('app-container','host')),
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
        closed_at TEXT
      );

      CREATE INDEX idx_mailboxes_domain ON mailboxes(mail_domain_id);
      CREATE INDEX idx_ssh_keys_user ON ssh_keys(username);
    `,
  },
];

export function openDb(path) {
  if (path !== ':memory:') mkdirSync(dirname(path), { recursive: true });
  const db = new DatabaseSync(path);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA foreign_keys = ON;');
  db.exec(`CREATE TABLE IF NOT EXISTS schema_migrations (
    id TEXT PRIMARY KEY, applied_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );`);
  const applied = new Set(db.prepare('SELECT id FROM schema_migrations').all().map((r) => r.id));
  for (const m of MIGRATIONS) {
    if (applied.has(m.id)) continue;
    db.exec(m.sql);
    db.prepare('INSERT INTO schema_migrations (id) VALUES (?)').run(m.id);
  }
  return db;
}

export function audit(db, actor, action, target = null, meta = null, requestId = null) {
  db.prepare('INSERT INTO audit_log (actor, action, target, meta, request_id) VALUES (?,?,?,?,?)')
    .run(actor, action, target, meta ? JSON.stringify(meta) : null, requestId);
}
