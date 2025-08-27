#!/bin/bash
set -e
echo "Exporting Next.js project for deployment..."
DEPLOY_DIR="$HOME/Documents/Website/deploy"
NEXT_DIR="$HOME/Documents/Website/jfsn-art-gallery"

cd "$NEXT_DIR"
npm run build
npm run export

rm -rf "$DEPLOY_DIR"
mkdir -p "$DEPLOY_DIR"

rsync -av "$NEXT_DIR/out/" "$DEPLOY_DIR/"
echo "✅ Next.js export ready at $DEPLOY_DIR (upload this via FTP)"
