# VPS management console — SvelteKit

The approved self-hosted VPS management prototype converted to Svelte 5 / SvelteKit 2, retaining its design, local data and workflows. Product branding remains centrally configurable. The interface uses native compiled components, layouts and filesystem page routes; infrastructure operations remain explicitly simulated until the VPS control API and agent are connected.

## Run

Use Node.js 24+; OpenSSL is required for credential tests.

```sh
npm ci
npm run dev
npm run check
npm test
npm run build
```

`build/` is the static output. SvelteKit hash routing preserves static hosting and legacy deep links. See [HANDOFF.md](HANDOFF.md) for the code map, verification evidence and backend continuation.

The frozen approved HTML/CSS/JavaScript reference is in `prototype/`. `static/portside-prototype.html` is its standalone export. `npm run package:source` creates the portable Svelte source ZIP; build afterward to refresh the hosted download. The older `dist/` snapshot is retained for provenance and is no longer served.

## Explore

- Overview: server resources, application cards and recent activity.
- Applications: compact three-line cards with single-line names/URLs, a status dot, runtime, source/branch hint and deployment age. Three-dot menus hold lifecycle, logs, environment, domains and source actions. The detail view has six focused tabs — Overview, Deployments, Logs, Environment, Domains and Settings. Overview gives the preview and deployment summary equal-width columns, with an expand control and a stacked layout on narrow panels, plus application details. The fixed illustrative per-app CPU/memory/container strip is removed; lifecycle status and controls remain.
- New application: choose GitHub, Upload ZIP or Existing server folder → application name and environment variables → automatic app URL → review → simulated Docker deployment. Runtime, root-folder, startup and build overrides are collapsed under Advanced settings. Detected project type is informational; it is not another framework choice.
- Detection: the selected source provides the application type and startup suggestion. Git branches are selected with the repository. ZIPs with several package.json roots ask which application folder to use.
- ZIP deployment: upload a real ZIP or try the bundled sample backend. Inspect its file listing and package.json locally, detect the application folder, select Node.js, and use a start command or startup file.
- Application controls: start, stop, restart or redeploy the application. Watch the status and application log events change.
- Central logs: Runtime and Deployment are two views inside the application’s Logs tab. Deployment history links open this viewer with a deployment selected instead of a popup. Search, runtime severity filtering, copy and download use the current log view. Source preparation/build/release output stays distinct from runtime process output.
- Application settings: rename an application while retaining its ID, URLs and history; edit repository, arbitrary branch and automatic-deployment preferences for GitHub sources; access ZIP/folder updates for other sources. Runtime/startup and health/port/memory/restart preferences sit under Advanced controls. PORT changes update the demo environment variable for the next deployment.
- Delete application: type its exact name to remove its application record and history. Custom domains become unassigned, related jobs are paused, and databases, database users, project files and stored files remain. Paused jobs can be assigned to another application.
- ZIP updates: upload another archive to the same application while retaining its identity, automatic URL and environment variables.
- File manager: standard Project files / Stored files tabs plus a protected Home view for managed SSH file plans, compact toolbars, folder tree, a single borderless path bar immediately below the tabs, and current-folder search. The path bar has Back, a pencil to enable editing, Go and Copy; Escape cancels a path edit. The duplicate breadcrumbs are removed and the file tabs have no vertical scroll track. The file table owns its scrolling. Three-dot item menus offer View / Edit in the dedicated tab, rename, move, copy, download, ZIP creation/extraction, details, copy path and delete. Checkboxes support individual selection, select all visible items and bulk actions. Files can also be dropped into the current folder. New folder and New file forms work in the Project files and Stored files tabs. Home entries are managed through Access and cannot be deployed, shared through tokens or changed with ordinary file actions.
- Existing-folder deployment: select an extracted application folder in File manager, or paste its full path when creating an application. Project folders with a supported, locally checked recipe get a Create application shortcut. Project checks explain all detected conditions before creation.
- Application URLs: use an automatic prefix under apps.example.com, then optionally add a custom domain. The application Domains tab uses a compact automatic-URL bar and one-line connected-domain cells with separate URL type, destination, connection and SSL columns. Long names retain full-value titles and copy controls.
- Protected storage: the Stored files tab uses the same folder explorer, with private access labels, folder-aware illustrative expiring links and example API credentials. Files stay in the browser. There is no Firebase or other storage-provider dependency.
- File content: uploads, text edits, single-file downloads and folder/multiple-file ZIP downloads preserve actual bytes. Native IndexedDB holds Blob content; localStorage holds paths and metadata. File copies share immutable content until one is edited. Text editing supports UTF-8 files up to 1 MB; common raster images have an inline preview, while SVG opens as text. The file menu has one View / Edit entry that opens a new viewer tab; Edit is available in that tab. A new tab opens a dedicated source viewer/editor; uploaded HTML/JavaScript remains source text and is never run by that viewer. The editor detects language from names and selected content signatures, highlights basic syntax, shows line numbers and line/column position, supports Tab/Shift+Tab indentation, Enter indentation, bracket pairing, Find, optional line wrapping, language override and Ctrl/Cmd+S. Wrapped lines hide the simple line gutter. It is a lightweight editor, not a language server or debugger. Files over 50,000 lines require a local editor.
- Application source safety: renaming or moving a connected source folder updates saved application root paths. Deleting a folder used by an application is blocked until its source is changed or the application is deleted. Editing a recognised manifest re-inspects the project and reports invalid manifests. Saving from an editor tab reads the latest workspace metadata, compares the original Blob reference and rejects conflicting edits without discarding the open text. Browser storage events update other dashboard tabs without resetting a dirty editor. Existing deployments are unchanged until redeployed.
- Application preview: each deployment can retain a frozen static snapshot from index.html or public/index.html. A sandboxed, read-only iframe disables scripts, forms, navigation links and external resources. This is a static source preview, not execution of Next.js or Node.js. Upload a PNG/JPEG/WebP screenshot up to 5 MB as an alternative; the UI labels it as supplied by you. Try a sample website from an empty preview to exercise the flow. Automatic runtime screenshots still require the VPS deployment/capture service.
- Database tools: phpMyAdmin and pgAdmin open normal links in a new browser tab. The current focused page is a clearly labelled sample explorer; actual services require the VPS integration.
- Databases: create a logical MySQL or PostgreSQL database and its first user in one form. Logical databases reuse the corresponding engine service.
- Database users: create and reuse users, assign separate access levels per database, edit custom privileges, revoke access, and reset demo passwords. Profiles include Read only, Read & write and Manage database.
- MySQL custom privileges: the 18 requested checkboxes, including routine, temporary-table, view, event, index and trigger privileges, with Select all and Clear controls.
- PostgreSQL privileges: management uses a database-scoped owning-role model rather than nonexistent ALTER/DROP grant checkboxes. Read/write profiles represent connection, schema, table and sequence access. The prototype does not issue SQL grants.
- Database application connections: select an authorized database user and save its private connection string to an application's environment variable. Managed demo variables update on a password reset; redeploy to apply them.
- Remote database access: choose private-only, SSH tunnel, or direct access restricted to IPv4/IPv6 addresses or CIDRs. Direct-access profiles require TLS and client certificate verification. Network policies apply to the shared database service; user grants remain database-scoped.
- Domains: the workspace page lists main domains with search and connection-health filters. Cards contain the icon, name, subdomain count, DNS hosting and Manage domain. Icon colours show connection status, with hover/focus tooltips and accessible labels. Open a domain to access Overview, Subdomains, DNS records, SSL & HTTPS and Settings. Automatic app URLs remain available inside Applications.
- Subdomain setup: inside a domain, Add a subdomain asks only for its name, with the parent domain shown as a fixed suffix. The parent is inferred from context. New subdomains start unassigned; Configure opens their settings afterward. Overview contains no separate Addresses table.
- Address destinations: connect each root domain or subdomain to an application/API, protected Stored files, a permanent/temporary HTTP redirect, or configure it later. Select an application’s primary URL; removing or reassigning that address restores its automatic URL.
- Domain setup: adding a domain asks only for its name and opens Overview. New domains start with no destination, Portside-managed DNS and no www address. Settings contains the destination selector, optional www address and DNS-hosting choice. Its instructions update immediately with that choice: Portside-managed DNS groups both nameservers in one copyable block, while existing DNS hosting shows the records and steps to add them at the current provider. Previewing instructions does not save a mode change. Adding an address from an application infers the application without asking again. Adding a parent domain preserves any already-connected root destination.
- DNS editor: per-domain A, AAAA, CNAME, MX, TXT, CAA, NS and SRV records. The compact table uses plain type labels and Name, Value and TTL columns, with copy/edit/remove actions. Source labels and certificate links are omitted; certificate management stays in SSL & HTTPS. Includes type-specific fields, full-hostname preview, search/type filters, validation and conflict checks. Review before/after values before saving or removing a record. Platform apex NS records are read-only.
- Connection checks: distinguish missing DNS, missing destination and pending SSL. Run an explicitly labelled demo check to simulate delegation and certificate provisioning. Incorrect address records still need attention.
- SSL & HTTPS: DirectAdmin-style free SSL requests with a checkbox list of domain names, Select all/Clear, automatic renewal and HTTP-to-HTTPS preferences. The summary shows coverage, provider, next expiry and renewal status. Certificate details open from the relevant hostname’s inline SSL row. Request activity opens on demand. SSL name selection uses continuous table rows instead of individual cards. DNS or destination failures preserve installed certificates and explain which names need setup.
- Advanced SSL: a custom certificate installation preview with certificate, private key and optional CA chain fields. Only the supplied sample is accepted. Raw PEM text is cleared on close and is never stored; only example certificate metadata is saved. Expired certificates show an expired state. Automatic checks preserve custom certificates and certificates with automatic renewal disabled.
- DNS repair: review the affected address records before replacing them, preserving unrelated TXT, mail and hostname records.
- Cron jobs: create schedules, enable or pause them, and simulate a manual run.
- Deployments and monitoring: view sample logs and resource history.
- Workspace settings: General (workspace identity and navigation), Server (identity and resource targets), Integrations (demo GitHub and event webhook preferences) and API access (scoped, expiring demo tokens with revocation). Tokens are shown once; only metadata and the suffix are stored. API examples are illustrative endpoints and cannot authenticate requests. Webhook previews never send a request.
- Navigation: duplicate workspace and server summary cards are removed from the sidebar; the account footer and dashboard retain their roles. A desktop header control collapses the sidebar to an icon rail and preserves the preference. The mobile drawer remains separate. Navigation spacing is consistent; the main links scroll independently from the fixed account/settings section.
- Search: press Ctrl+K or Cmd+K to find a page or resource.

