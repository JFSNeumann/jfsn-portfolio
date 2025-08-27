/**
 * Art Gallery Core Module
 * Handles main gallery functionality, data management, and core operations
 */

// Global state management
const GalleryState = {
    currentFilter: 'all',
    currentViewMode: 'grid',
    currentPage: 1,
    artworksPerPage: 12,
    displayedArtworks: [],
    artworkData: [],
    advancedFilters: {
        year: '',
        sortBy: 'title',
        order: 'asc'
    },
    isLoading: false,
    hasMoreArtworks: true,
    isInitialized: false
};

// Core gallery initialization
async function initializeGallery() {
    if (GalleryState.isInitialized) {
        console.log('Gallery core already initialized, skipping...');
        return;
    }
    
    console.log('=== Initializing Art Gallery ===');
    
    // Load artwork data (async)
    await loadArtworkData();
    
    // Initialize UI components
    initializeUI();
    
    // Set up event listeners
    setupEventListeners();
    
    // Populate filters after data is loaded
    console.log('=== About to populate filters ===');
    console.log('GalleryUI available:', typeof GalleryUI !== 'undefined');
    if (typeof GalleryUI !== 'undefined') {
        console.log('GalleryUI.populateFilters available:', typeof GalleryUI.populateFilters === 'function');
        if (GalleryUI.populateFilters) {
            console.log('Calling GalleryUI.populateFilters()...');
            GalleryUI.populateFilters();
        }
        if (GalleryUI.populateYearFilter) {
            GalleryUI.populateYearFilter();
        }
    } else {
        console.warn('GalleryUI not available for filter population');
    }
    
    // Initial gallery population
    populateGallery();
    
    // Apply random ordering if GalleryRandom is available
    if (typeof GalleryRandom !== 'undefined') {
        console.log('=== Applying random ordering to initial gallery ===');
        GalleryRandom.applyRandomOrderingToDisplayedArtworks();
        populateGallery(); // Re-populate with random order
    }
    
    GalleryState.isInitialized = true;
    console.log('=== Gallery Initialization Complete ===');
}

// Load artwork data from external source or generate sample data
async function loadArtworkData() {
    try {
        // Try to load actual metadata from JSON file with timeout
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout
        
        console.log('Attempting to load metadata.json...');
        const response = await fetch('metadata.json', { 
            signal: controller.signal,
            headers: {
                'Accept': 'application/json',
                'Cache-Control': 'no-cache' // Don't cache during development
            }
        });
        
        clearTimeout(timeoutId);
        
        if (response.ok) {
            const metadata = await response.json();
            console.log('Successfully loaded metadata.json with', metadata.length, 'artworks');
            
            // Debug: Check first few items
            console.log('First 3 metadata items:', metadata.slice(0, 3).map(item => ({
                file: item.file,
                category: item.category,
                title: item.title
            })));
            
            GalleryState.artworkData = processMetadata(metadata);
            console.log(`Processed ${GalleryState.artworkData.length} artworks from metadata.json`);
            
            // Debug: Check processed data
            console.log('First 3 processed artworks:', GalleryState.artworkData.slice(0, 3).map(item => ({
                src: item.src,
                category: item.category,
                title: item.title
            })));
        } else {
            console.warn('metadata.json response not ok:', response.status, response.statusText);
            // Fallback to generated data if metadata.json is not available
            GalleryState.artworkData = generateRealArtworkData();
            console.log(`Loaded ${GalleryState.artworkData.length} artworks (generated)`);
        }
    } catch (error) {
        if (error.name === 'AbortError') {
            console.warn('Metadata.json load timed out, using generated data');
        } else {
            console.warn('Failed to load metadata.json, using generated data:', error);
        }
        GalleryState.artworkData = generateRealArtworkData();
        console.log(`Loaded ${GalleryState.artworkData.length} artworks (generated)`);
    }
    
    // Apply random ordering to displayed artworks if GalleryRandom is available
    if (typeof GalleryRandom !== 'undefined' && GalleryRandom.getRandomOrderedArtworks) {
        console.log('=== Applying random ordering during data load ===');
        GalleryState.displayedArtworks = GalleryRandom.getRandomOrderedArtworks();
    } else {
        GalleryState.displayedArtworks = [...GalleryState.artworkData];
    }
}

