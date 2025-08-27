// 🚀 HARD REFRESH CACHE CLEAR - Nuclear option for browser cache
// This script forces a complete cache clear and hard refresh

console.log('🚀 Hard Refresh Cache Clear Loaded - Nuclear cache clearing activated!');

(function() {
    'use strict';
    
    // Function to force hard refresh
    function forceHardRefresh() {
        console.log('🧹 FORCING HARD REFRESH - Clearing all caches...');
        
        // Clear all possible caches
        if ('caches' in window) {
            caches.keys().then(function(names) {
                names.forEach(function(name) {
                    console.log('🗑️ Deleting cache:', name);
                    caches.delete(name);
                });
            });
        }
        
        // Clear localStorage and sessionStorage
        try {
            localStorage.clear();
            sessionStorage.clear();
            console.log('🗑️ Cleared localStorage and sessionStorage');
        } catch (e) {
            console.log('⚠️ Could not clear storage:', e);
        }
        
        // Clear all cookies
        document.cookie.split(";").forEach(function(c) { 
            document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/"); 
        });
        console.log('🗑️ Cleared all cookies');
        
        // Force reload with cache clear
        setTimeout(() => {
            console.log('🔄 FORCING HARD REFRESH NOW!');
            window.location.reload(true);
        }, 1000);
    }
    
    // Function to add hard refresh button - DISABLED TO PREVENT OVERLAP WITH NUCLEAR TOGGLE
    function addHardRefreshButton() {
        // DISABLED: Button creation to prevent overlap with Nuclear Performance Toggle
        console.log('⚠️ Hard refresh button disabled - using Nuclear Performance Toggle instead');
        
        // The hard refresh functionality is still available via:
        // 1. Nuclear Performance Toggle > Force button
        // 2. Direct function call: window.HardRefreshCacheClear.forceHardRefresh()
        
        return; // Exit early to prevent button creation
        
        // Original button code preserved but disabled:
        /*
        const button = document.createElement('button');
        button.innerHTML = '🔄 HARD REFRESH';
        // ... rest of button creation code ...
        */
    }
    
    // Function to clear all problematic elements immediately
    function immediateNuclearCleanup() {
        console.log('🧹 IMMEDIATE NUCLEAR CLEANUP - Removing all problematic elements...');
        
        // Remove ALL elements that could cause 404 errors
        const problematicSelectors = [
            'link[href*="_next"]',
            'link[href*="webpack"]',
            'link[href*="dd3848ba207a239d"]',
            'link[href*="739c2d8941231bb4"]',
            'link[href*="e4af272ccee01ff0"]',
            'link[href*="gallery-built"]',
            'link[href="/favicon.ico"]',
            'link[href="/site.webmanifest"]',
            'script[src*="_next"]',
            'script[src*="webpack"]',
            'script[src*="dd3848ba207a239d"]',
            'img[src*="_next"]',
            'img[src*="webpack"]',
            'img[src*="gallery-built"]'
        ];
        
        let totalRemoved = 0;
        problematicSelectors.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(element => {
                console.log('🗑️ REMOVED:', element.outerHTML);
                element.remove();
                totalRemoved++;
            });
        });
        
        console.log(`✅ IMMEDIATE CLEANUP: Removed ${totalRemoved} problematic elements`);
        
        // Also remove any iframes that might be loading old content
        const iframes = document.querySelectorAll('iframe[src*="gallery-built"]');
        iframes.forEach(iframe => {
            console.log('🗑️ REMOVED problematic iframe:', iframe.outerHTML);
            iframe.remove();
        });
    }
    
    // Function to override all asset loading methods
    function overrideAssetLoading() {
        console.log('🚫 OVERRIDING ALL ASSET LOADING METHODS...');
        
        // Override fetch
        const originalFetch = window.fetch;
        window.fetch = function(url, options) {
            const urlStr = url.toString();
            if (urlStr.includes('_next') || urlStr.includes('webpack') || urlStr.includes('gallery-built')) {
                console.log('🚫 BLOCKED fetch:', urlStr);
                return Promise.resolve(new Response('', { status: 200 }));
            }
            return originalFetch.apply(this, arguments);
        };
        
        // Override XMLHttpRequest
        const originalOpen = XMLHttpRequest.prototype.open;
        XMLHttpRequest.prototype.open = function(method, url, ...args) {
            const urlStr = url.toString();
            if (urlStr.includes('_next') || urlStr.includes('webpack') || urlStr.includes('gallery-built')) {
                console.log('🚫 BLOCKED XHR:', urlStr);
                this.send = function() {
                    console.log('✅ XHR request blocked');
                };
                return;
            }
            return originalOpen.apply(this, [method, url, ...args]);
        };
        
        console.log('✅ All asset loading methods overridden');
    }
    
    // Initialize everything
    function initialize() {
        console.log('🚀 Initializing Hard Refresh Cache Clear...');
        
        // Immediate cleanup
        immediateNuclearCleanup();
        
        // Override asset loading
        overrideAssetLoading();
        
        // DISABLED: Hard refresh button to prevent overlap with Nuclear Performance Toggle
        // addHardRefreshButton(); // Commented out - functionality available via Nuclear toggle
        
        // Continuous cleanup
        setInterval(immediateNuclearCleanup, 1000);
        
        console.log('✅ Hard Refresh Cache Clear fully initialized!');
        console.log('🎯 Your revolutionary gallery is now completely protected!');
    }
    
    // Start when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initialize);
    } else {
        initialize();
    }
    
    // Export for external use
    window.HardRefreshCacheClear = {
        forceHardRefresh,
        immediateNuclearCleanup,
        overrideAssetLoading
    };
    
})();
