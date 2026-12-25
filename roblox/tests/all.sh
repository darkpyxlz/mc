#!/usr/bin/env bash
# Runs every test, four at a time. Needs lune (https://lune-org.github.io) in PATH or LUNE.
cd "$(dirname "$0")/.." || exit 1
LUNE="${LUNE:-$(command -v lune || echo /opt/rbxtools/bin/lune)}"
out="$(mktemp -d)"
run() {
	log="$out/$(echo "$*" | tr ' ' '_')"
	start=$(date +%s)
	"$LUNE" run "tests/$1.luau" "${@:2}" >"$log" 2>&1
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
export LUNE out
printf '%s\n' "play pc" "play phone" "weight" "server" "client" "screens pc" "screens big" "screens phone" "screens tablet" \
	"together" "factory" "rules" "ground" "prices" "format" "data" \
	| xargs -P 4 -I{} bash -c 'run {}'
[ ! -e "$out/bad" ]
status=$?
rm -rf "$out"
exit $status
