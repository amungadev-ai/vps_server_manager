# Portside VPS Manager — monorepo

Hybrid hosting control plane built from the approved Svelte 5 / SvelteKit 2
console. Five phases (plan: download/portside-build-plan.docx). Owner decisions
are locked in HANDOFF.md section "Locked decisions".

| Path | What it is |
|---|---|
| `ui/` | Preserved, frozen console (Svelte 5 / SvelteKit 2, adapter-static) + parity suites. Fingerprint-gated. |
| `control/` | Control plane. Zero-dependency Node 24 (`node:sqlite`). Setup contract from `ui/contracts/setup.openapi.json`, config API serving BRAND_NAME, audit log. |
| `agent/` | Host agent. Phase 1: design + capability survey. Enrollment in Phase 2. |
| `installer/` | `preflight.sh` + `install.sh` (core profile: proxy + control + one DB engine) + compose + Caddyfile. |
| `scripts/` | CI helpers incl. the frozen-asset fingerprint gate. |
| `docs/` | `ui-fingerprint.txt` baseline, phase notes. |

## Commands

```sh
# local CI (all gates)
sh scripts/ui-fingerprint.sh --check
(cd ui && npx svelte-kit sync && npm test)
(cd control && npm test)
for f in control/src/*.mjs agent/src/*.mjs; do node --check "$f"; done

# first live install (run ON the target host)
sh installer/install.sh <SERVER_IP>

# claim lifecycle (on the host, from /opt/portside)
docker compose exec control node src/cli.mjs claim-mint
docker compose exec control node src/cli.mjs claim-revoke
docker compose exec control node src/cli.mjs state
```

The setup URL is printed by the installer and saved to
`/opt/portside/SETUP-URL.txt` (0600). Opening it in the browser carries
`#claim=<token>`; the console then walks claim → owner → address → finish.