## Prototype boundaries

ZIP archives are inspected and extracted into browser-local files; uploaded source code is never executed or sent to a service. ZIP inspection supports standard stored or Deflate archives up to 20 MB and 5,000 entries. Native DecompressionStream handles Deflate. Extracted data is limited to 100 MB total and 20 MB per file, with integrity checks and transactional path validation. Empty directories are preserved. Existing files are never overwritten by extraction. An outer wrapper folder is removed when it consistently contains the entire archive. ZIP downloads use the standard uncompressed ZIP format and preserve UTF-8 paths and binary bytes.

The File manager uses native IndexedDB for file contents and browser localStorage for metadata. It does not access a VPS disk. If IndexedDB is absent, content is held temporarily in memory; the UI labels that mode. Browser storage can be cleared or evicted, so download anything you need to retain. New uploads support up to 20 MB per file and 100 MB per batch. Dedicated tabs require access to the same origin’s browser storage; the temporary in-memory fallback does not share file bytes between separate tabs. Editor files are limited to 1 MB. Earlier prototype entries contained filenames only: those entries are unverified and need their original files re-uploaded before editing/downloading, or explicit bundled-sample recovery when applicable. Seed storage images are labelled sample illustrations in Details and have no image bytes to download. Legacy image uploads retain their saved content when opened or copied.

