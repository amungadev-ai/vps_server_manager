# Agent — design (Phase 1 skeleton)

The agent is the only component allowed to touch the host filesystem and host
services on behalf of apps. The control plane never runs shell commands itself;
it asks the agent over an authenticated channel.

## Enrollment (implemented in Phase 2, designed now)

1. Operator runs `portside-agent-join <join-token>` on the host; the token is
   single-use, short-lived, minted from the control plane CLI.
2. The agent exchanges the join token for a long-lived mutual credential
   (Ed25519 keypair; public key registered server-side). The private key never
   leaves the host.
3. The agent reports capabilities once and then on change: docker version and
   socket access, cgroup limits, disk layout, kernel, free ports, mail stack
   presence (Phase 4), database engines present.
4. All agent traffic rides mTLS (agent -> control over the internal network
   today; WAN-safe later). Audit: enrollment events are recorded control-side.

## Capabilities the host grants

| Capability | Phase | Notes |
|---|---|---|
| filesystem for apps | 2 | containment under /srv/portside/projects + /srv/portside/storage |
| container lifecycle | 2 | non-root containers, limits, healthchecks |
| database engines | 3 | engine bootstrap + per-app DB lifecycle |
| DNS engine | 3 | PowerDNS API access only |
| mail stack | 4 | Postfix/Dovecot/Rspamd/OpenDKIM config writes |
| ssh authorized_keys | 4 | atomic writes, prototype permission plan 0700/0600/0644 |
| terminal exec | 4 | in-container exec as the app user |
| backups | 4/5 | local rotation now, off-machine target later |

## Phase 1 skeleton scope

`src/agent.mjs` performs a local capability survey and prints it as JSON. It
deliberately does NOT enroll anywhere yet (no fake success). Phase 2 adds the
join flow and the command channel.
