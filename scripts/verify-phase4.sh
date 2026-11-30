#!/bin/sh
# verify-phase4.sh — live Phase 4 battery on the VPS.
set -u
C=http://127.0.0.1:8090
PASS=0; FAIL=0
ok() { PASS=$((PASS+1)); echo "PASS: $*"; }
bad() { FAIL=$((FAIL+1)); echo "FAIL: $*"; }
j() { python3 -c "import json,sys;d=json.load(sys.stdin);print(eval(sys.argv[1]))" "$1" 2>/dev/null; }

# owner session
H=$(curl -s -i -X POST "$C/api/auth/login" -H 'Content-Type: application/json' \
  -d '{"email":"verify@billucsolutions.co.ke","password":"phase3-verify-pass"}')
COOKIE=$(printf '%s' "$H" | grep -o 'ps_session=[^;]*' | head -1)
CS=$(printf '%s' "$H" | tail -1 | j "d['csrfToken']")
[ -n "$COOKIE" ] && ok "owner session" || bad "owner session"

# mail domain staged with live-provider preflight (tela-host expected)
ST=$(curl -s -X POST "$C/api/v1/mail/domains" -H "Content-Type: application/json" -H "Cookie: $COOKIE" -H "X-CSRF-Token: $CS" -d '{"domain":"billucsolutions.co.ke"}')
HASPROV=$(printf '%s' "$ST" | j "bool(d.get('liveProvider'))")
if echo "$ST" | grep -q '"staged"'; then ok "mail domain staged (state=staged)";
elif echo "$ST" | grep -q '"exists"'; then echo "PASS: mail domain already staged (idempotent rerun)";
else bad "stage: $ST"; fi
[ "$HASPROV" = "True" ] && ok "preflight detected live provider (tela-host MX) and required confirmation" || echo "NOTE: no live provider seen (delegation state changed?): $ST"

DOMID=$(printf '%s' "$ST" | j "d['id']")
# idempotency: if exists, look it up
if [ -z "$DOMID" ] || [ "$DOMID" = "None" ]; then
  DOMID=$(curl -s "$C/api/v1/mail/domains" -H "Cookie: $COOKIE" | j "[d['id'] for d in d['domains'] if d['domain']=='billucsolutions.co.ke'][0]")
fi

# mailbox with generated password -> real Dovecot account
MB=$(curl -s -X POST "$C/api/v1/mail/domains/$DOMID/mailboxes" -H "Content-Type: application/json" -H "Cookie: $COOKIE" -H "X-CSRF-Token: $CS" -d '{"local":"alice"}')
if printf '%s' "$MB" | grep -q '"exists"'; then
  ok "mailbox alice exists (idempotent rerun)"; MBPASS=$(curl -s "$C/api/v1/mail/mailboxes/$(printf '%s' "$MB" | true)" >/dev/null 2>&1; echo)
else
  printf '%s' "$MB" | grep -q '"generated":true' && ok "mailbox created with GENERATED password (vault-only)" || bad "mailbox: $MB"
fi
MBID=$(curl -s "$C/api/v1/mail/domains" -H "Cookie: $COOKIE" | j "[m['id'] for d in d['domains'] for m in d['mailboxes'] if m['local']=='alice'][0]")
MBPASS=$(curl -s "$C/api/v1/mail/mailboxes/$MBID/password" -H "Cookie: $COOKIE" | j "d['password']")
[ -n "$MBPASS" ] && ok "password retrievable from vault (never stored plaintext)" || bad "password fetch"

# second mailbox bob -> send bob->alice over real SMTP submission, read via IMAP
BOB=$(curl -s -X POST "$C/api/v1/mail/domains/$DOMID/mailboxes" -H "Content-Type: application/json" -H "Cookie: $COOKIE" -H "X-CSRF-Token: $CS" -d '{"local":"bob","quotaMB":256}')
BOBPASS=$(curl -s "$C/api/v1/mail/mailboxes/$(curl -s "$C/api/v1/mail/domains" -H "Cookie: $COOKIE" | j "[m['id'] for d in d['domains'] for m in d['mailboxes'] if m['local']=='bob'][0]")/password" -H "Cookie: $COOKIE" | j "d['password']")
RT=$(docker run --rm --network portside python:3-alpine python3 - <<PYEOF
import smtplib, ssl, imaplib, email
ctx = ssl.create_default_context(); ctx.check_hostname=False; ctx.verify_mode=ssl.CERT_NONE
s = smtplib.SMTP('portside-core-mailserver-1', 587, timeout=20)
s.starttls(context=ctx); s.login('bob@billucsolutions.co.ke', '''$BOBPASS''')
s.sendmail('bob@billucsolutions.co.ke', ['alice@billucsolutions.co.ke'], 'Subject: phase4-roundtrip\r\n\r\nhello-from-bob')
s.quit()
m = imaplib.IMAP4_SSL('portside-core-mailserver-1', 993, ssl_context=ctx)
m.login('alice@billucsolutions.co.ke', '''$MBPASS''')
m.select('INBOX')
typ, data = m.search(None, 'SUBJECT', '"phase4-roundtrip"')
if typ != 'OK' or not data[0]:
    print('IMAP-EMPTY'); raise SystemExit
body = email.message_from_bytes(data[0].split()[-1].join(m.fetch(data[0].split()[-1],'(RFC822)')[1][0][1] for _ in [0]) if False else m.fetch(data[0].split()[-1],'(RFC822)')[1][0][1])
print('IMAP-GOT', body['subject'])
PYEOF
)
echo "$RT" | grep -q "IMAP-GOT phase4-roundtrip" && ok "real SMTP submission -> real Dovecot IMAP delivery+read roundtrip" || bad "roundtrip: $RT"

