#!/bin/bash
set -e

echo "🚀 Preparing static site for deployment..."

# Configuration
DEPLOY_DIR="$HOME/Documents/Website/deploy"
SITE_DIR="$HOME/Documents/Website/jfsn-site"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
DEPLOY_NAME="jfsn-site-deploy-${TIMESTAMP}"

echo "📁 Creating deployment directory: $DEPLOY_NAME"
rm -rf "$DEPLOY_DIR"
mkdir -p "$DEPLOY_DIR"

echo "📋 Copying site files..."
rsync -av --exclude '.DS_Store' \
    --exclude 'node_modules' \
    --exclude '.git' \
    --exclude '*.log' \
    --exclude 'deploy' \
    "$SITE_DIR/" "$DEPLOY_DIR/"

echo "🔍 Optimizing deployment..."
cd "$DEPLOY_DIR"

# Remove development files for production
echo "🧹 Cleaning development files..."
rm -f dev-helper.js dev-test.html

# Create deployment manifest
echo "📝 Creating deployment manifest..."
cat > DEPLOYMENT_INFO.txt << EOF
JFSN Website Deployment
=======================
Deployment Date: $(date)
Deployment Time: $(date +"%H:%M:%S")
Version: $(git rev-parse --short HEAD 2>/dev/null || echo "Unknown")
Environment: Production
Files: $(find . -type f | wc -l)
Size: $(du -sh . | cut -f1)

Deployment Notes:
- Static HTML files ready for upload
- Gallery built and optimized
- Service Worker configured for production
- PWA manifest included

Upload Instructions:
1. Upload all files to your web server
2. Ensure .htaccess (if using Apache) is included
3. Verify service worker registration
4. Test PWA functionality

EOF

# Create .htaccess for Apache servers (if needed)
echo "📄 Creating .htaccess for Apache servers..."
cat > .htaccess << 'EOF'
# JFSN Website .htaccess
RewriteEngine On

# Force HTTPS (uncomment if using SSL)
# RewriteCond %{HTTPS} off
# RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Service Worker caching
<Files "sw.js">
    Header set Cache-Control "no-cache, no-store, must-revalidate"
    Header set Pragma "no-cache"
    Header set Expires 0
</Files>

# PWA manifest
<Files "manifest.json">
    Header set Cache-Control "public, max-age=86400"
</Files>

# Image optimization
<FilesMatch "\.(jpg|jpeg|png|gif|avif|webp)$">
    Header set Cache-Control "public, max-age=31536000"
</FilesMatch>

# CSS and JS caching
<FilesMatch "\.(css|js)$">
    Header set Cache-Control "public, max-age=31536000"
</FilesMatch>

# Gzip compression
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/plain
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/xml
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE application/xml
    AddOutputFilterByType DEFLATE application/xhtml+xml
    AddOutputFilterByType DEFLATE application/rss+xml
    AddOutputFilterByType DEFLATE application/javascript
    AddOutputFilterByType DEFLATE application/x-javascript
</IfModule>
EOF

echo "📊 Deployment Summary:"
echo "   📁 Location: $DEPLOY_DIR"
echo "   📅 Timestamp: $TIMESTAMP"
echo "   📝 Files: $(find . -type f | wc -l)"
echo "   💾 Size: $(du -sh . | cut -f1)"
echo ""
echo "✅ Static site ready for deployment!"
echo "🚀 Upload all files from $DEPLOY_DIR to your web server"
echo "📋 Check DEPLOYMENT_INFO.txt for detailed instructions"
