#!/bin/sh
# ui-fingerprint.sh — frozen-asset gate for the preserved console.
# Baseline: docs/ui-fingerprint.txt (created once at scaffold, changed only with
# an updated parity expectation + HANDOFF note).
# Usage: sh scripts/ui-fingerprint.sh [--check|--update]
set -eu
cd "$(dirname "$0")/.."
BASE=docs/ui-fingerprint.txt

HASH() {
  find ui/src ui/tests ui/prototype ui/static ui/contracts ui/svelte.config.js ui/tsconfig.json ui/vite.config.ts \
       -type f ! -path '*/node_modules/*' ! -path '*/.svelte-kit/*' 2>/dev/null | sort | xargs sha256sum | sha256sum | awk '{print $1}'
}

case "${1:-}" in
  --update) mkdir -p docs; HASH > "$BASE"; echo "baseline updated: $(cat "$BASE")";;
  --check|"")
    NOW=$(HASH); WANT=$(cat "$BASE" 2>/dev/null || echo missing)
    if [ "$NOW" = "$WANT" ]; then echo "UI fingerprint OK ($NOW)"; else
      echo "FROZEN-ASSET VIOLATION: ui changed without a baseline update"; echo "expected $WANT"; echo "found    $NOW"; exit 1; fi;;
  *) echo "usage: $0 [--check|--update]"; exit 2;;
esac
