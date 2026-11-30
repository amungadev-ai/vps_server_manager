#!/bin/sh
# drill-restore.sh — Phase 5 restore drill: backup -> wipe -> restore -> verify.
# Restores happen in THROWAWAY containers (independent of the live stack), and
# the drill's test artifacts are dropped from the live engines first so the
# recovery genuinely comes from the backup archives.
set -u
OUT=/root/drill-result.txt
# engine credentials come from the installer .env (compose interpolates them)
# vault-only secrets: passwords live in docker secret files inside the containers
MPW=$(docker exec portside-core-mariadb-1 sh -c 'cat /run/secrets/mariadb_root' 2>/dev/null)
PPU=$(docker exec portside-core-postgres-1 sh -c 'printenv POSTGRES_USER' 2>/dev/null)
PPU=${PPU:-postgres}
: > "$OUT"
say() { echo "$*" | tee -a "$OUT"; }

NEWEST=$(ls -1t /backup/MANIFEST-*.sha256 | head -1)
say "manifest: $NEWEST"

say "== 1. integrity check (sha256 -c) =="
cd /backup && if sha256sum -c "$NEWEST" >/dev/null 2>&1; then say "PASS: all archives match manifest"; else say "FAIL: manifest mismatch"; sha256sum -c "$NEWEST" 2>&1 | grep -v ': OK' | head -3 | tee -a "$OUT"; fi

MYSQLSQL=$(ls -1t /backup/mariadb-all-*.sql.gz | head -1)
PGSQL=$(ls -1t /backup/postgres-all-*.sql.gz | head -1)
say "using dumps: $MYSQLSQL / $PGSQL"

say "== 2. WIPE drill artifacts from live engines =="
echo "$MPW" | docker exec -i portside-core-mariadb-1 sh -c 'mariadb -uroot -p"$(cat)" -e "DROP DATABASE IF EXISTS drill_db"' >/dev/null 2>&1 && say "wiped mariadb drill_db"
docker exec portside-core-postgres-1 psql -U "$PPU" -c "DROP TABLE IF EXISTS drill_t1" >/dev/null 2>&1 && say "wiped pg drill_t1"
rm -f /var/lib/docker/volumes/portside-core_drillvol/_data/keep.txt && say "wiped drill file tree"

say "== 3. RESTORE into throwaway containers =="
MID=$(docker run -d -e MARIADB_ROOT_PASSWORD=restorepw mariadb:11)
sleep 15
zcat "$MYSQLSQL" | docker exec -i "$MID" sh -c 'mariadb -uroot -prestorepw' 2>&1 | grep -iE 'error' | head -2 || true
MROW=$(docker exec "$MID" sh -c 'mariadb -uroot -prestorepw -N -e "SELECT v FROM drill_db.t1 WHERE id=1" 2>/dev/null')
[ "$MROW" = "drill-row-must-survive" ] && say "PASS: mariadb drill_db.t1 recovered from archive: $MROW" || say "FAIL: mariadb row not recovered (got: ${MROW:-empty})"

PID2=$(docker run -d -e POSTGRES_PASSWORD=restorepw postgres:16-alpine)
sleep 12
zcat "$PGSQL" | docker exec -i "$PID2" sh -c 'psql -U postgres' 2>&1 | grep -iE 'error' | head -2 || true
PROW=$(docker exec "$PID2" sh -c 'psql -U postgres -t -A -c "SELECT v FROM public.drill_t1 WHERE id=1" 2>/dev/null')
[ "$PROW" = "drill-row-must-survive" ] && say "PASS: postgres drill_t1 recovered from archive: $PROW" || say "FAIL: pg row not recovered (got: ${PROW:-empty})"

VTAR=$(ls -1t /backup/portside-core_drillvol-*.tar.gz 2>/dev/null | head -1)
mkdir -p /tmp/drill-restore && rm -rf /tmp/drill-restore/* 2>/dev/null
if [ -n "$VTAR" ]; then
  tar xzf "$VTAR" -C /tmp/drill-restore 2>/dev/null
  F=$(find /tmp/drill-restore -name keep.txt | head -1)
  [ "$(cat "$F" 2>/dev/null)" = "drill-file-content-abc123" ] && say "PASS: drill file tree recovered from volume archive (content match)" || say "FAIL: file tree content mismatch"
else
  say "FAIL: no drillvol archive"
fi

say "== 4. cleanup =="
docker rm -f "$MID" "$PID2" >/dev/null 2>&1 && say "throwaway containers removed; live stack untouched"
say "=== DRILL END ==="
grep -c PASS "$OUT" | xargs -I{} echo "PASSes: {}" | tee -a "$OUT"
grep -c FAIL "$OUT" | xargs -I{} echo "FAILs: {}" | tee -a "$OUT"
