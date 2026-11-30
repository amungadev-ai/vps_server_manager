#!/bin/sh
# pdns-setup.sh — replace BIND with PowerDNS authoritative (SQLite backend, API).
# Imports the legacy BIND zone (server.billucsolutions.co.ke) and provisions the
# base zone with NS glue, dashboard/server addresses and the apps wildcard.
# Usage: sh pdns-setup.sh SERVER_IP  (run on the host as root)
set -eu
IP="${1:?usage: pdns-setup.sh SERVER_IP}"
BASE=billucsolutions.co.ke
SECRETS=/opt/portside/secrets
LOG=/var/log/portside-install.log
say() { printf '[pdns %s] %s\n' "$(date +%H:%M:%S)" "$*" | tee -a "$LOG"; }

apt-get update -qq >/dev/null 2>&1 || true
apt-get install -y -qq pdns-server pdns-backend-sqlite3 >/dev/null
say "pdns packages installed"

DB=/var/lib/powerdns/pdns.sqlite3
if [ ! -s "$DB" ]; then
  command -v sqlite3 >/dev/null 2>&1 || apt-get install -y -qq sqlite3 >/dev/null
  mkdir -p /var/lib/powerdns
  SCHEMA=""
  for f in /usr/share/doc/pdns-backend-sqlite3/examples/schema.sqlite3.sql \
           /usr/share/doc/pdns-backend-sqlite3/schema.sqlite3.sql \
           /usr/share/doc/pdns-backend-sqlite3/schema.sqlite3.sql.gz \
           /usr/share/pdns/schema.sqlite3.sql; do
    [ -f "$f" ] && SCHEMA="$f" && break
  done
  case "$SCHEMA" in
    *.gz) zcat "$SCHEMA" | sqlite3 "$DB";;
    *.sql) sqlite3 "$DB" < "$SCHEMA";;
    *) say "FATAL: pdns sqlite schema not found"; exit 1;;
  esac
  say "sqlite schema created ($SCHEMA)"
fi
# pdns runs as the pdns user — the DB (and WAL/SHM sidecars) must be writable by it
chown -R pdns:pdns /var/lib/powerdns
chmod 640 /var/lib/powerdns/pdns.sqlite3 2>/dev/null || true

# API key
mkdir -p "$SECRETS"; chmod 700 "$SECRETS"
if [ ! -s "$SECRETS/pdns_api_key" ]; then head -c 24 /dev/urandom | base64 | tr -d '=+/' > "$SECRETS/pdns_api_key"; fi
chmod 600 "$SECRETS/pdns_api_key"
API_KEY=$(cat "$SECRETS/pdns_api_key")

cat > /etc/powerdns/pdns.conf <<EOF
launch=gsqlite3
gsqlite3-database=$DB
api=yes
api-key=$API_KEY
webserver=yes
webserver-address=0.0.0.0
webserver-port=8081
local-address=$IP,::
local-port=53
daemon=no
guardian=no
loglevel=4
EOF
chmod 640 /etc/powerdns/pdns.conf
# guard the API port: loopback + docker networks only (best-effort; rules are not persisted)
iptables -C INPUT -p tcp --dport 8081 -s 127.0.0.0/8 -j ACCEPT 2>/dev/null || iptables -I INPUT 1 -p tcp --dport 8081 -s 127.0.0.0/8 -j ACCEPT
iptables -C INPUT -p tcp --dport 8081 -s 172.16.0.0/12 -j ACCEPT 2>/dev/null || iptables -I INPUT 1 -p tcp --dport 8081 -s 172.16.0.0/12 -j ACCEPT
iptables -C INPUT -p tcp --dport 8081 -j DROP 2>/dev/null || iptables -A INPUT -p tcp --dport 8081 -j DROP
# the packaged bind-backend fragment would double-load zones alongside sqlite
mv /etc/powerdns/pdns.d/bind.conf /etc/powerdns/pdns.d/bind.conf.disabled 2>/dev/null || true
# NOTE: local-address binds the public IP explicitly because systemd-resolved's
# loopback stubs (127.0.0.53/54) make a wildcard 0.0.0.0:53 bind impossible.

