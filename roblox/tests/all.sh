#!/usr/bin/env bash
# Runs every test, four at a time. Needs lune (https://lune-org.github.io) in PATH or LUNE.
# With rojo it also builds the place and looks inside, with node it also tests tools/setup.mjs.
cd "$(dirname "$0")/.." || exit 1
LUNE="${LUNE:-$(command -v lune || echo /opt/rbxtools/bin/lune)}"
ROJO="${ROJO:-$(command -v rojo || echo /opt/rbxtools/bin/rojo)}"
out="$(mktemp -d)"
run() {
	log="$out/$(echo "$*" | tr ' ' '_')"
	start=$(date +%s)
	case "$1" in
		setup) node tests/setup.mjs ;;
		place) "$ROJO" build -o "$out/test.rbxl" && "$LUNE" run tests/place.luau "$out/test.rbxl" ;;
		*) "$LUNE" run "tests/$1.luau" "${@:2}" ;;
	esac >"$log" 2>&1
	code=$?
	took=$(($(date +%s) - start))
	if [ $code -ne 0 ] || grep -qE "FAILED|ERROR|PROBLEM|Stack Begin|[1-9][0-9]* failed" "$log"; then
		echo "✘ $* (${took}s)"
		head -c 3000 "$log"
		touch "$out/bad"
	else
		echo "✔ $* (${took}s): $(tail -n 1 "$log" | cut -c1-150)"
	fi
}
export -f run
export LUNE ROJO out
extra=()
if command -v node >/dev/null; then extra+=("setup"); else echo "– setup: not run, there is no node"; fi
if command -v "$ROJO" >/dev/null; then extra+=("place"); else echo "– place: not run, there is no rojo"; fi
printf '%s\n' "play pc" "play pad" "play phone" "weight" "server" "client" "screens pc" "screens big" "screens phone" "screens tablet" \
	"together" "daily" "friends" "oldsaves" "factory" "rules" "goals" "ground" "prices" "format" "data" "${extra[@]}" \
	| xargs -P 4 -I{} bash -c 'run {}'
[ ! -e "$out/bad" ]
status=$?
rm -rf "$out"
exit $status
