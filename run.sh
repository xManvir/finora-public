#!/bin/sh

set -e
cd frontend/
# gatsby clean
npm run build
cd ..
docker compose -f postgres-compose.yaml up &
sleep 5
# open http://localhost:8080/login
./gradlew bootRun

wait
