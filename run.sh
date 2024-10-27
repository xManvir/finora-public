#! /bin/sh

set -e

cd frontend/
npm run build
cd ..
docker compose -f postgres-compose.yaml up &
sleep 5
./gradlew bootRun

wait