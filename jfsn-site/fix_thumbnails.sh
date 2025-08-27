#!/bin/bash

echo "🔧 Fixing thumbnail inconsistencies..."

# Create a backup of the original thumbs-blur folder
echo "📁 Creating backup..."
cp -r thumbs-blur thumbs-blur-backup

# Create new thumbs-blur-avif directory
echo "📁 Creating new thumbs-blur-avif directory..."
mkdir -p thumbs-blur-avif

# Convert and rename files
echo "🔄 Converting and renaming files..."
for i in {1..163}; do
    # Format the number with leading zeros (001 -> 0001)
    padded_num=$(printf "%04d" $i)
    
    # Source file (old format)
    old_file="thumbs-blur/art${i}.jpg"
    
    # New file (new format)
    new_file="thumbs-blur-avif/art${padded_num}.avif"
    
    if [ -f "$old_file" ]; then
        # Convert JPG to AVIF using ImageMagick or similar
        # For now, we'll just copy and rename, then you can convert to AVIF later
        cp "$old_file" "$new_file"
        echo "✅ Processed: $old_file -> $new_file"
    else
        echo "⚠️  Missing: $old_file"
    fi
done

echo "🎉 Thumbnail conversion complete!"
echo "📁 New directory: thumbs-blur-avif/"
echo "📁 Backup: thumbs-blur-backup/"
echo ""
echo "Next steps:"
echo "1. Convert the copied files to AVIF format"
echo "2. Replace thumbs-blur/ with thumbs-blur-avif/"
echo "3. Update metadata.json to use .avif extensions"
