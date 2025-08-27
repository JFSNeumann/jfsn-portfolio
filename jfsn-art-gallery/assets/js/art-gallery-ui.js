/**
 * Art Gallery UI Module
 * Handles all user interface interactions, updates, and visual feedback
 */

// UI Management functions
const GalleryUI = {
    // Initialize UI components
    initialize() {
        this.initializeFilters();
        this.initializeViewModes();
        this.initializeAdvancedFilters();
        this.initializeNotifications();
        this.initializeProgressBar();
    },

    // Filter management
    initializeFilters() {
        this.populateFilters();
        this.populateYearFilter();
        
        // Ensure DOM is ready before updating filter results info
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.updateFilterResultsInfo();
            });
        } else {
        this.updateFilterResultsInfo();
        }
        
        this.updateActiveFilters();
    },

    // Populate filter buttons
    populateFilters() {
        console.log('=== populateFilters called ===');
        const filterButtons = document.getElementById('filter-buttons');
        if (!filterButtons) {
            console.warn('Filter buttons container not found');
            return;
        }

        // Check if GalleryState is available
        if (typeof GalleryState === 'undefined' || !GalleryState.artworkData) {
            console.warn('GalleryState not available for populateFilters');
            return;
        }

        console.log('GalleryState.artworkData length:', GalleryState.artworkData.length);
        const categories = [...new Set(GalleryState.artworkData.map(artwork => artwork.category))].sort();
        console.log('Found categories:', categories);
        
        // Clear existing buttons (except "All", "Favorites", "New", and "Work in Progress")
        const allButton = filterButtons.querySelector('[data-filter="all"]');
        const favoritesButton = filterButtons.querySelector('[data-filter="favorites"]');
        const newButton = filterButtons.querySelector('[data-filter="New"]');
        const workInProgressButton = filterButtons.querySelector('[data-filter="Work in Progress"]');
        filterButtons.innerHTML = '';
        
        if (allButton) filterButtons.appendChild(allButton);
        if (favoritesButton) filterButtons.appendChild(favoritesButton);
        if (newButton) filterButtons.appendChild(newButton);
        if (workInProgressButton) filterButtons.appendChild(workInProgressButton);
        
        // Add category buttons (excluding "New" and "Work in Progress" since they're already hardcoded)
        categories.forEach(category => {
            if (category !== 'New' && category !== 'Work in Progress') {
                const button = document.createElement('button');
                button.className = 'btn btn-primary btn-sm filter-btn';
                button.setAttribute('data-filter', category);
                button.textContent = category;
                // Remove onclick handler since we're using event delegation
                filterButtons.appendChild(button);
                console.log('Added filter button for:', category);
            }
        });
        
        console.log('=== populateFilters completed ===');
    },

    // Populate year filter
    populateYearFilter() {
        const yearFilter = document.getElementById('year-filter');
        if (!yearFilter) return;

        // Check if GalleryState is available
        if (typeof GalleryState === 'undefined' || !GalleryState.artworkData) {
            console.warn('GalleryState not available for populateYearFilter');
            return;
        }

        const years = [...new Set(GalleryState.artworkData.map(artwork => artwork.year))].sort();
        
        years.forEach(year => {
            const option = document.createElement('option');
            option.value = year;
            option.textContent = year;
            yearFilter.appendChild(option);
        });
    },

    // Update filter results info
    updateFilterResultsInfo() {
        console.log('updateFilterResultsInfo called'); // Debug log
        
        // Force the search results info to be visible
        const searchResultsInfo = document.getElementById('search-results-info');
        if (searchResultsInfo) {
            searchResultsInfo.style.display = 'block';
            console.log('Forced searchResultsInfo to display: block');
        } else {
            console.warn('searchResultsInfo element not found');
            return;
        }
        
        const searchResultsTitle = document.getElementById('search-results-title');
        const searchResultsDescription = document.getElementById('search-results-description');
        
        console.log('searchResultsInfo:', searchResultsInfo); // Debug log
        console.log('searchResultsTitle:', searchResultsTitle); // Debug log
        console.log('searchResultsDescription:', searchResultsDescription); // Debug log
        
        if (!searchResultsTitle || !searchResultsDescription) {
            console.warn('Title or description elements not found');
            return;
        }
        
        // Check if GalleryState is available
        if (typeof GalleryState === 'undefined') {
            console.warn('GalleryState not available for updateFilterResultsInfo');
            return;
        }
        
                // Determine the current category for display
        let categoryDisplay = 'ALL';
        let currentCategory = 'all';
        
            if (GalleryState.currentFilter !== 'all' && GalleryState.currentFilter !== 'favorites') {
            categoryDisplay = GalleryState.currentFilter.toUpperCase();
            currentCategory = GalleryState.currentFilter;
        } else if (GalleryState.currentFilter === 'favorites') {
            categoryDisplay = 'FAVORITES';
            currentCategory = 'favorites';
        }
        
        // Use total artwork count for "ALL" category, filtered count for specific categories
        let artworkCount;
        if (currentCategory === 'all') {
            artworkCount = GalleryState.artworkData ? GalleryState.artworkData.length : 0;
        } else {
            artworkCount = GalleryState.displayedArtworks ? GalleryState.displayedArtworks.length : 0;
        }
        searchResultsTitle.innerHTML = `${categoryDisplay} | <span style="color: #5000F1;">Found ${artworkCount} artworks</span>`;
            
            // Creative messages for each category
            const creativeMessages = {
            'Art School': '✨ Diving into my Art School memories, the last images of what I have left to remember it by ✨',
            'Misc': '🎭 Wandering through artistic curiosities and unexpected treasures, each piece a story waiting to be told 🎭',
            'Guernica': '💥 Echoes of war and peace painted in Picasso\'s shadow, where history meets artistic protest 💥',
            'Mr. Snowmann': '⛄ Following the trail of London\'s mysterious snowman graffiti, a playful rebellion against the urban canvas ⛄',
            'Torsos & Faces': '👤 Exploring the human form through intimate artistic portraits, where every curve tells a story 👤',
            '2000s': '📱 Diving into the digital dawn and Y2K aesthetic revolution, when pixels first danced with paint 📱',
            'Collaboration': '🤝 Exploring the power of creative partnerships and shared vision, where two minds become one artistic force 🤝',
            'Galleries': '🏛️ Stepping into curated spaces of artistic wonder, where walls become windows to other worlds 🏛️',
            'Favorites': '💖 Basking in your most beloved treasures, the pieces that speak directly to your soul 💖'
        };
        
        // Set description based on category
        const message = creativeMessages[currentCategory] || '🌟 Exploring the complete artistic universe 🌟';
            searchResultsDescription.textContent = message;
        console.log('Set description and display to block for category:', currentCategory);
    },

    // Update active filters display
    updateActiveFilters() {
        const activeFiltersDiv = document.getElementById('active-filters');
        if (!activeFiltersDiv) return;

        // Check if GalleryState is available
        if (typeof GalleryState === 'undefined') {
            console.warn('GalleryState not available for updateActiveFilters');
            return;
        }

        const filters = [];
        const showActiveFilters = (GalleryState.currentFilter === 'all' || GalleryState.currentFilter === 'favorites');
        
        if (showActiveFilters && GalleryState.advancedFilters.year) {
            filters.push(this.createFilterBadge(GalleryState.advancedFilters.year, 'year'));
        }
        if (showActiveFilters && GalleryState.currentFilter !== 'all') {
            filters.push(this.createFilterBadge(GalleryState.currentFilter, 'filter'));
        }
        
        activeFiltersDiv.innerHTML = filters.join('');
        activeFiltersDiv.style.display = (filters.length > 0) ? 'flex' : 'none';
    },

    // Create filter badge
    createFilterBadge(text, type) {
        return `
            <span class="filter-badge">
                ${text}
                <button class="remove-filter" onclick="GalleryUI.removeFilter('${type}')" aria-label="Remove filter">
                    <i class="fas fa-times"></i>
                </button>
            </span>
        `;
    },

    // Remove filter
    removeFilter(type) {
        // Check if GalleryState is available
        if (typeof GalleryState === 'undefined') {
            console.warn('GalleryState not available for removeFilter');
            return;
        }

        switch (type) {
            case 'filter':
                GalleryState.currentFilter = 'all';
                break;
            case 'year':
                GalleryState.advancedFilters.year = '';
                const yearFilter = document.getElementById('year-filter');
                if (yearFilter) yearFilter.value = '';
                break;
        }
        
        if (typeof GalleryCore !== 'undefined' && GalleryCore.filterAndSearch) {
            GalleryCore.filterAndSearch();
        }
    },

    // View mode management
    initializeViewModes() {
        this.setViewMode('grid');
    },

    // Set view mode
    setViewMode(mode) {
        // Check if GalleryState is available
        if (typeof GalleryState === 'undefined') {
            console.warn('GalleryState not available for setViewMode');
            return;
        }

        GalleryState.currentViewMode = mode;
        const galleryGrid = document.getElementById('gallery-grid');
        
        // Update button states
        document.querySelectorAll('.btn-group .btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        const viewModeBtn = document.getElementById(`${mode}-view`);
        if (viewModeBtn) {
            viewModeBtn.classList.add('active');
        }
        
        // Update gallery classes
        if (galleryGrid) {
            galleryGrid.className = `row g-2 gallery-grid ${mode}-view`;
            if (typeof GalleryCore !== 'undefined' && GalleryCore.populateGallery) {
                GalleryCore.populateGallery();
            }
        }
    },

    // Advanced filters management
    initializeAdvancedFilters() {
        this.updateAdvancedFiltersUI();
    },

    // Update advanced filters UI
    updateAdvancedFiltersUI() {
        // This function can be expanded to handle advanced filter UI updates
    },

    // Toggle advanced filters visibility
    toggleAdvancedFilters() {
        const advancedFiltersDiv = document.getElementById('advanced-filters');
        if (!advancedFiltersDiv) return;

        const isVisible = advancedFiltersDiv.style.display !== 'none';
        advancedFiltersDiv.style.display = isVisible ? 'none' : 'block';
    },

    // Apply advanced filters
    applyAdvancedFilters() {
        // Check if GalleryState is available
        if (typeof GalleryState === 'undefined') {
            console.warn('GalleryState not available for applyAdvancedFilters');
            return;
        }

        const yearFilter = document.getElementById('year-filter');
        const sortFilter = document.getElementById('sort-filter');
        const orderFilter = document.getElementById('order-filter');
        
        if (yearFilter) GalleryState.advancedFilters.year = yearFilter.value;
        if (sortFilter) GalleryState.advancedFilters.sortBy = sortFilter.value;
        if (orderFilter) GalleryState.advancedFilters.order = orderFilter.value;
        
        if (typeof GalleryCore !== 'undefined' && GalleryCore.filterAndSearch) {
            GalleryCore.filterAndSearch();
        }
    },

    // Notification system
    initializeNotifications() {
        // Create notification container if it doesn't exist
        if (!document.getElementById('notification-container')) {
            const notificationContainer = document.createElement('div');
            notificationContainer.id = 'notification-container';
            notificationContainer.className = 'notification-container';
            document.body.appendChild(notificationContainer);
        }
    },

    // Show notification
    showNotification(message, type = 'info', duration = 3000) {
        const container = document.getElementById('notification-container');
        if (!container) return;

        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;

        container.appendChild(notification);

        // Auto-remove after duration
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, duration);
    },

    // Progress bar management
    initializeProgressBar() {
        this.updateProgressBar(0);
    },

    // Update progress bar
    updateProgressBar(percentage) {
        const progressBar = document.getElementById('progress-bar');
        if (progressBar) {
            progressBar.style.width = `${percentage}%`;
        }
    },

    // Scroll to gallery
    scrollToGallery() {
        setTimeout(() => {
            try {
                const galleryGrid = document.getElementById('gallery-grid');
                if (galleryGrid) {
                    const rect = galleryGrid.getBoundingClientRect();
                    const scrollTop = window.pageYOffset + rect.top - 320;
                    
                    window.scrollTo({
                        top: scrollTop,
                        behavior: 'smooth'
                    });
                } else {
                    window.scrollTo({
                        top: 300,
                        behavior: 'smooth'
                    });
                }
            } catch (error) {
                console.log('Scroll error:', error);
                window.scrollTo({
                    top: 300,
                    behavior: 'smooth'
                });
            }
        }, 50);
    },

    // Scroll to top of page
    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    },

    // Update breadcrumb
    updateBreadcrumb() {
        // Breadcrumb update logic can be implemented here
    },

    // Shuffle gallery
    shuffleGallery() {
        const galleryGrid = document.getElementById('gallery-grid');
        if (!galleryGrid) return;

        const items = Array.from(galleryGrid.children);
        
        // Fisher-Yates shuffle algorithm
        for (let i = items.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            galleryGrid.appendChild(items[j]);
        }
        
        this.showNotification('Gallery shuffled!', 'success');
    },

    // Toggle favorites only view
    toggleFavoritesOnly() {
        const favoritesBtn = document.querySelector('[data-filter="favorites"]');
        if (favoritesBtn) {
            favoritesBtn.click();
        }
    },

    // Detect image orientation and update icon
    detectImageOrientation(img) {
        const card = img.closest('.gallery-item');
        const orientationIcon = card.querySelector('.orientation-icon');
        
        if (!orientationIcon) {
            return;
        }
        
        // Get the original image filename from the src
        const src = img.src;
        const filename = src.split('/').pop().split('.')[0]; // Extract filename without extension
        
        // Try to load the original image to get its dimensions
        const originalImg = new Image();
        originalImg.crossOrigin = 'anonymous';
        
        originalImg.onload = function() {
            const originalWidth = this.naturalWidth;
            const originalHeight = this.naturalHeight;
            
            if (originalWidth === 0 || originalHeight === 0) {
                // Fallback to web dimensions
                const webWidth = img.naturalWidth;
                const webHeight = img.naturalHeight;
                const webRatio = webWidth / webHeight;
                
                let orientation, iconClass;
                if (webRatio > 1.1) {
                    orientation = 'horizontal';
                    iconClass = 'fas fa-arrows-alt-h';
                } else if (webRatio < 0.9) {
                    orientation = 'vertical';
                    iconClass = 'fas fa-arrows-alt-v';
                } else {
                    orientation = 'square';
                    iconClass = 'fas fa-square';
                }
                
                orientationIcon.className = `orientation-icon ${orientation}`;
                orientationIcon.setAttribute('data-orientation', orientation);
                orientationIcon.innerHTML = `<i class="${iconClass}"></i>`;
                return;
            }
            
            const ratio = originalWidth / originalHeight;
            
            let orientation, iconClass;
            
            if (ratio > 1.1) {
                orientation = 'horizontal';
                iconClass = 'fas fa-arrows-alt-h';
            } else if (ratio < 0.9) {
                orientation = 'vertical';
                iconClass = 'fas fa-arrows-alt-v';
            } else {
                orientation = 'square';
                iconClass = 'fas fa-square';
            }
            
            orientationIcon.className = `orientation-icon ${orientation}`;
            orientationIcon.setAttribute('data-orientation', orientation);
            orientationIcon.innerHTML = `<i class="${iconClass}"></i>`;
        };
        
        originalImg.onerror = function() {
            // Fallback to web dimensions
            const webWidth = img.naturalWidth;
            const webHeight = img.naturalHeight;
            const webRatio = webWidth / webHeight;
            
            let orientation, iconClass;
            if (webRatio > 1.1) {
                orientation = 'horizontal';
                iconClass = 'fas fa-arrows-alt-h';
            } else if (webRatio < 0.9) {
                orientation = 'vertical';
                iconClass = 'fas fa-arrows-alt-v';
            } else {
                orientation = 'square';
                iconClass = 'fas fa-square';
            }
            
            orientationIcon.className = `orientation-icon ${orientation}`;
            orientationIcon.setAttribute('data-orientation', orientation);
            orientationIcon.innerHTML = `<i class="${iconClass}"></i>`;
        };
        
        // Use the original source for orientation detection
        originalImg.src = src;
    },

    // Add orientation icons to existing gallery items
    addOrientationIcons() {
        // Find all gallery items
        const galleryItems = document.querySelectorAll('.gallery-item');
        
        galleryItems.forEach((item, index) => {
            const img = item.querySelector('.gallery-image') || item.querySelector('img');
            const existingIcon = item.querySelector('.orientation-icon');
            
            if (img && existingIcon) {
                // Always add load listener to ensure orientation is detected when image loads
                if (img.complete && img.naturalWidth > 0 && img.naturalHeight > 0) {
                    this.detectImageOrientation(img);
                } else {
                    img.addEventListener('load', () => {
                        this.detectImageOrientation(img);
                    });
                    
                    // Also add error listener in case image fails to load
                    img.addEventListener('error', () => {
                        existingIcon.className = 'orientation-icon horizontal';
                        existingIcon.setAttribute('data-orientation', 'horizontal');
                        existingIcon.innerHTML = '<i class="fas fa-arrows-alt-h"></i>';
                    });
                }
            }
        });
        
        // Also set up a MutationObserver to detect when new gallery items are added
        this.setupOrientationObserver();
    },
    
    // Setup observer for new gallery items
    setupOrientationObserver() {
        if (!this.orientationObserver) {
            this.orientationObserver = new MutationObserver((mutations) => {
                mutations.forEach((mutation) => {
                    mutation.addedNodes.forEach((node) => {
                        if (node.nodeType === Node.ELEMENT_NODE) {
                            // Check if the added node is a gallery item or contains gallery items
                            const galleryItems = node.classList && node.classList.contains('gallery-item') 
                                ? [node] 
                                : node.querySelectorAll ? node.querySelectorAll('.gallery-item') 
                                : [];
                            
                            galleryItems.forEach((item) => {
                                const img = item.querySelector('.gallery-image') || item.querySelector('img');
                                const existingIcon = item.querySelector('.orientation-icon');
                                
                                if (img && existingIcon) {
                                    if (img.complete && img.naturalWidth > 0 && img.naturalHeight > 0) {
                                        this.detectImageOrientation(img);
                                    } else {
                                        img.addEventListener('load', () => {
                                            this.detectImageOrientation(img);
                                        });
                                    }
                                }
                            });
                        }
                    });
                });
            });
            
            // Observe the gallery grid for changes
            const galleryGrid = document.getElementById('gallery-grid');
            if (galleryGrid) {
                this.orientationObserver.observe(galleryGrid, {
                    childList: true,
                    subtree: true
                });
            }
        }
        
        // Also set up a global image load listener for any images that might be loaded
        this.setupGlobalImageListener();
    },
    
    // Setup global image load listener
    setupGlobalImageListener() {
        if (!this.globalImageListener) {
            this.globalImageListener = (event) => {
                const img = event.target;
                if (img && img.classList.contains('gallery-image')) {
                    const card = img.closest('.gallery-item');
                    if (card) {
                        const orientationIcon = card.querySelector('.orientation-icon');
                        if (orientationIcon && orientationIcon.getAttribute('data-orientation') === 'loading') {
                            this.detectImageOrientation(img);
                        }
                    }
                }
            };
            
            document.addEventListener('load', this.globalImageListener, true);
        }
    }
};

// Export UI functions
window.GalleryUI = GalleryUI;

// Global functions for easy access
window.scrollToTop = () => GalleryUI.scrollToTop(); 