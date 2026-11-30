# Portside proxy: Caddy with the PowerDNS DNS-01 provider so wildcard
# certificates (*.apps.billucsolutions.co.ke) can issue once the registrar
# delegation is verified. Built once on the target host via xcaddy.
FROM caddy:2-builder AS builder
RUN xcaddy build --with github.com/caddy-dns/powerdns

FROM caddy:2
COPY --from=builder /usr/bin/caddy /usr/bin/caddy
