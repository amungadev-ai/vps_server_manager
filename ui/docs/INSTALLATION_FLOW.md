# Installation and first claim

Status: the browser experience is implemented as a local preview. The following is the production contract to implement after the completed SvelteKit UI conversion; it is not an installer that has already been deployed.

## User journey

1. SSH to the VPS and run the manager installer from a verified, versioned release.
2. The installer checks the host, installs the control service and constrained agent, starts the reverse proxy and obtains trusted HTTPS for the public server IP.
3. The terminal prints a short-lived, one-time link such as `https://95.211.164.33/#<claim-token>`.
4. The browser captures and exchanges the token, removes it from the current URL and shows the administrator form.
5. The user enters their name, administrator email, password and confirmation.
6. The user keeps IP access or supplies a custom dashboard domain. The dashboard then opens.

MFA is optional and configured under Settings → Security. The dashboard domain remains editable under Settings → Server. Applications, databases, mail and optional services are configured from the dashboard rather than added as installation steps.

## Installer responsibilities

- Discover the supported OS/architecture, public IP, existing services, ports, disk, memory and Docker compatibility. The 1 vCPU / 1 GB RAM / 10 GB disk requirement is a target to benchmark, not a passed preflight today.
- Install a signed/pinned release idempotently, preserve existing services/data, and make failures resumable. The final release repository and executable installation command are still to be supplied/implemented.
- Run the API with limited privileges and expose bounded operations through the authenticated agent. Use a protected local socket or separately authenticated transport; the browser has no Docker socket or root credential.
- Provision the IP certificate, renewal, retry/monitoring and graceful reverse-proxy reload before showing a usable claim link. Store certificate keys outside File manager/storage roots.
- Mint 32 random bytes for the claim; retain a digest, installation ID, creation/expiry and consumption state server-side. A 15-minute link and 30-minute restricted setup session are the proposed defaults.
- Print the raw link only to the requesting terminal. Redact claim request bodies and token material from access/application/service logs. A recovery command can mint a replacement only while the server remains unclaimed.
- Once an owner exists, ordinary claim issuance is disabled. Account recovery is a separate explicit root/operator procedure and must not silently create a second owner.

## Trusted HTTPS for the server IP

Let’s Encrypt announced general IP-certificate availability on 15 January 2026. Those certificates use its `shortlived` profile and last 160 hours. Its March 2026 Certbot guidance specifies 5.4+ for IP webroot support. Verify the selected client/version and renewal behaviour when implementing the installer.

IP validation uses HTTP-01 or TLS-ALPN-01, not DNS-01. The proxy must make the selected challenge reachable on its standard public port without disrupting existing applications. Staging certificates are not browser-trusted; only a successfully deployed trusted certificate should produce the production claim link. If issuance fails, report the exact preflight/challenge problem and provide a safe retry path; do not encourage ignoring a browser warning or submitting the claim over HTTP.

The control plane, applications, files, databases and mail services stay on the VPS. A public certificate authority supplies browser trust.

## Claim and owner invariants

The `#fragment` is not part of the initial HTTP request. Browser code must capture it before routing/analytics, remove it using history replacement and POST it to the same origin over HTTPS. It must not appear in page text, serialized page data, localStorage, URLs used for redirects or general application logs. Use `Referrer-Policy: no-referrer`, restrictive CSP and no third-party assets on setup pages.

The backend atomically consumes the claim and grants only a restricted setup session in a Secure, HttpOnly, host-only cookie. Validate the installation, expiry, claimed state and request origin; apply rate limits. A replay, expired/replaced token or already-owned server must fail. Reloading a still-valid server-side setup session can resume without putting the token back in the URL.

First-owner creation is a transaction with a singleton/unique owner invariant. Hash passwords with a maintained Argon2id implementation using a measured policy, never reversible encryption or plaintext. On success, invalidate the setup credential, rotate into a real owner session and require normal backend authorization for further requests. MFA is not a condition for completing onboarding.

The browser prototype only accepts tokens it generated with a `demo_` prefix; its digest and local state are user-editable. Its in-memory grant, `adminPlanned` and completion flags must never be copied as the production trust boundary.

## Custom dashboard domain

Store the requested hostname separately from the active, verified origin. Validate that it is a hostname, does not collide with a hosted application, resolves to the expected server and can receive a trusted certificate. Publish DNS only through the domain’s authorised configuration; show external-provider instructions when needed.

Keep working IP access while DNS or HTTPS is pending or fails. Activate the custom origin only after verification. Cookie scope stays host-only: a session for the IP is not automatically a session for the domain. Require normal sign-in at the new origin rather than passing a session token in its URL. Address changes later need authenticated owner permission, CSRF protection, the same checks and a recovery path through IP access.

## Proposed endpoints

`contracts/setup.openapi.json` describes the first integration slice. All endpoints there are currently unimplemented. Claim exchange uses a restricted setup cookie; owner creation rotates into the owner cookie. Address selection and finish use owner authorization. Server settings reuse the dashboard-address contract. The backend, rather than client routing, enforces all state transitions.

## Acceptance checks for the real implementation

- Fresh host, interrupted install/resume and existing-port/service conflicts.
- Trusted IP HTTPS, failed challenge handling, automated renewal and expiry alerts/reload.
- Invalid, expired, replaced, replayed and concurrent claims; no raw token in logs/storage/history after exchange.
- Concurrent first-owner attempts; no password/session leakage; persisted hash verification; cookie/CSRF/origin/rate-limit checks.
- IP-only completion; custom-domain success/pending/failure; IP recovery; fresh login at a changed origin.
- MFA can be enrolled and verified later, with recovery codes, without blocking installation.

## Primary references checked 28 November 2026

- [Let’s Encrypt: IP certificates generally available](https://letsencrypt.org/2026/01/15/6day-and-ip-general-availability)
- [Let’s Encrypt: IP certificate challenges](https://letsencrypt.org/2025/07/01/issuing-our-first-ip-address-certificate)
- [Let’s Encrypt: Certbot support](https://letsencrypt.org/2026/03/11/shorter-certs-certbot)
- [MDN: URI fragments](https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Fragment)
- [OWASP: one-time token practices](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html) — applied here by analogy to bootstrap tokens.
- [OWASP: password storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
- [OWASP: session management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
