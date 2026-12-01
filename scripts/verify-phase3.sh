#!/bin/sh
# verify-phase3.sh — live verification battery for Phase 3. Run on the VPS.
# Prints PASS/FAIL per acceptance item; exit non-zero on any failure.
set -u
C=http://127.0.0.1:8090
BASE=billucsolutions.co.ke
IP=95.211.164.33
cd /opt/portside
PASS=0; FAIL=0
ok() { PASS=$((PASS+1)); echo "PASS: $*"; }
bad() { FAIL=$((FAIL+1)); echo "FAIL: $*"; }

j() { python3 -c "import json,sys;d=json.load(sys.stdin);print(eval(sys.argv[1]))" "$1" 2>/dev/null; }

# --- owner session: login (owner exists from earlier runs) or first-claim flow ---
H=$(curl -s -i -X POST "$C/api/auth/login" -H 'Content-Type: application/json' \
  -d '{"email":"verify@billucsolutions.co.ke","password":"phase3-verify-pass"}')
COOKIE=$(printf '%s' "$H" | grep -o 'ps_session=[^;]*' | head -1)
CSRF=$(printf '%s' "$H" | tail -1 | j "d['csrfToken']")
if [ -z "$COOKIE" ]; then
  TOKEN=$(docker compose exec -T control node src/cli.mjs claim-mint | tr -d '\r\n')
  H=$(curl -s -i -X POST "$C/api/setup/claim" -H 'Content-Type: application/json' -d "{\"token\":\"$TOKEN\"}")
  COOKIE=$(printf '%s' "$H" | grep -o 'ps_session=[^;]*' | head -1)
  CSRF=$(printf '%s' "$H" | tail -1 | j "d['csrfToken']")
  curl -s -X POST "$C/api/setup/owner" -H "Content-Type: application/json" -H "Cookie: $COOKIE" -H "X-CSRF-Token: $CSRF" \
    -d '{"displayName":"Verifier","email":"verify@billucsolutions.co.ke","password":"phase3-verify-pass"}' >/dev/null
  curl -s -X POST "$C/api/setup/finish" -H "Content-Type: application/json" -H "Cookie: $COOKIE" -H "X-CSRF-Token: $CSRF" >/dev/null
fi
ST=$(curl -s "$C/api/setup/status" -H "Cookie: $COOKIE" | j "d['state']")
[ "$ST" = "ready" ] && ok "setup contract -> state ready" || bad "setup state=$ST"

# --- databases through the agent (idempotent: clear leftovers first) ---
OLD=$(curl -s "$C/api/v1/databases" -H "Cookie: $COOKIE" | j "[str(x['id']) for x in d['databases'] if x['name'] in ('phase3_test','phase3_pg')]" | tr '[],' ' ')
for ID in $OLD; do curl -s -X DELETE "$C/api/v1/databases/$ID" -H "Cookie: $COOKIE" -H "X-CSRF-Token: $CSRF" >/dev/null; done
MQ=$(curl -s -X POST "$C/api/v1/databases" -H "Content-Type: application/json" -H "Cookie: $COOKIE" -H "X-CSRF-Token: $CSRF" \
  -d '{"engine":"MySQL","name":"phase3_test","role":"writer"}')
MQURL=$(printf '%s' "$MQ" | j "d['connection']['url']")
MQUSER=$(printf '%s' "$MQ" | j "d['user']['name']")
MQPASS=$(printf '%s' "$MQ" | j "d['connection']['password']")
[ -n "$MQURL" ] && ok "MySQL database created via agent job" || { bad "MySQL create: $MQ"; }
PG=$(curl -s -X POST "$C/api/v1/databases" -H "Content-Type: application/json" -H "Cookie: $COOKIE" -H "X-CSRF-Token: $CSRF" \
  -d '{"engine":"PostgreSQL","name":"phase3_pg","role":"manager"}')
PGURL=$(printf '%s' "$PG" | j "d['connection']['url']")
[ -n "$PGURL" ] && ok "PostgreSQL database created via agent job" || { bad "PG create: $PG"; }

# real client connections from the app network
MYT=$(docker run --rm --network portside mariadb:11 sh -c "mariadb --skip-ssl -h mariadb -u $MQUSER -p'$MQPASS' phase3_test -e 'CREATE TABLE IF NOT EXISTS t1(id INT); INSERT INTO t1 VALUES (42); SELECT id FROM t1;'" 2>&1 | tail -1)
[ "$MYT" = "42" ] && ok "MySQL client connected + roundtrip (42)" || bad "MySQL connect: $MYT"
PGUSER=$(printf '%s' "$PG" | j "d['user']['name']")
PGPASS=$(printf '%s' "$PG" | j "d['connection']['password']")
PGT=$(docker run --rm --network portside postgres:16-alpine sh -c "PGPASSWORD='$PGPASS' psql -h postgres -U $PGUSER -d phase3_pg -c 'CREATE TABLE IF NOT EXISTS t2(id int); INSERT INTO t2 VALUES (7); SELECT id FROM t2;'" 2>&1 | tail -3 | head -1)
[ "$PGT" = "7" ] && ok "PostgreSQL client connected + roundtrip (7)" || bad "PG connect: $PGT"

