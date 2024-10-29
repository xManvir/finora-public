#! /bin/sh

set -e

# Check if Node.js is installed and at the correct version (>=20.x.x)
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

# Check if Gatsby is installed
if ! npm list -g gatsby >/dev/null 2>&1; then
    echo "Gatsby not found. Installing Gatsby..."
    npm install -g gatsby
else
    echo "Gatsby is already installed."
fi

# Check if gatsby-plugin-mdx is installed
if ! npm list gatsby-plugin-mdx >/dev/null 2>&1; then
    echo "gatsby-plugin-mdx not found. Installing gatsby-plugin-mdx..."
    npm install gatsby-plugin-mdx
else
    echo "gatsby-plugin-mdx is already installed."
fi

cd frontend/
npm run build
cd ..
docker compose -f postgres-compose.yaml up &
sleep 5
open http://localhost:8080
./gradlew bootRun

wait