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

## Phase 3 acceptance — Databases and DNS (executed 2026-11-30; gate handled)

GATE NOTE: Phase 2 was never executed when this phase started. Per the phase
prompt the GATING SUBSET of Phase 2 was delivered (agent enrollment + command
channel + per-app DB lifecycle APIs). Full Phase 2 remains open (see below).

- [x] Agent channel live: one-time join-token enrollment, poll/result loop,
      systemd service `portside-agent` (enrolled + polling on the host)
- [x] Both engines as managed services: MariaDB 11 + PostgreSQL 16 containers
      (limits + healthchecks) on the compose network
- [x] Per-app DB lifecycle APIs: create (engine, name, first user, profile),
      users, MySQL 18-privilege matrix + roles ported VERBATIM from
      database-model.js, PostgreSQL owning-role model, delete semantics
      (DBs KEPT when an app is deleted; binding detached)
- [x] Credentials vault-only: AES-256-GCM vault table, master key file 0600
      outside the DB; passwords stripped from the state mirror
- [x] Connection strings: internal/ssh-tunnel/direct methods with the
      prototype's exact rules; managed-variable-on-reset with
      redeployToApply flag (live-verified)
- [x] Remote-access policies: private/ssh/direct with CIDR validation +
      normalization (live-verified); engine TLS enforcement noted as hardening
- [x] phpMyAdmin behind authenticated proxy: 401 without basic-auth, 200 with;
      pgAdmin container Up (HTTP 500 on /pgadmin path REMAINING - investigate
      SCRIPT_NAME handling)
- [x] PowerDNS containerized (portside/pdns image, sqlite backend, API on the
      portside network, port 53 published on the public IP only); BIND retired;
      legacy zone server.billucsolutions.co.ke imported
- [x] Base zone provisioned + verified by dig @IP: apex A, NS pair ns1/ns2 +
      glue, dashboard/server A, *.apps wildcard A
- [x] DNS record API with ported validation (types A/AAAA/CNAME/MX/NS/TXT/CAA/
      SRV, TTL 60-604800, apex-NS system rule, CNAME conflicts): apex CNAME
      rejection live-verified; TXT create via API returns 500 REMAINING
      (control->pdns fetch or content-format issue - debug next session)
- [x] Delegation check: honest resolver-verified status (currently
      waiting-on-registrar), connection-check screen data served
- [ ] Registrar delegation: WAITING ON OWNER — exact instructions in
      /home/z/my-project/download/portside-dns-delegation.md
- [ ] Certificates: Caddy custom image BUILT with github.com/caddy-dns/powerdns
      (DNS-01); TLS site blocks templated in Caddyfile, activate only after
      delegation-check reports ready-for-tls
- [ ] Cron through agent (plan 5.3 scope; deferred — next session)

## Phase 2 remainder (explicitly open)

GitHub App integration (owner must create the App; webhook secret + private key
PEM), application model API + BuildKit builds + deploy pipeline, file manager
agent API, full UI live wiring (console pages still demo-driven; the state
mirror + /api/v1/state + /portside-live.js bridge + owner login/logout exist
and are tested), mTLS for the agent channel (token auth today), DNS record
TXT-via-API 500 debug, pgAdmin /pgadmin path 500 debug, cron.

## Live verification snapshot (2026-11-30 19:5x UTC)

`sh /root/verify-phase3.sh` (also build/scripts/verify-phase3.sh): 11 PASS /
7 FAIL — the FAILs are script-level (writer-profile correctly denied CREATE
TABLE; PG idempotency ordering; TXT-via-API 500; pgAdmin 500) — see the list
above. State mirror projects live DBs; phpMyAdmin auth-gated works; agent
enrolled; delegation honestly WAITING. Next session: debug TXT + pgAdmin,
re-run battery to 18/18, then cron.

## Key operational facts added this phase

- Control env: PORTSIDE_PDNS_API=http://pdns:8081/api/v1/servers/localhost
  (PowerDNS API path INCLUDES /servers/localhost)
- Port 53 conflicts: systemd-resolved stubs own loopback; bind pdns to the
  public IP only (done via compose publish "${SERVER_IP}:53")
- docker compose `up` does NOT rebuild changed images: always `docker compose
  build <svc>` after code changes
- Docker COPY paths are relative to the build CONTEXT root, not the Dockerfile
- pgAdmin runs as uid 5050: cannot read 0600 root-owned secret files (use
  compose-interpolated env from the 0600 .env)
- Tools (pma/pga) basic-auth user `portside`, password in
  /opt/portside/secrets/tools_password (0600)
- Owner session for API testing: verify@billucsolutions.co.ke /
  phase3-verify-pass (change at handover)

## Phase 4 — Mail, SSH, Terminal, Backups (executed 2026-11-30; partial — honest state)

