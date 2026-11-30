# Start here

The approved VPS console has been converted to Svelte 5 / SvelteKit 2. Its private published address remains https://portside-vps-console.spiritedghat4.chatgpt.site. This is still a browser-local demonstration of a self-hosted platform, with real local file/cryptographic operations and simulated infrastructure. No connection to the proposed Leaseweb VPS has been made.

## Run

Use Node.js 24+ and OpenSSL for the credential tests.

```sh
npm ci
npm run dev
npm run check
npm test
npm run build
```

`npm test` builds its own compiled-Svelte DOM harness; it works after a clean checkout. `build/` is the static deployment output. No Svelte SSR server is required for this dashboard. The 1 GB VPS capacity target has not been benchmarked.

## Completed UI migration

- The running entry is `src/app.html`, with a native Svelte shell, filesystem page routes, compiled Svelte feature components and isolated ES module controllers/models. It does not load the legacy scripts, embed the old application in an iframe, or inject entire pages through `innerHTML`.
- The approved stylesheet and markup were retained, including compact cards/listings, collapsible navigation/file tree, shared contextual help, the equal-width latest-deployment preview/details and the focused selected-mailbox view.
- First-run flow remains claim → administrator → server IP or custom dashboard domain → dashboard. MFA remains optional in Security settings; the dashboard domain is editable later in Server settings. Claim fragments are removed before the router starts and passed to the adapter in memory.
- phpMyAdmin and pgAdmin use ordinary `target="_blank"` / `rel="noopener noreferrer"` links. They open a focused database-tool page in another tab. It is clearly labelled as a sample explorer until actual self-hosted administration services exist.
- The original localStorage key, schema and IndexedDB content database are retained. Existing same-origin prototype data remains readable; standalone HTML or a different origin has separate storage.
- Models and controllers no longer register globals on `window`. A browser-local adapter supplies their dependencies, rendering, events and navigation. Modal replacement/closing unmounts native content, clears sensitive inputs and releases form handlers.

## Source map

| Area | Current source |
| --- | --- |
| HTML/bootstrap | `src/app.html` |
| Shared shell and routing lifecycle | `src/routes/+layout.svelte`, `src/lib/components/AppShell.svelte` |
| Page routes | `src/routes/**/+page.svelte` |
| Browser-local adapter and workspace store | `src/lib/runtime/demo-adapter.ts`, `workspace.ts` |
| Compiled feature views | `src/lib/components/app/`, `file-explorer/`, `file-editor/`, `operations-ui/`, `ssh-manager/`, `installation-ui/`, `floating-assistant/`, `ui-surfaces/` |
| Feature controllers | `src/lib/features/` |
| Pure rules, content storage and cryptography | `src/lib/models/` |
| Shared typography/layout/responsiveness | `src/lib/styles.css` |
| Branding | `src/lib/models/config.js`; General settings overrides the default |
| Separate-tab database explorer | `src/lib/components/DatabaseTool.svelte` |
| Migration expression map | `scripts/migration/component-map.json` |
| Frozen approved reference | `prototype/` |
| Server/bootstrap design and proposed API | `PLATFORM_PLAN.md`, `docs/INSTALLATION_FLOW.md`, `contracts/setup.openapi.json` |

Feature controllers deliberately preserve the tested JavaScript rules; the runtime, layouts and route entry points use TypeScript. Generated view components capture values through their `p` props. The expression map identifies every captured value and originating function. Edit the current Svelte source directly for ongoing development. `scripts/migration/convert.mjs` records the one-time extraction; it is not a runtime dependency or a normal build step, and rerunning it overwrites extracted components/controllers.

SvelteKit's supported hash router keeps static hosting and existing links working: canonical URLs are `#/applications/...`; old `#applications/...` links are normalised at bootstrap. Routes are real SvelteKit page files, including selected mailboxes, editor modes, individual deployment logs, private/authorized key tabs and database tools. Moving to pathname URLs later requires coordinating the routing adapter, compatibility links, hosting fallback and installer/control API.

`Value.svelte` renders compiled component descriptors and text; it is not an HTML-string page renderer. Raw markup is limited to the trusted static icon dictionary and the existing escaped syntax tokenizer. Uploaded documents remain text or sandboxed source snapshots.

## What remains simulated

The frontend does not create a Linux administrator, real dashboard login/session, mail account, SQL account, container, DNS zone, certificate, cron execution or SSH session. GitHub webhooks, SMTP/IMAP transport and an AI model are not connected. The MFA dialog does not enrol a secret. Browser claim checks and setup state are not production authentication; unrecognised/real server tokens are rejected in demo mode.

Actual browser-local work includes ZIP inspection/extraction, immutable file Blobs, editing/downloads, source checks, static snapshots, generated random credentials and RSA key generation/import/encrypted exports. Saved SSH state contains public metadata only; encrypted private exports and passphrases stay in tab memory. Uploaded project code is not executed.

The supplied VPS IP is a proposed integration target. No root password or external GitHub repository has been supplied. Do not imply a real certificate, server installation, authentication or mail deliverability is already working.

## Verification

- `npm run check`: zero errors and zero warnings.
- `tests/prototype.mjs`: the maintained frozen-reference workflow suite, including ZIP/file integrity, editor conflicts, grants, DNS/SSL, lifecycle/logs, mail isolation/forwarding, SSH/export limits and claim/setup guards.
- `tests/credentials.mjs`: actual RSA and encrypted PKCS8 interoperability against OpenSSL using memory/anonymous pipes.
- `tests/svelte-parity.mjs`: compiled native Svelte views. Exact normalised visible text, control values/flags and action parity across 42 reference pages/tabs; filesystem route coverage; actual native onboarding, database/user/18 privileges, domain/subdomain/mailbox, webmail, Blob editing, schedules, simulated terminal, complete ZIP deployment/lifecycle/logs and dialog disposal.
- Managed browser preview was unavailable. DOM tests and matching CSS do not prove pixel parity, real IndexedDB/browser rendering or phone/tablet/desktop behaviour. Device visual QA remains outstanding.

## Downloads

`npm run package:source` creates `static/portside-svelte-source.zip` from source, lockfile, tests, docs, contracts, fixtures and the preserved reference; it excludes dependencies, build outputs, Git metadata, Site identity and environment files. Build afterward to publish the refreshed download. `python scripts/export-prototype.py` verifies/copies the frozen standalone/reference downloads; it does not rewrite the approved reference. The old `dist/` snapshot is retained for provenance but is no longer the deployment directory.

## Next integration order

1. Implement the installer, constrained agent and authenticated control API: trusted HTTPS, atomic claim exchange, first owner, real sessions and encrypted secrets. Follow `docs/INSTALLATION_FLOW.md` and the proposed setup contract.
2. Replace browser-local infrastructure operations in bounded slices: deployment/files/logs, then databases, DNS/SSL, schedules, mail and terminal. Keep live/demo status accurate. Use actual authenticated service endpoints for the new-tab database tools.
3. Add tested backups/restore; immutable releases, health-gated promotion, rollback and volumes; resource enforcement, build queues, bounded logs and disk alerts; permissions, audit and failure notifications.
4. Benchmark the requested 1 vCPU / 1 GB RAM / 10 GB storage profile with a defined workload. Optional mail/filtering/AI workloads need separate budgets.

Credentials belong in supported secret mechanisms, never in frontend code, source archives, tests, fixtures or this handoff. Record real integrations and verification here when completed.
