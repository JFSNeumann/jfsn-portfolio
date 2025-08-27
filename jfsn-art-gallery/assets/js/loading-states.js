// Enhanced Loading States & Page Transitions
class LoadingManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupPageLoading();
        this.setupGalleryLoading();
        this.setupScrollAnimations();
        this.setupImageLoading();
    }

    setupPageLoading() {
        // Show loading overlay on page load
        const pageLoading = document.querySelector('.page-loading');
        const pageWrapper = document.querySelector('.page-wrapper');
        const loadingProgress = document.querySelector('.loading-progress');

        if (pageLoading) {
            // Simulate loading progress
            let progress = 0;
            const progressInterval = setInterval(() => {
                progress += Math.random() * 15;
                if (progress >= 100) {
                    progress = 100;
                    clearInterval(progressInterval);
                    this.hidePageLoading();
                }
                if (loadingProgress) {
                    loadingProgress.style.width = progress + '%';
                }
            }, 100);

            // Fallback: hide loading after 3 seconds
            setTimeout(() => {
                this.hidePageLoading();
            }, 3000);
        }
    }

    hidePageLoading() {
        const pageLoading = document.querySelector('.page-loading');
        const pageWrapper = document.querySelector('.page-wrapper');
        const loadingProgress = document.querySelector('.loading-progress');

        if (pageLoading) {
            pageLoading.classList.add('fade-out');
            setTimeout(() => {
                pageLoading.style.display = 'none';
            }, 500);
        }

        if (pageWrapper) {
            setTimeout(() => {
                pageWrapper.classList.add('loaded');
            }, 100);
        }

        if (loadingProgress) {
            loadingProgress.style.width = '100%';
            setTimeout(() => {
                loadingProgress.style.opacity = '0';
            }, 500);
        }

        // Trigger hero animations
        this.animateHero();
    }

    animateHero() {
        const hero = document.querySelector('.hero');
        const heroImage = document.querySelector('.hero-image');

        if (hero) {
            setTimeout(() => {
                hero.classList.add('loaded');
            }, 200);
        }

        if (heroImage) {
            setTimeout(() => {
                heroImage.classList.add('loaded');
            }, 400);
        }
    }

    setupGalleryLoading() {
        // Show skeleton loading for gallery
        const galleryGrid = document.getElementById('gallery-grid');
        const loadingSkeleton = document.getElementById('loading-skeleton');

        if (galleryGrid && loadingSkeleton) {
            // Show skeleton while gallery loads
            loadingSkeleton.style.display = 'block';
            galleryGrid.style.display = 'none';

            // Simulate gallery loading
            setTimeout(() => {
                loadingSkeleton.style.display = 'none';
                galleryGrid.style.display = 'block';
                this.animateGalleryItems();
            }, 1500);
        }
    }

    animateGalleryItems() {
        const galleryContainer = document.querySelector('.gallery-container');
        const galleryItems = document.querySelectorAll('.gallery-item');

        if (galleryContainer) {
            galleryContainer.classList.add('loaded');
        }

        // Animate gallery items with staggered delay
        galleryItems.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('loaded');
            }, index * 100);
        });
    }

    setupScrollAnimations() {
        // Intersection Observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        // Observe elements with section-fade-in class
        document.querySelectorAll('.section-fade-in').forEach(el => {
            observer.observe(el);
        });
    }

    setupImageLoading() {
        // Handle image loading with skeleton states
        const images = document.querySelectorAll('img[data-src]');
        
        images.forEach(img => {
            const container = img.closest('.gallery-item');
            
            if (container) {
                container.classList.add('loading');
                
                img.addEventListener('load', () => {
                    container.classList.remove('loading');
                    container.classList.add('loaded');
                });

                img.addEventListener('error', () => {
                    container.classList.remove('loading');
                    container.classList.add('error');
                });
            }
        });
    }

    // Method to show loading more indicator
    showLoadingMore() {
        const loadingMore = document.getElementById('loading-more');
        if (loadingMore) {
            loadingMore.style.display = 'block';
            setTimeout(() => {
                loadingMore.classList.add('visible');
            }, 10);
        }
    }

    // Method to hide loading more indicator
    hideLoadingMore() {
        const loadingMore = document.getElementById('loading-more');
        if (loadingMore) {
            loadingMore.classList.remove('visible');
            setTimeout(() => {
                loadingMore.style.display = 'none';
            }, 500);
        }
    }

    // Method to show no results with animation
    showNoResults() {
        const noResults = document.getElementById('no-results');
        if (noResults) {
            noResults.style.display = 'block';
            setTimeout(() => {
                noResults.classList.add('visible');
            }, 10);
        }
    }

    // Method to hide no results
    hideNoResults() {
        const noResults = document.getElementById('no-results');
        if (noResults) {
            noResults.classList.remove('visible');
            setTimeout(() => {
                noResults.style.display = 'none';
            }, 500);
        }
    }
}

// Initialize loading manager when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.loadingManager = new LoadingManager();
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = LoadingManager;
} 