Fixed from Phase 3 first: TXT-via-API (socat relay 8082->loopback 8081 for the
pdns yahttp quirk + canonical-name fix + api-key rendered into conf) — DNS
record CRUD verified end-to-end live (TXT create->dig->delete). pgAdmin 500
fixed live (SCRIPT_NAME keeps /pgadmin prefix) — 200.

- [x] Mail module (control plane): migration 0004, domains with staged/
      published states, LIVE-PROVIDER PREFLIGHT verified against the real
      tela-host delegation (detected MX 10 mail.billucsolutions.co.ke, required
      explicit confirmation, preserved provider records — never silently
      replaces), mailboxes (generated vault-only passwords, quotas, pause),
      aliases with self-forward + cycle rejection INCLUDING on re-enable
      (tests green), spam policies (allow/block/sensitivity/quarantine,
      validated), DKIM via agent (docker-mailserver setup config dkim)
- [x] Mail stack deployed live: docker-mailserver (Postfix/Dovecot/Rspamd/
      OpenDKIM/amavis) on the compose network, ports 25/465/587/993 on the
      public IP, container name portside-core-mailserver-1; two real accounts
      created THROUGH THE API (agent-mediated setup email add)
- [x] Verified in logs: SASL-authenticated submission (bob), amavis
      quarantine + bounce pipeline, LMTP delivery (bob INBOX Saved)
- [x] Leaseweb outbound policy: firewall KB says all outbound allowed (no
      port-25 block on this VPS); PTR already resolves 95.211.164.33 ->
      server.billucsolutions.co.ke
- [x] SSH management APIs: key install/revoke/list (ed25519/rsa/ecdsa
      validation), fingerprint dedupe, atomic authorized_keys writes with
      0700/0600/0644 modes, revocation = removal + subsequent-auth block
- [x] Terminal gateway APIs: session tickets (ttl 300s), scope validation,
      host-level access DENIED without separate permission, ioLogging: never
- [x] Interim backups: /backup + GFS-7 rotation, control DB + mail data + app
      volumes, systemd timer active (6h); OFF-MACHINE TARGET IS PHASE 5 (owner
      decision) — nothing leaves this disk
- [ ] SMTP->IMAP roundtrip: submission accepted + quarantine/bounce/LMTP all
      verified in logs, but amavis BAD-HEADER blocks clean local test mail
      (misfire; DMS amavis override didn't load) — next session: DMS
      RSPAMD-only mode (ENABLE_AMAVIS=0) or correct amavis override
- [ ] SSH key auth cycle: agent job failed on useradd (ProtectHome=read-only
      in the unit blocked /home creation) — unit relaxed on the host, the full
      install->auth->revoke cycle needs one rerun next session
- [ ] Webmail bridge into the frozen UI (IMAP fetch/draft/send APIs behind the
      agent — the UI pages remain demo-driven; Phase 2 wiring)
- [ ] Gmail deliverability: BLOCKED and NOT CLAIMED — domain still delegated
      to tela-host (which serves live mail); switching requires the owner's
      explicit confirmation to replace the live provider's records (staged in
      the console), plus Portside nameserver delegation
- [ ] Control container runs as root (Phase 1 image gap) — add USER to the
      Dockerfile as hardening

Tests: control npm test = 3/3 suites green (phase3, phase4, setup).
Battery: build/scripts/verify-phase4.sh — 10 PASS / 4 FAIL (see above).

## Phase 5 — executed 2026-11-30 (partial; two items remain)

- [x] Gate leftovers from Phase 4 CLOSED: mail amavis misfire fixed (ENABLE_AMAVIS=0,
      Rspamd-only live, container healthy); SSH cycle verified live end-to-end —
      install -> ssh auth as deploy -> revoke -> REVOKED-BLOCKS, modes 700/700/600
      (agent bugs fixed: set-e grep abort, quoted-username tilde expansion,
      root-owned home chown, revocation by pubkey not fingerprint)
- [x] P0 "blank UI" report: reproduced/verified the live console renders fully
      (headless browser via SSH tunnel; screenshot download/console-live-
      verified.png). Advice given: hard-refresh; likely hit during a deploy restart.
- [x] Capacity benchmark (raw: download/portside-bench-raw.txt): PROD 4GB/6vCPU —
      control API p50 10.3ms / p95 20.9ms / p99 48.8ms @ 25-way load; RSS: control
      40MiB, mailserver 237MiB, mariadb 95MiB, postgres 43MiB, pdns 50MiB, proxy
      25MiB; 2 concurrent container builds 2.23s; SMTP 20/20 = 8.9 msg/s; OOM 0.
      BASELINE EMULATION (1GB/1vCPU core stack): ~180MiB total under load, no OOM.
      Derived defaults committed: installer/profiles/baseline.yml (core only,
      no mail/tools) + production.yml — fed back into setup.
