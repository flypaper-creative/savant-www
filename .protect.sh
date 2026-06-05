#!/usr/bin/env bash
set -euo pipefail

ROOT="$(pwd)"

STAMP=$(date +%Y%m%d_%H%M%S)

mkdir -p .snapshots

tar -czf \
".snapshots/snapshot_${STAMP}.tar.gz" \
src \
public \
package.json \
2>/dev/null || true
