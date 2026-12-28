#!/usr/bin/env bash
# SPDX-License-Identifier: AGPL-3.0-or-later
# Reports a force push that puts back a commit with an old date under the
# message of a commit it replaces (SD-156): a hidden loader slipped into an
# earlier commit by amend or rebase, with its date kept or forged. Exits 1
# on such a push (the failed run is the notice), 0 if there is none, 2 if
# the API could not be read, or only in part. Reads only, through the GitHub API.
#   REPO=owner/name REF=refs/heads/x BEFORE=<sha> AFTER=<sha> tools/force_push_report.sh
# MAX_AGE (seconds, default 3600) and NOW (epoch seconds) are for tests.
set -euo pipefail
zero=0000000000000000000000000000000000000000
max_age=${MAX_AGE:-3600}
now=${NOW:-$(date +%s)}
[[ $max_age =~ ^[0-9]+$ && $now =~ ^[0-9]+$ ]] || { echo "::warning::bad MAX_AGE or NOW"; exit 2; }
[[ $BEFORE =~ ^[0-9a-f]{40}$ && $AFTER =~ ^[0-9a-f]{40}$ ]] || { echo "::warning::bad commit ids"; exit 2; }
[ "$AFTER" = "$zero" ] && exit 0
[ "$BEFORE" = "$zero" ] && exit 0

# printable ASCII only, no workflow-command or Markdown syntax, one line
clean() { printf '%s' "$1" | LC_ALL=C tr -cd '\40-\176' | tr -d '%`' | sed 's/#\[/#(/g' | cut -c1-120; }

# the commits the push brings in, and the ones it replaces
if ! new=$(gh api "repos/$REPO/compare/$BEFORE...$AFTER"); then
  echo "::warning title=Force push report::Could not read the push, nothing checked."
  exit 2
fi
# The API lists at most 250 commits; a list that is cut short is never "none".
whole='select(.total_commits == (.commits | length))'
partial=0
jq -e "$whole" >/dev/null <<<"$new" || partial=1
# (only the messages are kept: a whole response can exceed an argument's size)
if om=$(gh api "repos/$REPO/compare/$AFTER...$BEFORE" 2>/dev/null | jq -ec "$whole | [.commits[].commit.message | split(\"\\n\")[0]]"); then
  unread=0
else
  om='[]'
  unread=1
  echo "::notice::The replaced commits could not be read."
fi

# new commits older than MAX_AGE whose message a replaced commit also has
# (every old one, if the replaced side could not be read)
hits=$(jq -r --argjson now "$now" --argjson max "$max_age" --argjson unread "$unread" --argjson om "$om" '
  .commits[]
  | (.commit.message | split("\n")[0]) as $m
  | ($now - (.commit.committer.date | fromdateiso8601)) as $age
  | select($age > $max and ($unread == 1 or ($om | index($m))))
  | "\(.sha[0:12])\t\($age / 60 | floor)\t\($m)"' <<<"$new")
if [ -z "$hits" ]; then
  [ "$partial" = 0 ] && exit 0
  echo "::warning title=Force push report::Too many commits to read, not all of them checked."
  exit 2
fi

note="Force push to $(clean "$REF") (${BEFORE:0:12} to ${AFTER:0:12}) brings in old commits that replace ones with the same message. Look at the diff:"
[ "$unread" = 1 ] && note="$note (the replaced commits could not be read)"
echo "::error title=Force push with an old commit::$note"
[ -z "${GITHUB_STEP_SUMMARY:-}" ] || echo "$note" >> "$GITHUB_STEP_SUMMARY"
while IFS=$'\t' read -r sha mins msg; do
  line="$sha, $mins min old: $(clean "$msg")"
  echo "  $line"
  [ -z "${GITHUB_STEP_SUMMARY:-}" ] || echo "- \`$line\`" >> "$GITHUB_STEP_SUMMARY"
done <<<"$hits"
exit 1
