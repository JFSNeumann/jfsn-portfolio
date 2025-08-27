/**
 * Virtual Gallery System for 1000+ Images
 * Enterprise-grade performance with lazy loading and chunked metadata
 */

class VirtualGallery {
    constructor(options = {}) {
        this.container = options.container || document.getElementById('galleryGrid');
        this.itemHeight = options.itemHeight || 350;
        this.itemsPerRow = options.itemsPerRow || 3;
        this.visibleRows = options.visibleRows || 6;
        this.bufferRows = options.bufferRows || 2;
        
        // Performance settings
        this.chunkSize = 100;
        this.metadataCache = new Map();
        this.imageCache = new Map();
        this.intersectionObserver = null;
        
        // State
        this.totalItems = 0;
        this.currentFilter = 'all';
        this.searchQuery = '';
        this.renderedItems = new Set();
        
        this.init();
    }

    async init() {
        console.log('🚀 Initializing Virtual Gallery for 1000+ images...');
        
        // Load metadata index
        await this.loadMetadataIndex();
        
        // Setup virtual scrolling
        this.setupVirtualScrolling();
        
        // Setup intersection observer for lazy loading
        this.setupIntersectionObserver();
        
        // Initial render
        this.render();
        
        console.log(`✅ Virtual Gallery ready: ${this.totalItems} items`);
    }

    async loadMetadataIndex() {
        try {
            const response = await fetch('/metadata-chunks/index.json');
            this.metadataIndex = await response.json();
            
            // Calculate total items
            this.totalItems = Object.values(this.metadataIndex.categories)
                .reduce((sum, cat) => sum + cat.totalItems, 0);
                
            console.log(`📊 Metadata index loaded: ${this.totalItems} total items`);
        } catch (error) {
            console.error('❌ Failed to load metadata index:', error);
            // Fallback to original metadata
            await this.loadLegacyMetadata();
        }
    }

    async loadLegacyMetadata() {
        const response = await fetch('/metadata/metadata.json');
        const metadata = await response.json();
        this.totalItems = metadata.length;
        this.legacyMetadata = metadata;
    }

