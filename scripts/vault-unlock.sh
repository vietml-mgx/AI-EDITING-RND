#!/usr/bin/env bash
# Decrypt vault/*.age into OUT_DIR using your age identity. Usage: ./scripts/vault-unlock.sh ~/.age/owner.key ~/rnd-vault
set -euo pipefail
ID="$1"; OUT="$2"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
mkdir -p "$OUT"
find "$ROOT/vault" -type f -name '*.age' | while read -r f; do
  rel="${f#$ROOT/vault/}"; rel="${rel%.age}"
  mkdir -p "$OUT/$(dirname "$rel")"
  [ -e "$OUT/$rel" ] && { echo "skip (exists): $rel"; continue; }
  age --decrypt -i "$ID" -o "$OUT/$rel" "$f" && echo "decrypted: $rel"
done
