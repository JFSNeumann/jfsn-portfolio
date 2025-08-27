/**
 * Aggressive Image Optimization Script
 * Addresses Lighthouse performance issues:
 * - Lazy loading for off-screen images
 * - Responsive image loading with WebP/AVIF
 * - Proper image sizing and compression
 * - Better caching strategies
 */

class ImageOptimizer {
    constructor() {
        this.observer = null;
        this.supportedFormats = this.detectSupportedFormats();
        this.imageCache = new Map();
        this.init();
    }

    detectSupportedFormats() {
        const canvas = document.createElement('canvas');
        canvas.width = 1;
        canvas.height = 1;
        
        return {
            webp: canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0,
            avif: canvas.toDataURL('image/avif').indexOf('data:image/avif') === 0
        };
    }

    init() {
        this.initIntersectionObserver();
        this.optimizeExistingImages();
        this.handleDynamicContent();
        this.preloadCriticalImages();
    }

    initIntersectionObserver() {
        const options = {
            root: null,
            rootMargin: '100px 0px', // Start loading 100px before image enters viewport
            threshold: 0.01
        };

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.loadImage(entry.target);
                    this.observer.unobserve(entry.target);
                }
            });
        }, options);
    }

    optimizeExistingImages() {
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            this.optimizeImage(img);
            if (img.dataset.lazy !== 'false') {
                this.observer.observe(img);
            }
        });
    }

    optimizeImage(img) {
        // Set loading attribute for native lazy loading
        img.loading = 'lazy';
        
        // Add decoding attribute for better performance
        img.decoding = 'async';
        
        // Set proper sizes attribute if not present
        if (!img.sizes) {
            const rect = img.getBoundingClientRect();
            if (rect.width > 0) {
                img.sizes = this.calculateSizes(rect.width);
            }
        }
        
        // Add error handling
        img.onerror = () => {
            this.handleImageError(img);
        };

        // Optimize src if it's a regular image and we know it has an optimized version
        if (img.src && !img.dataset.optimized) {
            const optimizedSrc = this.getOptimizedSrc(img.src);
            if (optimizedSrc !== img.src) {
                // Only optimize if we're confident the optimized version exists
                const fileName = img.src.split('/').pop();
                const knownOptimizedImages = ['me-for-website.png', 'landings.jpg', 'zlandings.jpg'];
                
                if (knownOptimizedImages.includes(fileName)) {
                    img.dataset.originalSrc = img.src;
                    img.src = optimizedSrc;
                    img.dataset.optimized = 'true';
                }
            }
        }
    }

    calculateSizes(width) {
        if (width <= 400) return '100vw';
        if (width <= 768) return '50vw';
        if (width <= 1200) return '33vw';
        return '25vw';
    }

    loadImage(img) {
        const src = img.dataset.src;
        const srcset = img.dataset.srcset;
        
        if (src) {
            // Load optimized source
            img.src = this.getOptimizedSrc(src);
        }
        
        if (srcset) {
            // Load optimized srcset
            img.srcset = this.getOptimizedSrcset(srcset);
        }
        
        // Remove data attributes
        img.removeAttribute('data-src');
        img.removeAttribute('data-srcset');
        
        // Add loaded class for styling
        img.classList.add('loaded');
    }

    getOptimizedSrc(originalSrc) {
        // Skip if already optimized
        if (originalSrc.includes('.webp') || originalSrc.includes('.avif')) {
            return originalSrc;
        }

        // Only convert specific images we know have optimized versions
        const fileName = originalSrc.split('/').pop();
        
        // Specific optimizations for known images
        if (fileName === 'me-for-website.png') {
            return originalSrc.replace('.png', '-400.webp');
        } else if (fileName === 'landings.jpg') {
            return originalSrc.replace('.jpg', '.webp');
        } else if (fileName === 'zlandings.jpg') {
            return originalSrc.replace('.jpg', '-400.webp');
        }
        
        // Return original for all other images to prevent 404s
        return originalSrc;
    }

    getOptimizedSrcset(srcset) {
        return srcset.split(',').map(src => {
            const [url, width] = src.trim().split(' ');
            return `${this.getOptimizedSrc(url)} ${width}`;
        }).join(', ');
    }

    handleImageError(img) {
        // Try fallback formats
        const originalSrc = img.dataset.originalSrc || img.src;
        
        if (img.src.includes('.avif')) {
            // Fallback to WebP
            img.src = originalSrc.replace(/\.(jpg|jpeg|png|avif)$/i, '.webp');
        } else if (img.src.includes('.webp')) {
            // Fallback to original format
            img.src = originalSrc.replace(/\.(webp|avif)$/i, '.jpg');
        } else {
            // Hide image if all formats fail
            img.style.display = 'none';
            console.warn(`Image failed to load: ${img.src}`);
        }
    }

    handleDynamicContent() {
        // Watch for dynamically added images
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                mutation.addedNodes.forEach((node) => {
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        const images = node.querySelectorAll ? 
                            node.querySelectorAll('img') : 
                            (node.tagName === 'IMG' ? [node] : []);
                        
                        images.forEach(img => {
                            this.optimizeImage(img);
                            if (img.dataset.lazy !== 'false') {
                                this.observer.observe(img);
                            }
                        });
                    }
                });
            });
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    preloadCriticalImages() {
        // Preload only the most critical images
        const criticalImages = [
            'web/art0485.avif',
            'web/art0483.avif'
        ];

        criticalImages.forEach(url => {
            if (this.imageCache.has(url)) return;
            
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'image';
            link.href = this.getOptimizedSrc(url);
            link.onerror = () => link.remove();
            document.head.appendChild(link);
            
            this.imageCache.set(url, true);
        });
    }

    // Utility method to create responsive images
    createResponsiveImage(originalSrc, sizes = [400, 800, 1200]) {
        const srcset = sizes.map(size => {
            const optimizedSrc = this.getOptimizedSrc(originalSrc);
            return `${optimizedSrc.replace(/\.(webp|avif|jpg|jpeg|png)$/i, `-${size}.$1`)} ${size}w`;
        }).join(', ');

        return {
            src: this.getOptimizedSrc(originalSrc),
            srcset: srcset,
            sizes: '(max-width: 400px) 100vw, (max-width: 800px) 50vw, 33vw'
        };
    }
}

// Initialize image optimizer
window.imageOptimizer = new ImageOptimizer(); 