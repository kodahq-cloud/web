#!/bin/sh
set -e

PORT=3000 HOSTNAME=127.0.0.1 bun /app/server.js &
NEXT_PID=$!

/app/koda-router &
ROUTER_PID=$!

trap 'kill -TERM "$ROUTER_PID" "$NEXT_PID" 2>/dev/null || true; wait "$ROUTER_PID" "$NEXT_PID" 2>/dev/null || true; exit 0' TERM INT

wait "$ROUTER_PID"
STATUS=$?
kill -TERM "$NEXT_PID" 2>/dev/null || true
wait "$NEXT_PID" 2>/dev/null || true
exit "$STATUS"
