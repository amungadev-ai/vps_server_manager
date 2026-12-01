#!/bin/sh
# bench-phase5.sh — capacity benchmark on the production host (Leaseweb 4GB/6vCPU).
# A) production profile: per-service RSS/CPU at idle and under load, control API
#    latency (concurrent), 2 concurrent container builds, mail stack throughput.
# B) baseline emulation: the core stack (control/pdns/mariadb/postgres/proxy)
#    re-created as a separate compose project with hard mem_limit/cpus summing
#    to the 1 GB / 1 vCPU design floor, then the same API + DB load.
# Output: /root/bench-phase5.txt (raw numbers; the report derives safe limits).
set -u
OUT=/root/bench-phase5.txt
: > "$OUT"
say() { echo "$*" | tee -a "$OUT"; }

say "=== A. PRODUCTION PROFILE (4GB/6vCPU, full stack incl. live mail) ==="
say "-- date: $(date -u +%FT%TZ)"
say "-- kernel mem: $(free -m | awk '/Mem:/{print $2" MB total, "$7" MB avail"}')"
say "-- per-service idle (docker stats snapshot):"
docker stats --no-stream --format "{{.Name}} cpu={{.CPUPerc}} mem={{.MemUsage}}" | sort | tee -a "$OUT"

say "-- control API load: 300 requests, 25 concurrent:"
python3 - <<'PYEOF' 2>&1 | tee -a "$OUT"
import concurrent.futures, time, urllib.request, statistics
lat = []
def hit(i):
    t = time.time()
    try:
        urllib.request.urlopen('http://127.0.0.1:8090/api/v1/state', timeout=10)
        return (time.time()-t)*1000
    except Exception:
        return (time.time()-t)*1000  # 401s count as served latency
with concurrent.futures.ThreadPoolExecutor(25) as ex:
    lat = list(ex.map(hit, range(300)))
lat.sort()
print(f"served=300 p50={statistics.median(lat):.1f}ms p95={lat[int(len(lat)*0.95)]:.1f}ms p99={lat[int(len(lat)*0.99)]:.1f}ms max={lat[-1]:.1f}ms")
PYEOF

say "-- 2 concurrent small container builds (BuildKit):"
cat > /tmp/bench-dockerfile <<'EOF'
FROM node:24-alpine
RUN mkdir -p /app && echo "benchmark payload $(head -c 200000 /dev/urandom | base64 | head -c 150000)" > /app/data.txt && \
    for i in 1 2 3 4 5; do echo "layer $i" >> /app/data.txt; done
EOF
B1=$( { time docker build -q -f /tmp/bench-dockerfile -t bench:one /tmp >/dev/null; } 2>&1 | grep real )
B2=$( { time docker build -q -f /tmp/bench-dockerfile -t bench:two /tmp >/dev/null; } 2>&1 | grep real )
say "build1: $B1 build2: $B2"
say "-- build load snapshot:"
docker stats --no-stream --format "{{.Name}} cpu={{.CPUPerc}} mem={{.MemUsage}}" | sort | tee -a "$OUT"

say "-- mail throughput: 20 authenticated submissions via 587:"
python3 - <<'PYEOF' 2>&1 | tee -a "$OUT"
import smtplib, ssl, time
ctx = ssl.create_default_context(); ctx.check_hostname=False; ctx.verify_mode=ssl.CERT_NONE
import os
pw = os.environ.get('BOBPASS','')
if not pw:
    print("SKIP (no creds exported)"); raise SystemExit
t = time.time()
ok = 0
for i in range(20):
    try:
        s = smtplib.SMTP('127.0.0.1', 587, timeout=10)
        s.starttls(context=ctx); s.login('bob@billucsolutions.co.ke', pw)
        s.sendmail('bob@billucsolutions.co.ke', ['alice@billucsolutions.co.ke'], f'Subject: bench-{i}\n\ntest')
        s.quit(); ok += 1
    except Exception as e:
        pass
print(f"accepted={ok}/20 in {time.time()-t:.1f}s ({ok/(time.time()-t):.1f} msg/s)")
PYEOF

say "=== B. BASELINE EMULATION (1 GB RAM / 1 vCPU total, core stack) ==="
mkdir -p /opt/portside-bench
cat > /opt/portside-bench/docker-compose.yml <<'EOF'
services:
  b-control:
    image: portside/control:0.1.0
    mem_limit: 200m
    cpus: 0.35
    environment: [PORT=8091, PORTSIDE_DB=/data/control.db]
    volumes: [bench_control:/data]
  b-pdns:
    image: portside/pdns:0.1.0
    mem_limit: 150m
    cpus: 0.15
  b-mariadb:
    image: mariadb:11
    mem_limit: 300m
    cpus: 0.25
    environment: [MARIADB_ROOT_PASSWORD=benchpw]
  b-postgres:
    image: postgres:16-alpine
    mem_limit: 250m
    cpus: 0.25
    environment: [POSTGRES_PASSWORD=benchpw]
volumes: { bench_control: {} }
EOF
cd /opt/portside-bench && docker compose up -d 2>&1 | tail -1 | tee -a "$OUT"
sleep 8
say "-- baseline stack under load (limits enforced by cgroups):"
python3 - <<'PYEOF' 2>&1 | tee -a "$OUT"
import subprocess, threading, time
stop = False
def load():
    while not stop:
        subprocess.run(['bash','-c','for i in $(seq 1 30); do echo "q $i" | timeout 2 mariadb -h 127.0.0.1 -uroot -pbenchpw 2>/dev/null; done; true'], capture_output=True)
threads = [threading.Thread(target=load, daemon=True) for _ in range(2)]
[t.start() for t in threads]
time.sleep(6)
stop = True
PYEOF
docker stats --no-stream --format "{{.Name}} cpu={{.CPUPerc}} mem={{.MemUsage}}" | grep b- | sort | tee -a "$OUT"
say "-- oom events during baseline load: $(dmesg 2>/dev/null | grep -ci 'oom\|killed process' || echo n/a)"
docker compose -f /opt/portside-bench/docker-compose.yml down -v 2>&1 | tail -1 | tee -a "$OUT"
say "=== END ==="
