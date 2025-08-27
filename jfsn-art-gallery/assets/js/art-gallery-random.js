/**
 * Art Gallery Random Ordering Module
 * Handles random display of artworks with featured categories at the top
 */

const GalleryRandom = {
    // Featured categories that should appear at the top
    featuredCategories: ['new', 'galleries', 'torsos & faces', 'work in progress'],
    
    // Number of featured items to show from each category
    featuredItemsPerCategory: 2,
    
    // Initialize random ordering
    initialize() {

        this.setupRandomOrdering();
    },
    
    // Setup random ordering for gallery
    setupRandomOrdering() {
        // Wait for GalleryState to be available and then override the populateGallery function
        const checkAndSetup = () => {
            if (typeof GalleryState !== 'undefined' && typeof populateGallery === 'function') {
    
                
                // Store the original populateGallery function
                const originalPopulateGallery = populateGallery;
                
                // Override the populateGallery function
                window.populateGallery = () => {
    
                    this.populateGalleryWithRandomOrder();
                };
                
                // Also override the displayedArtworks to use random ordering
                this.applyRandomOrderingToDisplayedArtworks();
                

            } else {
                setTimeout(checkAndSetup, 100);
            }
        };
        
        checkAndSetup();
    },
    
    // Apply random ordering to the displayed artworks
    applyRandomOrderingToDisplayedArtworks() {
        if (GalleryState && GalleryState.artworkData && GalleryState.artworkData.length > 0) {
            console.log('GalleryRandom: Applying random ordering, current filter:', GalleryState.currentFilter);
            console.log('GalleryRandom: Current displayedArtworks length:', GalleryState.displayedArtworks.length);
            
            // Only apply random ordering if no filter is active
            if (GalleryState.currentFilter === 'all') {
                console.log('GalleryRandom: No filter active, applying full random ordering');
                GalleryState.displayedArtworks = this.getRandomOrderedArtworks();
            } else {
                // If a filter is active, just shuffle the already filtered artworks
                console.log('GalleryRandom: Filter active, shuffling filtered artworks only');
                GalleryState.displayedArtworks = this.shuffleArray([...GalleryState.displayedArtworks]);
            }
            
            console.log('GalleryRandom: After random ordering, displayedArtworks length:', GalleryState.displayedArtworks.length);
        }
    },
    
    // Enhanced populateGallery with random ordering
    populateGalleryWithRandomOrder() {
        console.log('GalleryRandom: populateGalleryWithRandomOrder called');
        console.log('GalleryRandom: Current filter:', GalleryState.currentFilter);
        console.log('GalleryRandom: Displayed artworks length:', GalleryState.displayedArtworks.length);
        
        // Apply random ordering if not already done, but respect current filter
        this.applyRandomOrderingToDisplayedArtworks();
        
        const galleryGrid = document.getElementById('gallery-grid');
        const noResults = document.getElementById('no-results');
        
        if (!galleryGrid) {
            console.warn('GalleryRandom: Gallery grid not found');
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
        }
        
        // Get current page items
        const startIndex = (GalleryState.currentPage - 1) * GalleryState.artworksPerPage;
        const endIndex = startIndex + GalleryState.artworksPerPage;
        const currentArtworks = GalleryState.displayedArtworks.slice(startIndex, endIndex);
        
        // Generate gallery HTML using the original generateArtworkCard function
        const galleryHTML = currentArtworks.map((artwork, index) => {
            return this.generateArtworkCard(artwork, startIndex + index);
        }).join('');
        

        
        galleryGrid.innerHTML = galleryHTML;
        
        // Initialize infinite scroll if needed
        this.initializeInfiniteScroll();
        
        // Initialize progressive image loading
        setTimeout(() => {
            if (typeof GalleryPerformance !== 'undefined' && GalleryPerformance.initProgressiveImageLoading) {
                GalleryPerformance.initProgressiveImageLoading();
            }
        }, 100);
        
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
        

        

    },
    
    // Get artworks in random order with featured categories at top
    getRandomOrderedArtworks() {
        if (!GalleryState || !GalleryState.artworkData) {
            return [];
        }
        
        const allArtworks = [...GalleryState.artworkData];
        
        // Separate featured and non-featured artworks
        const featuredArtworks = [];
        const nonFeaturedArtworks = [];
        
        allArtworks.forEach(artwork => {
            const category = artwork.category.toLowerCase();
            if (this.featuredCategories.some(featured => 
                category.includes(featured.toLowerCase()))) {
                featuredArtworks.push(artwork);
            } else {
                nonFeaturedArtworks.push(artwork);
            }
        });
        

        
        // Get random featured items (2 from each category)
        const selectedFeatured = this.getRandomFeaturedItems(featuredArtworks);
        
        // Shuffle non-featured items
        const shuffledNonFeatured = this.shuffleArray(nonFeaturedArtworks);
        
        // Combine: featured first, then random non-featured
        const finalOrder = [...selectedFeatured, ...shuffledNonFeatured];
        
        console.log(`GalleryRandom: Final order - ${selectedFeatured.length} featured + ${shuffledNonFeatured.length} random = ${finalOrder.length} total`);
        
        return finalOrder;
    },
    
    // Get random featured items (2 from each category)
    getRandomFeaturedItems(featuredArtworks) {
        const selectedFeatured = [];
        
        this.featuredCategories.forEach(category => {
            const categoryArtworks = featuredArtworks.filter(artwork => 
                artwork.category.toLowerCase().includes(category.toLowerCase())
            );
            
            if (categoryArtworks.length > 0) {
                // Shuffle and take up to 2 items from this category
                const shuffled = this.shuffleArray(categoryArtworks);
                const selected = shuffled.slice(0, this.featuredItemsPerCategory);
                selectedFeatured.push(...selected);
                
                console.log(`GalleryRandom: Selected ${selected.length} items from category: ${category}`);
            } else {
                console.log(`GalleryRandom: No items found for category: ${category}`);
            }
        });
        
        // Shuffle the featured items themselves for variety
        return this.shuffleArray(selectedFeatured);
    },
    
    // Fisher-Yates shuffle algorithm
    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    },
    
    // Generate artwork card HTML (enhanced version)
    generateArtworkCard(artwork, index) {
        const thumbSrc = artwork.thumbSrc || `thumbs/art${artwork.id.toString().padStart(4, '0')}.avif`;
        const thumbBlurSrc = artwork.thumbBlurSrc || `thumbs/art${artwork.id.toString().padStart(4, '0')}.avif`;
        const fullSrc = artwork.src || `web/art${artwork.id.toString().padStart(4, '0')}.avif`;
        
        // Determine if this is a featured item
        const isFeatured = this.featuredCategories.some(category => 
            artwork.category.toLowerCase().includes(category.toLowerCase())
        );
        
        const featuredClass = isFeatured ? 'featured-artwork' : '';
        const featuredBadge = isFeatured ? `<span class="featured-badge">Featured</span>` : '';
        
        return `
            <div class="col-lg-4 col-md-6 col-sm-12 bootstrap-grid-item" style="margin-bottom: 1rem; display: block;">
                <div class="gallery-item ${featuredClass}" 
                     data-artwork-id="${artwork.id}" 
                     data-category="${artwork.category.toLowerCase()}"
                     data-year="${artwork.year}"
                     tabindex="0"
                     role="button"
                     aria-label="View ${artwork.title}"
                     onclick="openModal('${fullSrc}', '${artwork.title}', '${artwork.year}', '${artwork.category}')"
                     onkeypress="if(event.key==='Enter') openModal('${fullSrc}', '${artwork.title}', '${artwork.year}', '${artwork.category}')"
                     data-index="${index}">
                    
                    ${featuredBadge}
                    
                    <button class="favorite-btn ${artwork.isFavorite ? 'active' : ''}" 
                            onclick="event.stopPropagation(); toggleFavorite(${JSON.stringify(artwork).replace(/"/g, '&quot;')})" 
                            aria-label="${artwork.isFavorite ? 'Remove from favorites' : 'Add to favorites'}">
                        <i class="fas fa-heart"></i>
                    </button>
                    
                    <div class="card h-100 shadow-sm" style="height: auto; min-height: 300px; display: flex; flex-direction: column;">
                        <div class="card-img-top-container">
                            <img src="${thumbSrc}" 
                                 alt="${artwork.title}" 
                                 class="card-img-top gallery-image lazy"
                                 data-src="${thumbSrc}"
                                 data-full-src="${fullSrc}"
                                 loading="lazy"
                                 style="width: 100% !important; aspect-ratio: 1 !important; height: auto !important; object-fit: cover !important; display: block;">
                            
                            <div class="gallery-overlay">
                                <div class="overlay-actions">
                                    <button class="overlay-btn" style="--btn-index: 0;" onclick="event.stopPropagation(); openQuickView('${fullSrc}', '${artwork.title}', '${artwork.year}', '${artwork.category}')" aria-label="Quick view">
                                        <i class="fas fa-eye"></i>
                                    </button>
                                    <button class="overlay-btn" style="--btn-index: 1;" onclick="event.stopPropagation(); openModal('${fullSrc}', '${artwork.title}', '${artwork.year}', '${artwork.category}')" aria-label="Full view">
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
                        </div>
                    </div>
                </div>
            </div>
        `;
    },
    
    // Get orientation class based on artwork dimensions
    getOrientationClass(artwork) {
        // This is a placeholder - you might want to add actual dimension data
        // For now, we'll use a simple heuristic based on the artwork ID
        const id = artwork.id;
        if (id % 3 === 0) return 'horizontal';
        if (id % 3 === 1) return 'vertical';
        return 'square';
    },
    
    // Clean up heart button styles and ensure CSS hover effects work
    cleanupHeartButtonStyles() {
        // Clean function - no debug code
    },

    // Force apply heart button styles with maximum specificity
    forceApplyHeartStyles() {
        // Clean function - no debug code
    },

    // Test heart button hover effects
    testHeartHoverEffects() {
        // Clean function - no debug code
    },

    // Initialize infinite scroll
    initializeInfiniteScroll() {
        if (GalleryState.displayedArtworks.length > GalleryState.artworksPerPage) {
            if (typeof GalleryPerformance !== 'undefined' && GalleryPerformance.initInfiniteScroll) {
                try {
                    GalleryPerformance.resetInfiniteScrollState();
                    
                    const totalArtworks = GalleryState.displayedArtworks.length;
                    const currentLoaded = GalleryState.currentPage * GalleryState.artworksPerPage;
                    const hasMore = currentLoaded < totalArtworks;
                    
                    if (GalleryPerformance.hasMoreArtworks !== hasMore) {
                        GalleryPerformance.hasMoreArtworks = hasMore;
                    }
                    
                    setTimeout(() => {
                        GalleryPerformance.initInfiniteScroll();
                    }, 200);
                } catch (error) {
                    console.warn('Failed to initialize infinite scroll:', error);
                }
            }
        }
    },
    
    // Refresh random ordering
    refreshRandomOrder() {
        console.log('GalleryRandom: Refreshing random order...');
        GalleryState.currentPage = 1;
        this.applyRandomOrderingToDisplayedArtworks();
        this.populateGalleryWithRandomOrder();
    },
    
    // Get current featured categories
    getFeaturedCategories() {
        return this.featuredCategories;
    },
    
    // Update featured categories
    updateFeaturedCategories(categories) {
        this.featuredCategories = categories;
        console.log('GalleryRandom: Updated featured categories:', this.featuredCategories);
    },
    
    // Update featured items per category
    updateFeaturedItemsPerCategory(count) {
        this.featuredItemsPerCategory = count;
        console.log('GalleryRandom: Updated featured items per category:', this.featuredItemsPerCategory);
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('GalleryRandom: DOM loaded, initializing...');
    // Wait a bit longer to ensure GalleryState is available
    setTimeout(() => {
        GalleryRandom.initialize();
    }, 500);
});

// Export for use in other modules
window.GalleryRandom = GalleryRandom; 