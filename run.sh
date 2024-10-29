#!/bin/sh

set -e
cd frontend/

if ! command -v node >/dev/null 2>&1; then
    echo "Node.js is not installed. Please install Node.js 20."
    exit 1
fi

NODE_VERSION=$(node -v | grep -Eo '[0-9]+\.[0-9]+\.[0-9]+' | cut -d. -f1)
if [ "$NODE_VERSION" -lt 20 ]; then
    echo "Node.js version is less than 20. Please switch to Node.js 20."
    exit 1
else
    echo "Node.js version is $NODE_VERSION"
fi

if ! npm list gatsby >/dev/null 2>&1; then
    echo "Gatsby not found in the frontend. Installing Gatsby..."
    npm install gatsby@^5.13.7
else
    echo "Gatsby is already installed in the frontend."
fi

if ! npm list gatsby-plugin-mdx >/dev/null 2>&1; then
    echo "gatsby-plugin-mdx not found in the frontend. Installing gatsby-plugin-mdx..."
    npm install gatsby-plugin-mdx@^5.13.1
else
    echo "gatsby-plugin-mdx is already installed in the frontend."
fi

if ! npm list react >/dev/null 2>&1; then
    echo "React not found in the frontend. Installing React..."
    npm install react@^18.2.0
else
    echo "React is already installed."
fi

if ! npm list react-dom >/dev/null 2>&1; then
    echo "React-DOM not found in the frontend. Installing React-DOM..."
    npm install react-dom@^18.2.0
else
    echo "React-DOM is already installed."
fi

if ! npm list typescript >/dev/null 2>&1; then
    echo "TypeScript not found in the frontend. Installing TypeScript..."
    npm install typescript@^5.3.3
else
    echo "TypeScript is already installed."
fi

npm run build
cd ..
docker compose -f postgres-compose.yaml up &
sleep 5
open http://localhost:8080
./gradlew bootRun

wait