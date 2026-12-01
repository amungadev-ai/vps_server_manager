// state.mjs — the console state mirror. The frozen UI persists through one
// localStorage key; the control plane (serving /portside-live.js) mirrors that
// state server-side. Secrets are stripped before storage and re-injected from
// the vault on read, so passwords never sit in the state table.
import { audit } from './db.mjs';
import { ApiError } from './setup.mjs';

const MAX_SNAPSHOT = 2 * 1024 * 1024;
const SECRET_KEYS = new Set(['password', 'secret', 'token', 'dkimKey']);

// A stored snapshot must look like a real console state. Hand-made payloads
// (verification batteries) once overwrote the mirror with a 4-key object and
// hung the console boot on load ("b.domains is not iterable"). Anything that
// fails this check is discarded on read and replaced with the empty seed.
function usableSnapshot(value) {
  if (!value || typeof value !== 'object') return false;
  const keys = Object.keys(value);
  if (keys.length < 8) return false;
  if (!Array.isArray(value.apps)) return false;
  for (const k of ['domains', 'databases', 'audit']) {
    if (!Array.isArray(value[k])) return false;
  }
  // Boot models iterate these nested arrays unconditionally.
  if (!value.access || !Array.isArray(value.access.keys)) return false;
  if (!value.mail || typeof value.mail !== 'object') return false;
  return true;
}

function stripSecrets(value, depth = 0) {
  if (depth > 12 || value === null || typeof value !== 'object') return value;
  if (Array.isArray(value)) return value.map((v) => stripSecrets(v, depth + 1));
  const out = {};
  for (const [k, v] of Object.entries(value)) {
    if (SECRET_KEYS.has(k) && typeof v === 'string' && v.length > 0) {
      out[k] = '';
      out[k + 'VaultRef'] = true;
    } else out[k] = stripSecrets(v, depth + 1);
  }
  return out;
}

// Merge authoritative server truth into the client snapshot so pages render
// live data: server-created databases/users are projected into the prototype's
// exact state shapes.
function mergeServerTruth(db, snapshot) {
  const snap = snapshot || {};
  const svcId = (e) => (e === 'mysql' ? 'mysql' : 'postgres');
  const engName = (e) => (e === 'mysql' ? 'MySQL' : 'PostgreSQL');
  const serverDbs = db.prepare('SELECT * FROM databases ORDER BY id').all();
  const byServerId = new Map((snap.databases || []).map((d) => [d.serverDbId, d]));
  const databases = [];
  const seen = new Set();
  for (const d of serverDbs) {
    seen.add(d.id);
    const ui = byServerId.get(d.id) || {};
    databases.push({
      ...ui,
      id: ui.id || `db-live-${d.id}`,
      serverDbId: d.id,
      name: d.name,
      database: d.name,
      engine: engName(d.engine),
      serviceId: svcId(d.engine),
      port: d.engine === 'mysql' ? 3306 : 5432,
      app: ui.app || '',
      size: ui.size || '—',
      usersMigrated: true,
      live: true,
    });
  }
  for (const d of snap.databases || []) if (!serverDbs.some((s) => s.id === d.serverDbId)) databases.push(d);
  snap.databases = databases;

  const serverUsers = db.prepare('SELECT * FROM database_users WHERE revoked_at IS NULL ORDER BY id').all();
  const grants = db.prepare('SELECT * FROM database_grants').all();
  const byServerUserId = new Map((snap.databaseUsers || []).map((u) => [u.serverUserId, u]));
  const users = [];
  for (const u of serverUsers) {
    seen.add('u' + u.id);
    const ui = byServerUserId.get(u.id) || {};
    users.push({
      ...ui,
      id: ui.id || `dbu-live-${u.id}`,
      serverUserId: u.id,
      name: u.name,
      serviceId: svcId(u.engine),
      password: ui.password || '',
      grants: grants.filter((g) => g.user_id === u.id).map((g) => ({
        databaseId: `db-live-${g.database_id}`,
        role: u.profile === 'custom' ? 'custom' : u.profile,
        privileges: JSON.parse(g.matrix_json || '[]'),
      })),
      live: true,
    });
  }
  for (const u of snap.databaseUsers || []) if (!serverUsers.some((s) => s.id === u.serverUserId)) users.push(u);
  snap.databaseUsers = users;
  return snap;
}

