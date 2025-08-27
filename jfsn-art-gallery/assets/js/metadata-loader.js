/**
 * Smart Metadata Loader
 * Loads metadata chunks on-demand for better performance
 */

const MetadataLoader = {
    // Cache for loaded chunks
    loadedChunks: new Map(),
    
    // Master index data
    masterIndex: null,
    
    // Loading states
    isLoading: false,
    loadQueue: [],
    
    // Initialize the loader
    async init() {
        try {
            // Load the master index first (small file)
            const response = await fetch('metadata-chunks/index.json');
            if (response.ok) {
                this.masterIndex = await response.json();
                console.log('📊 Metadata index loaded:', this.masterIndex.totalArtworks, 'artworks across', this.masterIndex.categories.length, 'categories');
                return true;
            } else {
                console.warn('Failed to load metadata index, falling back to original metadata.json');
                return false;
            }
        } catch (error) {
            console.warn('Error loading metadata index:', error);
            return false;
        }
    },
    
    // Load a specific category chunk
    async loadCategory(category) {
        if (this.loadedChunks.has(category)) {
            return this.loadedChunks.get(category);
        }
        
        if (this.isLoading) {
            // Queue the request if already loading
            return new Promise((resolve) => {
                this.loadQueue.push({ category, resolve });
            });
        }
        
        this.isLoading = true;
        
        try {
            const filename = this.getCategoryFilename(category);
            if (!filename) {
                throw new Error(`Category "${category}" not found`);
            }
            
            const response = await fetch(`metadata-chunks/${filename}`);
            if (response.ok) {
                const chunk = await response.json();
                this.loadedChunks.set(category, chunk);
                console.log(`📁 Loaded category "${category}":`, chunk.length, 'artworks');
                
                // Process queued requests
                this.processQueue();
                return chunk;
            } else {
                throw new Error(`Failed to load ${filename}`);
            }
        } catch (error) {
            console.error(`Error loading category "${category}":`, error);
            throw error;
        } finally {
            this.isLoading = false;
        }
    },
    
    // Load multiple categories
    async loadCategories(categories) {
        const promises = categories.map(category => this.loadCategory(category));
        return Promise.all(promises);
    },
    
    // Load all categories (for search/filter functionality)
    async loadAllCategories() {
        if (!this.masterIndex) {
            throw new Error('Metadata index not loaded');
        }
        
        const categories = this.masterIndex.categories;
        return this.loadCategories(categories);
    },
    
    // Get category filename from master index
    getCategoryFilename(category) {
        if (!this.masterIndex) return null;
        
        const chunkFile = this.masterIndex.chunkFiles.find(chunk => chunk.category === category);
        return chunkFile ? chunkFile.filename : null;
    },
    
    // Process queued load requests
    processQueue() {
        while (this.loadQueue.length > 0) {
            const { category, resolve } = this.loadQueue.shift();
            const chunk = this.loadedChunks.get(category);
            if (chunk) {
                resolve(chunk);
            }
        }
    },
    
    // Get all loaded artworks
    getAllLoadedArtworks() {
        const allArtworks = [];
        for (const chunk of this.loadedChunks.values()) {
            allArtworks.push(...chunk);
        }
        return allArtworks;
    },
    
    // Search across loaded categories
    searchArtworks(query, categories = null) {
        const searchCategories = categories || Array.from(this.loadedChunks.keys());
        const results = [];
        
        for (const category of searchCategories) {
            const chunk = this.loadedChunks.get(category);
            if (chunk) {
                const categoryResults = chunk.filter(artwork => 
                    artwork.title.toLowerCase().includes(query.toLowerCase()) ||
                    artwork.description.toLowerCase().includes(query.toLowerCase()) ||
                    artwork.keywords.some(keyword => keyword.toLowerCase().includes(query.toLowerCase()))
                );
                results.push(...categoryResults);
            }
        }
        
        return results;
    },
    
    // Get category statistics
    getCategoryStats() {
        return this.masterIndex ? this.masterIndex.categoryStats : {};
    },
    
    // Preload popular categories
    async preloadPopularCategories() {
        if (!this.masterIndex) return;
        
        // Preload the largest categories first
        const sortedCategories = Object.entries(this.masterIndex.categoryStats)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 3) // Preload top 3 categories
            .map(([category]) => category);
        
        console.log('🚀 Preloading popular categories:', sortedCategories);
        
        try {
            await this.loadCategories(sortedCategories);
            console.log('✅ Popular categories preloaded');
        } catch (error) {
            console.warn('Failed to preload popular categories:', error);
        }
    },
    
    // Clear cache (useful for memory management)
    clearCache() {
        this.loadedChunks.clear();
        console.log('🗑️ Metadata cache cleared');
    },
    
    // Get cache statistics
    getCacheStats() {
        const stats = {
            loadedCategories: this.loadedChunks.size,
            totalCategories: this.masterIndex ? this.masterIndex.categories.length : 0,
            loadedArtworks: this.getAllLoadedArtworks().length,
            totalArtworks: this.masterIndex ? this.masterIndex.totalArtworks : 0
        };
        
        console.log('📊 Cache stats:', stats);
        return stats;
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MetadataLoader;
} 