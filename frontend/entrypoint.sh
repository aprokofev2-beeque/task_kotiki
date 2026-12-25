#!/bin/sh
set -e

rm -f /run/frontend.sock
node /app/frontend.js &

for i in $(seq 1 30); do
    if [ -S /run/frontend.sock ]; then
        chmod 666 /run/frontend.sock
        break
    fi
    sleep 0.2
done

exec nginx -g "daemon off;"