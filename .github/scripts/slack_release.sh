#!/bin/bash
# USAGE: slack_release.sh start|finish (posts a release's start, or its result in that thread)
set -euo pipefail

if [ -z "${SLACK_TOKEN:-}" ] || [ -z "${CHANNEL:-}" ]; then
    echo "::warning::SLACK_RELEASE_BOT_TOKEN or SLACK_RELEASE_CHANNEL is not set; not posting"
    exit 0
fi

case $1 in
start)
    text="Starting $WHAT${VERSION:+ ($VERSION)} from $GITHUB_REF_NAME, by $GITHUB_ACTOR: $RUN_URL"
    ;;
finish)
    if [[ " $RESULTS " == *" failure "* ]]; then
        # Every attempt, keeping each job's latest: when only this job is re-run, the failed
        # release jobs are in an earlier attempt. Best effort, so an API error still alerts.
        failed=$(gh api --paginate --slurp "repos/$GITHUB_REPOSITORY/actions/runs/$GITHUB_RUN_ID/jobs?filter=all&per_page=100" |
            jq -r '[.[].jobs[]] | group_by(.name) | map(max_by(.run_attempt) | select(.conclusion == "failure") | .name) | join(", ")') ||
            failed="job names unavailable"
        text=":x: *$WHAT${VERSION:+ $VERSION} failed* ($failed): $RUN_URL"
        for id in ${OWNER:-}; do
            text="$text <@$id>"
        done
    elif [[ " $RESULTS " == *" cancelled "* ]]; then
        text=":no_entry_sign: $WHAT${VERSION:+ $VERSION} was cancelled: $RUN_URL"
    else
        # Only a release where every job ran and passed is announced.
        for result in $RESULTS; do
            [ "$result" = success ] || exit 0
        done
        if [ -n "${VERSION:-}" ]; then
            text=":white_check_mark: *$WHAT $VERSION published*: $RELEASE_URL/$VERSION"
        else
            text=":white_check_mark: *$WHAT published*: $RUN_URL"
        fi
    fi
    ;;
*)
    echo "USAGE: $0 start|finish" >&2
    exit 1
    ;;
esac

# A result in the thread is also sent to the channel.
response=$(jq -n --arg channel "$CHANNEL" --arg text "$text" --arg thread "${THREAD_TS:-}" \
    '{channel: $channel, text: $text} + if $thread == "" then {} else {thread_ts: $thread, reply_broadcast: true} end' |
    curl -sS -X POST https://slack.com/api/chat.postMessage \
        -H "Authorization: Bearer $SLACK_TOKEN" -H "Content-Type: application/json; charset=utf-8" --data @-)
if [ "$(jq -r .ok <<<"$response")" != true ]; then
    echo "::error::Slack post failed: $(jq -r .error <<<"$response")"
    exit 1
fi
if [ "$1" = start ]; then
    echo "ts=$(jq -r .ts <<<"$response")" >> "$GITHUB_OUTPUT"
fi