    setupVirtualScrolling() {
        // Create virtual container with calculated height
        const totalRows = Math.ceil(this.totalItems / this.itemsPerRow);
        const totalHeight = totalRows * this.itemHeight;
        
        this.container.style.height = `${totalHeight}px`;
        this.container.style.position = 'relative';
        
        // Throttled scroll handler
        let scrollTimeout;
        window.addEventListener('scroll', () => {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => this.handleScroll(), 16); // 60fps
        });
    }

    setupIntersectionObserver() {
        this.intersectionObserver = new IntersectionObserver(
            (entries) => this.handleIntersection(entries),
            {
                rootMargin: '200px', // Load images 200px before they're visible
                threshold: 0.1
            }
        );
    }

    handleScroll() {
        const scrollTop = window.pageYOffset;
        const viewportHeight = window.innerHeight;
        
        // Calculate visible range
        const startRow = Math.floor(scrollTop / this.itemHeight) - this.bufferRows;
        const endRow = Math.ceil((scrollTop + viewportHeight) / this.itemHeight) + this.bufferRows;
        
        const startIndex = Math.max(0, startRow * this.itemsPerRow);
        const endIndex = Math.min(this.totalItems, endRow * this.itemsPerRow);
        
        this.renderRange(startIndex, endIndex);
    }

    async renderRange(startIndex, endIndex) {
        // Remove items outside range
        this.cleanupOutsideRange(startIndex, endIndex);
        
        // Render new items in range
        for (let i = startIndex; i < endIndex; i++) {
            if (!this.renderedItems.has(i)) {
                await this.renderItem(i);
            }
        }
    }

    async renderItem(index) {
        try {
            // Get metadata for this item
            const metadata = await this.getItemMetadata(index);
            if (!metadata) return;

            // Create DOM element
            const element = this.createItemElement(metadata, index);
            
            // Position element
            const row = Math.floor(index / this.itemsPerRow);
            const col = index % this.itemsPerRow;
            
            element.style.position = 'absolute';
            element.style.top = `${row * this.itemHeight}px`;
            element.style.left = `${(col / this.itemsPerRow) * 100}%`;
            element.style.width = `${100 / this.itemsPerRow}%`;
            element.style.height = `${this.itemHeight}px`;
            
            // Add to container
            this.container.appendChild(element);
            this.renderedItems.add(index);
            
            // Setup lazy loading for images
            const img = element.querySelector('.gallery-image');
            if (img) {
                this.intersectionObserver.observe(img);
            }
            
        } catch (error) {
            console.error(`❌ Failed to render item ${index}:`, error);
        }
    }

    async getItemMetadata(index) {
        // Determine which chunk contains this item
        let currentIndex = 0;
        
        for (const [category, categoryData] of Object.entries(this.metadataIndex.categories)) {
            if (index < currentIndex + categoryData.totalItems) {
                const localIndex = index - currentIndex;
                return await this.loadItemFromCategory(category, localIndex);
            }
            currentIndex += categoryData.totalItems;
        }
        
        return null;
    }

    async loadItemFromCategory(category, localIndex) {
        const categoryData = this.metadataIndex.categories[category];
        
        // Find which chunk contains this item
        let chunkStartIndex = 0;
        for (const chunk of categoryData.chunks) {
            if (localIndex < chunkStartIndex + chunk.count) {
                const chunkData = await this.loadChunk(chunk.file);
                return chunkData[localIndex - chunkStartIndex];
            }
            chunkStartIndex += chunk.count;
        }
        
        return null;
    }

    async loadChunk(filename) {
        if (this.metadataCache.has(filename)) {
            return this.metadataCache.get(filename);
        }
        
        try {
            const response = await fetch(`/metadata-chunks/${filename}`);
            const data = await response.json();
            
            // Cache with size limit (keep only 20 chunks in memory)
            if (this.metadataCache.size > 20) {
                const firstKey = this.metadataCache.keys().next().value;
                this.metadataCache.delete(firstKey);
            }
            
            this.metadataCache.set(filename, data);
            return data;
            
        } catch (error) {
            console.error(`❌ Failed to load chunk ${filename}:`, error);
            return [];
        }
    }

    createItemElement(metadata, index) {
        const div = document.createElement('div');
        div.className = 'gallery-item virtual-item';
        div.dataset.index = index;
        
        // Get image ID for paths
        const imageId = metadata.file.replace('art', '').replace('.avif', '').padStart(4, '0');
        
        div.innerHTML = `
            <div class="gallery-image-container">
                <img class="gallery-image" 
                     data-src="/thumbs/art${imageId}.avif"
                     data-full="/full/art${imageId}.avif"
                     alt="${metadata.title}"
                     loading="lazy">
                
                <a href="/full/art${imageId}.avif" 
                   data-fancybox="gallery" 
                   data-caption="${metadata.title} - ${metadata.category}"
                   class="fancybox-trigger">
                    <div class="fancybox-overlay">
                        <span class="fancybox-icon">🔍</span>
                        <span class="fancybox-text">Transform & View</span>
                    </div>
                </a>
            </div>
            
            <div class="gallery-info">
                <h3 class="gallery-title">${metadata.title}</h3>
                <span class="gallery-category">${metadata.category}</span>
                <div class="gallery-meta">
                    <span><strong>Format:</strong> AVIF</span>
                    <span><strong>Keywords:</strong> ${metadata.keywords?.slice(0, 2).join(', ') || 'N/A'}</span>
                </div>
            </div>
        `;
        
        return div;
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                const src = img.dataset.src;
                
                if (src && !img.src) {
                    // Load thumbnail
                    img.src = src;
                    img.onload = () => {
                        img.classList.add('loaded');
                        this.intersectionObserver.unobserve(img);
                    };
                }
            }
        });
    }

    cleanupOutsideRange(startIndex, endIndex) {
        const itemsToRemove = [];
        
        this.renderedItems.forEach(index => {
            if (index < startIndex || index >= endIndex) {
                itemsToRemove.push(index);
            }
        });
        
        itemsToRemove.forEach(index => {
            const element = this.container.querySelector(`[data-index="${index}"]`);
            if (element) {
                element.remove();
                this.renderedItems.delete(index);
            }
        });
    }

    // Public API for search and filtering
    async search(query) {
        this.searchQuery = query.toLowerCase();
        // Implement search logic across chunks
        await this.render();
    }

    async filterByCategory(category) {
        this.currentFilter = category;
        await this.render();
    }

    render() {
        // Clear current items
        this.container.innerHTML = '';
        this.renderedItems.clear();
        
        // Trigger scroll-based rendering
        this.handleScroll();
    }

    // Performance monitoring
    getPerformanceStats() {
        return {
            totalItems: this.totalItems,
            renderedItems: this.renderedItems.size,
            cachedChunks: this.metadataCache.size,
            memoryUsage: `${Math.round(this.metadataCache.size * 50)}KB` // Estimated
        };
    }
}

// Performance-optimized initialization
window.VirtualGallery = VirtualGallery;

// Auto-initialize if container exists
document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('galleryGrid');
    if (container) {
        window.gallery = new VirtualGallery({
            container: container,
            itemHeight: 350,
            itemsPerRow: window.innerWidth > 1200 ? 4 : window.innerWidth > 768 ? 3 : 2
        });
    }
});