// Process metadata from JSON file
function processMetadata(metadata) {
    // Load favorites from localStorage
    const favorites = JSON.parse(localStorage.getItem('galleryFavorites') || '[]');
    
    return metadata.map((item, index) => {
        const artworkNumber = item.file.replace('.jpg', '');
        // Use the new web and thumbs folders with AVIF format
        const webSrc = `web/art${artworkNumber}.avif`;
        const thumbSrc = `thumbs/art${artworkNumber}.avif`;
        const thumbBlurSrc = `thumbs/art${artworkNumber}.avif`;
        
        // Check if this artwork is in favorites
        const isFavorite = favorites.includes(artworkNumber);
        
        return {
            id: index + 1,
            title: item.title || `Artwork ${artworkNumber}`,
            year: item.year || '2020',
            category: item.category || 'Misc',
            src: webSrc,
            thumbSrc: thumbSrc,
            thumbBlurSrc: thumbBlurSrc,
            description: item.description || '',
            extended_description: item.extended_description || item.description || '',
            keywords: item.keywords || [],
            isFavorite: isFavorite
        };
    });
}

// Generate real artwork data based on actual files
function generateRealArtworkData() {
    const categories = ['Misc', 'Guernica', 'Mr. Snowmann', 'Torsos & Faces', '2000s', 'Art School', 'Collaboration', 'Framed', 'Galleries'];
    const years = ['2020', '2021', '2022', '2023', '2024'];
    
    const artworkData = [];
    
    // Generate artwork data for files 0001 to 0200 (matching actual files)
    for (let i = 1; i <= 200; i++) {
        const artworkNumber = i.toString().padStart(4, '0');
        const webSrc = `web/art${artworkNumber}.avif`;
        const thumbSrc = `thumbs/art${artworkNumber}.avif`;
        const thumbBlurSrc = `thumbs/art${artworkNumber}.avif`;
        
        // Better category distribution to match actual metadata
        let category;
        if (i <= 25) {
            category = 'Misc';
        } else if (i <= 50) {
            category = 'Guernica';
        } else if (i <= 65) {
            category = 'Mr. Snowmann';
        } else if (i <= 85) {
            category = 'Torsos & Faces';
        } else if (i <= 105) {
            category = '2000s';
        } else if (i <= 125) {
            category = 'Art School';
        } else if (i <= 145) {
            category = 'Collaboration';
        } else if (i <= 165) {
            category = 'Framed';
        } else if (i <= 185) {
            category = 'Galleries';
        } else {
            category = 'Misc';
        }
        
        artworkData.push({
            id: i,
            title: `Artwork ${artworkNumber}`,
            year: years[Math.floor(Math.random() * years.length)],
            category: category,
            src: webSrc,
            thumbSrc: thumbSrc,
            thumbBlurSrc: thumbBlurSrc,
            isFavorite: Math.random() > 0.9, // 10% chance of being favorite
            description: ''
        });
    }
    
    return artworkData;
}

// Initialize UI components
function initializeUI() {
    // Initialize year filter
    if (typeof GalleryUI !== 'undefined' && GalleryUI.populateYearFilter) {
        GalleryUI.populateYearFilter();
    }
    
    // Initialize view mode
    if (typeof GalleryUI !== 'undefined' && GalleryUI.setViewMode) {
        GalleryUI.setViewMode('grid');
    }
    
    // Initialize advanced filters
    if (typeof GalleryUI !== 'undefined' && GalleryUI.updateAdvancedFiltersUI) {
        GalleryUI.updateAdvancedFiltersUI();
    }
}

