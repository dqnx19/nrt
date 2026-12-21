#!/usr/bin/env bash
set -euo pipefail

cd "$HOME"
pwd

if [ ! -d "$HOME/.nrt/website" ]; then
    git clone https://github.com/dqnx19/nrt.git "$HOME/.nrt/website"
fi

if [ ! -d "$HOME/.nrt/website/node_modules" ]; then
    npm --prefix "$HOME/.nrt/website" install
fi

while true; do
    /usr/bin/node "$HOME/.nrt/website/server.js" &
    SERVER_PID=$!

    sleep 300

    kill "$SERVER_PID" 2>/dev/null || true
    wait "$SERVER_PID" 2>/dev/null || true

    git -C "$HOME/.nrt/website" pull --ff-only
done