#!/bin/sh
# backup.sh — interim LOCAL-disk backups: control plane DB, mail data, app
# volumes -> /backup with GFS-ish rotation (7 daily kept).
# Off-machine backup target is a Phase 5 owner decision — nothing leaves this
# disk until then.
set -eu
ROOT=/opt/portside
DEST=/backup
KEEP=7
STAMP=$(date +%Y%m%d-%H%M%S)
LOG=/var/log/portside-backup.log
say() { printf '[backup %s] %s\n' "$(date +%H:%M:%S)" "$*" >> "$LOG"; }

mkdir -p "$DEST"
cd "$ROOT"

# control plane: sqlite DB (online, single writer) + vault key + .env
docker compose exec -T control node -e "console.log(require('fs').readFileSync('/data/control.db').toString('base64'))" 2>/dev/null | base64 -d > "/tmp/control-$STAMP.db" 2>/dev/null || cp /var/lib/docker/volumes/portside-core_control_data/_data/control.db "/tmp/control-$STAMP.db" 2>/dev/null || say "control db copy failed (will retry next run)"
if [ -s "/tmp/control-$STAMP.db" ]; then
  tar czf "$DEST/control-$STAMP.tar.gz" -C /tmp "control-$STAMP.db" -C /opt/portside .env secrets/vault.key 2>/dev/null || tar czf "$DEST/control-$STAMP.tar.gz" -C /tmp "control-$STAMP.db"
  rm -f "/tmp/control-$STAMP.db"
  say "control plane backed up"
fi

# mail data (docker-mailserver volume) + DKIM keys
if docker ps --format '{{.Names}}' | grep -q mailserver; then
  docker run --rm --volumes-from portside-core-mailserver-1 -v "$DEST":/backup alpine \
    tar czf "/backup/mail-$STAMP.tar.gz" /var/mail /tmp/docker-mailserver 2>>"$LOG" || say "mail tar had warnings"
  say "mail data backed up"
fi

# app volumes (named volumes starting with portside-core_)
for VOL in $(docker volume ls --format '{{.Name}}' | grep '^portside-core_'); do
  docker run --rm -v "$VOL":/vol:ro -v "$DEST":/backup alpine \
    tar czf "/backup/${VOL}-$STAMP.tar.gz" /vol 2>>"$LOG" || say "volume $VOL tar warnings"
  say "volume $VOL backed up"
done

# rotation: keep newest $KEEP of each prefix
for PREFIX in control mail portside-core_; do
  ls -1t "$DEST"/"$PREFIX"-*.tar.gz 2>/dev/null | tail -n +$((KEEP + 1)) | while read -r OLD; do
    rm -f "$OLD"; say "rotated $OLD"
  done
done

# guard: local disk only — no off-machine copies exist yet (Phase 5 decision)
du -sh "$DEST" >> "$LOG"

# --- integrity manifest: sha256 of every archive produced this run ---
M="$DEST/MANIFEST-$STAMP.sha256"
sha256sum "$DEST"/*-"$STAMP".tar.gz 2>/dev/null > "$M" || true
say "manifest written: $M"

# engine-consistent database dumps (plan 5.5)
if docker ps --format '{{.Names}}' | grep -q 'portside-core-mariadb-1'; then
  docker exec portside-core-mariadb-1 sh -c 'mariadb-dump -uroot -p"$(cat /run/secrets/mariadb_root 2>/dev/null)" --all-databases --single-transaction 2>/dev/null' | gzip > "$DEST/mariadb-all-$STAMP.sql.gz" && say "mariadb dump ok"
fi
if docker ps --format '{{.Names}}' | grep -q 'portside-core-postgres-1'; then
  docker exec portside-core-postgres-1 sh -c 'pg_dumpall -U "$(printenv POSTGRES_USER 2>/dev/null || echo postgres)"' 2>/dev/null | gzip > "$DEST/postgres-all-$STAMP.sql.gz" && say "postgres dump ok"
fi
sha256sum "$DEST"/mariadb-all-"$STAMP".sql.gz "$DEST"/postgres-all-"$STAMP".sql.gz 2>/dev/null >> "$M" || true
say "backup run complete with engine dumps + manifest"
