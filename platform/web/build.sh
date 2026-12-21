#!/usr/bin/env bash
# Builds the browser edition into service/public (served by the same Worker as the API).
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"; out="$here/../service/public"
rm -rf "$out"; mkdir -p "$out/fonts"
cp "$here/index.html" "$here/bridge.js" "$here/catalyst.js" "$here/catalyst.css" "$here/og.jpg" "$out/"
cp "$here/../launcher/ui/tokens.css" "$here/../launcher/ui/app.css" "$here/../launcher/ui/app.js" "$out/"
cp "$here/../launcher/ui/fonts/"* "$out/fonts/"
echo "built $out"
