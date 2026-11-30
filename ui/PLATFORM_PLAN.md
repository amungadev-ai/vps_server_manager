# Platform implementation plan

The product name is configurable. The current interface is a browser-local prototype; the VPS control plane, agent, authentication, mail transport and execution services are not implemented.

## Decisions reflected in the prototype

| Area | Interface now | Production implementation |
| --- | --- | --- |
| File manager | One View / Edit action opens a dedicated viewer tab; editing starts there. Underlined path editing, collapsible folder sidebar, multi-select and file actions. | Authorised filesystem API with root constraints, safe extraction, upload limits and per-workspace/application access. |
| Project checks | Distinguishes unverified legacy browser contents, invalid configuration, deployment setup, source changes and pending server checks. Bundled sample recovery is explicit. | Agent inventories the actual folder, reads manifests and source, verifies access and records an immutable source snapshot. |
| Onboarding | Claim link → administrator → server IP or custom dashboard domain. MFA is optional in Security settings. Completion saves a preview; the agent remains not connected. | Supported-host preflight, owner authentication/MFA, signed installer, agent enrollment and verified DNS/application-base setup. |
| Scheduled tasks | Human schedule builder, UTC/Nairobi previews, compact task rows, pause/run/edit/history and execution preferences. | Durable scheduler, scoped worker, overlap control, timeouts, retries and real failure notifications. |
| Email | Global mailbox directory with per-domain Manage links; generated password forms, forwarder/spam-policy plans, per-domain delivery and webmail drafts. | Authenticated mail services, mailbox isolation, TLS, signing, filtering, queue management, quotas and backups. |
| Access | Local RSA generation, create/upload/paste, transient encrypted private exports, public/authorized key lists, protected .ssh home plans and simulated scoped terminal sessions. | Agent-mediated SSH policy and an authenticated WebSocket/PTY gateway with per-user and per-app permissions. |
| Assistant | Draggable contextual assistant, thirteen explicit functions and reviewed domain/subdomain actions. Guided requests open normal forms; no model is connected. | Optional self-hosted model, validated function arguments, backend authorisation, review, execution and audit. |
| Branding | the injected `PlatformConfig.name` in `src/lib/models/config.js`; General settings can override the name for this browser demo. | Instance configuration such as `APP_NAME`, returned by the configuration API. |

The installation flow, token/session invariants and IP-certificate requirements are specified in [docs/INSTALLATION_FLOW.md](docs/INSTALLATION_FLOW.md). The completed frontend conversion is described in [docs/SVELTE_MIGRATION.md](docs/SVELTE_MIGRATION.md); the current interface uses native Svelte components and SvelteKit page routes. [HANDOFF.md](HANDOFF.md) records what is real, simulated and outstanding.

## Project readiness without false failures

A missing browser Blob reference is not evidence that a real server file is absent. Earlier prototype versions saved directory listings without source bytes; they now show **Verification needed**, not a claim that the application is incomplete.

The real source inspector must report evidence and provenance:

1. Inventory: the actual directory, agent identity, read access, inventory time and source revision.
2. Project identity: root manifests, framework markers, entry files and configured deployment recipe. A manifest is evidence, not proof that a web application will run.
3. Configuration: readable/parsible supported formats, referenced startup files where resolvable, generated startup targets deferred until the build, lockfiles and requested runtime versions. Unsupported analysis is marked unverified instead of invented as a failure.
4. Build: dependency resolution and the production build in an isolated build environment.
5. Launch: required environment and secret references, listening port, health check and resource budget.
6. Release: the exact source/image revision promoted to the application route.

File age alone does not make code stale. Compare source revisions with deployed releases and let the operator archive unused copies. Unrelated root changes, incomplete browser data and unsupported automatic detection must have different messages. Do not silently replace a user's files with a sample. The prototype's Restore demo source action only restores an explicitly chosen bundled sample after matching its inventory; it is not a recovery system for arbitrary uploads.

A missing generated file such as dist/server.js before a declared build is not proof of an incomplete project. Custom or prebuilt framework layouts are unverified rather than automatically rejected.

Node.js, Python and PHP use the same source/build/health/secret/log/volume/rollback standards. Runtime adapters vary:

| Runtime | Typical production inputs | Common platform contract |
| --- | --- | --- |
| Node.js / Next.js | package manager + manifest/lockfile, build command and production start command | Source snapshot, environment references, port/health, resource limits, logs and release identity |
| Python | requirements/pyproject, an explicit WSGI/ASGI launch target or container recipe | The same contract; do not guess an import target from a directory name |
| PHP | Composer when used, the correct document root, PHP-FPM plus web server or container recipe | The same contract; a PHP file must not be served as raw static source |
| Other languages | Supported native adapter or Dockerfile | The same contract |

