#!/usr/bin/env bash
# Runs on the server. Starts a new or an earlier version of "portfolio". If it does not answer, the previous version comes back.
# Usage: release.sh <image>
# With MESSAGES=hide, what the app wrote stays on this server. Everybody can read the workflow runs of a public
# repository, and an app's messages can hold private data.
set -euo pipefail
cd /opt/app

new="$1"
old="$(sed -n 's/^IMAGE=//p' .env 2>/dev/null || true)"

last_messages() { # service, number of lines
  if [ "${MESSAGES:-show}" = hide ]; then
    echo "Not shown: this repository is public, so everybody could read them. Make it private and run this again to see them."
  else
    docker compose logs --no-log-prefix --tail "$2" "$1" || true
  fi
}

start() {
  echo "IMAGE=$1" > .env
  docker compose up -d --remove-orphans
  # Picks up changes in the web server settings. On the first start there is nothing to reload yet.
  docker compose exec -T proxy caddy reload --config /etc/caddy/Caddyfile >/dev/null 2>&1 || true
}

works() {
  local status
  for _ in $(seq 1 30); do
    status="$(curl -s -o /dev/null -m 5 -w '%{http_code}' 'http://127.0.0.1:8080/' || true)"
    case "$status" in 2?? | 3??) return 0 ;; esac
    sleep 4
  done
  echo "This version did not answer on / within 2 minutes (last answer: ${status:-none})."
  return 1
}

start "$new"
if works; then
  # Frees disk space, but keeps the last 5 versions to go back to. Docker never removes the one in use.
  docker image ls --format '{{.Repository}}:{{.Tag}}' portfolio | sort -r | tail -n +6 |
    xargs -r docker image rm >/dev/null 2>&1 || true
  docker image prune -f >/dev/null
  echo "$new is live."
  exit 0
fi

echo "Last messages from your app:"
last_messages app 40
if [ -n "$old" ] && [ "$old" != "$new" ]; then
  start "$old"
  echo "Went back to the previous version ($old)."
fi
exit 1
