# 🧹 WEBSITE CLEANUP PLAN

## IMMEDIATE ACTIONS

### 1. Remove System Files
```bash
# Remove macOS system files
find . -name ".DS_Store" -delete
find . -name "Thumbs.db" -delete
find . -name "*.tmp" -delete
```

### 2. Consolidate Image Directories
```bash
# Create new organized structure
mkdir -p assets/images/{hero,portfolio,about,services}
mkdir -p artwork/{full,thumbs,web50}
mkdir -p legacy
mkdir -p scripts
```

### 3. Move Files to Appropriate Locations

#### Move Legacy HTML Files:
```bash
# Move old HTML files to legacy directory
mv about.html legacy/
mv art.html legacy/
mv ai.html legacy/
mv portfolio.html legacy/
mv design.html legacy/
mv contact.html legacy/
mv studies.html legacy/
mv websites.html legacy/
mv index.html legacy/
```

#### Consolidate Images (EXCLUDING images/ folder):
```bash
# Move images to organized structure (keeping images/ folder untouched)
mv assets/img/* assets/images/
mv web/* artwork/full/
mv thumbs/* artwork/thumbs/
mv web50/* artwork/web50/
```

#### Organize Assets:
```bash
# Keep only essential assets
mv assets/css/* assets/styles/
mv assets/js/* assets/scripts/
mv assets/videos/* assets/media/
```

### 4. Clean Up Duplicate Files

#### Remove Duplicate Images:
- Check for duplicate images across `assets/img/`, `web/`, `thumbs/`
- Keep highest quality version
- Remove duplicates

#### Consolidate Metadata:
- Keep `metadata-chunks/` (used by Next.js app)
- Move `metadata.json` and `metadata-minimal.json` to `metadata/` directory

### 5. Organize Scripts
```bash
# Move utility scripts
mv resize_images.sh scripts/
mv resize_web_images.sh scripts/
```

## FINAL STRUCTURE

```
Website/
├── jfsn-art-gallery/          # Next.js app (MAIN)
├── legacy/                    # Old HTML files
├── assets/                    # Consolidated assets
│   ├── images/
│   ├── styles/
│   ├── scripts/
│   └── media/
├── artwork/                   # Artwork images
│   ├── full/
│   ├── thumbs/
│   └── web50/
├── metadata/                  # Metadata files
├── scripts/                   # Utility scripts
├── old/                       # PRESERVED - untouched
├── images/                    # PRESERVED - untouched
└── README.md
```

## PRESERVED FOLDERS

- ✅ **`old/`** - Left untouched as requested
- ✅ **`images/`** - Left untouched as requested
- ✅ **`jfsn-art-gallery/`** - Next.js app (main focus)

## BENEFITS

1. **Cleaner Structure** - Easy to navigate
2. **Reduced Duplication** - Smaller file size
3. **Better Organization** - Logical grouping
4. **Easier Maintenance** - Clear separation of concerns
5. **Faster Loading** - Optimized asset structure
6. **Preserved History** - Important folders kept intact
