#!/bin/bash

echo "Checking and resizing images from art1021 to art1084 in web folder..."

# Create backup directory
mkdir -p web_backup
cp web/art102*.avif web/art103*.avif web/art104*.avif web/art105*.avif web/art106*.avif web/art107*.avif web/art108*.avif web_backup/ 2>/dev/null

# Process each image in the range art1021-art1084
for i in {1021..1084}; do
    file="web/art$i.avif"
    if [ -f "$file" ]; then
        filename=$(basename "$file")
        dimensions=$(identify -format "%wx%h" "$file")
        
        # Check if image needs resizing (if either dimension exceeds 2800)
        width=$(echo $dimensions | cut -dx -f1)
        height=$(echo $dimensions | cut -dx -f2)
        
        if [ "$width" -gt 2800 ] || [ "$height" -gt 2800 ]; then
            echo "Resizing $filename from $dimensions..."
            magick "$file" -resize "2800x2800>" "$file"
            new_dimensions=$(identify -format "%wx%h" "$file")
            echo "  -> Resized to $new_dimensions"
        else
            echo "Skipping $filename (already within limits: $dimensions)"
        fi
    fi
done

echo "Resizing complete!" 