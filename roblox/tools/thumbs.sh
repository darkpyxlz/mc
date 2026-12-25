#!/usr/bin/env bash
# Draws the thumbnails (1920 x 1080) into store/ from factories the test bot built.
# Needs lune, node with Playwright, and Python with Pillow.
# tools/thumbs.sh --fonts folder [--textures folder] [--demos folder with demo2.luau to demo5.luau]
#                 [--work folder that keeps the drawn pictures, to change only the titles later]
cd "$(dirname "$0")/.." || exit 1
LUNE="${LUNE:-$(command -v lune || echo /opt/rbxtools/bin/lune)}"
fonts="" textures="" demos="" work=""
while [ $# -gt 0 ]; do
	case "$1" in
		--fonts) fonts="$2"; shift 2 ;;
		--textures) textures="$2"; shift 2 ;;
		--demos) demos="$2"; shift 2 ;;
		--work) work="$2"; shift 2 ;;
		*) echo "unknown: $1"; exit 1 ;;
	esac
done
[ -n "$fonts" ] || { echo "--fonts is needed: a folder with FredokaOne-Regular.ttf"; exit 1; }
if [ -n "$work" ]; then mkdir -p "$work"; keep=1; else work="$(mktemp -d)"; keep=""; fi
if [ -z "$demos" ]; then
	demos="$work"
	for p in 2 3 4 5; do echo "$p 4 $work/demo$p.luau"; done | xargs -P 3 -L 1 "$LUNE" run tools/demo.luau || exit 1
fi
# scene, planet and the pictures to draw of it
jobs() {
	echo "liftoff 1 - liftoff_b"
	echo "store 1 - store_front,store_side"
	for p in 2 3 4; do echo "store $p $demos/demo$p.luau store${p}_front"; done
	echo "store 5 $demos/demo5.luau store5_front,store5_side"
	echo "liftoff 5 $demos/demo5.luau liftoff5_b"
}
draw() {
	folder="$work/$1$2"
	mkdir -p "$folder"
	missing=""
	for name in ${4//,/ }; do [ -s "$folder/$name.png" ] || missing=1; done
	[ -n "$missing" ] || return 0
	if [ "$3" = - ]; then set -- "$1" "$2" src/ReplicatedStorage/Shared/Demo.luau "$4"; fi
	"$LUNE" run tests/preview.luau "$folder" "$1" "$2" - "$3" > "$folder.log" 2>&1 || { cat "$folder.log"; exit 1; }
	node tests/preview/shoot.mjs "$folder" "$4" --size 1920x1080 --fonts "$fonts" ${textures:+--textures "$textures"} --clean
}
export -f draw; export work LUNE fonts textures
jobs | xargs -P 3 -L 1 bash -c 'draw "$@"' _ || exit 1
python3 -I tools/thumbs.py "$work" store "$fonts"
[ -n "$keep" ] || rm -rf "$work"
