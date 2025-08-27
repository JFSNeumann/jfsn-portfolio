/**
 * Art Gallery Performance Module
 * Handles infinite scroll, image loading, and performance optimizations
 */

// Performance and utilities management
const GalleryPerformance = {
    // Infinite scroll state
    isLoading: false,
    hasMoreArtworks: true,
    observer: null,

    // Initialize performance features
    initialize() {
        try {
            this.setupInfiniteScroll();
            this.setupProgressiveImageLoading();
            this.setupAdvancedImageLoading();
            this.setupIntersectionObserver();
            this.setupPerformanceMonitoring();
        } catch (error) {
            console.warn('Error initializing performance features:', error);
        }
    },

    // Setup infinite scroll
    setupInfiniteScroll() {
        if ('IntersectionObserver' in window) {
            this.observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !this.isLoading && this.hasMoreArtworks) {
                        this.loadMoreArtworks();
                    }
                });
            }, {
                rootMargin: '100px'
            });
        } else {
            console.warn('IntersectionObserver not supported in this browser');
        }
    },

    // Initialize infinite scroll for current gallery
    initInfiniteScroll() {
        console.log('Initializing infinite scroll...');
        
        // Check if IntersectionObserver is available
        if (!window.IntersectionObserver) {
            console.warn('IntersectionObserver not available for infinite scroll');
            return;
        }
        
        // CRITICAL FIX: Recalculate hasMoreArtworks before checking
        if (typeof GalleryState !== 'undefined' && GalleryState.displayedArtworks) {
            const totalArtworks = GalleryState.displayedArtworks.length;
            const currentLoaded = GalleryState.currentPage * GalleryState.artworksPerPage;
            const hasMore = currentLoaded < totalArtworks;
            
            this.hasMoreArtworks = hasMore;
            console.log(`Infinite scroll init: ${totalArtworks} total artworks, ${currentLoaded} loaded, has more: ${hasMore}`);
        }
        
        // Don't initialize if already loading or no more artworks
        if (this.isLoading || !this.hasMoreArtworks) {
            console.log('Infinite scroll: Skipping initialization - loading:', this.isLoading, 'hasMore:', this.hasMoreArtworks);
            return;
        }
        
        // Create sentinel element for infinite scroll
        const sentinel = document.createElement('div');
        sentinel.id = 'scroll-sentinel';
        sentinel.style.height = '20px';
        sentinel.style.width = '100%';
        sentinel.style.marginTop = '20px';
        sentinel.style.marginBottom = '20px';
        sentinel.style.clear = 'both';
        
        // Place sentinel after the gallery grid
        const galleryGrid = document.getElementById('gallery-grid');
        if (galleryGrid && galleryGrid.parentNode) {
            galleryGrid.parentNode.insertBefore(sentinel, galleryGrid.nextSibling);
            console.log('Infinite scroll sentinel placed after gallery grid');
        } else {
            console.warn('Gallery grid or parent not found for sentinel placement');
            return;
        }
        
        // Create intersection observer
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.isLoading && this.hasMoreArtworks) {
                    console.log('Infinite scroll: Sentinel visible, loading more artworks...');
                    this.loadMoreArtworks();
                }
            });
        }, {
            rootMargin: '100px', // Start loading when sentinel is 100px from viewport
            threshold: 0.1
        });
        
        // Observe the sentinel
        this.observer.observe(sentinel);
        console.log('Infinite scroll observer attached to sentinel');
        
        // CRITICAL FIX: Don't trigger immediate load - wait for user to scroll
        console.log('Infinite scroll initialized - waiting for user scroll to trigger loading');
    },

    // Load more artworks with infinite scroll
    loadMoreArtworks() {
        if (this.isLoading || !this.hasMoreArtworks) {
            console.log('Infinite scroll: Skipping load - isLoading:', this.isLoading, 'hasMoreArtworks:', this.hasMoreArtworks);
            return;
        }
        
        // Check if GalleryState is available
        if (typeof GalleryState === 'undefined') {
            console.warn('GalleryState not available for loadMoreArtworks');
            return;
        }
        
        this.isLoading = true;
        console.log('Infinite scroll: Starting to load more artworks');
        
        // Show loading indicator
        const sentinel = document.getElementById('scroll-sentinel');
        if (sentinel) {
            sentinel.innerHTML = '<div class="text-center"><div class="spinner-border text-primary" role="status"><span class="visually-hidden">Loading...</span></div></div>';
        }
        
        // Simulate loading delay for better UX
        setTimeout(() => {
            try {
                GalleryState.currentPage++;
                const startIndex = (GalleryState.currentPage - 1) * GalleryState.artworksPerPage;
                const endIndex = startIndex + GalleryState.artworksPerPage;
                const newArtworks = GalleryState.displayedArtworks.slice(startIndex, endIndex);
                
                console.log(`Loading more artworks: ${newArtworks.length} artworks from index ${startIndex} to ${endIndex}`);
                console.log('First artwork data:', newArtworks[0]);
                
                // CRITICAL FIX: Check if we actually have more artworks to load
                const totalArtworks = GalleryState.displayedArtworks.length;
                const currentLoaded = GalleryState.currentPage * GalleryState.artworksPerPage;
                const hasMore = currentLoaded < totalArtworks;
                
                console.log(`Infinite scroll check: ${totalArtworks} total, ${currentLoaded} loaded, has more: ${hasMore}`);
                
                if (newArtworks.length === 0 || !hasMore) {
                    this.hasMoreArtworks = false;
                    if (sentinel) {
                        sentinel.innerHTML = '<div class="text-center text-muted"><p>No more artworks to load</p></div>';
                    }
                    this.isLoading = false;
                    console.log('Infinite scroll: No more artworks to load');
                    return;
                }
                
                const galleryGrid = document.getElementById('gallery-grid');
                if (!galleryGrid) {
                    console.warn('Gallery grid not found for infinite scroll');
                    this.isLoading = false;
                    return;
                }
                
                // Create a document fragment for better performance
                const fragment = document.createDocumentFragment();
                
                // Add new artworks to the fragment
                newArtworks.forEach((artwork, index) => {
                    if (typeof GalleryCore !== 'undefined' && GalleryCore.generateArtworkCard) {
                        console.log(`Generating artwork card for: ${artwork.title} (${artwork.src})`);
                        const artworkHTML = GalleryCore.generateArtworkCard(artwork, startIndex + index);
                        
                        // Debug: Log the complete HTML structure being inserted
                        console.log(`=== COMPLETE HTML FOR ARTWORK ${startIndex + index} ===`);
                        console.log(artworkHTML);
                        console.log(`=== END HTML ===`);
                        
                        // Create a temporary container to parse the HTML
                        const tempContainer = document.createElement('div');
                        tempContainer.innerHTML = artworkHTML;
                        const artworkElement = tempContainer.firstElementChild;
                        
                        if (artworkElement) {
                            console.log(`Parsed element classes:`, artworkElement.className);
                            console.log(`Parsed element has gallery-item:`, artworkElement.querySelector('.gallery-item') !== null);
                            console.log(`Parsed element structure:`, artworkElement.outerHTML.substring(0, 300) + '...');
                            
                            // Ensure Bootstrap classes are properly applied
                            artworkElement.classList.add('bootstrap-grid-item');
                            
                            // Add to fragment instead of directly to grid
                            fragment.appendChild(artworkElement);
                        } else {
                            console.error('Failed to parse artwork HTML');
                            // Fallback to insertAdjacentHTML
                            galleryGrid.insertAdjacentHTML('beforeend', artworkHTML);
                        }
                    } else {
                        console.warn('GalleryCore.generateArtworkCard not available');
                    }
                });
                
                // Add all new elements to the grid at once
                galleryGrid.appendChild(fragment);
                
                // Force immediate layout recalculation
                this.forceImmediateLayoutRefresh();
                
                // Check if there are more artworks to load (reuse existing variables)
                const remainingArtworks = totalArtworks - currentLoaded;
                
                if (remainingArtworks <= 0) {
                    this.hasMoreArtworks = false;
                    if (sentinel) {
                        sentinel.innerHTML = '<div class="text-center text-muted"><p>No more artworks to load</p></div>';
                        console.log('Infinite scroll: Reached end, showing "No more artworks" message');
                    }
                } else {
                    // Reset sentinel for next load
                    if (sentinel) {
                        sentinel.innerHTML = '';
                        console.log(`Infinite scroll: ${remainingArtworks} more artworks available`);
                    }
                }
                
                this.isLoading = false;
                console.log('Infinite scroll: Successfully loaded more artworks');
                
                // Initialize progressive image loading for new images
                setTimeout(() => this.initProgressiveImageLoading(), 100);
                
                // Add orientation icons to newly loaded cards
                setTimeout(() => {
                    if (typeof GalleryUI !== 'undefined' && GalleryUI.addOrientationIcons) {
                        GalleryUI.addOrientationIcons();
                    }
                }, 200);
                
            } catch (error) {
                console.error('Error in loadMoreArtworks:', error);
                this.isLoading = false;
                if (sentinel) {
                    sentinel.innerHTML = '<div class="text-center text-danger"><p>Error loading artworks</p></div>';
                }
            }
            
        }, 500); // 500ms delay for better UX
    },

    // Enhanced progressive image loading with blur-to-sharp transitions
    setupProgressiveImageLoading() {
        this.initProgressiveImageLoading();
        this.setupSkeletonLoading();
        this.setupBlurToSharpTransitions();
    },

    // Initialize progressive image loading
    initProgressiveImageLoading() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        this.loadImageProgressive(img, observer);
                    }
                });
            }, {
                rootMargin: '100px' // Start loading earlier for smoother experience
            });
            
            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        }
    },

    // Progressive image loading with blur-to-sharp transitions
    loadImageProgressive(img, observer) {
        if (!img.dataset.src) return;

        const container = img.closest('.gallery-image-container') || img.parentElement;
        
        // Add skeleton loading state
        img.classList.add('skeleton');
        if (container) container.classList.add('loading');

        // Create progress indicator
        const progressBar = document.createElement('div');
        progressBar.className = 'image-load-progress';
        if (container) container.appendChild(progressBar);

        // Load image with progress tracking
        const xhr = new XMLHttpRequest();
        xhr.open('GET', img.dataset.src, true);
        xhr.responseType = 'blob';

        xhr.onprogress = (event) => {
            if (event.lengthComputable) {
                const progress = (event.loaded / event.total) * 100;
                progressBar.style.width = progress + '%';
                
                // Update blur based on progress
                if (progress < 25) {
                    img.classList.add('loading-low');
                } else if (progress < 75) {
                    img.classList.remove('loading-low');
                    img.classList.add('loading-medium');
                } else {
                    img.classList.remove('loading-medium');
                    img.classList.add('loading-high');
                }
            }
        };

        xhr.onload = () => {
            if (xhr.status === 200) {
                const blob = xhr.response;
                const url = URL.createObjectURL(blob);
                
                // Remove skeleton and add loaded state
                img.classList.remove('skeleton', 'loading-low', 'loading-medium', 'loading-high');
                img.classList.add('loaded');
                
                // Set the actual image source
                img.src = url;
                img.removeAttribute('data-src');
                
                // Update container state
                if (container) {
                    container.classList.remove('loading');
                    container.classList.add('loaded');
                }
                
                // Remove progress bar
                if (progressBar) progressBar.remove();
                
                // Stop observing
                            observer.unobserve(img);
                            
                // Add orientation detection
                            setTimeout(() => {
                                if (typeof GalleryUI !== 'undefined' && GalleryUI.detectImageOrientation) {
                                    GalleryUI.detectImageOrientation(img);
                                }
                            }, 100);
            } else {
                this.handleImageError(img, container, progressBar);
            }
        };

        xhr.onerror = () => {
            this.handleImageError(img, container, progressBar);
        };

        xhr.send();
    },

    // Handle image loading errors
    handleImageError(img, container, progressBar) {
        img.classList.remove('skeleton', 'loading-low', 'loading-medium', 'loading-high');
        img.classList.add('error');
        
        if (container) {
            container.classList.remove('loading');
        }
        
        if (progressBar) progressBar.remove();
        
        // Try fallback image
        const fallbackSrc = this.getFallbackImageSrc(img.dataset.src);
        if (fallbackSrc) {
            img.src = fallbackSrc;
            img.removeAttribute('data-src');
        }
    },

    // Setup skeleton loading for initial gallery state
    setupSkeletonLoading() {
        const galleryGrid = document.getElementById('gallery-grid');
        if (!galleryGrid) return;

        // Create skeleton cards for initial loading
        const createSkeletonCard = () => {
            return `
                <div class="col-lg-4 col-md-6 col-sm-12 mb-4">
                    <div class="gallery-item skeleton-card">
                        <div class="card">
                            <div class="gallery-image-container loading">
                                <div class="gallery-image skeleton"></div>
                            </div>
                            <div class="card-body">
                                <div class="skeleton-title"></div>
                                <div class="skeleton-text"></div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        };

        // Add skeleton cards if gallery is empty
        if (galleryGrid.children.length === 0) {
            const skeletonHTML = Array(6).fill(createSkeletonCard()).join('');
            galleryGrid.innerHTML = skeletonHTML;
        }
    },

    // Setup blur-to-sharp transitions
    setupBlurToSharpTransitions() {
        // Add CSS classes for smooth transitions
        const style = document.createElement('style');
        style.textContent = `
            .gallery-image {
                transition: filter 0.4s ease-out, transform 0.4s ease-out, opacity 0.3s ease-in-out;
            }
            
            .gallery-image-container {
                position: relative;
                overflow: hidden;
            }
            
            .skeleton-card .gallery-image {
                background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
                background-size: 200% 100%;
                animation: skeleton-loading 1.5s infinite;
            }
            
            @keyframes skeleton-loading {
                0% { background-position: 200% 0; }
                100% { background-position: -200% 0; }
            }
        `;
        document.head.appendChild(style);
    },

    // Setup intersection observer for various optimizations
    setupIntersectionObserver() {
        // Observe gallery items for animations
        const itemObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '50px'
        });
        
        // Observe all gallery items
        document.querySelectorAll('.gallery-item').forEach(item => {
            itemObserver.observe(item);
        });
    },

    // Setup performance monitoring
    setupPerformanceMonitoring() {
        // Monitor page load performance
        window.addEventListener('load', () => {
            if ('performance' in window) {
                const perfData = performance.getEntriesByType('navigation')[0];
                console.log('Page load time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
            }
        });
        
        // Monitor image load performance
        this.monitorImagePerformance();
    },

    // Monitor image loading performance
    monitorImagePerformance() {
        let loadedImages = 0;
        let totalImages = 0;
        
        const images = document.querySelectorAll('img');
        totalImages = images.length;
        
        images.forEach(img => {
            if (img.complete) {
                loadedImages++;
            } else {
                img.addEventListener('load', () => {
                    loadedImages++;
                    this.updateImageLoadProgress(loadedImages, totalImages);
                });
                
                img.addEventListener('error', () => {
                    loadedImages++;
                    this.updateImageLoadProgress(loadedImages, totalImages);
                });
            }
        });
        
        this.updateImageLoadProgress(loadedImages, totalImages);
    },

    // Update image load progress
    updateImageLoadProgress(loaded, total) {
        const progress = (loaded / total) * 100;
        GalleryUI.updateProgressBar(progress);
        
        if (loaded === total) {
            // All images loaded
            setTimeout(() => {
                GalleryUI.updateProgressBar(0);
            }, 1000);
        }
    },

    // Preload critical images
    preloadCriticalImages() {
        const criticalImages = [
                    'web/art0485.avif',
        'web/art0483.avif',
            'web/art0452.avif'
        ];
        
        criticalImages.forEach(src => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'image';
            link.href = src;
            document.head.appendChild(link);
        });
    },

    // Advanced image loading optimization
    setupAdvancedImageLoading() {
        this.setupResponsiveImageLoading();
        this.setupImageCaching();
        this.setupPriorityLoading();
        this.setupErrorRecovery();
    },

    // Setup responsive image loading based on viewport
    setupResponsiveImageLoading() {
        const viewport = this.getViewportSize();
        const connection = this.getConnectionInfo();
        
        // Adjust image quality based on connection speed
        if (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g') {
            this.setLowQualityMode();
        } else if (connection.effectiveType === '3g') {
            this.setMediumQualityMode();
        } else {
            this.setHighQualityMode();
        }
        
        // Adjust loading strategy based on viewport
        if (viewport.width < 768) {
            this.setMobileLoadingStrategy();
        } else {
            this.setDesktopLoadingStrategy();
        }
    },

    // Get viewport size
    getViewportSize() {
        return {
            width: window.innerWidth || document.documentElement.clientWidth,
            height: window.innerHeight || document.documentElement.clientHeight
        };
    },

    // Get connection information
    getConnectionInfo() {
        if ('connection' in navigator) {
            return navigator.connection;
        }
        return {
            effectiveType: '4g',
            downlink: 10,
            rtt: 50
        };
    },

    // Set low quality mode for slow connections
    setLowQualityMode() {
        document.documentElement.setAttribute('data-image-quality', 'low');
        this.imageQuality = 'low';
    },

    // Set medium quality mode
    setMediumQualityMode() {
        document.documentElement.setAttribute('data-image-quality', 'medium');
        this.imageQuality = 'medium';
    },

    // Set high quality mode
    setHighQualityMode() {
        document.documentElement.setAttribute('data-image-quality', 'high');
        this.imageQuality = 'high';
    },

    // Mobile loading strategy
    setMobileLoadingStrategy() {
        this.loadingStrategy = 'mobile';
        // Load fewer images initially on mobile
        this.imagesPerBatch = 6;
        this.preloadDistance = 100;
    },

    // Desktop loading strategy
    setDesktopLoadingStrategy() {
        this.loadingStrategy = 'desktop';
        // Load more images initially on desktop
        this.imagesPerBatch = 12;
        this.preloadDistance = 200;
    },

    // Setup image caching
    setupImageCaching() {
        if ('caches' in window) {
            // Cache frequently accessed images
            this.cacheImages(['web/art0485.avif', 'web/art0483.avif']);
        }
    },

    // Cache specific images
    async cacheImages(imageUrls) {
        try {
            const cache = await caches.open('gallery-images-v1');
            await cache.addAll(imageUrls);
        } catch (error) {
            console.warn('Image caching failed:', error);
        }
    },

    // Setup priority loading
    setupPriorityLoading() {
        // Prioritize visible images
        const visibleImages = this.getVisibleImages();
        visibleImages.forEach(img => {
            this.loadImageWithPriority(img);
        });
    },

    // Get currently visible images
    getVisibleImages() {
        const images = document.querySelectorAll('img[data-src]');
        const visible = [];
        
        images.forEach(img => {
            const rect = img.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                visible.push(img);
            }
        });
        
        return visible;
    },

    // Load image with priority
    loadImageWithPriority(img) {
        if (img.dataset.src) {
            // Use fetch with priority
            fetch(img.dataset.src, { priority: 'high' })
                .then(response => response.blob())
                .then(blob => {
                    img.src = URL.createObjectURL(blob);
                    img.classList.remove('lazy');
                })
                .catch(error => {
                    console.warn('Priority loading failed:', error);
                    // Fallback to normal loading
                    img.src = img.dataset.src;
                });
        }
    },

    // Setup error recovery
    setupErrorRecovery() {
        document.addEventListener('error', (e) => {
            if (e.target.tagName === 'IMG') {
                this.handleImageError(e.target);
            }
        }, true);
    },

    // Handle image loading errors
    handleImageError(img) {
        // Try to load a lower quality version
        const originalSrc = img.src;
        const fallbackSrc = this.getFallbackImageSrc(originalSrc);
        
        if (fallbackSrc && fallbackSrc !== originalSrc) {
            img.src = fallbackSrc;
        } else {
            // Show placeholder
            img.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmMGYwIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIG5vdCBhdmFpbGFibGU8L3RleHQ+PC9zdmc+';
        }
    },

    // Get fallback image source - Disabled to prevent dual loading
    getFallbackImageSrc(originalSrc) {
        // Return null to prevent fallback loading
        return null;
    },

    // Lazy load non-critical images
    setupLazyLoading() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.classList.remove('lazy');
                            observer.unobserve(img);
                        }
                    }
                });
            });
            
            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        }
    },

    // Debounce function for performance
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Throttle function for performance
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    // Optimize scroll performance
    optimizeScroll() {
        const scrollHandler = this.throttle(() => {
            // Handle scroll-based animations and updates
            this.updateScrollBasedAnimations();
        }, 16); // ~60fps
        
        window.addEventListener('scroll', scrollHandler);
    },

    // Update scroll-based animations
    updateScrollBasedAnimations() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.parallax');
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.speed || 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    },

    // Reset infinite scroll state
    resetInfiniteScroll() {
        this.isLoading = false;
        this.hasMoreArtworks = true;
        
        // Remove existing sentinel
        const existingSentinel = document.getElementById('scroll-sentinel');
        if (existingSentinel) {
            existingSentinel.remove();
        }
    },

    // Reset infinite scroll state when filters change
    resetInfiniteScrollState() {
        console.log('Resetting infinite scroll state for filter change...');
        this.isLoading = false;
        
        // Remove existing sentinel and observer
        const existingSentinel = document.getElementById('scroll-sentinel');
        if (existingSentinel) {
            existingSentinel.remove();
            console.log('Removed existing sentinel');
        }
        
        // Disconnect existing observer
        if (this.observer) {
            this.observer.disconnect();
            this.observer = null;
            console.log('Disconnected existing observer');
        }
        
        // Check if we need to reinitialize infinite scroll after a short delay
        setTimeout(() => {
            if (typeof GalleryState !== 'undefined' && GalleryState.displayedArtworks) {
                const totalArtworks = GalleryState.displayedArtworks.length;
                const currentLoaded = GalleryState.currentPage * GalleryState.artworksPerPage;
                const hasMore = currentLoaded < totalArtworks;
                
                this.hasMoreArtworks = hasMore;
                console.log(`After filter reset: ${totalArtworks} total artworks, ${currentLoaded} loaded, has more: ${hasMore}`);
                
                // Reinitialize infinite scroll if there are more artworks
                if (hasMore) {
                    console.log('Reinitializing infinite scroll after filter reset...');
                    this.initInfiniteScroll();
                } else {
                    console.log('No more artworks after filter, not initializing infinite scroll');
                }
            }
        }, 200); // Increased delay to ensure gallery is fully rendered
    },

    // Clean up sentinel and reset state
    cleanupSentinel() {
        const sentinel = document.getElementById('scroll-sentinel');
        if (sentinel) {
            sentinel.innerHTML = '';
            sentinel.remove();
            console.log('Cleaned up sentinel element');
        }
    },

    // Force layout refresh for infinite scroll items
    forceLayoutRefresh() {
        console.log('Forcing layout refresh for infinite scroll items...');
        
        // Force browser to recalculate layout
        const galleryGrid = document.getElementById('gallery-grid');
        if (galleryGrid) {
            // Trigger layout recalculation
            galleryGrid.style.display = 'none';
            galleryGrid.offsetHeight; // Force reflow
            galleryGrid.style.display = '';
            
            // Ensure all gallery items have proper classes and styling
            const galleryItems = galleryGrid.querySelectorAll('.gallery-item');
            galleryItems.forEach((item, index) => {
                if (!item.classList.contains('gallery-item')) {
                    item.classList.add('gallery-item');
                }
                
                // Ensure proper card structure
                const cardImg = item.querySelector('.card-img-top');
                if (cardImg) {
                    cardImg.style.width = '100%';
                    cardImg.style.aspectRatio = '1';
                    cardImg.style.height = 'auto';
                    cardImg.style.objectFit = 'cover';
                    cardImg.style.display = 'block';
                }
                
                // Ensure proper picture element styling
                const picture = item.querySelector('picture');
                if (picture) {
                    picture.style.width = '100%';
                    picture.style.aspectRatio = '1';
                    picture.style.height = 'auto';
                    picture.style.display = 'block';
                }
                
                // Ensure proper column styling
                const column = item.closest('.col-lg-4, .col-md-6, .col-sm-12');
                if (column) {
                    column.style.marginBottom = '1rem';
                    column.style.display = 'block';
                    column.style.float = 'left';
                    column.style.position = 'relative';
                    column.style.width = '100%';
                }
            });
            
            // Force Bootstrap grid to recalculate
            if (typeof window.bootstrap !== 'undefined' && window.bootstrap.Grid) {
                // Trigger Bootstrap grid recalculation
                const event = new Event('resize');
                window.dispatchEvent(event);
            }
            
            // Additional force layout recalculation
            setTimeout(() => {
                galleryGrid.style.display = 'none';
                galleryGrid.offsetHeight;
                galleryGrid.style.display = '';
                
                // Force all columns to recalculate their width
                const columns = galleryGrid.querySelectorAll('.col-lg-4, .col-md-6, .col-sm-12');
                columns.forEach(column => {
                    column.style.width = '';
                    column.offsetHeight; // Force reflow
                });
            }, 50);
            
            console.log(`Refreshed layout for ${galleryItems.length} gallery items`);
        }
    },

    // Force immediate layout refresh for new elements
    forceImmediateLayoutRefresh() {
        console.log('Forcing immediate layout refresh for new elements...');
        const galleryGrid = document.getElementById('gallery-grid');
        if (galleryGrid) {
            // Force Bootstrap grid to recalculate
            if (typeof window.bootstrap !== 'undefined' && window.bootstrap.Grid) {
                const event = new Event('resize');
                window.dispatchEvent(event);
            }
            
            // Force all columns to recalculate their width and layout
            const columns = galleryGrid.querySelectorAll('.col-lg-4, .col-md-6, .col-sm-12');
            columns.forEach(column => {
                // Force reflow by accessing offsetHeight
                column.offsetHeight;
                
                // Ensure proper Bootstrap classes are applied
                if (!column.classList.contains('bootstrap-grid-item')) {
                    column.classList.add('bootstrap-grid-item');
                }
                
                // Force flex properties
                column.style.flex = '';
                column.style.maxWidth = '';
                column.offsetHeight; // Force reflow again
            });
            
            // Trigger a custom event for Bootstrap grid recalculation
            const gridEvent = new CustomEvent('bootstrap-grid-update', {
                detail: { grid: galleryGrid }
            });
            window.dispatchEvent(gridEvent);
            
            console.log('Immediate layout refresh triggered for', columns.length, 'columns');
        } else {
            console.warn('Gallery grid not found for immediate layout refresh.');
        }
    },

    // Clean up observers
    cleanup() {
        if (this.observer) {
            this.observer.disconnect();
        }
    },

    // Memory management
    cleanupMemory() {
        // Remove event listeners from removed elements
        // Clear any cached data that's no longer needed
        console.log('Memory cleanup completed');
    }
};

// Export performance functions
window.GalleryPerformance = GalleryPerformance;

// Global functions for HTML onclick handlers
window.initInfiniteScroll = () => GalleryPerformance.initInfiniteScroll();
window.loadMoreArtworks = () => GalleryPerformance.loadMoreArtworks();
window.initProgressiveImageLoading = () => GalleryPerformance.initProgressiveImageLoading();

// Debug functions for testing
window.debugInfiniteScroll = () => {
    console.log('=== Infinite Scroll Debug Info ===');
    console.log('GalleryPerformance.isLoading:', GalleryPerformance.isLoading);
    console.log('GalleryPerformance.hasMoreArtworks:', GalleryPerformance.hasMoreArtworks);
    console.log('GalleryState.currentPage:', GalleryState.currentPage);
    console.log('GalleryState.artworksPerPage:', GalleryState.artworksPerPage);
    console.log('GalleryState.displayedArtworks.length:', GalleryState.displayedArtworks.length);
    console.log('Sentinel element:', document.getElementById('scroll-sentinel'));
    console.log('Observer:', GalleryPerformance.observer);
};

window.forceLayoutRefresh = () => {
    if (typeof GalleryPerformance !== 'undefined' && GalleryPerformance.forceLayoutRefresh) {
        GalleryPerformance.forceLayoutRefresh();
    } else {
        console.warn('GalleryPerformance.forceLayoutRefresh not available');
    }
};

// Additional debug and test functions
window.debugGalleryGrid = () => {
    console.log('=== Gallery Grid Debug Info ===');
    const galleryGrid = document.getElementById('gallery-grid');
    if (galleryGrid) {
        console.log('Gallery grid found:', galleryGrid);
        console.log('Grid children count:', galleryGrid.children.length);
        console.log('Grid display style:', galleryGrid.style.display);
        console.log('Grid classes:', galleryGrid.className);
        
        const columns = galleryGrid.querySelectorAll('.col-lg-4, .col-md-6, .col-sm-12');
        console.log('Column elements found:', columns.length);
        
        columns.forEach((column, index) => {
            console.log(`Column ${index}:`, {
                classes: column.className,
                display: column.style.display,
                width: column.style.width,
                hasGalleryItem: column.querySelector('.gallery-item') !== null
            });
        });
        
        const galleryItems = galleryGrid.querySelectorAll('.gallery-item');
        console.log('Gallery items found:', galleryItems.length);
        
        galleryItems.forEach((item, index) => {
            console.log(`Gallery item ${index}:`, {
                classes: item.className,
                hasImage: item.querySelector('.card-img-top') !== null,
                imageSrc: item.querySelector('.card-img-top')?.src
            });
        });
    } else {
        console.warn('Gallery grid not found');
    }
};

window.testInfiniteScroll = () => {
    console.log('=== Testing Infinite Scroll ===');
    if (typeof GalleryPerformance !== 'undefined' && GalleryPerformance.loadMoreArtworks) {
        GalleryPerformance.loadMoreArtworks();
    } else {
        console.warn('GalleryPerformance.loadMoreArtworks not available');
    }
};

window.forceImmediateLayoutRefresh = () => {
    if (typeof GalleryPerformance !== 'undefined' && GalleryPerformance.forceImmediateLayoutRefresh) {
        GalleryPerformance.forceImmediateLayoutRefresh();
    } else {
        console.warn('GalleryPerformance.forceImmediateLayoutRefresh not available');
    }
};

// Comprehensive debug function for infinite scroll issues
window.debugInfiniteScrollIssue = () => {
    console.log('=== Infinite Scroll Issue Debug ===');
    
    // Check gallery state
    if (typeof GalleryState !== 'undefined') {
        console.log('GalleryState:', {
            currentPage: GalleryState.currentPage,
            artworksPerPage: GalleryState.artworksPerPage,
            totalArtworks: GalleryState.displayedArtworks?.length || 0,
            hasMore: GalleryState.displayedArtworks ? 
                (GalleryState.currentPage * GalleryState.artworksPerPage) < GalleryState.displayedArtworks.length : false
        });
    } else {
        console.warn('GalleryState not available');
    }
    
    // Check performance state
    if (typeof GalleryPerformance !== 'undefined') {
        console.log('GalleryPerformance:', {
            isLoading: GalleryPerformance.isLoading,
            hasMoreArtworks: GalleryPerformance.hasMoreArtworks,
            observer: GalleryPerformance.observer ? 'Available' : 'Not available'
        });
    } else {
        console.warn('GalleryPerformance not available');
    }
    
    // Check DOM structure
    const galleryGrid = document.getElementById('gallery-grid');
    if (galleryGrid) {
        console.log('Gallery Grid DOM:', {
            element: galleryGrid,
            className: galleryGrid.className,
            childrenCount: galleryGrid.children.length,
            computedStyle: window.getComputedStyle(galleryGrid)
        });
        
        // Check for Bootstrap row structure
        if (galleryGrid.classList.contains('row')) {
            console.log('✅ Bootstrap row detected');
        } else {
            console.warn('❌ Bootstrap row not detected');
        }
        
        if (galleryGrid.classList.contains('g-2')) {
            console.log('✅ Bootstrap g-2 gutters detected');
        } else {
            console.warn('❌ Bootstrap g-2 gutters not detected');
        }
        
        // Check column structure
        const columns = galleryGrid.querySelectorAll('.col-lg-4, .col-md-6, .col-sm-12');
        console.log(`Found ${columns.length} column elements`);
        
        columns.forEach((col, index) => {
            const computedStyle = window.getComputedStyle(col);
            console.log(`Column ${index}:`, {
                classes: col.className,
                display: computedStyle.display,
                flex: computedStyle.flex,
                maxWidth: computedStyle.maxWidth,
                width: computedStyle.width,
                hasGalleryItem: col.querySelector('.gallery-item') !== null
            });
        });
    } else {
        console.error('❌ Gallery grid not found');
    }
    
    // Check sentinel
    const sentinel = document.getElementById('scroll-sentinel');
    if (sentinel) {
        console.log('✅ Scroll sentinel found:', sentinel);
        console.log('Sentinel innerHTML:', sentinel.innerHTML);
        console.log('Sentinel parent:', sentinel.parentElement);
    } else {
        console.warn('❌ Scroll sentinel not found');
    }
};

// Additional debug function for filter issues
window.debugFilterIssue = () => {
    console.log('=== Filter Issue Debug ===');
    
    if (typeof GalleryState !== 'undefined') {
        console.log('Current filter:', GalleryState.currentFilter);
        console.log('Total artworks:', GalleryState.artworkData?.length || 0);
        console.log('Filtered artworks:', GalleryState.displayedArtworks?.length || 0);
        console.log('Current page:', GalleryState.currentPage);
        console.log('Artworks per page:', GalleryState.artworksPerPage);
        
        const totalFiltered = GalleryState.displayedArtworks?.length || 0;
        const currentLoaded = GalleryState.currentPage * GalleryState.artworksPerPage;
        const hasMore = currentLoaded < totalFiltered;
        
        console.log(`Filter analysis: ${totalFiltered} total filtered, ${currentLoaded} loaded, has more: ${hasMore}`);
    }
    
    if (typeof GalleryPerformance !== 'undefined') {
        console.log('Infinite scroll state:', {
            isLoading: GalleryPerformance.isLoading,
            hasMoreArtworks: GalleryPerformance.hasMoreArtworks
        });
    }
};

// Manual test function for filter reset
window.testFilterReset = (filterName = 'Art School') => {
    console.log(`=== Testing Filter Reset for: ${filterName} ===`);
    
    if (typeof GalleryCore !== 'undefined' && GalleryCore.filterGallery) {
        // Reset to page 1 manually
        if (typeof GalleryState !== 'undefined') {
            GalleryState.currentPage = 1;
            console.log('Manually reset GalleryState.currentPage to 1');
        }
        
        // Apply the filter
        GalleryCore.filterGallery(filterName);
        
        console.log('Filter applied, checking state...');
        setTimeout(() => {
            debugFilterIssue();
        }, 500);
    } else {
        console.warn('GalleryCore.filterGallery not available');
    }
};

// Manual test function to verify infinite scroll pagination
window.testInfiniteScrollPagination = () => {
    console.log('=== Testing Infinite Scroll Pagination ===');
    
    if (typeof GalleryState !== 'undefined') {
        console.log('Current state:');
        console.log('- Total artworks:', GalleryState.displayedArtworks?.length || 0);
        console.log('- Current page:', GalleryState.currentPage);
        console.log('- Artworks per page:', GalleryState.artworksPerPage);
        console.log('- Currently loaded:', GalleryState.currentPage * GalleryState.artworksPerPage);
        
        const totalArtworks = GalleryState.displayedArtworks?.length || 0;
        const currentLoaded = GalleryState.currentPage * GalleryState.artworksPerPage;
        const hasMore = currentLoaded < totalArtworks;
        
        console.log(`- Has more artworks: ${hasMore}`);
        console.log(`- Remaining artworks: ${totalArtworks - currentLoaded}`);
        
        if (typeof GalleryPerformance !== 'undefined') {
            console.log('Infinite scroll state:');
            console.log('- isLoading:', GalleryPerformance.isLoading);
            console.log('- hasMoreArtworks:', GalleryPerformance.hasMoreArtworks);
            console.log('- observer:', GalleryPerformance.observer ? 'Active' : 'None');
        }
        
        // Check DOM state
        const galleryGrid = document.getElementById('gallery-grid');
        if (galleryGrid) {
            const items = galleryGrid.querySelectorAll('.gallery-item');
            console.log(`- DOM items count: ${items.length}`);
        }
        
        const sentinel = document.getElementById('scroll-sentinel');
        console.log(`- Sentinel element: ${sentinel ? 'Present' : 'Missing'}`);
    }
}; 

/**
 * Mobile Performance Optimizations
 * Enhanced performance features specifically for mobile devices
 */

const MobilePerformance = {
    // Mobile detection - DISABLED to prevent responsive changes
    isMobile: () => {
        return false; // Always return false to prevent responsive changes
    },

    // Initialize mobile performance optimizations - DISABLED
    initialize() {
        // Disabled to prevent responsive changes
        return;
    },

    // Optimize images for mobile
    setupImageOptimization() {
        // Use smaller images on mobile
        const images = document.querySelectorAll('img[data-mobile-src]');
        images.forEach(img => {
            if (img.dataset.mobileSrc) {
                img.src = img.dataset.mobileSrc;
            }
        });

        // Lazy load with intersection observer
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.classList.remove('lazy');
                            imageObserver.unobserve(img);
                        }
                    }
                });
            }, {
                rootMargin: '50px 0px',
                threshold: 0.1
            });

            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        }
    },

    // Enhanced touch optimizations with gestures
    setupTouchOptimizations() {
        this.setupSwipeNavigation();
        this.setupPinchToZoom();
        this.setupPullToRefresh();
        this.setupTouchFeedback();
    },

    // Setup swipe navigation for modals
    setupSwipeNavigation() {
        let startX = 0;
        let startY = 0;
        let currentX = 0;
        let currentY = 0;
        let isSwiping = false;
        const threshold = 50; // Minimum distance for swipe

        const modal = document.querySelector('.modal.show');
        if (!modal) return;

        const handleTouchStart = (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
            isSwiping = false;
        };

        const handleTouchMove = (e) => {
            if (!startX || !startY) return;

            currentX = e.touches[0].clientX;
            currentY = e.touches[0].clientY;

            const diffX = startX - currentX;
            const diffY = startY - currentY;

            // Check if it's a horizontal swipe
            if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > threshold) {
                isSwiping = true;
                e.preventDefault();
                
                // Add visual feedback
                const modalContent = modal.querySelector('.modal-content');
                if (modalContent) {
                    const translateX = diffX > 0 ? -diffX * 0.3 : diffX * 0.3;
                    modalContent.style.transform = `translateX(${translateX}px)`;
                    modalContent.style.transition = 'none';
                }
            }
        };

        const handleTouchEnd = (e) => {
            if (!isSwiping) return;

            const diffX = startX - currentX;
            const modalContent = modal.querySelector('.modal-content');

            if (modalContent) {
                modalContent.style.transition = 'transform 0.3s ease';
                modalContent.style.transform = 'translateX(0)';
            }

            // Trigger navigation based on swipe direction
            if (Math.abs(diffX) > threshold) {
                if (diffX > 0) {
                    // Swipe left - next image
                    this.navigateToNextImage();
                } else {
                    // Swipe right - previous image
                    this.navigateToPrevImage();
                }
            }

            // Reset
            startX = 0;
            startY = 0;
            isSwiping = false;
        };

        modal.addEventListener('touchstart', handleTouchStart, { passive: false });
        modal.addEventListener('touchmove', handleTouchMove, { passive: false });
        modal.addEventListener('touchend', handleTouchEnd, { passive: false });
    },

    // Setup pinch-to-zoom functionality
    setupPinchToZoom() {
        let initialDistance = 0;
        let currentScale = 1;
        const minScale = 0.5;
        const maxScale = 3;

        const modal = document.querySelector('.modal.show');
        if (!modal) return;

        const modalImage = modal.querySelector('.modal-image');
        if (!modalImage) return;

        const getDistance = (touches) => {
            return Math.sqrt(
                Math.pow(touches[0].clientX - touches[1].clientX, 2) +
                Math.pow(touches[0].clientY - touches[1].clientY, 2)
            );
        };

        const handleTouchStart = (e) => {
            if (e.touches.length === 2) {
                initialDistance = getDistance(e.touches);
                e.preventDefault();
            }
        };

        const handleTouchMove = (e) => {
            if (e.touches.length === 2) {
                const currentDistance = getDistance(e.touches);
                const scale = currentDistance / initialDistance;
                
                currentScale = Math.max(minScale, Math.min(maxScale, scale));
                
                modalImage.style.transform = `scale(${currentScale})`;
                e.preventDefault();
            }
        };

        const handleTouchEnd = (e) => {
            if (e.touches.length < 2) {
                initialDistance = 0;
            }
        };

        // Double tap to reset zoom
        let lastTap = 0;
        const handleDoubleTap = (e) => {
            const currentTime = new Date().getTime();
            const tapLength = currentTime - lastTap;
            
            if (tapLength < 500 && tapLength > 0) {
                // Double tap detected
                currentScale = 1;
                modalImage.style.transform = 'scale(1)';
                e.preventDefault();
            }
            lastTap = currentTime;
        };

        modalImage.addEventListener('touchstart', handleTouchStart, { passive: false });
        modalImage.addEventListener('touchmove', handleTouchMove, { passive: false });
        modalImage.addEventListener('touchend', handleTouchEnd, { passive: false });
        modalImage.addEventListener('touchend', handleDoubleTap, { passive: false });
    },

    // Setup pull-to-refresh functionality
    setupPullToRefresh() {
        let pullStartY = 0;
        let pullCurrentY = 0;
        let isPulling = false;
        const threshold = 100;
        let pullIndicator = null;

        const createPullIndicator = () => {
            const indicator = document.createElement('div');
            indicator.id = 'pull-refresh-indicator';
            indicator.innerHTML = `
                <div class="pull-indicator-content">
                    <i class="fas fa-arrow-down"></i>
                    <span>Pull to refresh</span>
                </div>
            `;
            indicator.style.cssText = `
                position: fixed;
                top: -60px;
                left: 0;
                right: 0;
                height: 60px;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 9999;
                transition: top 0.3s ease;
            `;
            document.body.appendChild(indicator);
            return indicator;
        };

        const handleTouchStart = (e) => {
            if (window.scrollY === 0) {
                pullStartY = e.touches[0].clientY;
                isPulling = false;
            }
        };

        const handleTouchMove = (e) => {
            if (window.scrollY === 0 && pullStartY > 0) {
                pullCurrentY = e.touches[0].clientY;
                const diffY = pullCurrentY - pullStartY;

                if (diffY > 0 && diffY > 20) {
                    isPulling = true;
                    
                    if (!pullIndicator) {
                        pullIndicator = createPullIndicator();
                    }

                    const pullDistance = Math.min(diffY, threshold);
                    const indicatorTop = -60 + (pullDistance / threshold) * 60;
                    pullIndicator.style.top = indicatorTop + 'px';

                    // Add resistance to scroll
                    e.preventDefault();
                }
            }
        };

        const handleTouchEnd = (e) => {
            if (isPulling && pullIndicator) {
                const diffY = pullCurrentY - pullStartY;
                
                if (diffY > threshold) {
                    // Trigger refresh
                    pullIndicator.innerHTML = `
                        <div class="pull-indicator-content">
                            <i class="fas fa-spinner fa-spin"></i>
                            <span>Refreshing...</span>
                        </div>
                    `;
                    
                    // Refresh the gallery
                    setTimeout(() => {
                        if (typeof GalleryState !== 'undefined') {
                            GalleryState.currentPage = 1;
                            GalleryState.displayedArtworks = [...GalleryState.artworkData];
                            if (typeof populateGallery === 'function') {
                                populateGallery();
                            }
                        }
                        
                        // Hide indicator
                        pullIndicator.style.top = '-60px';
                        setTimeout(() => {
                            if (pullIndicator) {
                                pullIndicator.remove();
                                pullIndicator = null;
                            }
                        }, 300);
                    }, 1000);
                } else {
                    // Hide indicator without refresh
                    pullIndicator.style.top = '-60px';
                    setTimeout(() => {
                        if (pullIndicator) {
                            pullIndicator.remove();
                            pullIndicator = null;
                        }
                    }, 300);
                }
            }
            
            startY = 0;
            isPulling = false;
        };

        document.addEventListener('touchstart', handleTouchStart, { passive: false });
        document.addEventListener('touchmove', handleTouchMove, { passive: false });
        document.addEventListener('touchend', handleTouchEnd, { passive: false });
    },

    // Setup touch feedback (haptic feedback for mobile)
    setupTouchFeedback() {
        const handleTouchFeedback = (e) => {
            // Add visual feedback
            const target = e.target;
            if (target.classList.contains('gallery-item') || 
                target.classList.contains('filter-btn') ||
                target.classList.contains('btn')) {
                
                target.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    target.style.transform = '';
                }, 150);
            }

            // Haptic feedback (if supported)
            if (navigator.vibrate) {
                navigator.vibrate(10);
            }
        };

        document.addEventListener('touchstart', handleTouchFeedback, { passive: true });
    },

    // Navigation helpers for swipe gestures
    navigateToNextImage() {
        const nextBtn = document.querySelector('.modal-nav.next');
        if (nextBtn) {
            nextBtn.click();
        }
    },

    navigateToPrevImage() {
        const prevBtn = document.querySelector('.modal-nav.prev');
        if (prevBtn) {
            prevBtn.click();
        }
    },

    // Optimize scroll performance
    setupScrollOptimizations() {
        let ticking = false;
        
        const updateScroll = () => {
            // Update scroll-based animations
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('[data-parallax]');
            
            parallaxElements.forEach(element => {
                const speed = element.dataset.parallax || 0.5;
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
            
            ticking = false;
        };

        const requestTick = () => {
            if (!ticking) {
                requestAnimationFrame(updateScroll);
                ticking = true;
            }
        };

        window.addEventListener('scroll', requestTick, {passive: true});
    },

    // Memory management for mobile
    setupMemoryManagement() {
        // Clean up event listeners when elements are removed
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                mutation.removedNodes.forEach((node) => {
                    if (node.nodeType === 1) { // Element node
                        // Clean up any stored references
                        if (node._eventListeners) {
                            node._eventListeners.forEach(({event, handler}) => {
                                node.removeEventListener(event, handler);
                            });
                            delete node._eventListeners;
                        }
                    }
                });
            });
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });

        // Reduce memory usage on page visibility change
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                // Pause animations and heavy operations
                this.pauseHeavyOperations();
            } else {
                // Resume operations
                this.resumeHeavyOperations();
            }
        });
    },

    // Network optimizations
    setupNetworkOptimizations() {
        // Preload critical resources
        const criticalResources = [
            'assets/css/art-gallery-clean.min.css',
            'assets/js/art-gallery-core.js'
        ];

        criticalResources.forEach(resource => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.href = resource;
            link.as = resource.endsWith('.css') ? 'style' : 'script';
            document.head.appendChild(link);
        });

        // Service worker for caching
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw-mobile.js')
                .then(registration => {
                    console.log('Mobile service worker registered');
                })
                .catch(error => {
                    console.log('Mobile service worker registration failed:', error);
                });
        }
    },

    // Pause heavy operations when page is hidden
    pauseHeavyOperations() {
        // Pause animations
        document.body.style.setProperty('--animation-play-state', 'paused');
        
        // Pause video elements
        document.querySelectorAll('video').forEach(video => {
            video.pause();
        });
    },

    // Resume operations when page becomes visible
    resumeHeavyOperations() {
        // Resume animations
        document.body.style.setProperty('--animation-play-state', 'running');
    },

    // Optimize gallery loading for mobile
    optimizeGalleryLoading() {
        const galleryItems = document.querySelectorAll('.gallery-item');
        
        // Load images in batches
        const batchSize = 6; // Smaller batches for mobile
        let currentBatch = 0;
        
        const loadBatch = () => {
            const start = currentBatch * batchSize;
            const end = start + batchSize;
            const batch = Array.from(galleryItems).slice(start, end);
            
            batch.forEach(item => {
                const img = item.querySelector('img[data-src]');
                if (img) {
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                }
            });
            
            currentBatch++;
            
            if (end < galleryItems.length) {
                setTimeout(loadBatch, 100); // Small delay between batches
            }
        };
        
        loadBatch();
    },

    // Battery-aware optimizations
    setupBatteryOptimizations() {
        if ('getBattery' in navigator) {
            navigator.getBattery().then(battery => {
                if (battery.level < 0.2) {
                    // Low battery mode
                    this.enableLowBatteryMode();
                }
                
                battery.addEventListener('levelchange', () => {
                    if (battery.level < 0.2) {
                        this.enableLowBatteryMode();
                    } else {
                        this.disableLowBatteryMode();
                    }
                });
            });
        }
    },

    // Enable low battery mode
    enableLowBatteryMode() {
        document.body.classList.add('low-battery-mode');
        
        // Reduce animations
        document.body.style.setProperty('--animation-duration', '0.1s');
        
        // Use lower quality images
        const images = document.querySelectorAll('img[data-low-battery-src]');
        images.forEach(img => {
            if (img.dataset.lowBatterySrc) {
                img.src = img.dataset.lowBatterySrc;
            }
        });
    },

    // Disable low battery mode
    disableLowBatteryMode() {
        document.body.classList.remove('low-battery-mode');
        document.body.style.removeProperty('--animation-duration');
    }
};

// Initialize mobile performance optimizations
document.addEventListener('DOMContentLoaded', () => {
    MobilePerformance.initialize();
});

// Export for use in other modules
window.MobilePerformance = MobilePerformance; 