Project paths are under /home/portside/projects; stored object paths are under /storage. These namespaces stay separate. Copy/paste stays within the selected namespace, and copying to the same folder creates a unique name. File metadata changes and batch upload/extraction validation are atomic. File deletion removes unreferenced content while preserving copied files, deployment source archives and snapshots.

All application execution, deployment, database, token, SSL, DNS, GitHub and cron operations are simulations. Database accounts, grants, remote access rules and API keys are browser-local demo metadata. No firewall rules, listening interfaces, certificates, SSH sessions, SQL accounts or privileges are changed. API credentials and file links do not authorize real requests. Example runtime version choices do not verify compatibility with your project. No VPS or external account is connected. The database explorer is a small UI preview, not an installation of phpMyAdmin or pgAdmin. Automatic URLs under apps.example.com and the database endpoint db.example.com are examples, not live endpoints.

Domain records and certificate checks are simulations, not a DNS server or certificate client. IPs in 192.0.2.0/24 and 2001:db8::/32, nameservers under portside.example and all example domains are documentation values. Portside-managed DNS requires authoritative DNS setup and registrar delegation in a real installation. Existing-DNS mode displays suggested records without editing an external provider. A new unassigned domain remains unconnected even after a demo DNS check; choose its destination in Settings before example SSL can become active. The demo does not resolve public DNS, evaluate CAA, check registrar ownership, perform ACME challenges, validate PEM cryptography, or validate wildcard certificates. SSL validity windows are illustrative. No renewal scheduler runs. Real certificate and private key material is not accepted by the custom-certificate preview. A wildcard DNS record alone does not provision a wildcard certificate. Parent domains are explicitly added; the prototype does not guess registrable domains using the last two labels.

