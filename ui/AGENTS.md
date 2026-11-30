# Working on this console

Read `HANDOFF.md` first. This is the approved prototype converted to Svelte 5 / SvelteKit 2. Preserve its compact visual system and all existing workflows. Real VPS backend integration is the next phase.

## Run and verify

- Node.js 24+: `npm ci`, `npm run dev`, `npm run check`, `npm test`, `npm run build`.
- OpenSSL is required by the credential interoperability test. Tests keep private material in memory/anonymous pipes.
- `build/` is the static deployment output. `src/` is the current application; `prototype/` is the frozen approved reference. `dist/` is an older deployment snapshot, not the running entry.
- Regenerate the portable source ZIP with `npm run package:source` before the final build when changing source. See `HANDOFF.md`.
- Do not rerun `scripts/migration/convert.mjs` as a normal development/build step; it overwrites extracted native components/controllers. Edit current source directly. The component map records positional-prop provenance.
- Browser layout, native IndexedDB and rendering require real browser checks. The DOM harness does not prove responsive or pixel parity. Managed preview was unavailable at the last handoff.

## Product constraints

- Branding comes from `src/lib/models/config.js` / the injected `PlatformBrand` binding; stable storage IDs and existing file paths are separate identities.
- Preserve compact cards/listings, typography, secondary menus, contextual help and collapsible navigation.
- The deployment preview/details stay 50/50 on wide panels and stack on narrow panels.
- A selected mailbox has a focused settings view; the domain Email page owns the mailbox directory and delivery setup.
- Setup: claim → admin account → IP or custom dashboard domain → dashboard. MFA is optional in Security. Dashboard domain remains editable in Server settings.
- Preserve GitHub/ZIP/folder deployment, multi-language evidence, central runtime/deployment logs, protected file bytes/editor conflicts, database grants, DNS/SSL, schedules and domain email.
- phpMyAdmin and pgAdmin open normal new-tab links with noopener/noreferrer. They remain labelled previews until actual services are connected.
- Preserve same-origin browser state and file storage. Keep legacy deep links working alongside canonical SvelteKit hash routes.

## Trust boundaries

- Browser flags, claims, account plans and demo API tokens are never production authentication.
- Nothing has been installed on the proposed VPS. Its IP is configuration, not proof of a connection or certificate.
- Never commit credentials, raw claims, passwords, SSH private material or live environment values. SSH private exports are encrypted and held in memory only.
- Production browser operations call an authenticated control API. Privileged Docker/filesystem/SSH/terminal work belongs to an independently authenticated constrained agent.
- Follow `docs/INSTALLATION_FLOW.md`, `docs/SVELTE_MIGRATION.md` and `contracts/setup.openapi.json`; proposed endpoints are not implemented APIs.
- No external GitHub repository or SSH secret has been supplied. Record completed real integrations in `HANDOFF.md` so another agent can continue accurately.
