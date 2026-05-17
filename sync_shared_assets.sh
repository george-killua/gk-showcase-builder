#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
SHARED_DIR="$ROOT_DIR/_shared"

TEMPLATES=(
  store
  clinic
  salon
  restaurant
  gym
  realestate
  law
  carrental
  rides
  dental
  construction
)

for slug in "${TEMPLATES[@]}"; do
  cp "$SHARED_DIR/builder-core.js" "$ROOT_DIR/$slug/builder-core.js"
  cp "$SHARED_DIR/demo-app.js" "$ROOT_DIR/$slug/demo-app.js"
  cp "$SHARED_DIR/demo-shared.css" "$ROOT_DIR/$slug/demo-shared.css"
  echo "synced -> $slug"
done
