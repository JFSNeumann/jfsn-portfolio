/**
 * Improved Performance Loader
 * Addresses Lighthouse performance issues with conservative approach
 */

class PerformanceLoader {
    constructor() {
        this.loadedScripts = new Set();
        this.loadingScripts = new Map();
        this.scriptQueue = [];
        this.isInitialized = false;
        this.init();
    }

    init() {
        // Initialize after DOM is ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.isInitialized = true;
                this.processQueue();
            });
        } else {
            this.isInitialized = true;
            this.processQueue();
        }
    }

    loadCritical(scriptPath) {
        return this.loadScript(scriptPath, { critical: true });
    }

    loadNonCritical(scriptPath, priority = 'normal') {
        // Defer non-critical scripts to improve initial load
        setTimeout(() => {
            this.loadScript(scriptPath, { priority });
        }, priority === 'high' ? 100 : 500);
        
        return Promise.resolve();
    }

    loadScript(scriptPath, options = {}) {
        // Check if already loaded
        if (this.loadedScripts.has(scriptPath)) {
            return Promise.resolve();
        }

        // Check if script already exists in DOM
        const existingScript = document.querySelector(`script[src="${scriptPath}"]`);
        if (existingScript) {
            this.loadedScripts.add(scriptPath);
            return Promise.resolve();
        }

        // Check if currently loading
        if (this.loadingScripts.has(scriptPath)) {
            return this.loadingScripts.get(scriptPath);
        }

        const loadPromise = new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = scriptPath;
            script.async = !options.critical;
            script.defer = !options.critical;
            
            script.onload = () => {
                this.loadedScripts.add(scriptPath);
                this.loadingScripts.delete(scriptPath);
                resolve();
            };
            
            script.onerror = () => {
                this.loadingScripts.delete(scriptPath);
                console.warn(`Failed to load script: ${scriptPath}`);
                resolve(); // Don't reject, just continue
            };

            document.head.appendChild(script);
        });

        this.loadingScripts.set(scriptPath, loadPromise);
        return loadPromise;
    }

    loadWhenNeeded(scriptPath, condition) {
        // Check condition immediately
        if (condition()) {
            return this.loadScript(scriptPath);
        }
        
        // Check condition periodically
        const checkInterval = setInterval(() => {
            if (condition()) {
                clearInterval(checkInterval);
                this.loadScript(scriptPath);
            }
        }, 1000);
        
        // Stop checking after 10 seconds
        setTimeout(() => clearInterval(checkInterval), 10000);
    }

    processQueue() {
        if (!this.isInitialized) {
            return;
        }

        // Process any queued scripts
        this.scriptQueue.forEach(script => {
            this.loadScript(script);
        });
        this.scriptQueue = [];
    }
}

// Initialize performance loader
window.performanceLoader = new PerformanceLoader(); 