// Set up event listeners
function setupEventListeners() {
    console.log('=== Setting up event listeners ===');
    
    // Filter button clicks
    document.addEventListener('click', (e) => {
        console.log('Click detected on:', e.target);
        console.log('Target classList:', e.target.classList);
        console.log('Target matches .filter-btn:', e.target.matches('.filter-btn'));
        
        if (e.target.matches('.filter-btn')) {
            const filter = e.target.getAttribute('data-filter');
            console.log('Filter button clicked, data-filter:', filter);
            filterGallery(filter);
        }
    });
    
    console.log('Event listener setup complete');
    
    // Test if filter buttons exist
    const filterButtons = document.querySelectorAll('.filter-btn');
    console.log('Found filter buttons:', filterButtons.length);
    filterButtons.forEach((btn, index) => {
        console.log(`Filter button ${index}:`, btn.textContent, 'data-filter:', btn.getAttribute('data-filter'));
    });
    
    // Advanced filter changes
    document.addEventListener('change', (e) => {
        if (e.target.matches('#year-filter, #sort-filter, #order-filter')) {
            if (typeof GalleryUI !== 'undefined' && GalleryUI.applyAdvancedFilters) {
                GalleryUI.applyAdvancedFilters();
            }
        }
    });
    
    // Infinite scroll
    if (typeof GalleryPerformance !== 'undefined' && GalleryPerformance.setupInfiniteScroll) {
        GalleryPerformance.setupInfiniteScroll();
    }
    
    // Keyboard navigation
    if (typeof GalleryModals !== 'undefined' && GalleryModals.setupKeyboardNavigation) {
        GalleryModals.setupKeyboardNavigation();
    }
}