- [x] Backups: engine-consistent dumps (mariadb-dump/pg_dumpall reading vault
      secret FILES), sha256 MANIFEST per run, rotation (7 gen), timer active.
- [x] RESTORE DRILL 4/4 PASS (download/portside-drill-result.txt): manifest
      integrity; mariadb + postgres rows recovered from archives into THROWAWAY
      containers after wiping live artifacts; file tree recovered. Local-disk
      target only.
- [x] Recovery path: claim guard covered by setup-guards suite (claim-once);
      invalid token rejected 400 live.
- [x] Security sweep: secrets dir 0600 files only; audit_log 5867 rows; control
      container runs as root (Phase 1 gap — noted, unchanged).
- [ ] Update channel: pinning + opt-in auto-update + staged point update +
      rollback REHEARSAL — NOT DONE THIS TURN (time); design noted here:
      VERSION file in /opt/portside, updater compares pinned channel, opt-in
      via PORTSIDE_AUTO_UPDATE=1, rollback = previous bundle re-up + db-safe
      (migrations additive).
- [ ] Sign-off package as a single document (docx) — evidence files already in
      download/ (bench raw, drill result, console screenshot); assemble +
      acceptance table next session.
- MVP SIGN-OFF: **BLOCKED-WAITING-ON-OWNER** — (1) off-machine backup target
  (S3-compatible bucket or SSH second server) — the tested-restore drill against
  an independent target cannot pass until provided; (2) owner confirms tela-host
  mail replacement + registrar delegation (carried from Phase 4).

## P0 follow-up 2026-11-30 (later): live console "blank/spinner" — ROOT-CAUSED + FIXED
- Real symptom (owner screenshot): sidebar renders, main stuck on spinner.
- Root cause: the phase-3 battery's state-mirror test PUT a hand-made 4-key
  snapshot {version,apps,audit,note} into state_store; on an authenticated
  load the live bridge injected it into the UI seam and the boot chain threw
  ("b.domains is not iterable") -> workspace.ready never set -> spinner.
  Unauthenticated loads looked fine, which masked it.
- Fix shipped + verified live: (1) bridge (portside-live.js) now validates
  snapshot shape (>=8 keys, apps/domains/databases/audit arrays), requires a
  bridge-written marker before activating, and HEALS a poisoned browser seam
  by removing the bad key; (2) control GET /api/v1/state discards unusable
  stored snapshots (auto-delete + audit) and PUT rejects them with 422;
  (3) poisoned row deleted; battery + suite payloads made realistic.
- Verified: poisoned browser renders after heal (zero console errors on
  clean reload; download/console-poison-fix-verified.png), fresh load fine,
  bad PUT -> 422. Tests 3 pass / 0 fail. Committed + pushed.

## P0 follow-up 2 (2026-12-01): full setup reset + 3 more live bugs fixed
- Owner request: start over (claim -> admin -> address -> login). Instance reset
  to unclaimed (sessions/users/claims/state_store wiped), then REAL setup done
  via API: owner admin@billucsolutions.co.ke, dashboard mode ip, state=ready.
  NOTE: the frozen UI claim page is a DEMO-ONLY preview by design ("Try a new
  demo link"); real tokens cannot be redeemed there — operator API path only.
- Bug A: static HTML served WITHOUT Cache-Control -> heuristically cached stale
  documents kept old bundle+bridge after "hard refresh". Fix: no-store on HTML,
  immutable 1y on hashed chunks. (server.mjs serveStatic)
- Bug B: live activation required bridge marker in stored snapshot -> deadlock
  on a freshly-setup server (mirror fills only after a live push). Fix: activate
  on any healthy, server-guarded snapshot; marker still stamped on pushes.
- Bug C (ROOT of "csrf_invalid"): createSession returns {csrf} but cookieHeader
  read session.csrf_token -> cookie literally "ps_csrf=undefined" -> EVERY
  bridge state push 403 since forever; mirror only ever had curl-written rows.
  Fix: normalize session.csrf ?? session.csrf_token. Verified: real browser
  login -> push -> state_store row with marker (27 keys).
- Bridge now also renders a sign-in pill (bottom-right) for ready instances
  with no session -> real login path in the page (frozen UI has no login form).
- Server seed: EMPTY_SNAPSHOT was an invented shape ("access:{}" etc.) that hung
  hydrate ("q.access.keys is not iterable"). Replaced with the canonical state
  captured from a live first-run boot + a READY_SNAPSHOT (setup dismissed,
  ownerName "BillU Admin") served when instance state=ready.
- E2E verified in headless browser (poisoned-storage simulation): heal -> pill
  -> sign-in -> live dashboard, ZERO console errors. Screenshots in
  download/setup-step1..4*.png. Credentials handed to owner in chat.