const EMPTY_SNAPSHOT = {
  "version": 1,
  "serverName": "Leaseweb VPS",
  "github": true,
  "apps": [
    {
      "id": "portfolio",
      "name": "portfolio",
      "framework": "Next.js",
      "repo": "my-workspace/portfolio",
      "branch": "main",
      "domain": "portfolio.example.com",
      "status": "Ready",
      "time": "24m ago",
      "commit": "Update homepage content",
      "env": [
        {
          "key": "NODE_ENV",
          "value": "production"
        },
        {
          "key": "SITE_TITLE",
          "value": "My portfolio"
        }
      ],
      "source": "github",
      "nodeVersion": "24.x",
      "rootFolder": ".",
      "startMethod": "command",
      "startCommand": "npm start",
      "startupFile": "server.js",
      "defaultDomain": "portfolio.apps.example.com",
      "runtimeLogs": [
        {
          "time": "09:00:00",
          "message": "Node.js 24.x \u00b7 portfolio",
          "level": "info"
        },
        {
          "time": "09:00:01",
          "message": "Starting: npm start",
          "level": "info"
        },
        {
          "time": "09:00:02",
          "message": "Application listening on port 3000.",
          "level": "success"
        }
      ],
      "runtimePolicy": {
        "port": 3000,
        "healthPath": "/",
        "memoryMB": 256,
        "restartOnFailure": true
      }
    },
    {
      "id": "storefront",
      "name": "storefront",
      "framework": "Next.js",
      "repo": "my-workspace/storefront",
      "branch": "main",
      "domain": "shop.example.com",
      "status": "Ready",
      "time": "1h ago",
      "commit": "Add product collection page",
      "env": [
        {
          "key": "NODE_ENV",
          "value": "production"
        },
        {
          "key": "DATABASE_URL",
          "value": "mysql://demo:demo@mysql.internal:3306/storefront"
        }
      ],
      "source": "github",
      "nodeVersion": "24.x",
      "rootFolder": ".",
      "startMethod": "command",
      "startCommand": "npm start",
      "startupFile": "server.js",
      "defaultDomain": "storefront.apps.example.com",
      "runtimeLogs": [
        {
          "time": "09:00:00",
          "message": "Node.js 24.x \u00b7 storefront",
          "level": "info"
        },
        {
          "time": "09:00:01",
          "message": "Starting: npm start",
          "level": "info"
        },
        {
          "time": "09:00:02",
          "message": "Application listening on port 3000.",
          "level": "success"
        }
      ],
      "runtimePolicy": {
        "port": 3000,
        "healthPath": "/",
        "memoryMB": 256,
        "restartOnFailure": true
      }
    },
    {
      "id": "api-service",
      "name": "api-service",
      "framework": "Node.js",
      "repo": "my-workspace/api-service",
      "branch": "main",
      "domain": "api.example.com",
      "status": "Running",
      "time": "3h ago",
      "commit": "Improve response caching",
      "env": [
        {
          "key": "NODE_ENV",
          "value": "production"
        },
        {
          "key": "PORT",
          "value": "3000"
        },
        {
          "key": "DATABASE_URL",
          "value": "postgresql://demo:demo@postgres.internal:5432/api_data"
        }
      ],
      "source": "github",
      "nodeVersion": "24.x",
      "rootFolder": ".",
      "startMethod": "command",
      "startCommand": "npm start",
      "startupFile": "server.js",
      "defaultDomain": "api-service.apps.example.com",
      "runtimeLogs": [
        {
          "time": "09:00:00",
          "message": "Node.js 24.x \u00b7 api-service",
          "level": "info"
        },
        {
          "time": "09:00:01",
          "message": "Starting: npm start",
          "level": "info"
        },
        {
          "time": "09:00:02",
          "message": "Application listening on port 3000.",
          "level": "success"
        }
      ],
      "runtimePolicy": {
        "port": 3000,
        "healthPath": "/",
        "memoryMB": 256,
        "restartOnFailure": true
      }
    }
  ],
  "databases": [
    {
      "id": "db-store",
      "name": "storefront-db",
      "engine": "MySQL",
      "database": "storefront",
      "port": 3306,
      "app": "storefront",
      "size": "128 MB",
      "serviceId": "mysql",
      "usersMigrated": true
    },
    {
      "id": "db-api",
      "name": "api-database",
      "engine": "PostgreSQL",
      "database": "api_data",
      "port": 5432,
      "app": "api-service",
      "size": "64 MB",
      "serviceId": "postgres",
      "usersMigrated": true
    }
  ],
  "media": [
    {
      "id": "media-1",
      "name": "homepage-cover.webp",
      "size": "248 KB",
      "type": "WEBP",
      "art": "landscape",
      "path": "/storage/homepage-cover.webp"
    },
    {
      "id": "media-2",
      "name": "brand-mark.svg",
      "size": "12 KB",
      "type": "SVG",
      "art": "brand",
      "path": "/storage/brand-mark.svg"
    },
    {
      "id": "media-3",
      "name": "product-image.webp",
      "size": "186 KB",
      "type": "WEBP",
      "art": "product",
      "path": "/storage/product-image.webp"
    },
    {
      "id": "media-4",
      "name": "social-banner.png",
      "size": "392 KB",
      "type": "PNG",
      "art": "social",
      "path": "/storage/social-banner.png"
    }
  ],
  "domains": [
    {
      "id": "dom-1",
      "name": "portfolio.example.com",
      "app": "portfolio",
      "ssl": true,
      "zoneId": "zone-example",
      "forceHTTPS": true,
      "destination": {
        "kind": "application",
        "appId": "portfolio"
      },
      "certificate": {
        "state": "active",
        "expiresAt": "2027-01-30T08:44:44.078Z"
      }
    },
    {
      "id": "dom-2",
      "name": "shop.example.com",
      "app": "storefront",
      "ssl": true,
      "zoneId": "zone-example",
      "forceHTTPS": true,
      "destination": {
        "kind": "application",
        "appId": "storefront"
      },
      "certificate": {
        "state": "active",
        "expiresAt": "2027-01-30T08:44:44.078Z"
      }
    },
    {
      "id": "dom-3",
      "name": "api.example.com",
      "app": "api-service",
      "ssl": true,
      "zoneId": "zone-example",
      "forceHTTPS": true,
      "destination": {
        "kind": "application",
        "appId": "api-service"
      },
      "certificate": {
        "state": "active",
        "expiresAt": "2027-01-30T08:44:44.078Z"
      }
    },
    {
      "id": "dom-4",
      "name": "media.example.com",
      "app": "Stored files",
      "ssl": true,
      "zoneId": "zone-example",
      "forceHTTPS": true,
      "destination": {
        "kind": "storage"
      },
      "certificate": {
        "state": "active",
        "expiresAt": "2027-01-30T08:44:44.078Z"
      }
    },
    {
      "id": "domain-mx4gb3xq-gke1vo",
      "name": "example.com",
      "destination": {
        "kind": "application",
        "appId": "portfolio"
      },
      "automatic": false,
      "ssl": true,
      "certificate": {
        "state": "active",
        "expiresAt": "2027-01-30T08:44:44.078Z"
      },
      "zoneId": "zone-example",
      "forceHTTPS": true,
      "app": "portfolio"
    },
    {
      "id": "domain-mx4gb3xq-uif0fy",
      "name": "www.example.com",
      "destination": {
        "kind": "application",
        "appId": "portfolio"
      },
      "automatic": false,
      "ssl": true,
      "certificate": {
        "state": "active",
        "expiresAt": "2027-01-30T08:44:44.078Z"
      },
      "zoneId": "zone-example",
      "forceHTTPS": true,
      "app": "portfolio"
    },
    {
      "id": "domain-mx4gb3xq-vb2lpc",
      "name": "portfolio.apps.example.com",
      "destination": {
        "kind": "application",
        "appId": "portfolio"
      },
      "automatic": true,
      "ssl": true,
      "certificate": {
        "state": "active",
        "expiresAt": "2027-01-30T08:44:44.078Z"
      },
      "zoneId": "zone-example",
      "forceHTTPS": true,
      "app": "portfolio"
    },
    {
      "id": "domain-mx4gb3xq-xx0rux",
      "name": "storefront.apps.example.com",
      "destination": {
        "kind": "application",
        "appId": "storefront"
      },
      "automatic": true,
      "ssl": true,
      "certificate": {
        "state": "active",
        "expiresAt": "2027-01-30T08:44:44.078Z"
      },
      "zoneId": "zone-example",
      "forceHTTPS": true,
      "app": "storefront"
    },
    {
      "id": "domain-mx4gb3xq-wui9xb",
      "name": "api-service.apps.example.com",
      "destination": {
        "kind": "application",
        "appId": "api-service"
      },
      "automatic": true,
      "ssl": true,
      "certificate": {
        "state": "active",
        "expiresAt": "2027-01-30T08:44:44.078Z"
      },
      "zoneId": "zone-example",
      "forceHTTPS": true,
      "app": "api-service"
    }
  ],
  "dns": [
    {
      "id": "dns-1",
      "type": "A",
      "name": "@",
      "value": "192.0.2.10",
      "ttl": 3600,
      "zoneId": "zone-example",
      "origin": "manual"
    },
    {
      "id": "dns-2",
      "type": "A",
      "name": "api",
      "value": "192.0.2.10",
      "ttl": 3600,
      "zoneId": "zone-example",
      "origin": "manual"
    },
    {
      "id": "dns-3",
      "type": "CNAME",
      "name": "www",
      "value": "example.com",
      "ttl": 3600,
      "zoneId": "zone-example",
      "origin": "manual"
    },
    {
      "id": "dns-mx4gb3xq-75enr5",
      "zoneId": "zone-example",
      "type": "NS",
      "name": "@",
      "value": "ns1.portside.example",
      "ttl": 3600,
      "origin": "system"
    },
    {
      "id": "dns-mx4gb3xq-4q2wpu",
      "zoneId": "zone-example",
      "type": "NS",
      "name": "@",
      "value": "ns2.portside.example",
      "ttl": 3600,
      "origin": "system"
    },
    {
      "id": "dns-mx4gb3xq-1ii0qx",
      "zoneId": "zone-example",
      "type": "A",
      "name": "portfolio",
      "value": "192.0.2.10",
      "ttl": 3600,
      "origin": "application"
    },
    {
      "id": "dns-mx4gb3xq-scp5wh",
      "zoneId": "zone-example",
      "type": "A",
      "name": "shop",
      "value": "192.0.2.10",
      "ttl": 3600,
      "origin": "application"
    },
    {
      "id": "dns-mx4gb3xq-8xi9qq",
      "zoneId": "zone-example",
      "type": "A",
      "name": "media",
      "value": "192.0.2.10",
      "ttl": 3600,
      "origin": "application"
    }
  ],
  "jobs": [
    {
      "id": "job-1",
      "name": "Database cleanup",
      "command": "node scripts/cleanup.js",
      "schedule": "0 2 * * *",
      "label": "Daily at 02:00 UTC",
      "app": "api-service",
      "enabled": true,
      "last": "Today, 02:00",
      "result": "Success",
      "appId": "api-service",
      "timezone": "UTC",
      "runs": [],
      "timeoutSeconds": 300,
      "overlap": "skip",
      "retries": 0,
      "notifyOnFailure": true
    },
    {
      "id": "job-2",
      "name": "Refresh product data",
      "command": "npm run sync-products",
      "schedule": "0 */6 * * *",
      "label": "Every 6 hours",
      "app": "storefront",
      "enabled": true,
      "last": "Today, 06:00",
      "result": "Success",
      "appId": "storefront",
      "timezone": "UTC",
      "runs": [],
      "timeoutSeconds": 300,
      "overlap": "skip",
      "retries": 0,
      "notifyOnFailure": true
    }
  ],
  "deployments": [
    {
      "id": "deploy-1",
      "app": "portfolio",
      "branch": "main",
      "commit": "Update homepage content",
      "hash": "9f2c1a8",
      "status": "Ready",
      "time": "24m ago",
      "duration": "32s",
      "appId": "portfolio"
    },
    {
      "id": "deploy-2",
      "app": "storefront",
      "branch": "main",
      "commit": "Add product collection page",
      "hash": "a84d3e1",
      "status": "Ready",
      "time": "1h ago",
      "duration": "47s",
      "appId": "storefront"
    },
    {
      "id": "deploy-3",
      "app": "api-service",
      "branch": "main",
      "commit": "Improve response caching",
      "hash": "c7b291f",
      "status": "Ready",
      "time": "3h ago",
      "duration": "18s",
      "appId": "api-service"
    },
    {
      "id": "deploy-4",
      "app": "portfolio",
      "branch": "main",
      "commit": "Adjust header spacing",
      "hash": "5ad38c2",
      "status": "Ready",
      "time": "Yesterday",
      "duration": "28s",
      "appId": "portfolio"
    }
  ],
  "activity": [
    {
      "icon": "rocket",
      "subject": "portfolio",
      "text": "deployed successfully",
      "detail": "Production \u00b7 main",
      "time": "24m ago"
    },
    {
      "icon": "shield",
      "subject": "SSL certificate",
      "text": "renewed automatically",
      "detail": "portfolio.example.com",
      "time": "1h ago"
    },
    {
      "icon": "clock",
      "subject": "Database cleanup",
      "text": "completed",
      "detail": "Cron job \u00b7 api-service",
      "time": "2h ago"
    }
  ],
  "fileManager": {
    "version": 2,
    "root": "/home/portside/projects",
    "entries": [
      {
        "id": "file-d679d783-4a72-47f0-b8cf-62b93937741b",
        "kind": "folder",
        "name": "projects",
        "path": "/home/portside/projects",
        "modified": "2026-12-01T08:44:44.078Z",
        "detectedProject": null
      }
    ]
  },
  "storageFileManager": {
    "version": 2,
    "root": "/storage",
    "entries": [
      {
        "id": "file-bd2faebd-49bf-4c3d-bb6c-da833576e28e",
        "kind": "folder",
        "name": "storage",
        "path": "/storage",
        "modified": "2026-12-01T08:44:44.078Z"
      },
      {
        "name": "homepage-cover.webp",
        "size": 253952,
        "mediaId": "media-1",
        "sample": true,
        "id": "file-b59bc69d-d0b4-4c0a-8a6e-4ed4324c20bf",
        "kind": "file",
        "path": "/storage/homepage-cover.webp",
        "modified": "2026-12-01T08:44:44.078Z"
      },
      {
        "name": "brand-mark.svg",
        "size": 12288,
        "mediaId": "media-2",
        "sample": true,
        "id": "file-60c7eb3a-ebb1-4a19-a791-1bbee31e6c38",
        "kind": "file",
        "path": "/storage/brand-mark.svg",
        "modified": "2026-12-01T08:44:44.078Z"
      },
      {
        "name": "product-image.webp",
        "size": 190464,
        "mediaId": "media-3",
        "sample": true,
        "id": "file-ca09a16d-0950-41cf-9261-8a721493b9dc",
        "kind": "file",
        "path": "/storage/product-image.webp",
        "modified": "2026-12-01T08:44:44.078Z"
      },
      {
        "name": "social-banner.png",
        "size": 401408,
        "mediaId": "media-4",
        "sample": true,
        "id": "file-78bdf7a0-f767-470f-ad7b-0943712c437a",
        "kind": "file",
        "path": "/storage/social-banner.png",
        "modified": "2026-12-01T08:44:44.078Z"
      }
    ],
    "migrated": true
  },
  "databaseServices": [
    {
      "id": "mysql",
      "engine": "MySQL",
      "host": "mysql.internal",
      "port": 3306,
      "publicHost": "db.example.com",
      "remote": {
        "mode": "private",
        "allowedSources": [],
        "tls": true
      }
    },
    {
      "id": "postgres",
      "engine": "PostgreSQL",
      "host": "postgres.internal",
      "port": 5432,
      "publicHost": "db.example.com",
      "remote": {
        "mode": "private",
        "allowedSources": [],
        "tls": true
      }
    }
  ],
  "databaseUsers": [
    {
      "id": "dbuser-mx4gb3xq-zmdopf",
      "name": "storefront_user",
      "serviceId": "mysql",
      "password": "demo_password",
      "grants": [
        {
          "databaseId": "db-store",
          "role": "writer",
          "privileges": [
            "select",
            "insert",
            "update",
            "delete"
          ]
        }
      ]
    },
    {
      "id": "dbuser-mx4gb3xq-4283c5",
      "name": "api_data_user",
      "serviceId": "postgres",
      "password": "demo_password",
      "grants": [
        {
          "databaseId": "db-api",
          "role": "writer",
          "privileges": [
            "select",
            "insert",
            "update",
            "delete",
            "sequences"
          ]
        }
      ]
    }
  ],
  "storageKeys": [],
  "domainZones": [
    {
      "id": "zone-example",
      "name": "example.com",
      "dnsMode": "managed",
      "delegationConfirmed": true,
      "externalMatches": false,
      "checkedAt": "2026-12-01T08:44:44.078Z",
      "createdAt": "2026-12-01T08:44:44.078Z"
    }
  ],
  "domainModelVersion": 1,
  "workspace": {
    "name": "My workspace",
    "apiTokens": [],
    "webhook": {
      "enabled": false,
      "url": "",
      "events": [
        "deployment.failed"
      ]
    }
  },
  "preferences": {
    "sidebarCollapsed": true
  },
  "onboarding": {
    "step": 0,
    "completed": false,
    "profile": "core",
    "ownerName": "Server admin",
    "mfaRequired": false,
    "agentState": "Not connected",
    "mfaState": "Not configured"
  },
  "access": {
    "keys": [],
    "sessions": []
  },
  "mail": {
    "enabled": false,
    "domains": [],
    "mailboxes": [],
    "aliases": [],
    "messages": [],
    "forwarders": [],
    "spam": {
      "engine": "spamassassin",
      "enabled": false,
      "sensitivity": "balanced",
      "quarantine": true,
      "allow": [],
      "block": []
    }
  },
  "audit": [],
  "assistant": {
    "mode": "guided",
    "provider": "Not configured"
  },
  "installation": {
    "serverIP": "95.211.164.33",
    "addressMode": "ip",
    "requestedDomain": "",
    "domainState": "Not configured",
    "certificateState": "Not verified"
  }
};

