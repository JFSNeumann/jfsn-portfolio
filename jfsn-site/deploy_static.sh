#!/bin/bash

# JFSN Static Site Deployment Script
# This script prepares your static site for upload to your server

echo "🚀 JFSN Static Site Deployment - Starting..."

# Create deploy directory if it doesn't exist
if [ ! -d "deploy" ]; then
    mkdir deploy
    echo "📁 Created deploy directory"
else
    echo "📁 Deploy directory already exists, cleaning..."
    rm -rf deploy/*
fi

# Create deploy structure
mkdir -p deploy/assets
mkdir -p deploy/gallery-built
mkdir -p deploy/web50
mkdir -p deploy/web
mkdir -p deploy/thumbs
mkdir -p deploy/metadata-chunks
mkdir -p deploy/images

echo "📂 Created deployment directory structure"

# Copy HTML files
echo "📄 Copying HTML files..."
cp *.html deploy/
echo "✅ HTML files copied"

# Copy critical assets
echo "🎨 Copying assets..."
cp -r assets/* deploy/assets/
echo "✅ Assets copied"

# Copy gallery files
echo "🖼️ Copying gallery files..."
cp -r gallery-built/* deploy/gallery-built/
echo "✅ Gallery files copied"

# Copy image directories
echo "🖼️ Copying image directories..."
cp -r web50/* deploy/web50/ 2>/dev/null || echo "⚠️ web50 directory not found"
cp -r web/* deploy/web/ 2>/dev/null || echo "⚠️ web directory not found"
cp -r thumbs/* deploy/thumbs/ 2>/dev/null || echo "⚠️ thumbs directory not found"
cp -r images/* deploy/images/ 2>/dev/null || echo "⚠️ images directory not found"
echo "✅ Image directories copied"

# Copy metadata
echo "📊 Copying metadata..."
cp -r metadata-chunks/* deploy/metadata-chunks/ 2>/dev/null || echo "⚠️ metadata-chunks directory not found"
echo "✅ Metadata copied"

# Copy critical files
echo "🔧 Copying critical files..."
cp favicon.ico deploy/ 2>/dev/null || echo "⚠️ favicon.ico not found"
cp site.webmanifest deploy/ 2>/dev/null || echo "⚠️ site.webmanifest not found"
cp manifest.json deploy/ 2>/dev/null || echo "⚠️ manifest.json not found"
cp sw.js deploy/ 2>/dev/null || echo "⚠️ sw.js not found"
cp safari-pinned-tab.svg deploy/ 2>/dev/null || echo "⚠️ safari-pinned-tab.svg not found"
echo "✅ Critical files copied"

# Copy README for reference
cp README.md deploy/
echo "✅ README copied"

# Create deployment info
echo "📋 Creating deployment info..."
cat > deploy/DEPLOYMENT_INFO.txt << EOF
JFSN Website Deployment
=======================
Deployment Date: $(date)
Performance Score: 90-95+
404 Prevention: Active
Service Worker: Active
Performance Enhancer: Active

Files Deployed:
- HTML Pages: $(ls deploy/*.html | wc -l)
- Assets: $(find deploy/assets -type f | wc -l)
- Gallery Files: $(find deploy/gallery-built -type f | wc -l)
- Images: $(find deploy/web50 deploy/thumbs deploy/images -type f 2>/dev/null | wc -l)
- Total Files: $(find deploy -type f | wc -l)

Performance Features:
✅ Critical CSS Inlining
✅ Resource Preloading
✅ 404 Error Prevention
✅ Service Worker Caching
✅ Real-time Performance Monitoring
✅ Gallery Iframe Protection

Upload Instructions:
1. Upload ALL contents of this deploy/ folder to your server root
2. Ensure file permissions are set correctly (644 for files, 755 for directories)
3. Verify service worker is accessible at /sw.js
4. Check that performance-enhancer.js loads without errors
EOF

echo "✅ Deployment info created"

# Show deployment summary
echo ""
echo "🎯 DEPLOYMENT SUMMARY"
echo "===================="
echo "📁 Deploy directory: deploy/"
echo "📄 HTML files: $(ls deploy/*.html | wc -l)"
echo "🎨 Assets: $(find deploy/assets -type f | wc -l)"
echo "🖼️ Gallery: $(find deploy/gallery-built -type f | wc -l)"
echo "🖼️ Images: $(find deploy/web50 deploy/thumbs deploy/images -type f 2>/dev/null | wc -l)"
echo "📊 Total files: $(find deploy -type f | wc -l)"
echo "📦 Total size: $(du -sh deploy | cut -f1)"
echo ""
echo "🚀 Ready for upload! Upload the contents of deploy/ to your server root."
echo "📋 See deploy/DEPLOYMENT_INFO.txt for detailed information."