In the current prototype, Node/static/container flows are simulated. Python/PHP and other native recipes may require a Dockerfile; that is a platform setup requirement, not a statement that the project is missing code. Real runtime compatibility is not established by the frontend.

## Email and custom webmail

Use Email as its own workspace function. Domains → a domain → Email is a scoped shortcut into the same mailbox and delivery model. A mailbox belongs to a domain and account; mailbox users do not inherit server-admin access.

Build the custom webmail experience, while using maintained self-hosted mail protocol services. A practical design is Postfix for SMTP transport, Dovecot for IMAP/mailbox access and a self-hosted filtering service. These are installed components, not a hosted email SaaS requirement. The browser talks to an authenticated backend bridge; it does not hold privileged mail-server credentials.

The production module needs:

- Per-domain mailboxes, aliases/forwarding policy, quotas, password reset/app-password policy and mailbox-scoped sessions.
- SMTP reception, authenticated submission and encrypted mailbox access; no unauthorised relay.
- Per-domain DKIM signing keys stored server-side, SPF including every legitimate sender, DMARC alignment/reporting and a reviewed enforcement rollout.
- MX and mail-host address records, a sending-IP PTR with matching forward DNS, actual SMTP connectivity and valid TLS certificates. PTR is configured through the provider controlling the IP, not by adding an ordinary record to the domain's forward zone.
- Outbound rate limits, compromised-account detection, a bounded delivery queue, bounce handling, abuse monitoring and suppression of repeated delivery failures.
- Safe message rendering: sanitised HTML, remote images off by default, attachment authorisation/scanning/download isolation and protection against mail-header injection.
- Backups of mailbox data and configuration, and a verified restore procedure.