Demo metadata, including environment values, is stored unencrypted in browser localStorage. File contents and uploaded screenshots are stored unencrypted in IndexedDB. Use sample data only. Settings → Reset demo restores the initial state. The hosting origin and the standalone file have separate browser storage.

Application availability settings are demo metadata. No resource constraints, health probes, restart supervisor, authenticated API or automatic webhook delivery is implemented.

The requested 1 GB RAM / 1 vCPU / 10 GB storage target is illustrated in the UI; this frontend prototype does not establish production resource requirements.

## Source files

- `index.html`: accessible application shell.
- `config.js`: default product branding and stable storage/path identities.
- `operations-model.js`: setup, scheduling/calendar calculations, public keys/sessions, per-domain mail/drafts, explicit function plans and local audit events.
- `operations-ui.js`: onboarding, task builder/history, email/webmail, access/terminal, assistant and activity pages.
- `styles.css`: responsive layout and visual system.
- `app.js`: navigation, forms, demo data and interactions.
- `zip-project.js`: local ZIP inspection and Node.js project detection.
- `sample-project.js`: embedded sample archive for offline use.
- `file-manager.js`: transactional filesystem metadata, atomic bulk changes, ZIP extraction planning and application-folder detection.
- `file-content.js`: browser-local Blob storage, reference-aware deletion and ZIP writing.
- `file-explorer.js`: folder explorer, file menus, selection, project checks, forms, uploads, quick editing, previews and downloads.
- `project-readiness.js`: multi-language source identification, local readiness checks, source revision comparison, ZIP root inspection and archive integrity verification.
- `code-language.js`: language modes, safe display tokenisation, cursor positions and indentation/bracket helpers.
- `file-editor.js`: dedicated safe viewer/editor routes, native text editing and conflict-aware cross-tab saves.
- `database-model.js`: database/user metadata, scoped privileges, connection profiles, application bindings and simulated remote-access policies.
- `domain-model.js`: domain hierarchy, destinations, scoped DNS validation, certificate request/expiry metadata, request activity and simulated DNS/SSL connection state.
- `platform-model.js`: stable application identity, rename/delete resource handling, availability preferences, workspace configuration, scoped demo API-token metadata and webhook validation.
- `operations-model.js` / `operations-ui.js`: scheduling, email, access, onboarding and guided operations.
- `ui-surfaces.js`: anchored three-dot menus and shared hover/focus/touch hints with modal placement and Escape dismissal.
- `help-content.js`: common field, column, navigation and read-only explanations.
- `installation-model.js` / `installation-ui.js`: claim capture, local preview guards, account/address screens and later Server/Security settings.
- `key-credentials.js`: browser-native random credentials, RSA generation, key parsing and encrypted private exports.
- `ssh-manager.js`: key management, transient private exports and authorisation plans.
- `floating-assistant.js`: contextual guided functions and draggable assistant position.
- `demo-node-backend.zip`: a small Node.js HTTP backend for trying the upload flow.
- `portside-prototype.html`: standalone export of the same application.

## Priorities before a real VPS installation

1. Backups and tested restore for databases, stored files and platform configuration, with a copy outside the running VPS.
2. Versioned deployment artifacts, health-gated promotion, rollback, and persistent application data volumes.
3. Owner authentication, MFA, scoped access, encrypted secret storage, signed webhook verification and audit events.
4. Enforced CPU/memory/storage budgets, a build queue, bounded logs, disk cleanup and failure/resource alerts. Profile the requested minimum hardware rather than treating frontend metrics as capacity evidence.
5. An installer and onboarding flow for the server agent, base application domain, DNS delegation, certificate validation and recovery.

## Verification

`npm run check` validates native Svelte/TypeScript. `npm test` also compiles the native Svelte DOM harness, checks 42 pages/tabs against the frozen reference and exercises native forms, route coverage, ZIP deployments, files/editor and modal cleanup. These are behavioural checks, not pixel/device visual QA.