// Ready-state seed: the canonical console state with setup dismissed and the
// owner named — served to authenticated visitors once the instance is ready.
const READY_SNAPSHOT = {
  "version": 1,
  "serverName": "Leaseweb VPS",
  "github": true,
  "apps": [
    {
      "id": "portfolio",
      "name": "portfolio",
      "framework": "Next.js",
      "repo": "my-workspace/portfolio",
      "branch": "main",
      "domain": "portfolio.example.com",
      "status": "Ready",
      "time": "24m ago",
      "commit": "Update homepage content",
      "env": [
        {
          "key": "NODE_ENV",
          "value": "production"
        },
        {
          "key": "SITE_TITLE",
          "value": "My portfolio"
        }
      ],
      "source": "github",
      "nodeVersion": "24.x",
      "rootFolder": ".",
      "startMethod": "command",
      "startCommand": "npm start",
      "startupFile": "server.js",
      "defaultDomain": "portfolio.apps.example.com",
      "runtimeLogs": [
        {
          "time": "09:00:00",
          "message": "Node.js 24.x \u00b7 portfolio",
          "level": "info"
        },
        {
          "time": "09:00:01",
          "message": "Starting: npm start",
          "level": "info"
        },
        {
          "time": "09:00:02",
          "message": "Application listening on port 3000.",
          "level": "success"
        }
      ],
      "runtimePolicy": {
        "port": 3000,
        "healthPath": "/",
        "memoryMB": 256,
        "restartOnFailure": true
      }
    },
    {
      "id": "storefront",
      "name": "storefront",
      "framework": "Next.js",
      "repo": "my-workspace/storefront",
      "branch": "main",
      "domain": "shop.example.com",
      "status": "Ready",
      "time": "1h ago",
      "commit": "Add product collection page",
      "env": [
        {
          "key": "NODE_ENV",
          "value": "production"
        },
        {
          "key": "DATABASE_URL",
          "value": "mysql://demo:demo@mysql.internal:3306/storefront"
        }
      ],
      "source": "github",
      "nodeVersion": "24.x",
      "rootFolder": ".",
      "startMethod": "command",
      "startCommand": "npm start",
      "startupFile": "server.js",
      "defaultDomain": "storefront.apps.example.com",
      "runtimeLogs": [
        {
          "time": "09:00:00",
          "message": "Node.js 24.x \u00b7 storefront",
          "level": "info"
        },
        {
          "time": "09:00:01",
          "message": "Starting: npm start",
          "level": "info"
        },
        {
          "time": "09:00:02",
          "message": "Application listening on port 3000.",
          "level": "success"
        }
      ],
      "runtimePolicy": {
        "port": 3000,
        "healthPath": "/",
        "memoryMB": 256,
        "restartOnFailure": true
      }
    },
    {
      "id": "api-service",
      "name": "api-service",
      "framework": "Node.js",
      "repo": "my-workspace/api-service",
      "branch": "main",
      "domain": "api.example.com",
      "status": "Running",
      "time": "3h ago",
      "commit": "Improve response caching",
      "env": [
        {
          "key": "NODE_ENV",
          "value": "production"
        },
        {
          "key": "PORT",
          "value": "3000"
        },
        {
          "key": "DATABASE_URL",
          "value": "postgresql://demo:demo@postgres.internal:5432/api_data"
        }
      ],
      "source": "github",
      "nodeVersion": "24.x",
      "rootFolder": ".",
      "startMethod": "command",
      "startCommand": "npm start",
      "startupFile": "server.js",
      "defaultDomain": "api-service.apps.example.com",
      "runtimeLogs": [
        {
          "time": "09:00:00",
          "message": "Node.js 24.x \u00b7 api-service",
          "level": "info"
        },
        {
          "time": "09:00:01",
          "message": "Starting: npm start",
          "level": "info"
        },
        {
          "time": "09:00:02",
          "message": "Application listening on port 3000.",
          "level": "success"
        }
      ],
      "runtimePolicy": {
        "port": 3000,
        "healthPath": "/",
        "memoryMB": 256,
        "restartOnFailure": true
      }
    }
  ],
  "databases": [
    {
      "id": "db-store",
      "name": "storefront-db",
      "engine": "MySQL",
      "database": "storefront",
      "port": 3306,
      "app": "storefront",
      "size": "128 MB",
      "serviceId": "mysql",
      "usersMigrated": true
    },
    {
      "id": "db-api",
      "name": "api-database",
      "engine": "PostgreSQL",
      "database": "api_data",
      "port": 5432,
      "app": "api-service",
      "size": "64 MB",
      "serviceId": "postgres",
      "usersMigrated": true
    }
  ],
  "media": [
    {
      "id": "media-1",
      "name": "homepage-cover.webp",
      "size": "248 KB",
      "type": "WEBP",
      "art": "landscape",
      "path": "/storage/homepage-cover.webp"
    },
    {
      "id": "media-2",
      "name": "brand-mark.svg",
      "size": "12 KB",
      "type": "SVG",
      "art": "brand",
      "path": "/storage/brand-mark.svg"
    },
    {
      "id": "media-3",
      "name": "product-image.webp",
      "size": "186 KB",
      "type": "WEBP",
      "art": "product",
      "path": "/storage/product-image.webp"
    },
    {
      "id": "media-4",
      "name": "social-banner.png",
      "size": "392 KB",
      "type": "PNG",
      "art": "social",
      "path": "/storage/social-banner.png"
    }
  ],
  "domains": [
    {
      "id": "dom-1",
      "name": "portfolio.example.com",
      "app": "portfolio",
      "ssl": true,
      "zoneId": "zone-example",
      "forceHTTPS": true,
      "destination": {
        "kind": "application",
        "appId": "portfolio"
      },
      "certificate": {
        "state": "active",
        "expiresAt": "2027-01-30T08:50:34.165Z"
      }
    },
    {
      "id": "dom-2",
      "name": "shop.example.com",
      "app": "storefront",
      "ssl": true,
      "zoneId": "zone-example",
      "forceHTTPS": true,
      "destination": {
        "kind": "application",
        "appId": "storefront"
      },
      "certificate": {
        "state": "active",
        "expiresAt": "2027-01-30T08:50:34.165Z"
      }
    },
    {
      "id": "dom-3",
      "name": "api.example.com",
      "app": "api-service",
      "ssl": true,
      "zoneId": "zone-example",
      "forceHTTPS": true,
      "destination": {
        "kind": "application",
        "appId": "api-service"
      },
      "certificate": {
        "state": "active",
        "expiresAt": "2027-01-30T08:50:34.165Z"
      }
    },
    {
      "id": "dom-4",
      "name": "media.example.com",
      "app": "Stored files",
      "ssl": true,
      "zoneId": "zone-example",
      "forceHTTPS": true,
      "destination": {
        "kind": "storage"
      },
      "certificate": {
        "state": "active",
        "expiresAt": "2027-01-30T08:50:34.165Z"
      }
    },
    {
      "id": "domain-mx4gim2d-vue5e3",
      "name": "example.com",
      "destination": {
        "kind": "application",
        "appId": "portfolio"
      },
      "automatic": false,
      "ssl": true,
      "certificate": {
        "state": "active",
        "expiresAt": "2027-01-30T08:50:34.165Z"
      },
      "zoneId": "zone-example",
      "forceHTTPS": true,
      "app": "portfolio"
    },
    {
      "id": "domain-mx4gim2d-g3eayh",
      "name": "www.example.com",
      "destination": {
        "kind": "application",
        "appId": "portfolio"
      },
      "automatic": false,
      "ssl": true,
      "certificate": {
        "state": "active",
        "expiresAt": "2027-01-30T08:50:34.165Z"
      },
      "zoneId": "zone-example",
      "forceHTTPS": true,
      "app": "portfolio"
    },
    {
      "id": "domain-mx4gim2d-oyglt5",
      "name": "portfolio.apps.example.com",
      "destination": {
        "kind": "application",
        "appId": "portfolio"
      },
      "automatic": true,
      "ssl": true,
      "certificate": {
        "state": "active",
        "expiresAt": "2027-01-30T08:50:34.165Z"
      },
      "zoneId": "zone-example",
      "forceHTTPS": true,
      "app": "portfolio"
    },
    {
      "id": "domain-mx4gim2d-cqlkfc",
      "name": "storefront.apps.example.com",
      "destination": {
        "kind": "application",
        "appId": "storefront"
      },
      "automatic": true,
      "ssl": true,
      "certificate": {
        "state": "active",
        "expiresAt": "2027-01-30T08:50:34.165Z"
      },
      "zoneId": "zone-example",
      "forceHTTPS": true,
      "app": "storefront"
    },
    {
      "id": "domain-mx4gim2d-6kqb5t",
      "name": "api-service.apps.example.com",
      "destination": {
        "kind": "application",
        "appId": "api-service"
      },
      "automatic": true,
      "ssl": true,
      "certificate": {
        "state": "active",
        "expiresAt": "2027-01-30T08:50:34.165Z"
      },
      "zoneId": "zone-example",
      "forceHTTPS": true,
      "app": "api-service"
    }
  ],
  "dns": [
    {
      "id": "dns-1",
      "type": "A",
      "name": "@",
      "value": "192.0.2.10",
      "ttl": 3600,
      "zoneId": "zone-example",
      "origin": "manual"
    },
    {
      "id": "dns-2",
      "type": "A",
      "name": "api",
      "value": "192.0.2.10",
      "ttl": 3600,
      "zoneId": "zone-example",
      "origin": "manual"
    },
    {
      "id": "dns-3",
      "type": "CNAME",
      "name": "www",
      "value": "example.com",
      "ttl": 3600,
      "zoneId": "zone-example",
      "origin": "manual"
    },
    {
      "id": "dns-mx4gim2d-kjemxa",
      "zoneId": "zone-example",
      "type": "NS",
      "name": "@",
      "value": "ns1.portside.example",
      "ttl": 3600,
      "origin": "system"
    },
    {
      "id": "dns-mx4gim2d-n7cklb",
      "zoneId": "zone-example",
      "type": "NS",
      "name": "@",
      "value": "ns2.portside.example",
      "ttl": 3600,
      "origin": "system"
    },
    {
      "id": "dns-mx4gim2d-32fak9",
      "zoneId": "zone-example",
      "type": "A",
      "name": "portfolio",
      "value": "192.0.2.10",
      "ttl": 3600,
      "origin": "application"
    },
    {
      "id": "dns-mx4gim2d-oz1pdb",
      "zoneId": "zone-example",
      "type": "A",
      "name": "shop",
      "value": "192.0.2.10",
      "ttl": 3600,
      "origin": "application"
    },
    {
      "id": "dns-mx4gim2d-cmyr19",
      "zoneId": "zone-example",
      "type": "A",
      "name": "media",
      "value": "192.0.2.10",
      "ttl": 3600,
      "origin": "application"
    }
  ],
  "jobs": [
    {
      "id": "job-1",
      "name": "Database cleanup",
      "command": "node scripts/cleanup.js",
      "schedule": "0 2 * * *",
      "label": "Daily at 02:00 UTC",
      "app": "api-service",
      "enabled": true,
      "last": "Today, 02:00",
      "result": "Success",
      "appId": "api-service",
      "timezone": "UTC",
      "runs": [],
      "timeoutSeconds": 300,
      "overlap": "skip",
      "retries": 0,
      "notifyOnFailure": true
    },
    {
      "id": "job-2",
      "name": "Refresh product data",
      "command": "npm run sync-products",
      "schedule": "0 */6 * * *",
      "label": "Every 6 hours",
      "app": "storefront",
      "enabled": true,
      "last": "Today, 06:00",
      "result": "Success",
      "appId": "storefront",
      "timezone": "UTC",
      "runs": [],
      "timeoutSeconds": 300,
      "overlap": "skip",
      "retries": 0,
      "notifyOnFailure": true
    }
  ],
  "deployments": [
    {
      "id": "deploy-1",
      "app": "portfolio",
      "branch": "main",
      "commit": "Update homepage content",
      "hash": "9f2c1a8",
      "status": "Ready",
      "time": "24m ago",
      "duration": "32s",
      "appId": "portfolio"
    },
    {
      "id": "deploy-2",
      "app": "storefront",
      "branch": "main",
      "commit": "Add product collection page",
      "hash": "a84d3e1",
      "status": "Ready",
      "time": "1h ago",
      "duration": "47s",
      "appId": "storefront"
    },
    {
      "id": "deploy-3",
      "app": "api-service",
      "branch": "main",
      "commit": "Improve response caching",
      "hash": "c7b291f",
      "status": "Ready",
      "time": "3h ago",
      "duration": "18s",
      "appId": "api-service"
    },
    {
      "id": "deploy-4",
      "app": "portfolio",
      "branch": "main",
      "commit": "Adjust header spacing",
      "hash": "5ad38c2",
      "status": "Ready",
      "time": "Yesterday",
      "duration": "28s",
      "appId": "portfolio"
    }
  ],
  "activity": [
    {
      "icon": "rocket",
      "subject": "portfolio",
      "text": "deployed successfully",
      "detail": "Production \u00b7 main",
      "time": "24m ago"
    },
    {
      "icon": "shield",
      "subject": "SSL certificate",
      "text": "renewed automatically",
      "detail": "portfolio.example.com",
      "time": "1h ago"
    },
    {
      "icon": "clock",
      "subject": "Database cleanup",
      "text": "completed",
      "detail": "Cron job \u00b7 api-service",
      "time": "2h ago"
    }
  ],
  "fileManager": {
    "version": 2,
    "root": "/home/portside/projects",
    "entries": [
      {
        "id": "file-a34626a3-c3f9-4053-9c6b-c1ac12d4a59b",
        "kind": "folder",
        "name": "projects",
        "path": "/home/portside/projects",
        "modified": "2026-12-01T08:50:34.164Z",
        "detectedProject": null
      }
    ]
  },
  "storageFileManager": {
    "version": 2,
    "root": "/storage",
    "entries": [
      {
        "id": "file-eaa5ff57-9015-4d73-99e9-ea101085c621",
        "kind": "folder",
        "name": "storage",
        "path": "/storage",
        "modified": "2026-12-01T08:50:34.164Z"
      },
      {
        "name": "homepage-cover.webp",
        "size": 253952,
        "mediaId": "media-1",
        "sample": true,
        "id": "file-b1ba5336-c14a-462d-99c8-328797d39686",
        "kind": "file",
        "path": "/storage/homepage-cover.webp",
        "modified": "2026-12-01T08:50:34.164Z"
      },
      {
        "name": "brand-mark.svg",
        "size": 12288,
        "mediaId": "media-2",
        "sample": true,
        "id": "file-d6dafdc9-3809-45fc-ab92-d571c85c60c3",
        "kind": "file",
        "path": "/storage/brand-mark.svg",
        "modified": "2026-12-01T08:50:34.164Z"
      },
      {
        "name": "product-image.webp",
        "size": 190464,
        "mediaId": "media-3",
        "sample": true,
        "id": "file-db79b935-ac16-411f-9277-8b1273aeb16e",
        "kind": "file",
        "path": "/storage/product-image.webp",
        "modified": "2026-12-01T08:50:34.164Z"
      },
      {
        "name": "social-banner.png",
        "size": 401408,
        "mediaId": "media-4",
        "sample": true,
        "id": "file-dedcef58-58ae-405a-9afe-7466910ffe04",
        "kind": "file",
        "path": "/storage/social-banner.png",
        "modified": "2026-12-01T08:50:34.164Z"
      }
    ],
    "migrated": true
  },
  "databaseServices": [
    {
      "id": "mysql",
      "engine": "MySQL",
      "host": "mysql.internal",
      "port": 3306,
      "publicHost": "db.example.com",
      "remote": {
        "mode": "private",
        "allowedSources": [],
        "tls": true
      }
    },
    {
      "id": "postgres",
      "engine": "PostgreSQL",
      "host": "postgres.internal",
      "port": 5432,
      "publicHost": "db.example.com",
      "remote": {
        "mode": "private",
        "allowedSources": [],
        "tls": true
      }
    }
  ],
  "databaseUsers": [
    {
      "id": "dbuser-mx4gim2c-dafdj7",
      "name": "storefront_user",
      "serviceId": "mysql",
      "password": "demo_password",
      "grants": [
        {
          "databaseId": "db-store",
          "role": "writer",
          "privileges": [
            "select",
            "insert",
            "update",
            "delete"
          ]
        }
      ]
    },
    {
      "id": "dbuser-mx4gim2c-1nwcvq",
      "name": "api_data_user",
      "serviceId": "postgres",
      "password": "demo_password",
      "grants": [
        {
          "databaseId": "db-api",
          "role": "writer",
          "privileges": [
            "select",
            "insert",
            "update",
            "delete",
            "sequences"
          ]
        }
      ]
    }
  ],
  "storageKeys": [],
  "domainZones": [
    {
      "id": "zone-example",
      "name": "example.com",
      "dnsMode": "managed",
      "delegationConfirmed": true,
      "externalMatches": false,
      "checkedAt": "2026-12-01T08:50:34.165Z",
      "createdAt": "2026-12-01T08:50:34.165Z"
    }
  ],
  "domainModelVersion": 1,
  "workspace": {
    "name": "My workspace",
    "apiTokens": [],
    "webhook": {
      "enabled": false,
      "url": "",
      "events": [
        "deployment.failed"
      ]
    }
  },
  "preferences": {
    "sidebarCollapsed": true
  },
  "onboarding": {
    "step": 0,
    "completed": false,
    "profile": "core",
    "ownerName": "BillU Admin",
    "mfaRequired": false,
    "agentState": "Not connected",
    "mfaState": "Not configured",
    "dismissed": true
  },
  "access": {
    "keys": [],
    "sessions": []
  },
  "mail": {
    "enabled": false,
    "domains": [],
    "mailboxes": [],
    "aliases": [],
    "messages": [],
    "forwarders": [],
    "spam": {
      "engine": "spamassassin",
      "enabled": false,
      "sensitivity": "balanced",
      "quarantine": true,
      "allow": [],
      "block": []
    }
  },
  "audit": [],
  "assistant": {
    "mode": "guided",
    "provider": "Not configured"
  },
  "installation": {
    "serverIP": "95.211.164.33",
    "addressMode": "ip",
    "requestedDomain": "",
    "domainState": "Not configured",
    "certificateState": "Not verified"
  }
};