# retire BIND (backup tarball already preserves its config)
systemctl stop named 2>/dev/null || true
systemctl disable named 2>/dev/null || true
say "BIND stopped and disabled"

systemctl enable pdns >/dev/null 2>&1 || true
systemctl restart pdns
sleep 2
systemctl is-active pdns >/dev/null || { journalctl -u pdns -n 10 --no-pager | tail -5; say "FATAL: pdns not active"; exit 1; }

# import the legacy zone if present
if [ -f /etc/bind/zones/server.billucsolutions.co.ke.db ]; then
  pdnsutil load-zone server.billucsolutions.co.ke /etc/bind/zones/server.billucsolutions.co.ke.db >>"$LOG" 2>&1 || \
    say "legacy zone import skipped (may already exist)"
fi

# provision the base zone through the PowerDNS API (loopback — verified reachable)
API=http://127.0.0.1:8081/api/v1/servers/localhost
pget() { curl -sS -m 5 "$API/zones/$BASE." -H "X-API-Key: $API_KEY"; }
ppatch() { curl -sS -m 5 -X PATCH "$API/zones/$BASE." -H "X-API-Key: $API_KEY" -H 'Content-Type: application/json' -d "$1" >>"$LOG" 2>&1; }

ppatch "{\"rrsets\":[{\"name\":\"$BASE.\",\"type\":\"SOA\",\"ttl\":3600,\"changetype\":\"REPLACE\",\"records\":[{\"content\":\"ns1.$BASE. hostmaster.$BASE. 2026113001 10800 3600 604800 3600\",\"disabled\":false}]}]}"
ppatch "{\"rrsets\":[{\"name\":\"$BASE.\",\"type\":\"A\",\"ttl\":3600,\"changetype\":\"REPLACE\",\"records\":[{\"content\":\"$IP\",\"disabled\":false}]}]}"
ppatch "{\"rrsets\":[{\"name\":\"$BASE.\",\"type\":\"NS\",\"ttl\":3600,\"changetype\":\"REPLACE\",\"records\":[{\"content\":\"ns1.$BASE.\",\"disabled\":false},{\"content\":\"ns2.$BASE.\",\"disabled\":false}]}]}"
ppatch "{\"rrsets\":[{\"name\":\"ns1.$BASE.\",\"type\":\"A\",\"ttl\":3600,\"changetype\":\"REPLACE\",\"records\":[{\"content\":\"$IP\",\"disabled\":false}]}]}"
ppatch "{\"rrsets\":[{\"name\":\"ns2.$BASE.\",\"type\":\"A\",\"ttl\":3600,\"changetype\":\"REPLACE\",\"records\":[{\"content\":\"$IP\",\"disabled\":false}]}]}"
ppatch "{\"rrsets\":[{\"name\":\"dashboard.$BASE.\",\"type\":\"A\",\"ttl\":3600,\"changetype\":\"REPLACE\",\"records\":[{\"content\":\"$IP\",\"disabled\":false}]}]}"
ppatch "{\"rrsets\":[{\"name\":\"server.$BASE.\",\"type\":\"A\",\"ttl\":3600,\"changetype\":\"REPLACE\",\"records\":[{\"content\":\"$IP\",\"disabled\":false}]}]}"
ppatch "{\"rrsets\":[{\"name\":\"*.apps.$BASE.\",\"type\":\"A\",\"ttl\":3600,\"changetype\":\"REPLACE\",\"records\":[{\"content\":\"$IP\",\"disabled\":false}]}]}"
pget | grep -q '"name"' || { say "FATAL: zone API check failed"; exit 1; }
say "base zone provisioned (SOA, NS glue, dashboard/server A, *.apps wildcard)"

# DNS must answer publicly for delegation to work
if command -v ufw >/dev/null 2>&1 && ufw status | grep -q "Status: active"; then
  ufw allow 53/tcp >/dev/null 2>&1 || true
  ufw allow 53/udp >/dev/null 2>&1 || true
  say "ufw: port 53 opened"
fi

say "PowerDNS ready: API http://127.0.0.1:8081, authoritative on :53"
