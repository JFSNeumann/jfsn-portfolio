#!/bin/bash

echo "🔧 Fixing metadata.json file extensions..."

# Create backup
cp metadata.json metadata.json.backup

# Replace .jpg with .avif in metadata.json
echo "🔄 Updating file extensions from .jpg to .avif..."
sed -i '' 's/\.jpg"/\.avif"/g' metadata.json

# Count the changes
changes=$(grep -c '\.avif"' metadata.json)
total=$(grep -c '"file":' metadata.json)

echo "✅ Updated $changes out of $total file references"
echo "📁 Backup saved as metadata.json.backup"

echo ""
echo "🎯 Next steps:"
echo "1. Test your gallery to see if blur-to-sharp loading works"
echo "2. Consider creating blur thumbnails for the remaining 900+ artworks"
echo "3. Or disable progressive loading for artworks without blur versions"