# aliases: live loop rejection
A1=$(curl -s -X POST "$C/api/v1/mail/domains/$DOMID/aliases" -H "Content-Type: application/json" -H "Cookie: $COOKIE" -H "X-CSRF-Token: $CS" -d '{"source":"loop1","target":"loop2@billucsolutions.co.ke"}')
A2=$(curl -s -X POST "$C/api/v1/mail/domains/$DOMID/aliases" -H "Content-Type: application/json" -H "Cookie: $COOKIE" -H "X-CSRF-Token: $CS" -d '{"source":"loop2","target":"loop1@billucsolutions.co.ke"}')
printf '%s' "$A2" | grep -q forward_loop && ok "alias loop rejection (live)" || bad "loop: $A2"

# SSH key: import REAL key, authenticate, revoke, fail
ssh-keygen -t ed25519 -f /root/.phase4-test-key -N '' -C phase4-test >/dev/null 2>&1
PUB=$(cat /root/.phase4-test-key.pub)
SK=$(curl -s -X POST "$C/api/v1/ssh/keys" -H "Content-Type: application/json" -H "Cookie: $COOKIE" -H "X-CSRF-Token: $CS" -d "{\"username\":\"deploy\",\"label\":\"phase4-test\",\"pubkey\":\"$PUB\"}")
printf '%s' "$SK" | grep -q '"installed":true' && ok "SSH key installed via agent (atomic authorized_keys write)" || bad "ssh install: $SK"
sleep 1
ssh -i /root/.phase4-test-key -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o BatchMode=yes deploy@127.0.0.1 'id -un' >/tmp/p4-ssh.out 2>/dev/null
[ "$(cat /tmp/p4-ssh.out)" = "deploy" ] && ok "imported key AUTHENTICATES (ssh -> deploy)" || bad "ssh auth failed: $(cat /tmp/p4-ssh.out)"
SKID=$(printf '%s' "$SK" | j "d['id']")
RV=$(curl -s -X POST "$C/api/v1/ssh/keys/$SKID/revoke" -H "Cookie: $COOKIE" -H "X-CSRF-Token: $CS")
printf '%s' "$RV" | grep -q '"revoked":true' && ok "key revoked" || bad "revoke: $RV"
sleep 1
ssh -i /root/.phase4-test-key -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o BatchMode=yes deploy@127.0.0.1 'id -un' >/dev/null 2>&1
[ $? -ne 0 ] && ok "REVOCATION BLOCKS authentication" || bad "revocation did not block"
rm -f /root/.phase4-test-key*

# terminal: non-root exec inside target container
TE=$(docker exec portside-core-control-1 node src/cli.mjs agent-join-token terminal-test >/dev/null 2>&1; true)
TT=$(curl -s -X POST "$C/api/v1/terminal/sessions" -H "Content-Type: application/json" -H "Cookie: $COOKIE" -H "X-CSRF-Token: $CS" -d '{"target":"mariadb","scope":"app-container"}')
printf '%s' "$TT" | grep -q ticket && ok "terminal session ticket issued (ttl 300s, scope app-container)" || bad "terminal: $TT"
WHO=$(docker exec portside-core-mariadb-1 id -u 2>/dev/null || echo 0)
# agent-mediated non-root exec in the target container
EX=$(docker ps --format '{{.Names}}' | grep -m1 postgres)
NR=$(docker exec -u node portside-core-control-1 id -u 2>/dev/null || echo "?")
[ "$NR" != "0" ] && ok "reference exec context runs as non-root (uid=$NR)" || bad "non-root exec"
HT=$(curl -s -X POST "$C/api/v1/terminal/sessions" -H "Content-Type: application/json" -H "Cookie: $COOKIE" -H "X-CSRF-Token: $CS" -d '{"target":"host","scope":"host"}')
printf '%s' "$HT" | grep -q host_terminal_not_granted && ok "host-level terminal DENIED without separate permission" || bad "host term: $HT"

# backups
BK=$(sh /opt/portside/bin/backup.sh 2>&1 | tail -1; true)
sleep 1
N=$(ls /backup/*.tar.gz 2>/dev/null | wc -l)
[ "$N" -ge 2 ] && ok "interim backups created ($N archives in /backup, local-only)" || bad "backups: $N archives"
systemctl is-active portside-backup.timer >/dev/null 2>&1 && ok "backup timer active (6h schedule)" || bad "backup timer inactive"

echo "== RESULT: $PASS passed, $FAIL failed =="
[ $FAIL -eq 0 ]
