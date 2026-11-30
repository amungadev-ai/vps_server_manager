#!/bin/sh
# Portside installer — first live installation (Phase 1, core profile).
# Usage: sh installer/install.sh SERVER_IP
# Idempotent-ish: re-runs refresh /opt/portside artifacts and restart the stack.
set -eu
LOG=/var/log/portside-install.log
exec >>"$LOG" 2>&1
say() { printf '[portside %s] %s\n' "$(date +%H:%M:%S)" "$*"; }

SERVER_IP="${1:?usage: install.sh SERVER_IP}"
BRAND_NAME="${BRAND_NAME:-Portside}"
ROOT=/opt/portside
HERE="$(cd "$(dirname "$0")" && pwd)"
MONO="$HERE/.."           # monorepo root inside the deployment bundle

say "=== Portside install begin (server ${SERVER_IP}) ==="

# 1. Retire the legacy stack first so TCP 80/443 and the DB engines are ours;
#    preflight then acts as the real gate for OUR stack.
#    (Everything below is preserved in /root/pre-portside-backup-*.tar.gz, created 2026-11-30.)
say "stopping legacy stack"
for u in vps-manager vps-manager-agent vps-manager-workload vps-app-blog vps-app-wiring-app \
         nginx php8.5-fpm mariadb postgresql@18-main postfix dovecot; do
  systemctl stop "$u" 2>/dev/null || true
  systemctl disable "$u" 2>/dev/null || true
done
# pgadmin container belongs to the legacy stack as well.
docker update --restart=no pgadmin4 2>/dev/null || true
docker stop pgadmin4 2>/dev/null || true
# Prevent nginx from re-binding :80 if someone starts it later.
rm -f /etc/nginx/sites-enabled/* 2>/dev/null || true

# 2. Preflight is blocking.
sh "$HERE/preflight.sh" "$SERVER_IP" || { say "preflight FAILED — aborting"; exit 1; }

# 3. Docker/compose present? Install or complete what is missing (Debian/Ubuntu).
if ! command -v docker >/dev/null 2>&1; then
  say "installing docker via apt"
  apt-get update -qq && apt-get install -y -qq docker.io docker-compose-v2 >/dev/null
  systemctl enable --now docker
elif ! docker compose version >/dev/null 2>&1; then
  say "installing docker compose plugin"
  apt-get update -qq && apt-get install -y -qq docker-compose-v2 docker-buildx >/dev/null 2>&1 || \
    apt-get install -y -qq docker-compose-v2 docker-buildx-plugin >/dev/null
fi

# 4. Layout + secrets (never committed; 0600 on disk).
mkdir -p "$ROOT" "$ROOT/secrets"
chmod 700 "$ROOT/secrets"
if [ ! -s "$ROOT/secrets/mariadb_root" ]; then
  say "generating MariaDB root secret"
  head -c 32 /dev/urandom | base64 | tr -d '=+/' > "$ROOT/secrets/mariadb_root"
fi
chmod 600 "$ROOT/secrets/mariadb_root"

# 5. Compose + proxy config + staged build context (runtime layout is standalone).
cp "$HERE/docker-compose.core.yml" "$ROOT/docker-compose.yml"
cp "$HERE/Caddyfile" "$ROOT/Caddyfile"
printf 'SERVER_IP=%s\nBRAND_NAME=%s\n' "$SERVER_IP" "$BRAND_NAME" > "$ROOT/.env"
chmod 600 "$ROOT/.env"
rm -rf "$ROOT/build-context"
mkdir -p "$ROOT/build-context/ui"
cp -r "$HERE/../control" "$ROOT/build-context/control"
cp -r "$HERE/../ui/build" "$ROOT/build-context/ui/build"

say "building control image (includes frozen UI build)"
cd "$ROOT" && docker compose build control

# 6. Start the core stack: proxy + control plane + one database engine.
docker compose up -d
say "waiting for control plane health"
i=0; while [ $i -lt 30 ]; do
  if docker compose exec -T control node -e "fetch('http://127.0.0.1:8080/api/health').then(r=>r.json()).then(j=>process.exit(j.ok?0:1)).catch(()=>process.exit(1))" 2>/dev/null; then
    break
  fi
  i=$((i+1)); sleep 2
done
if [ $i -ge 30 ]; then say "control plane did not become healthy"; docker compose logs --tail 40 control; exit 1; fi

# 7. Mint the setup claim and print the onboarding URL.
CLAIM=$(docker compose exec -T control node src/cli.mjs claim-mint)
say "SETUP URL: http://${SERVER_IP}/#claim=${CLAIM}"
printf '%s\n' "http://${SERVER_IP}/#claim=${CLAIM}" > "$ROOT/SETUP-URL.txt"
chmod 600 "$ROOT/SETUP-URL.txt"

say "=== Portside install complete ==="
say "dashboard: http://${SERVER_IP}  (TLS + hostnames in Phase 3)"
echo
echo "Portside core profile installed. Open the setup URL above to claim this server."
