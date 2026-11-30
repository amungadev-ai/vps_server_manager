# HANDOFF — Portside VPS Manager build

State record for resumable, multi-session execution. Each phase may run across
several sessions; every session resumes from the first unchecked item and never
redoes accepted work. The authoritative plan is
`/home/z/my-project/download/portside-build-plan.docx` (sections 5, 6, 8.2).

Monorepo layout: `ui/` (frozen console + parity suites), `control/` (control
plane, zero-dep Node 24 + node:sqlite), `agent/` (host agent, design + survey
skeleton), `installer/` (preflight + core-profile installer + compose),
`scripts/` (CI helpers), `.github/workflows/ci.yml` (three blocking jobs),
`docs/ui-fingerprint.txt` (frozen-asset baseline).

## Locked decisions (owner, 2026-11-30) — do not relitigate

1. `BRAND_NAME=Portside` — single config value served by the configuration API.
2. Base domain `billucsolutions.co.ke`; automatic app URLs
   `*.apps.billucsolutions.co.ke`.
3. Dashboard: `dashboard.billucsolutions.co.ke` with `server.billucsolutions.co.ke`
   as equivalent alias (one origin, one certificate).
4. VPS 95.211.164.33 (Leaseweb, Ubuntu 26.04.1, 4 vCPU / ~5.9 GB RAM / 99 GB);
   product must still fit the 1 vCPU / 1 GB / 10 GB baseline.
5. GitHub App integration (not PAT) — Phase 2.
6. Mail LIVE in the MVP (enabled in Phase 4 on this host).
7. Production starts clean. Backup of the retired legacy stack lives on the VPS:
   `/root/pre-portside-backup-20261130.tar.gz` (1.3 GB, incl. /root, configs,
   DB dumps). Code-level reference copy also at
   `/home/z/my-project/download/old-stack/`.

## Phase 1 acceptance — Foundation & Control Plane Skeleton

- [x] Monorepo scaffolded (ui/control/agent/installer/docs/scripts/.github)
- [x] Preserved UI moved unmodified; parity suites runnable (`npm test` in ui/)
- [x] Parity green: 42 prototype pages exact parity + all 12 native-suite PASSes
- [x] Frozen-asset fingerprint gate (`scripts/ui-fingerprint.sh`, CI-enforced)
- [x] CI wired (GitHub Actions, 3 jobs) + local equivalent all green
- [x] Control plane skeleton: setup contract endpoints implemented exactly per
      contracts/setup.openapi.json (status/claim/owner/address/finish/settings/
      security) + configuration API serving BRAND_NAME + /api/health
- [x] SQLite schema + migrations per plan Table 2 (node:sqlite, zero deps)
- [x] Setup e2e test green (`npm test` in control/) incl. CSRF/audit/state guards
- [x] Claim mint/revoke CLI (`control/src/cli.mjs`)
- [x] Installer preflight (OS/ports/docker/disk/RAM/IP) + install.sh (core
      profile: proxy + control plane + one database engine)
- [x] Agent enrollment DESIGN.md + capability-survey skeleton (no fake enrollment)
- [x] UI production build (adapter-static) served by control image
- [x] **First live installation on 95.211.164.33** — core profile LIVE 2026-11-30: caddy proxy + control plane + MariaDB containers healthy; UI served; setup URL in /opt/portside/SETUP-URL.txt (0600)
- [x] Repo pushed to github.com/amungadev-ai/vps_server_manager (main, 4 commits; CI jobs defined)

## Legacy-stack retirement record (2026-11-30)

The host previously ran an earlier, similar manager (`/opt/vps-manager`:
control/agent/workload .mjs services, nginx on :80/:443 with ACME webroot,
adminer/phpmyadmin/pgadmin on 8405-8407, BIND zone `server.billucsolutions.co.ke`,
Postfix/Dovecot mail with test-only mailboxes, MariaDB `c_blog`, PostgreSQL
`auditpgmanual`, php-fpm, pgadmin4 container, apps blog + wiring-app).
Preserved in `/root/pre-portside-backup-20261130.tar.gz` before shutdown.
install.sh stops+disables these services; BIND (`named`) is left running until
Phase 3 migrates DNS to PowerDNS. Uninstallation of legacy packages is deferred.

## Environment facts (verified live, 2026-11-30)

- Ubuntu 26.04.1 LTS, kernel 7.0.0-43-generic, x86_64, 4 vCPU, ~5.9 GB RAM,
  99 GB disk (12% used before install). NOTE: plan assumed 6 vCPU/4 GB —
  preflight measures reality; product still targets the 1 GB baseline floor.
- Docker 29.1.3 + compose plugin present. Old BIND already serves
  `server.billucsolutions.co.ke` zone (keep until Phase 3).
- Deploy key (Ed25519) installed at /root/.ssh/authorized_keys
  (`portside-deploy`); local counterpart under /home/z/my-project/.ssh-keys/.
- Credentials handling: root password + GitHub token stored 0600 in
  /home/z/my-project/.vps-credentials and .github-token (never committed,
  never logged).

## Next session entry points

- Phase 2 (start only when Phase 1 is fully accepted): GitHub App manifest
  flow + webhooks; application model API; BuildKit builds; proxy automation
  (*.apps.billucsolutions.co.ke); file manager agent API.
- Phase 3: PowerDNS migration (replaces BIND), registrar delegation guide,
  DNS-01 wildcard + dashboard/server certificates.
- Phase 4: mail profile live, SSH management, terminal, local interim backups.
- Phase 5: benchmark both profiles, off-machine backups + restore drill,
  update channel, MVP sign-off.
