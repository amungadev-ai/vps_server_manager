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
  mkdir -p /var/lib/powerdns
  zcat /usr/share/doc/pdns-backend-sqlite3/schema.sqlite3.sql.gz | sqlite3 "$DB"
  say "sqlite schema created"
fi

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
webserver-address=127.0.0.1
webserver-port=8081
local-address=0.0.0.0,::
local-port=53
daemon=no
guardian=no
loglevel=4
EOF
chmod 640 /etc/powerdns/pdns.conf

# retire BIND (backup tarball already preserves its config)
systemctl stop named 2>/dev/null || true
systemctl disable named 2>/dev/null || true
say "BIND stopped and disabled"

systemctl enable --now pdns >/dev/null 2>&1 || systemctl restart pdns
sleep 2

# import the legacy zone if present
if [ -f /etc/bind/zones/server.billucsolutions.co.ke.db ]; then
  pdnsutil load-zone server.billucsolutions.co.ke /etc/bind/zones/server.billucsolutions.co.ke.db >>"$LOG" 2>&1 || \
    say "legacy zone import skipped (may already exist)"
fi

# provision the base zone (idempotent)
pdnsutil list-zone "$BASE" >/dev/null 2>&1 || pdnsutil create-zone "$BASE" ns1.$BASE >>"$LOG" 2>&1
pdnsutil replace-rrset "$BASE" '@' 3600 A "$IP" >>"$LOG" 2>&1
pdnsutil replace-rrset "$BASE" '@' 3600 NS "ns1.$BASE." >>"$LOG" 2>&1
pdnsutil replace-rrset "$BASE" '@' 3600 NS "ns2.$BASE." >>"$LOG" 2>&1
pdnsutil replace-rrset "$BASE" "ns1.$BASE" 3600 A "$IP" >>"$LOG" 2>&1
pdnsutil replace-rrset "$BASE" "ns2.$BASE" 3600 A "$IP" >>"$LOG" 2>&1
pdnsutil replace-rrset "$BASE" "dashboard.$BASE" 3600 A "$IP" >>"$LOG" 2>&1
pdnsutil replace-rrset "$BASE" "server.$BASE" 3600 A "$IP" >>"$LOG" 2>&1
pdnsutil replace-rrset "$BASE" '*.apps' 3600 A "$IP" >>"$LOG" 2>&1
say "base zone provisioned (NS glue, dashboard/server A, *.apps wildcard)"

# DNS must answer publicly for delegation to work
if command -v ufw >/dev/null 2>&1 && ufw status | grep -q "Status: active"; then
  ufw allow 53/tcp >/dev/null 2>&1 || true
  ufw allow 53/udp >/dev/null 2>&1 || true
  say "ufw: port 53 opened"
fi

say "PowerDNS ready: API http://127.0.0.1:8081, authoritative on :53"
