# Portside managed DNS: PowerDNS authoritative (sqlite backend + API).
# Built from the distro package so the schema/config match the host tooling.
# socat relays 8082 (remote-facing) -> 127.0.0.1:8081 because PowerDNS 5.x's
# yahttp webserver answers loopback connections only and closes remote peers.
FROM ubuntu:24.04
RUN apt-get update && DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends \
      pdns-server pdns-backend-sqlite3 sqlite3 socat ca-certificates \
    && rm -rf /var/lib/apt/lists/* && rm -f /etc/powerdns/pdns.d/*
# NOTE: COPY paths are relative to the build context root (build-context/),
# where this image lives under pdns/.
COPY pdns/pdns.conf /etc/powerdns/pdns.conf
# containers never run as root (hard invariant); /data is chown'd 999:999 by the installer
USER 999
EXPOSE 53 8081 8082
CMD ["sh", "-c", "socat TCP-LISTEN:8082,bind=0.0.0.0,fork,reuseaddr TCP:127.0.0.1:8081 & exec pdns_server --config-dir=/etc/powerdns --daemon=no"]