# reset password (managed-variable-on-reset rule)
MQUID=$(printf '%s' "$MQ" | j "d['user']['id']")
MQDBID=$(printf '%s' "$MQ" | j "d['database']['id']")
RS=$(curl -s -X POST "$C/api/v1/database-users/$MQUID/reset-password" -H "Content-Type: application/json" -H "Cookie: $COOKIE" -H "X-CSRF-Token: $CSRF" -d '{"password":"a-new-verify-passphrase"}')
echo "$RS" | grep -q redeployToApply && ok "password reset returns redeployToApply" || bad "reset: $RS"

# remote policy
RP=$(curl -s -X PUT "$C/api/v1/databases/$MQDBID/remote" -H "Content-Type: application/json" -H "Cookie: $COOKIE" -H "X-CSRF-Token: $CSRF" \
  -d '{"mode":"direct","allowedSources":"41.90.64.10"}')
echo "$RP" | grep -q "41.90.64.10/32" && ok "remote policy direct + CIDR normalization" || bad "remote: $RP"

# --- DNS through PowerDNS API ---
RC=$(curl -s -X POST "$C/api/v1/dns/zones/$BASE/records" -H "Content-Type: application/json" -H "Cookie: $COOKIE" -H "X-CSRF-Token: $CSRF" \
  -d '{"type":"TXT","name":"phase3-verify","value":"portside-live","ttl":300}')
echo "$RC" | grep -q '"created":true' && ok "DNS TXT record created via console API" || bad "TXT: $RC"
D=$(dig +short @"$IP" "phase3-verify.$BASE" TXT | tr -d '"')
[ "$D" = "portside-live" ] && ok "TXT resolvable from authoritative server" || bad "TXT dig: '$D'"
BADT=$(curl -s -X POST "$C/api/v1/dns/zones/$BASE/records" -H "Content-Type: application/json" -H "Cookie: $COOKIE" -H "X-CSRF-Token: $CSRF" \
  -d '{"type":"CNAME","name":"@","value":"example.com"}')
echo "$BADT" | grep -q 'Use an A or AAAA' && ok "apex CNAME rejected (ported rule)" || bad "apex CNAME: $BADT"
DEL=$(curl -s -X DELETE "$C/api/v1/dns/zones/$BASE/records" -H "Content-Type: application/json" -H "Cookie: $COOKIE" -H "X-CSRF-Token: $CSRF" \
  -d '{"type":"TXT","name":"phase3-verify"}')
echo "$DEL" | grep -q '"deleted":true' && ok "DNS record deleted" || bad "TXT delete: $DEL"

# delegation check
DE=$(curl -s "$C/api/v1/dns/delegation-check" -H "Cookie: $COOKIE")
echo "$DE" | j "d['delegated']" | grep -q False && ok "delegation-check reports honest WAITING (registrar pending)" || echo "NOTE: delegation already done: $DE"

# --- state mirror ---
# The payload must match the real console state shape (the server rejects
# hand-made 4-key snapshots: they poison the mirror and hang the console boot).
SM=$(curl -s -X PUT "$C/api/v1/state" -H "Content-Type: application/json" -H "Cookie: $COOKIE" -H "X-CSRF-Token: $CSRF" \
  -d '{"snapshot":{"version":1,"apps":[],"domains":[],"databases":[],"audit":[],"access":{"keys":[],"sessions":[]},"mail":{"enabled":false},"preferences":{"sidebarCollapsed":false},"note":"phase3 battery"}}')
echo "$SM" | grep -q '"ok":true' && ok "state mirror PUT" || bad "state PUT: $SM"
SG=$(curl -s "$C/api/v1/state" -H "Cookie: $COOKIE")
echo "$SG" | j "len([x for x in d['snapshot']['databases'] if x.get('live')])" | grep -q 2 && ok "state mirror projects live databases" || bad "state GET: $SG"

# --- tools behind auth ---
PW=$(cat /opt/portside/secrets/tools_password)
NO=$(curl -s -o /dev/null -w '%{http_code}' "http://127.0.0.1/phpmyadmin/")
W=$(curl -s -o /dev/null -w '%{http_code}' -u "portside:$PW" "http://127.0.0.1/phpmyadmin/")
[ "$NO" = "401" ] && ok "phpMyAdmin blocked without auth (401)" || bad "pma no-auth=$NO"
[ "$W" = "200" ] && ok "phpMyAdmin opens with proxy auth" || bad "pma auth=$W"
GP=502
for i in 1 2 3 4 5 6; do
  GP=$(curl -s -o /dev/null -w '%{http_code}' -u "portside:$PW" "http://127.0.0.1/pgadmin/")
  [ "$GP" = "200" ] && break
  sleep 5
done
[ "$GP" = "200" ] && ok "pgAdmin opens with proxy auth" || bad "pga=$GP"

# --- agents ---
AG=$(curl -s "$C/api/v1/agents" -H "Cookie: $COOKIE")
echo "$AG" | j "d['agents'][0]['enrolled_at'] is not None" | grep -q True && ok "host agent enrolled" || bad "agents: $AG"

echo "== RESULT: $PASS passed, $FAIL failed =="
[ $FAIL -eq 0 ]
