#!/bin/sh

set -e

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is not installed. Please install Node.js 20."
  exit 1
fi

NODE_VERSION=$(node -v | grep -Eo '[0-9]+\.[0-9]+\.[0-9]+' | cut -d '.' -f1)
if [ "$NODE_VERSION" -lt 20 ]; then
  echo "Node.js version is less than 20. Please switch to Node.js 20."
  exit 1
fi

cd frontend/

if ! command -v gatsby >/dev/null 2>&1; then
  echo "Gatsby not found in the frontend. Installing Gatsby..."
  npm install gatsby
fi

if ! npm list gatsby-plugin-mdx >/dev/null 2>&1; then
  echo "gatsby-plugin-mdx not found in the frontend. Installing gatsby-plugin-mdx..."
  npm install gatsby-plugin-mdx
fi

npm run build
cd ..
docker compose -f postgres-compose.yaml up &
sleep 5
open http://localhost:8080/login
./gradlew bootRun

wait