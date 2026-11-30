#!/bin/sh
# Portside preflight — verifies a host can run the platform.
# Usage: sh installer/preflight.sh [SERVER_IP]
# Exit 0 = all pass; exit 1 = blocking failures (listed).
set -u
IP="${1:-}"
FAIL=0
say() { printf '[preflight] %s\n' "$*"; }

# 1. root privileges
if [ "$(id -u)" != "0" ]; then say "FAIL: must run as root"; FAIL=1; else say "PASS: running as root"; fi

# 2. OS
if [ -r /etc/os-release ]; then
  . /etc/os-release
  case "${ID:-} ${VERSION_ID:-}" in
    "ubuntu 24.04"|"ubuntu 26.04") say "PASS: OS ${PRETTY_NAME} (supported)";;
    ubuntu*) say "WARN: OS ${PRETTY_NAME} untested but Ubuntu — preflight accepts, verify manually";;
    *) say "FAIL: unsupported OS ${PRETTY_NAME:-unknown}"; FAIL=1;;
  esac
else say "FAIL: /etc/os-release missing"; FAIL=1; fi

# 3. architecture
case "$(uname -m)" in x86_64|aarch64) say "PASS: arch $(uname -m)";; *) say "FAIL: arch $(uname -m) unsupported"; FAIL=1;; esac

# 4. ports 80/443 free
for p in 80 443; do
  if ss -tln | grep -qE "[:.]${p}[[:space:]]"; then say "FAIL: TCP ${p} already in use — stop the conflicting service first"; FAIL=1; else say "PASS: TCP ${p} free"; fi
done

# 5. docker + compose (missing pieces are installed by install.sh — WARN, not FAIL)
if command -v docker >/dev/null 2>&1; then
  say "PASS: docker $(docker --version | sed 's/docker version //; s/,.*//')"
else say "WARN: docker not installed — installer will install it via apt"; fi
if docker compose version >/dev/null 2>&1; then say "PASS: docker compose plugin present"
else say "WARN: docker compose plugin missing — installer will install docker-compose-v2"; fi

# 6. disk + memory vs the two profiles
FREE_MB=$(( $(df -Pm / | awk 'NR==2{print $4}') ))
if [ "$FREE_MB" -ge 10240 ]; then say "PASS: ${FREE_MB} MB disk free (>= 10 GB baseline)"; else say "FAIL: only ${FREE_MB} MB disk free"; FAIL=1; fi
TOT_MB=$(( $(free -m | awk '/^Mem:/{print $2}') ))
if [ "$TOT_MB" -ge 950 ]; then say "PASS: ${TOT_MB} MB RAM (baseline 1 GB profile satisfied)"; else say "FAIL: ${TOT_MB} MB RAM below 1 GB baseline"; FAIL=1; fi
if [ "$TOT_MB" -ge 3800 ]; then say "PASS: ${TOT_MB} MB RAM — production profile can ship every module incl. mail"; fi

# 7. public IP detection (fallback to argument)
DETECTED=""
DETECTED=$(ip -4 addr show scope global 2>/dev/null | grep -oE 'inet [0-9.]+' | awk '{print $2}' | head -1)
if [ -n "$IP" ]; then say "PASS: server IP from argument: ${IP}"
elif [ -n "$DETECTED" ]; then say "PASS: detected server IP: ${DETECTED}"; IP="$DETECTED"
else say "WARN: no server IP — pass it as the first argument"; fi

# 8. systemd present (service management)
if command -v systemctl >/dev/null 2>&1; then say "PASS: systemd present"; else say "FAIL: systemd missing"; FAIL=1; fi

if [ "$FAIL" = "1" ]; then say "RESULT: FAILED"; exit 1; fi
say "RESULT: OK"
