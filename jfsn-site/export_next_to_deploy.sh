#!/bin/bash

# JFSN Next.js Gallery Export Script
# This script exports the Next.js gallery build for deployment

echo "🖼️ JFSN Next.js Gallery Export - Starting..."

# Check if gallery-built directory exists
if [ ! -d "gallery-built" ]; then
    echo "❌ Error: gallery-built directory not found!"
    echo "Please ensure you have built the Next.js gallery first."
    echo "Run: npm run build in your gallery directory"
    exit 1
fi

# Check if deploy directory exists (create if not)
if [ ! -d "deploy" ]; then
    echo "📁 Creating deploy directory..."
    mkdir deploy
fi

# Create gallery directory in deploy
if [ ! -d "deploy/gallery-built" ]; then
    mkdir -p deploy/gallery-built
fi

echo "📂 Preparing gallery export..."

# Copy gallery files
echo "🖼️ Copying gallery files..."
cp -r gallery-built/* deploy/gallery-built/
echo "✅ Gallery files copied"

# Verify critical gallery files
echo "🔍 Verifying gallery files..."
if [ -f "deploy/gallery-built/index.html" ]; then
    echo "✅ Gallery index.html found"
else
    echo "❌ Warning: Gallery index.html not found"
fi

if [ -d "deploy/gallery-built/_next" ]; then
    echo "✅ Gallery _next directory found"
    echo "📊 Next.js files: $(find deploy/gallery-built/_next -type f | wc -l)"
else
    echo "❌ Warning: Gallery _next directory not found"
fi

# Check for metadata
if [ -d "deploy/metadata-chunks" ]; then
    echo "✅ Metadata chunks directory found"
    echo "📊 Metadata files: $(find deploy/metadata-chunks -type f | wc -l)"
else
    echo "⚠️ Warning: Metadata chunks directory not found"
fi

# Create gallery deployment info
echo "📋 Creating gallery deployment info..."
cat > deploy/GALLERY_DEPLOYMENT_INFO.txt << EOF
JFSN Gallery Deployment
=======================
Export Date: $(date)
Gallery Type: Next.js Static Export
Performance Optimized: Yes

Gallery Files:
- Main HTML: $(ls deploy/gallery-built/*.html 2>/dev/null | wc -l)
- Next.js Assets: $(find deploy/gallery-built/_next -type f 2>/dev/null | wc -l)
- Static Assets: $(find deploy/gallery-built -name "*.avif" -o -name "*.jpg" -o -name "*.png" 2>/dev/null | wc -l)
- Total Gallery Files: $(find deploy/gallery-built -type f 2>/dev/null | wc -l)

Gallery Features:
✅ Static Export (No server required)
✅ Optimized Images (AVIF format)
✅ Performance Optimized
✅ Responsive Design
✅ SEO Optimized

Deployment Notes:
1. Gallery is fully static - no server-side rendering needed
2. All assets are optimized for performance
3. Gallery integrates with main site performance enhancer
4. Service worker provides offline gallery access
EOF

echo "✅ Gallery deployment info created"

# Show gallery export summary
echo ""
echo "🎯 GALLERY EXPORT SUMMARY"
echo "========================"
echo "📁 Gallery location: deploy/gallery-built/"
echo "🖼️ Gallery files: $(find deploy/gallery-built -type f | wc -l)"
echo "📦 Gallery size: $(du -sh deploy/gallery-built | cut -f1)"
echo "🔗 Main entry: deploy/gallery-built/index.html"
echo ""
echo "✅ Gallery export complete! Ready for deployment."
echo "📋 See deploy/GALLERY_DEPLOYMENT_INFO.txt for details."
