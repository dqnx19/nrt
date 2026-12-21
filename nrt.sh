#!/usr/bin/env bash
set -euo pipefail

cd "/root"
pwd

if [ ! -d "/root/.nrt/website" ]; then
    git clone https://github.com/dqnx19/nrt.git "/root/.nrt/website"
fi

if [ ! -d "/root/.nrt/website/node_modules" ]; then
    npm --prefix "/root/.nrt/website" install
fi

while true; do
    node "/root/.nrt/website/server.js" &
    SERVER_PID=$!

    sleep 300

    kill "$SERVER_PID" 2>/dev/null || true
    wait "$SERVER_PID" 2>/dev/null || true

    git -C "/root/.nrt/website" pull --ff-only
done