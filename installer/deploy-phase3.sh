#!/bin/sh
# deploy-phase3.sh — Phase 3 upgrade on the host: engines, tools, PowerDNS,
# agent service, proxy rebuild (with DNS-01 provider), control plane rebuild.
# Run on the host: sh /opt/portside-bundle/installer/deploy-phase3.sh SERVER_IP
set -eu
LOG=/var/log/portside-install.log
exec >>"$LOG" 2>&1
say() { printf '[portside-p3 %s] %s\n' "$(date +%H:%M:%S)" "$*"; }

SERVER_IP="${1:?usage: deploy-phase3.sh SERVER_IP}"
ROOT=/opt/portside
BUNDLE=/opt/portside-bundle
HERE="$(cd "$(dirname "$0")" && pwd)"
MONO="$HERE/.."

say "=== Phase 3 deploy begin ==="

# 1. Secrets (never committed; 0600 on disk).
mkdir -p "$ROOT/secrets"; chmod 700 "$ROOT/secrets"
apt-get install -y -qq apache2-utils >/dev/null 2>&1 || true
gen() { if [ ! -s "$1" ]; then head -c 32 /dev/urandom | base64 | tr -d '=+/' > "$1"; fi; chmod 600 "$1"; }
gen "$ROOT/secrets/postgres_root"
gen "$ROOT/secrets/pgadmin_password"
# the pgAdmin login email is not a secret: write it explicitly (gen() would fill it with random bytes)
if [ ! -s "$ROOT/secrets/pgadmin_email" ] || ! grep -q "@" "$ROOT/secrets/pgadmin_email"; then
  echo "portside@billucsolutions.co.ke" > "$ROOT/secrets/pgadmin_email"
fi
chmod 600 "$ROOT/secrets/pgadmin_email"
gen "$ROOT/secrets/tools_password"
gen "$ROOT/secrets/tools_password"

# PowerDNS provisioning on the host (packages + sqlite + zones) — the SAME DB
# is then served by the containerized pdns on the compose network.
sh "$HERE/pdns-setup.sh" "$SERVER_IP"

# 2. Stage build context (control image incl. frozen UI, proxy, pdns image).
rm -rf "$ROOT/build-context"
mkdir -p "$ROOT/build-context/ui" "$ROOT/build-context/pdns/schema"
cp -r "$MONO/control" "$ROOT/build-context/control"
rm -rf "$ROOT/build-context/control/data"
cp -r "$MONO/ui/build" "$ROOT/build-context/ui/build"
cp -r "$MONO/installer/proxy" "$ROOT/build-context/proxy"
cp "$MONO/installer/pdns/Dockerfile" "$MONO/installer/pdns/pdns.conf" "$ROOT/build-context/pdns/"
SCHEMA=$(ls /usr/share/doc/pdns-backend-sqlite3/examples/schema.sqlite3.sql \
             /usr/share/doc/pdns-backend-sqlite3/schema.sqlite3.sql 2>/dev/null | head -1)
[ -n "$SCHEMA" ] && cp "$SCHEMA" "$ROOT/build-context/pdns/schema/schema.sqlite3.sql"
# container pdns runs as uid 999; the sqlite dir must be writable by it
chown -R 999:999 /var/lib/powerdns
# hand port 53 over to the container
systemctl stop pdns 2>/dev/null || true
systemctl disable pdns 2>/dev/null || true

# 3. Compose + Caddyfile + env
cp "$HERE/docker-compose.core.yml" "$ROOT/docker-compose.yml"
cp "$HERE/Caddyfile" "$ROOT/Caddyfile"
PDNS_KEY=$(cat "$ROOT/secrets/pdns_api_key")
TOOLS_PW=$(cat "$ROOT/secrets/tools_password")
{
  grep -vE '^(PORTSIDE_PDNS_KEY|TOOLS_HTPASSWD|PGADMIN_EMAIL|PGADMIN_PASSWORD)=' "$ROOT/.env" 2>/dev/null || true
  echo "PORTSIDE_PDNS_KEY=$PDNS_KEY"
  printf 'TOOLS_HTPASSWD=%s\n' "$(htpasswd -bnBC 10 "" "$TOOLS_PW" | tr -d ':\n' | sed 's/\$/\$\$/g')"
  echo "PGADMIN_EMAIL=$(cat "$ROOT/secrets/pgadmin_email")"
  echo "PGADMIN_PASSWORD=$(cat "$ROOT/secrets/pgadmin_password")"
} > "$ROOT/.env.new"
chmod 600 "$ROOT/.env.new"
mv "$ROOT/.env.new" "$ROOT/.env"

# 4. Rebuild + roll the stack
cd "$ROOT"
say "building images (control + proxy with xcaddy pdns provider)"
docker compose build control >/dev/null
docker compose build proxy >/dev/null
docker compose up -d
say "waiting for control plane health"
i=0; while [ $i -lt 30 ]; do
  if curl -sf http://127.0.0.1:8090/api/health >/dev/null 2>&1 || \
     docker compose exec -T control node -e "fetch('http://127.0.0.1:8080/api/health').then(r=>r.json()).then(j=>process.exit(j.ok?0:1)).catch(()=>process.exit(1))" 2>/dev/null; then
    break
  fi
  i=$((i+1)); sleep 2
done
[ $i -lt 30 ] || { say "control plane did not become healthy"; docker compose logs --tail 40 control; exit 1; }

# 5. Agent service
command -v node >/dev/null 2>&1 || apt-get install -y -qq nodejs >/dev/null
mkdir -p "$ROOT/agent"
cp -r "$MONO/agent/src" "$ROOT/agent/src"
JOIN=$(docker compose exec -T control node src/cli.mjs agent-join-token host-agent)
printf '%s\n' "$JOIN" > "$ROOT/secrets/agent.join"; chmod 600 "$ROOT/secrets/agent.join"
{
  echo "PORTSIDE_CONTROL_URL=http://127.0.0.1:8090"
  echo "PORTSIDE_SECRETS_DIR=$ROOT/secrets"
} > "$ROOT/agent.env"; chmod 600 "$ROOT/agent.env"
cp "$HERE/portside-agent.service" /etc/systemd/system/portside-agent.service
systemctl daemon-reload
systemctl enable --now portside-agent >/dev/null 2>&1 || systemctl restart portside-agent
sleep 3
systemctl is-active portside-agent >/dev/null && say "agent service active (enrolled + polling)" || { say "agent failed"; journalctl -u portside-agent -n 20 --no-pager; exit 1; }

say "=== Phase 3 deploy complete ==="
say "engines: MariaDB + PostgreSQL | tools: /phpmyadmin /pgadmin (basic-auth) | DNS: PowerDNS :53 API :8081 | agent: active"
