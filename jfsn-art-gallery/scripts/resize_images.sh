#!/bin/bash

echo "Checking and resizing images in web50 folder..."

# Create backup directory
mkdir -p web50_backup
cp web50/*.avif web50_backup/

# Process each image
for file in web50/*.avif; do
    filename=$(basename "$file")
    dimensions=$(identify -format "%wx%h" "$file")
    
    # Check if image needs resizing (if either dimension exceeds 2800)
    width=$(echo $dimensions | cut -dx -f1)
    height=$(echo $dimensions | cut -dx -f2)
    
    if [ "$width" -gt 2800 ] || [ "$height" -gt 2800 ]; then
        echo "Resizing $filename from $dimensions..."
        convert "$file" -resize "2800x2800>" "$file"
        new_dimensions=$(identify -format "%wx%h" "$file")
        echo "  -> Resized to $new_dimensions"
    else
        echo "Skipping $filename (already within limits: $dimensions)"
    fi
done

echo "Resizing complete!" 