export function stateRoutes(env) {
  return [
    {
      method: 'GET', path: '/api/v1/state', auth: 'session',
      handler(ctx) {
        const row = ctx.db.prepare('SELECT snapshot FROM state_store WHERE id = 1').get();
        const instState = ctx.db.prepare('SELECT state FROM instances WHERE id = 1').get();
        let snapshot = JSON.parse(JSON.stringify(instState && instState.state === 'ready' ? READY_SNAPSHOT : EMPTY_SNAPSHOT));
        if (row) {
          try {
            const stored = JSON.parse(row.snapshot);
            if (usableSnapshot(stored)) snapshot = stored;
            else {
              ctx.db.prepare('DELETE FROM state_store WHERE id = 1').run();
              audit(ctx.db, 'http', 'state.discarded', 'unusable snapshot shape', {}, ctx.requestId);
            }
          } catch { ctx.db.prepare('DELETE FROM state_store WHERE id = 1').run(); }
        }
        snapshot = mergeServerTruth(ctx.db, snapshot);
        const inst = ctx.db.prepare('SELECT server_ip, dashboard_mode, dashboard_domain, dashboard_active_url FROM instances WHERE id = 1').get();
        snapshot.installation = { ...(snapshot.installation || {}), serverIP: inst.server_ip, addressMode: inst.dashboard_mode || 'ip', requestedDomain: inst.dashboard_domain, activeURL: inst.dashboard_active_url };
        return { ok: true, snapshot };
      },
    },
    {
      method: 'PUT', path: '/api/v1/state', auth: 'session',
      handler(ctx) {
        const raw = JSON.stringify(ctx.body?.snapshot ?? ctx.body ?? {});
        if (raw.length > MAX_SNAPSHOT) throw new ApiError(413, 'payload_too_large', 'state snapshot too large');
        let parsed;
        try { parsed = JSON.parse(raw); } catch { throw new ApiError(400, 'invalid_json', 'snapshot must be JSON'); }
        if (parsed.version !== 1) throw new ApiError(400, 'invalid_request', 'snapshot version must be 1');
        if (!usableSnapshot(parsed)) throw new ApiError(422, 'invalid_snapshot', 'snapshot does not match the console state shape');
        const clean = stripSecrets(parsed);
        ctx.db.prepare(`INSERT INTO state_store (id, snapshot, updated_at) VALUES (1, ?, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
          ON CONFLICT(id) DO UPDATE SET snapshot = excluded.snapshot, updated_at = excluded.updated_at`).run(JSON.stringify(clean));
        audit(ctx.db, 'owner', 'state.saved', 'state_store/1', { bytes: raw.length }, ctx.requestId);
        return { ok: true, savedBytes: raw.length };
      },
    },
    {
      method: 'GET', path: '/api/v1/tools', auth: 'session',
      handler(ctx) {
        const serverIP = ctx.db.prepare('SELECT server_ip FROM instances WHERE id = 1').get()?.server_ip;
        const base = ctx.env.PORTSIDE_TOOLS_BASE || `http://${serverIP}`;
        return {
          phpMyAdmin: { label: 'phpMyAdmin', url: `${base}/phpmyadmin/`, auth: 'proxy basic-auth + service login' },
          pgAdmin: { label: 'pgAdmin', url: `${base}/pgadmin/`, auth: 'proxy basic-auth + service login' },
        };
      },
    },
  ];
}