Run `node tests/prototype.mjs` with Node.js 24 or newer. The dependency-free VM/DOM harness covers archive validation, real file bytes, binary/UTF-8 ZIP round trips, empty folders, atomic bulk operations, upload/extract/edit/download workflows, storage folder/link synchronization, connected application paths, snapshot preservation, language/project identification, source revision/archive gates, static/Docker ZIPs, editor language/indentation behavior, conflict-aware saves, and the existing deployment/database/domain/settings flows. It uses an in-memory content backend and DOM stubs. Native IndexedDB persistence, image decoding, iframe rendering, CSS layout and device visual behavior need browser verification. The managed browser preview relay was unavailable during this update. `node tests/credentials.mjs` also verifies native RSA generation and encrypted PKCS8 interoperability in both directions against OpenSSL, PEM/OpenSSH RSA imports and incorrect-passphrase rejection. The credential test requires OpenSSL and keeps private material and passphrases in memory/anonymous pipes only. The maintained UI harness additionally covers mailbox password cleanup, domain routing, forwarding loops, spam policies, transient private exports, protected Home entries, shared action menus and drag/keyboard bounds.

## Project readiness

A project is a candidate when its root has recognised evidence and an appropriate deployment recipe. File age alone never marks a project stale or ready. The UI uses Ready to configure, Needs attention, Changes detected, Deployed and Archived. Green means the local source checks passed, not that a server build or health check ran. Project checks show the evidence, missing original file contents, readable configuration, launch route, archive status and pending server verification.

| Evidence | Detected project | Route in this prototype |
| --- | --- | --- |
| package.json and application source | Node.js, Next.js, Vite, Astro, Nuxt or Angular | Node startup script / entry file; build-only frontends need an exported index.html folder or a Dockerfile |
| requirements.txt, pyproject.toml or Pipfile | Python; FastAPI, Flask or Django where recognised | Dockerfile required for deployment |
| composer.json | PHP / Laravel where recognised | Dockerfile required |
| Gemfile, go.mod, Cargo.toml, pom.xml, build.gradle, csproj/fsproj | Ruby, Go, Rust, Java, .NET | Dockerfile required |
| index.html at the selected root | Static website | Platform static web server (simulated) |
| Dockerfile with a FROM instruction | Portable container project | Project Dockerfile; the server must verify build/launch compatibility |

A missing startup target, invalid Node manifest, absent original bytes or archived source blocks folder application creation. The detector is deliberately conservative. It does not infer full dependency compatibility, validate TOML/XML schemas, decide whether an inherited container entrypoint will serve HTTP, or execute uploaded code. Container existence does not prove the build will succeed. Dependency installation, successful build, environment/secret validation, resource availability and runtime health remain server integration requirements.

Folder deployments store a source revision derived from relative paths and content references. This is a local change detector, not a cryptographic signature. Checks compare the current revision with the saved deployment revision; new application setup is stopped if its selected folder changed. Archive/restore controls exclude old project copies without deleting their files or stopping existing apps. Folder deployment preflight checks that original file Blobs still exist; ZIP deployment verifies each selected source entry’s integrity. Direct ZIP inspection recognises static, container and native-language roots instead of assuming every upload is Node.js. Unsupported native recipes show an explanation and cannot proceed as a Node app. All deployments remain simulated.

## Onboarding, operations and configurable branding

