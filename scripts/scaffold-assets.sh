#!/bin/bash
# scaffold-assets.sh <game-root>
# Creates public/assets layout for browser games.
set -euo pipefail
ROOT="${1:-.}"
BASE="$ROOT/public/assets"
mkdir -p \
  "$BASE/3d/characters" \
  "$BASE/3d/vehicles" \
  "$BASE/3d/props" \
  "$BASE/3d/environment" \
  "$BASE/3d/weapons" \
  "$BASE/2d/ui" \
  "$BASE/2d/covers" \
  "$BASE/2d/textures" \
  "$BASE/audio/bgm" \
  "$BASE/audio/sfx"

if [ ! -f "$BASE/LICENSE.md" ]; then
  cat > "$BASE/LICENSE.md" << 'EOF'
# Asset attributions

List each pack used:

- Pack name — Author — License — URL
EOF
fi

if [ ! -f "$BASE/MANIFEST.json" ]; then
  cat > "$BASE/MANIFEST.json" << 'EOF'
{
  "game": "",
  "assets": []
}
EOF
fi

# gitkeep so empty dirs survive
find "$BASE" -type d -exec touch {}/.gitkeep \;
echo "OK assets scaffold: $BASE"