Correct DNS authentication does not guarantee inbox placement. Sending IP/domain reputation, complaint rates and sending behaviour also matter. Google documents authentication, forward/reverse DNS, TLS and sending-practice requirements, with additional requirements for bulk senders. [Google sender guidelines](https://support.google.com/mail/answer/81126)

Review existing MX/SPF/DKIM records before applying a mail plan; never replace a live provider's configuration as a side effect of creating a mailbox. Verify the VPS provider's SMTP/network policy and control of reverse DNS for the actual server. The prototype does not establish either.

Email is optional in the 1 GB core profile. Measure the combined web, database, mail, filtering, queue and mailbox-storage workload before enabling it. Antivirus or search/indexing options need their own measured budget. The custom webmail frontend does not itself provide SMTP delivery or spam protection.

## SSH, terminal access and API tokens

These are separate credentials and trust boundaries:

| Mechanism | Purpose | Authority |
| --- | --- | --- |
| Owner login + MFA | Human administration in the control panel | Backend role and resource permissions |
| Scoped API token | Approved programmatic platform actions | Explicit scopes, expiry and revocation; not an automatic root shell |
| Agent enrollment token | One-use bootstrap of a server agent | Expires and is consumed; replaced with an independently authenticated agent identity |
| SSH public key | Linux account login | Server SSH policy and authorised keys; the private key stays with the user |
| Browser terminal session | A bounded interactive PTY | Short-lived backend session scoped to an application container or permitted host account |

A terminal gateway must validate the authenticated user, requested scope, WebSocket origin and session lifetime before opening a PTY. Default application terminals run in the selected container as a non-root user. Host-level access is a separate permission, not a side effect of viewing a file or possessing a deployment token. File-manager terminal links resolve authorised paths rather than interpolating a path into a host shell command.

Key import needs real server validation/authorisation. Revoking a key blocks subsequent authentication; ending existing sessions is a separate operation. Record session lifecycle and administrative actions without indiscriminately logging secrets from command input/output. Terminal permissions and revocation must be enforced server-side. [OpenSSH configuration reference](https://man.openbsd.org/sshd_config.5)

The prototype generates real RSA key pairs locally with native WebCrypto. Private exports are encrypted PKCS8 PEM and held only in current-tab memory; they are never written to localStorage, IndexedDB, project folders, token-accessible storage or audit events. The operator downloads the private key and saves its passphrase, which is shown once. Reimporting a matching key can restore its transient export without creating a duplicate public record. Encrypted OpenSSH/bcrypt and non-RSA private import need the future agent; Ed25519/ECDSA public-key import is supported.

The Home file area shows planned `/home/<user>/.ssh` entries (0700 directory, 0600 private/authorized files, 0644 public files), not actual Linux files. The agent must enforce ownership, atomic writes and permissions and decide which private keys, if any, belong on the server. Deployment folders and protected media storage must never expose SSH private keys. Durable server-side private keys require the real secrets vault and an explicit access policy.

Public metadata and authorisation requests are browser-local plans. The terminal simulates a small command allowlist, makes no SSH connection and executes no shell command.

## Explicit AI functions

Keep the model outside the authority boundary. It can propose a request such as:

- `domains.create`
- `domains.add_subdomain`
- `jobs.create`
- `projects.explain`

The backend validates a strict schema, current user/workspace/resource permissions and preconditions; returns a concrete review plan; executes the approved operation; and records the outcome. Do not expose an unrestricted root-shell function. Repository files, logs, email content and model output are untrusted input, not instructions to bypass policy. Destructive operations need their own permission and review design.

A self-hosted model is an optional integration, outside the unbenchmarked 1 GB core profile. Guided forms work without a model. The current Assistant makes no AI-provider request and sends no data to a provider. Its draggable launcher saves only numeric position metadata. Page context uses resource identifiers/titles, never environment secrets, private keys or message bodies. Local keyword matching is a guided shortcut rather than an AI conversation; unsupported requests return the function catalogue.

## Production phases and acceptance criteria

### 1. Installer, agent, authentication and encrypted secrets

A lightweight control API and a separately constrained agent form the first implementation. Prefer a durable embedded control-plane store for the small-server profile; provision user MySQL/PostgreSQL services on demand. A database-backed job queue can avoid an additional queue service initially.

Deliver a signed/versioned, idempotent installer with a reviewable preflight and recovery path. Detect supported Linux hosts, ownership, ports, storage and Docker compatibility. Create the owner login with a modern password hash, secure sessions and CSRF protection. Offer optional MFA/recovery in dashboard Security settings after installation. Enroll the agent using a one-use credential and authenticate subsequent transport, for example with mTLS and certificate rotation. Treat Docker-daemon access as privileged host access.

Store secrets using authenticated encryption and a protected master-key lifecycle; keep encryption keys outside the database, define recovery and rotation, and redact secrets from logs. A static HTML password field, localStorage value or demo API token is not encrypted secret storage.

Acceptance: an owner can install, authenticate, enroll one real server, deploy a small app, restart safely and recover after a control-plane restart. Tests cover unauthorised/cross-resource requests, invalid enrollment, CSRF, secret redaction and failure cleanup.

### 2. Backups and tested restore

Back up the control-plane database/configuration, encrypted secret material plus its controlled recovery process, user database data, stored files and persistent application volumes. Use consistent database backups appropriate to each engine. Store a copy outside the running VPS, such as a separately controlled backup server, with integrity checks, retention and storage limits.

Restore into an isolated target first, verify checksums, database access and application health, and record the result. A successful backup upload is not a tested restore. Expose backup age, last verified restore and recovery steps in the UI.

Acceptance: recover a deliberately removed test database, file tree and application configuration from an independent backup without relying on the original running disk.

### 3. Versioned releases, rollback and persistent volumes

Build an immutable source snapshot into a versioned image/artifact and record its digest, commit/source identity, configuration revision and deployment logs. Start a candidate release, wait for its health gate and then promote its route atomically. Retain a bounded number of known-good releases.

Mount persistent data through named, authorised volumes separate from immutable releases. A code rollback does not automatically reverse a database migration. Make migration compatibility and recovery explicit.

Acceptance: promote a release, reject an unhealthy one without breaking the current service, roll back code deliberately, and prove persistent uploads/database data survive each change.

### 4. Resource enforcement and the 1 GB benchmark

Enforce per-container memory/CPU/process limits, application and volume storage quotas, and a host reserve. Docker exposes explicit resource controls; they must actually be configured. [Docker resource constraints](https://docs.docker.com/engine/containers/resource_constraints/)

Use a durable build queue with small default concurrency, bounded logs, rotation/retention, image/artifact cleanup and disk-pressure admission checks. A build may need more memory than the resulting running app. An optional build host can be self-managed; do not assume a large Next.js build will fit the 1 GB host.

Benchmark the real operating system, control API/agent, proxy, selected database engine and representative Node/Python/PHP apps. Measure startup, idle/load memory, build peaks, disk growth, restarts, backup/restore load and out-of-memory recovery. Enable mail or AI inference only with a separately measured budget. The original target is 1 vCPU / 1 GB RAM / 10 GB storage for a measured core profile, not a promise that every service can run together.

Acceptance: publish reproducible measurements and workload limits; reject work that would exhaust the host; verify log/image cleanup and disk/memory alerts.

### 5. Audit, permissions and failure notifications

Implement roles and resource-scoped permissions for server administration, deployment, environment/secrets, databases, domains, files, mailboxes, SSH and terminals. Persist an audit history outside a user's editable browser state. Define retention, access and redaction.

Deliver deduplicated, actionable notifications for failed builds, unavailable apps, backup/restore problems, disk pressure, agent disconnection, certificate renewal and mail-queue/abuse issues. Acknowledge and resolve incidents rather than repeatedly flooding the user.

Acceptance: denied actions cause no side effects; allowed changes have attributable audit events; simulated infrastructure failures produce a bounded notification and a clear recovery path.
