#!/usr/bin/env bash
# Draws the game icon into store/ and the other icons into store/icons (512 x 512). Needs lune, node with Playwright, and Python with Pillow.
# tools/art.sh [names] [--fonts folder] [--textures folder]
cd "$(dirname "$0")/.." || exit 1
LUNE="${LUNE:-$(command -v lune || echo /opt/rbxtools/bin/lune)}"
names=""
case "$1" in --*|"") ;; *) names="$1"; shift ;; esac
out="$(mktemp -d)"
"$LUNE" run tools/art.luau "$out" $names || exit 1
ls "$out" | sed 's/\.json$//' | xargs -n 9 echo | tr ' ' ',' | xargs -P 3 -I{} node tests/preview/shoot.mjs "$out" {} --scale 2 "$@"
mkdir -p store/icons
python3 -I - "$out" <<'PY'
import sys, pathlib
from PIL import Image
for path in sorted(pathlib.Path(sys.argv[1]).glob('*.png')):
    image = Image.open(path).convert('RGB').resize((512, 512), Image.LANCZOS)
    image.save(pathlib.Path('store' if path.stem == 'icon' else 'store/icons') / path.name, optimize=True)
    print(path.name)
PY
rm -rf "$out"
