# SvelteKit interface architecture

Status: UI conversion implemented. The approved HTML prototype is preserved in `prototype/`; the current app is Svelte 5 / SvelteKit 2. VPS integration remains separate and unimplemented.

## Rendering and state

`src/routes/+layout.svelte` mounts the native `AppShell` and owns runtime startup, navigation callbacks, dirty-editor guards and cleanup. Filesystem pages select the feature view; `FeaturePage` renders compiled Svelte components from the workspace store. Dedicated database tools render `DatabaseTool` directly.

The migration extracted reference templates into native `.svelte` files while preserving their markup/classes and the stylesheet. Controllers import those compiled components and pass captured values; no complete-page HTML injection, legacy script loading or iframe wrapper is used. `Value.svelte` handles component descriptors, arrays and escaped text. Trusted static icon SVG and escaped syntax-highlight output are the two restricted raw-markup renderers.

`src/lib/features/` contains isolated JavaScript controllers. `src/lib/models/` preserves the tested pure rules and browser-local content/credential helpers. `src/lib/runtime/demo-adapter.ts` supplies module bindings, rendering, events and navigation instead of window globals. It unmounts replaced views/dialogs and tracks listener disposal. Models/controllers remain JavaScript; the runtime, route files and layout use TypeScript. Future model typing can proceed without redesigning the approved UI.

Generated components use positional `p` props to preserve original expression evaluation and behaviour. `scripts/migration/component-map.json` maps each value to its originating expression/function. These are editable source files. The one-time extraction utility is retained for traceability and is not part of the production build; rerunning it overwrites extracted source.

## Routes

SvelteKit's supported hash router lets the static bundle preserve existing hosting and deep links. The canonical form is `#/applications/id/logs`; bootstrap normalises old `#applications/id/logs` links. Claim fragments are captured and removed first, passed to the adapter in memory and consumed there. No claim token is written to router state or persistent storage.

| Feature | Filesystem route |
| --- | --- |
| Setup | `/setup`, `/setup/claim` |
| Dashboard | `/`, `/overview` |
| Applications/tabs | `/applications`, `/applications/[appId]`, `/applications/[appId]/[tab]` |
| Deployment logs | `/applications/[appId]/logs/[deploymentId]` |
| Domains/tabs | `/domains`, `/domains/[zoneId]`, `/domains/[zoneId]/[tab]` |
| Selected mailbox | `/domains/[zoneId]/email/[mailboxId]` |
| Email/services | `/email`, `/email/[tab]` |
| Webmail | `/webmail/[mailboxId]` |
| Files/home | `/files`, `/files/home/[username]`, legacy `/storage` alias |
| Viewer/editor | `/editor/[area]/[fileId]/[mode]` |
| Databases/tabs | `/databases`, `/databases/[databaseId]`, `/databases/[databaseId]/[tab]` |
| Administration tools | `/database-tools/[databaseId]` in a separate tab |
| Schedules | `/cron` |
| Keys/sessions | `/access`, `/access/[tab]`, `/access/keys/[keyTab]` |
| Scoped terminal | `/access/terminal/[appId]`, `/access/terminal/path/[...folder]` |
| Observability | `/deployments`, `/monitoring`, `/activity` |
| Settings | `/settings`, `/settings/[section]` |
| Guided assistant | `/assistant` |

Production pathname routing would require coordinated changes to the router, adapter, link compatibility, proxy fallback and installer. Hash routing does not itself provide authentication or protect APIs.

## Build and deployment

`npm ci` installs pinned lockfile dependencies; `npm run build` uses adapter-static and emits `build/`. No additional Node SSR process is needed for the dashboard. The future proxy/control service can serve these files. This has not established a resource budget for application builds, databases or optional mail/AI services.

The portable source download excludes Site identity, dependencies, build/runtime outputs and environment files. The private preview is a review environment; the intended self-hosted control plane remains independent of it.

## Preservation evidence and limits

`npm run check` passes with zero errors/warnings. The reference suite and OpenSSL credential suite pass. Native compiled-Svelte tests compare normalised text, control values/flags and actions across 42 reference pages/tabs, check native filesystem route coverage, and submit actual onboarding, database, privilege, domain, subdomain, mailbox, file/editor, schedule and deployment forms. They verify state compatibility, real Blob bytes, safe source display, central logs, secret handling and dialog disposal. New-tab links are the intentional database-tool navigation change.

CSS and DOM checks cannot establish pixel parity or device layout. Real browser checks at phone/tablet/desktop sizes remain outstanding because the managed preview relay was unavailable. Real IndexedDB, image/iframe rendering, download behaviour and cross-tab navigation should be included in that pass.

## Backend continuation

Implement trusted HTTPS, atomic claim redemption, the first owner, real sessions and encrypted secrets before privileged operations. The proposed API is in `contracts/setup.openapi.json`. Then replace simulated operations one bounded workflow at a time while preserving the UI: deployment/files/logs, databases, DNS/SSL, scheduler, mail and terminal. Production permission checks and failure handling belong to the API/agent; client state is never authority.

phpMyAdmin and pgAdmin currently open a labelled sample explorer in a new tab. Once installed, substitute authenticated service URLs without credentials in links. Do not expose public unauthenticated database administration services or infer that the existing mock service is live.
