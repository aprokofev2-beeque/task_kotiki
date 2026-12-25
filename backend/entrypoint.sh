#!/bin/sh
set -e

rm -f /run/backend.sock
gunicorn --bind unix:/run/backend.sock --workers 2 app:app &

for i in $(seq 1 30); do
    if [ -S /run/backend.sock ]; then
        chmod 666 /run/backend.sock
        break
    fi
    sleep 0.2
done

exec nginx -g "daemon off;"