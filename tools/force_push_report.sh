#!/usr/bin/env bash
# SPDX-License-Identifier: AGPL-3.0-or-later
# Reports a force push whose new commit is much older than the push and
# replaces a commit with the same message (SD-155): how a hidden loader is
# slipped into the last commit by amend. Exits 1 on such a push (the failed
# run is the notice), 0 otherwise. Reads only, through the GitHub API.
#   REPO=owner/name REF=refs/heads/x BEFORE=<sha> AFTER=<sha> tools/force_push_report.sh
# MAX_AGE (seconds, default 3600) and NOW (epoch seconds) are for tests.
set -euo pipefail
zero=0000000000000000000000000000000000000000
max_age=${MAX_AGE:-3600}
[ "$AFTER" = "$zero" ] && exit 0
[ "$BEFORE" = "$zero" ] && exit 0

# one clean line: no control characters, no workflow-command syntax
clean() { printf '%s' "$1" | tr -d '\000-\037\177%' | cut -c1-120; }

new_date=$(gh api "repos/$REPO/commits/$AFTER" --jq .commit.committer.date)
new_msg=$(gh api "repos/$REPO/commits/$AFTER" --jq '.commit.message | split("\n")[0]')
old_msg=$(gh api "repos/$REPO/commits/$BEFORE" --jq '.commit.message | split("\n")[0]' 2>/dev/null || echo "?unreadable")

age=$(( ${NOW:-$(date +%s)} - $(date -d "$new_date" +%s) ))
[ "$age" -gt "$max_age" ] || exit 0
if [ "$old_msg" != "$new_msg" ] && [ "$old_msg" != "?unreadable" ]; then exit 0; fi

note="Force push to $(clean "$REF"): the new commit ${AFTER:0:12} is $((age / 60)) min older than the push and replaces ${BEFORE:0:12} ($(clean "$new_msg")). Look at the diff."
[ "$old_msg" = "?unreadable" ] && note="$note The replaced commit could not be read."
echo "::error title=Force push with an old commit::$note"
if [ -n "${GITHUB_STEP_SUMMARY:-}" ]; then echo "$note" >> "$GITHUB_STEP_SUMMARY"; fi
exit 1