- `src/lib/models/config.js` defines the injected `PlatformConfig.name`, the default platform name. Workspace Settings → General → Platform name provides a browser-local override. Navigation, titles, domain guidance, editor and webmail labels read the same branding object. Stable storage IDs and existing filesystem/DNS identities are configuration/data, not cosmetic rename targets.
- Installation preview is available from Setup / Settings → Setup. Try the claim-link flow to see claim → admin account → server IP or custom dashboard domain → dashboard. The browser captures and removes a fragment before routing. Local demo links are single-use and expire after 15 minutes; only their digest/metadata persist. Real server tokens are rejected until the VPS setup API exists. Administrator passwords and the temporary setup grant stay out of saved state. MFA is optional under Settings → Security. Settings → Server can change the requested dashboard domain later; DNS/HTTPS remain pending and IP access is retained. No installer, real account, session or certificate is created by this preview.
- Cron jobs use a simple compact listing with task/application, schedule, last-result dot, toggle and three-dot actions. Schedule and result details appear in keyboard-accessible tooltips; Run now, history, edit and delete are in the menu. Cron and database counts are subtle inline summaries. The human schedule builder uses real UTC/Africa-Nairobi next-run calculations. Execution and advanced timeout/retry/overlap/notification values remain simulated.
- Email lists Mailbox / Domain / Quota / Status / Webmail / Manage. Manage deep-links into a focused mailbox settings view inside its domain’s Email tab, with a link back to All mailboxes. The list and delivery block are not repeated under the selected mailbox; delivery setup stays on the parent domain view. Creation and password reset start with a cryptographically generated, editable password with show/hide, copy and regenerate controls. Passwords are validated but never retained or used for real authentication. Quota and pause preferences are editable. Forwarder plans reject self-forwarding and cycles, including cycles introduced when re-enabling paused rules. SpamAssassin/Rspamd policies support allow/block lists, sensitivity and quarantine preferences. The Services tab describes the self-hosted components. No SMTP, IMAP, delivery, signing or filtering service runs; webmail saves local drafts only.
- Access supports Create / Upload / Paste, Public / Private / Authorized key lists, comments, Linux users, fingerprints, sizes and per-key/bulk actions. The browser can generate real RSA 2048/3072/4096 key pairs with native WebCrypto. Public imports also accept Ed25519 and ECDSA. RSA private imports accept PKCS8/PEM and unencrypted OpenSSH; encrypted OpenSSH/bcrypt imports require the future agent. Private exports use encrypted PKCS8 PEM (PBES2, PBKDF2-HMAC-SHA256, AES-256-CBC) and live only in the current tab’s memory. Download/copy/reveal controls work; passphrases are shown once and never saved. Importing the matching downloaded private key restores a transient export without duplicating its metadata. Reloading or Forget private export discards it. The protected Home tab shows `/home/<user>/.ssh` plans with directory/key permissions; no actual VPS files or permissions are changed. Server authorisation remains pending. Scoped terminal sessions remain simulated and execute no shell command.
- Assistant has a floating draggable button, viewport-clamped saved position, Alt+arrow keyboard movement, page-specific suggestions and thirteen explicit functions. Simple local request matching opens deployment, logs, DNS, databases, email, storage, keys or project-check workflows; domain/subdomain changes have concrete review plans. It is hidden in the dedicated editor/webmail views. No AI model/provider is connected and no data leaves the browser. Backend schema/permission validation and audit are required for future model tool calls.
- Activity records browser-local administrative events and simulated sessions/runs. It is not a tamper-resistant server audit system.

Legacy source checks now distinguish **unverified browser contents** from missing application files. A metadata-only sample folder is not called incomplete. Project checks offer Verify source and explicit bundled-sample recovery when the inventory matches; arbitrary user contents are never fabricated. Unknown deployment comparisons say No saved deployment snapshot. The checks modal is more compact.

The file context menu has one View / Edit link opening the dedicated viewer tab, where Edit switches to the editor. The path retains only its bottom underline during editing. Folder-tree collapse persists on desktop and becomes a temporary drawer on narrow screens.

Start with [HANDOFF.md](HANDOFF.md) for agent continuation, [docs/INSTALLATION_FLOW.md](docs/INSTALLATION_FLOW.md) for the real bootstrap requirements, [docs/SVELTE_MIGRATION.md](docs/SVELTE_MIGRATION.md) for the current UI architecture, and [contracts/setup.openapi.json](contracts/setup.openapi.json) for proposed endpoints. The SvelteKit UI conversion is implemented; VPS integration remains unconnected. Run `npm run package:source` to refresh the portable Svelte download.

See [PLATFORM_PLAN.md](PLATFORM_PLAN.md) for the mail/SSH/AI trust boundaries, Node/Python/PHP parity and the five implementation phases: installer/agent/authentication/secrets; backups/restore; releases/volumes/rollback; enforcement/queues/logging/benchmarking; and permissions/audit/notifications.

Readiness also defers generated startup targets and non-conventional/prebuilt layouts to build verification instead of calling their source incomplete. Single-file server.js candidates are recognised.

Shared help is applied across dashboard fields, table headers, read-only details, navigation and editor controls. Explanations are reachable with hover, keyboard focus, tap/click and Escape. Modal hints are kept in the active dialog and returned to the shared body layer before dialogs are replaced. Browser/device visual QA remains unverified because the managed preview relay is unavailable.