// Filter gallery by category
function filterGallery(category) {
    console.log(`=== Filtering gallery by: ${category} ===`);
    console.log('GalleryState.artworkData length:', GalleryState.artworkData ? GalleryState.artworkData.length : 'undefined');
    
    GalleryState.currentFilter = category;
    GalleryState.currentPage = 1;
    
    // Update button states
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    const activeBtn = document.querySelector(`[data-filter="${category}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
        console.log('Set active button for:', category);
    } else {
        console.warn('Active button not found for:', category);
    }
    
    // Apply filters and search
    filterAndSearch();
}

// Enhanced filter and search
function filterAndSearch() {
    console.log('=== filterAndSearch called ===');
    console.log('Current filter:', GalleryState.currentFilter);
    console.log('Total artworks before filter:', GalleryState.artworkData.length);
    
    let filteredData = [...GalleryState.artworkData];
    
    // Apply category filter
    if (GalleryState.currentFilter === 'favorites') {
        filteredData = filteredData.filter(artwork => artwork.isFavorite);
        console.log('Filtered for favorites:', filteredData.length);
    } else if (GalleryState.currentFilter !== 'all') {
        // Debug: Log some sample categories to see what we're working with
        console.log('Sample artwork categories:', filteredData.slice(0, 5).map(a => a.category));
        console.log('Looking for category:', GalleryState.currentFilter);
        console.log('Exact filter value:', JSON.stringify(GalleryState.currentFilter));
        
        // Check for exact matches and case sensitivity
        const exactMatches = filteredData.filter(artwork => artwork.category === GalleryState.currentFilter);
        console.log(`Exact matches for "${GalleryState.currentFilter}":`, exactMatches.length);
        
        // Check for case-insensitive matches
        const caseInsensitiveMatches = filteredData.filter(artwork => 
            artwork.category.toLowerCase() === GalleryState.currentFilter.toLowerCase()
        );
        console.log(`Case-insensitive matches for "${GalleryState.currentFilter}":`, caseInsensitiveMatches.length);
        
        filteredData = exactMatches;
        console.log(`Filtered for category "${GalleryState.currentFilter}":`, filteredData.length);
        
        // Debug: Show what we found
        if (filteredData.length > 0) {
            console.log('First few filtered artworks:', filteredData.slice(0, 3).map(a => ({title: a.title, category: a.category, src: a.src})));
        } else {
            console.log('No artworks found for this category');
        }
    } else {
        console.log('No category filter applied (showing all)');
    }
    
    // Apply year filter
    if (GalleryState.advancedFilters.year) {
        filteredData = filteredData.filter(artwork => artwork.year === GalleryState.advancedFilters.year);
    }
    
    // Apply sorting
    filteredData.sort((a, b) => {
        let aValue, bValue;
        
        switch (GalleryState.advancedFilters.sortBy) {
            case 'title':
                aValue = a.title.toLowerCase();
                bValue = b.title.toLowerCase();
                break;
            case 'year':
                aValue = parseInt(a.year) || 0;
                bValue = parseInt(b.year) || 0;
                break;
            case 'category':
                aValue = a.category.toLowerCase();
                bValue = b.category.toLowerCase();
                break;
            case 'favorites':
                aValue = a.isFavorite ? 1 : 0;
                bValue = b.isFavorite ? 1 : 0;
                break;
            default:
                aValue = a.title.toLowerCase();
                bValue = b.title.toLowerCase();
        }
        
        if (GalleryState.advancedFilters.order === 'desc') {
            return aValue < bValue ? 1 : -1;
        } else {
            return aValue > bValue ? 1 : -1;
        }
    });
    
    GalleryState.displayedArtworks = filteredData;
    
    // CRITICAL FIX: Always reset to page 1 when filters change
    GalleryState.currentPage = 1;
    
    // Check if there are more artworks to load after filtering
    const totalFilteredArtworks = filteredData.length;
    const artworksPerPage = GalleryState.artworksPerPage;
    const hasMoreAfterFilter = totalFilteredArtworks > artworksPerPage;
    
    console.log(`Filter applied: ${totalFilteredArtworks} total artworks, ${artworksPerPage} per page, has more: ${hasMoreAfterFilter}`);
    console.log(`Reset to page 1, will load first ${artworksPerPage} artworks`);
    
    // Reset infinite scroll state when filters change
    if (typeof GalleryPerformance !== 'undefined' && GalleryPerformance.resetInfiniteScrollState) {
        GalleryPerformance.resetInfiniteScrollState();
        
        // Update the infinite scroll state based on filtered results
        if (GalleryPerformance.hasMoreArtworks !== hasMoreAfterFilter) {
            GalleryPerformance.hasMoreArtworks = hasMoreAfterFilter;
            console.log(`Updated infinite scroll hasMoreArtworks to: ${hasMoreAfterFilter}`);
        }
        
        // Clean up any existing sentinel to prevent inappropriate messages
        if (typeof GalleryPerformance.cleanupSentinel === 'function') {
            GalleryPerformance.cleanupSentinel();
        }
    }
    
    // Update UI
    if (typeof GalleryUI !== 'undefined') {
        GalleryUI.updateFilterResultsInfo();
        GalleryUI.updateActiveFilters();
        GalleryUI.updateBreadcrumb();
        // Only scroll to gallery if user explicitly filtered (not on initial load)
        if (GalleryState.currentFilter !== 'all' || GalleryState.advancedFilters.year || GalleryState.advancedFilters.sortBy !== 'title') {
            GalleryUI.scrollToGallery();
        }
    }
    populateGallery();
}

// Populate gallery with current artworks
function populateGallery() {
    console.log('=== populateGallery called ===');
    console.log('GalleryState.displayedArtworks.length:', GalleryState.displayedArtworks.length);
    console.log('GalleryState.currentPage:', GalleryState.currentPage);
    console.log('GalleryState.artworksPerPage:', GalleryState.artworksPerPage);
    
    const galleryGrid = document.getElementById('gallery-grid');
    const noResults = document.getElementById('no-results');
    
    // Check if gallery grid exists
    if (!galleryGrid) {
        console.warn('Gallery grid element not found');
        return;
    }
    
    if (GalleryState.displayedArtworks.length === 0) {
        galleryGrid.style.display = 'none';
        if (noResults) noResults.style.display = 'block';
        return;
    }
    
    galleryGrid.style.display = 'flex';
    if (noResults) noResults.style.display = 'none';
    
    // Ensure gallery container is visible
    const galleryContainer = document.querySelector('.gallery-container');
    if (galleryContainer) {
        galleryContainer.style.display = 'block';
        console.log('Gallery container display style:', galleryContainer.style.display);
    }
    
    // Get current page items
    const startIndex = (GalleryState.currentPage - 1) * GalleryState.artworksPerPage;
    const endIndex = startIndex + GalleryState.artworksPerPage;
    const currentArtworks = GalleryState.displayedArtworks.slice(startIndex, endIndex);
    
    // Generate gallery HTML
    const galleryHTML = currentArtworks.map((artwork, index) => {
        return generateArtworkCard(artwork, startIndex + index);
    }).join('');
    
    console.log(`Generated ${currentArtworks.length} artwork cards`);
    console.log('Gallery HTML preview:', galleryHTML.substring(0, 500) + '...');
    
    galleryGrid.innerHTML = galleryHTML;
    
    // Initialize infinite scroll if there are more artworks
    if (GalleryState.displayedArtworks.length > GalleryState.artworksPerPage) {
        if (typeof GalleryPerformance !== 'undefined' && GalleryPerformance.initInfiniteScroll) {
            try {
                // Reset infinite scroll state
                GalleryPerformance.resetInfiniteScrollState();
                
                // Ensure infinite scroll state is properly synchronized
                const totalArtworks = GalleryState.displayedArtworks.length;
                const currentLoaded = GalleryState.currentPage * GalleryState.artworksPerPage;
                const hasMore = currentLoaded < totalArtworks;
                
                console.log(`Infinite scroll sync: ${totalArtworks} total, ${currentLoaded} loaded, has more: ${hasMore}`);
                
                // Update infinite scroll state
                if (GalleryPerformance.hasMoreArtworks !== hasMore) {
                    GalleryPerformance.hasMoreArtworks = hasMore;
                    console.log(`Updated infinite scroll hasMoreArtworks to: ${hasMore}`);
                }
                
                // Delay infinite scroll initialization to ensure gallery is fully rendered
                setTimeout(() => {
                    GalleryPerformance.initInfiniteScroll();
                }, 200);
            } catch (error) {
                console.warn('Failed to initialize infinite scroll:', error);
            }
        }
    } else {
        console.log('No infinite scroll needed - all artworks fit on first page');
    }
    
    // Initialize progressive image loading
    setTimeout(() => {
        if (typeof GalleryPerformance !== 'undefined' && GalleryPerformance.initProgressiveImageLoading) {
            GalleryPerformance.initProgressiveImageLoading();
        }
    }, 100);
    
    // Ensure search results info is updated after gallery is populated
    setTimeout(() => {
        if (typeof GalleryUI !== 'undefined' && GalleryUI.updateFilterResultsInfo) {
            GalleryUI.updateFilterResultsInfo();
        }
    }, 200);
    
    // Add orientation icons to new cards
    setTimeout(() => {
        if (typeof GalleryUI !== 'undefined' && GalleryUI.addOrientationIcons) {
            GalleryUI.addOrientationIcons();
        }
    }, 200);
    
    // Reapply heart button styles after gallery population
    setTimeout(() => {
        if (typeof window.applyHeartStyles === 'function') {
            window.applyHeartStyles();
        }
    }, 300);
    
    console.log('=== populateGallery completed ===');
}

// Array of creative, artistic phrases for dynamic text
const dynamicTexts = [
    "Shadows dance in silent rhythm",
    "Colors whisper ancient secrets",
    "Lines converge in hidden stories",
    "Texture speaks of forgotten dreams",
    "Light bends around unseen corners",
    "Form emerges from chaos",
    "Space holds infinite possibilities",
    "Time flows through static moments",
    "Energy pulses beneath the surface",
    "Harmony finds discord beautiful",
    "Silence echoes in vibrant hues",
    "Movement frozen in stillness",
    "Reality bends to imagination",
    "Beauty hides in imperfection",
    "Truth lies in abstraction",
    "Emotion flows through geometry",
    "Spirit captured in pigment",
    "Memory painted in light",
    "Dreams manifest in color",
    "Soul reflected in shadow",
    "Wisdom written in texture",
    "Magic woven in composition",
    "Life breathed into canvas",
    "Mystery solved in detail",
    "Grace found in asymmetry",
    "Power contained in restraint",
    "Freedom expressed in structure",
    "Passion cooled in reflection",
    "Chaos ordered by vision",
    "Simplicity reveals complexity"
];

// Generate individual artwork card HTML
function generateArtworkCard(artwork, index) {
    // Debug: Log the artwork data
    console.log('Generating card for artwork:', {
        title: artwork.title,
        category: artwork.category,
        src: artwork.src,
        thumbSrc: artwork.thumbSrc
    });
    
    // Use thumbs folder for gallery cards (400px optimized images)
    // Use the thumbSrc that's already set in the artwork data
            const thumbSrc = artwork.thumbSrc || `thumbs/art${artwork.id.toString().padStart(4, '0')}.avif`;
    const jpgSrc = artwork.src; // Full resolution for modal
    const webpSrc = artwork.src.replace('.jpg', '.webp');
    
    // Get dynamic text based on image index (cycles through the array)
    const dynamicText = dynamicTexts[index % dynamicTexts.length];
    
    const favoriteClass = artwork.isFavorite ? 'active' : '';
    
    return `
        <div class="col-lg-4 col-md-6 col-sm-12 bootstrap-grid-item" style="margin-bottom: 1rem; display: block;">
            <div class="card gallery-item h-100 shadow-sm ${GalleryState.currentViewMode === 'list' ? 'list-item' : ''}" 
                 style="height: auto; min-height: 300px; display: flex; flex-direction: column;"
                 onclick="openModal('${jpgSrc}', '${artwork.title}', '${artwork.year}', '${artwork.category}')"
                 tabindex="0"
                 role="button"
                 aria-label="View ${artwork.title}"
                 onkeypress="if(event.key==='Enter') openModal('${jpgSrc}', '${artwork.title}', '${artwork.year}', '${artwork.category}')"
                 data-index="${index}">
                
                <button class="favorite-btn ${favoriteClass}" 
                        onclick="event.stopPropagation(); toggleFavorite(${JSON.stringify(artwork).replace(/"/g, '&quot;')})" 
                        aria-label="${artwork.isFavorite ? 'Remove from favorites' : 'Add to favorites'}">
                    <i class="fas fa-heart"></i>
                </button>
                
                <picture style="width: 100%; aspect-ratio: 1; height: auto; display: block;">
                    <img src="${thumbSrc}" alt="${artwork.title}" class="card-img-top gallery-image" 
                         style="width: 100% !important; aspect-ratio: 1 !important; height: auto !important; object-fit: cover !important; display: block;"
                         loading="lazy" data-src="${jpgSrc}"
                         onload="this.classList.add('loaded'); this.parentElement.parentElement.classList.add('loaded');"
                         onerror="handleImageError(this, 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmMGYwIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIG5vdCBhdmFpbGFibGU8L3RleHQ+PC9zdmc+')">
                </picture>
                
                <div class="gallery-overlay">
                    <div class="overlay-actions">
                        <button class="overlay-btn" style="--btn-index: 0;" onclick="event.stopPropagation(); openQuickView('${jpgSrc}', '${artwork.title}', '${artwork.year}', '${artwork.category}')" aria-label="Quick view">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="overlay-btn" style="--btn-index: 1;" onclick="event.stopPropagation(); openModal('${jpgSrc}', '${artwork.title}', '${artwork.year}', '${artwork.category}')" aria-label="Full view">
                            <i class="fas fa-expand"></i>
                        </button>
                        <button class="overlay-btn" style="--btn-index: 2;" onclick="event.stopPropagation(); openDetailsPanel(${JSON.stringify(artwork).replace(/"/g, '&quot;')})" aria-label="View details">
                            <i class="fas fa-info"></i>
                        </button>
                        <button class="overlay-btn" style="--btn-index: 3;" onclick="event.stopPropagation(); shareArtwork()" aria-label="Share artwork">
                            <i class="fas fa-share"></i>
                        </button>
                        <button class="overlay-btn" style="--btn-index: 4;" onclick="event.stopPropagation(); openVRPreview()" aria-label="VR Preview">
                            <i class="fas fa-vr-cardboard"></i>
                        </button>
                        <button class="overlay-btn" style="--btn-index: 5;" onclick="event.stopPropagation(); openSocialPanel()" aria-label="Community">
                            <i class="fas fa-users"></i>
                        </button>
                    </div>
                </div>
                
                <div class="card-body">
                    <div class="artwork-info-line">
                        <span class="artwork-number">${artwork.title}</span>
                        <div class="artwork-meta">
                            <div class="orientation-icon" data-orientation="loading">
                                <i class="fas fa-spinner fa-spin"></i>
                            </div>
                            <span class="badge bg-primary">${artwork.category}</span>
                        </div>
                    </div>
                    <div class="dynamic-text-container">
                        <small class="dynamic-text">${dynamicText}</small>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Global error handling for image loading
window.handleImageError = function(img, fallbackSrc) {
    console.warn(`Image failed to load: ${img.src}, using fallback`);
    img.src = fallbackSrc || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmMGYwIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIG5vdCBhdmFpbGFibGU8L3RleHQ+PC9zdmc+';
    img.classList.add('image-error');
};

// Export functions for use in other modules
window.GalleryCore = {
    initializeGallery,
    filterGallery,
    filterAndSearch,
    populateGallery,
    generateArtworkCard,
    GalleryState
}; 