// 🚀 Revolutionary Gallery Asset Handler
// This script handles old Next.js asset requests gracefully

console.log('🚀 Asset Handler Loaded - Handling old asset requests');

// Function to handle old asset requests
function handleOldAssets() {
    // Check if we're on the main page
    if (window.location.pathname === '/') {
        console.log('🏠 Main page detected - setting up asset handling');
        
        // Create a mutation observer to watch for new elements
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'childList') {
                    mutation.addedNodes.forEach((node) => {
                        if (node.nodeType === Node.ELEMENT_NODE) {
                            // Check for old Next.js asset requests
                            const links = node.querySelectorAll('link[href*="_next"], link[href*="webpack"], link[href*="dd3848ba207a239d"]');
                            links.forEach(link => {
                                console.log('🔄 Old asset request detected:', link.href);
                                // Remove or redirect old asset requests
                                link.remove();
                            });
                        }
                    });
                }
            });
        });
        
        // Start observing
        observer.observe(document.head, { childList: true, subtree: true });
        
        // Also check existing links
        const oldLinks = document.querySelectorAll('link[href*="_next"], link[href*="webpack"], link[href*="dd3848ba207a239d"]');
        oldLinks.forEach(link => {
            console.log('🔄 Removing old asset link:', link.href);
            link.remove();
        });
    }
}

// Function to redirect favicon requests
function redirectFaviconRequests() {
    // Check if we're requesting old favicon paths
    if (window.location.pathname.includes('favicon') || 
        window.location.pathname.includes('site.webmanifest') ||
        window.location.pathname.includes('browserconfig.xml')) {
        
        console.log('🔄 Favicon request detected:', window.location.pathname);
        
        // Redirect to correct favicon location
        if (window.location.pathname.includes('favicon.ico')) {
            window.location.href = 'assets/favicon/favicon.ico';
        } else if (window.location.pathname.includes('site.webmanifest')) {
            window.location.href = 'assets/favicon/site.webmanifest';
        } else if (window.location.pathname.includes('browserconfig.xml')) {
            window.location.href = 'assets/favicon/browserconfig.xml';
        }
    }
}

// Function to handle Next.js asset requests
function handleNextJsAssets() {
    // Check if we're requesting old Next.js assets
    if (window.location.pathname.includes('_next') || 
        window.location.pathname.includes('webpack') ||
        window.location.pathname.includes('.woff2') ||
        window.location.pathname.includes('dd3848ba207a239d')) {
        
        console.log('🔄 Next.js asset request detected:', window.location.pathname);
        
        // Redirect to revolutionary gallery
        console.log('🚀 Redirecting to revolutionary gallery...');
        window.location.href = 'critical-optimized-gallery.html';
    }
}

// Initialize asset handling
document.addEventListener('DOMContentLoaded', () => {
    console.log('🎯 DOM loaded - initializing asset handling');
    
    // Handle old assets on main page
    handleOldAssets();
    
    // Handle asset requests
    redirectFaviconRequests();
    handleNextJsAssets();
    
    // Set up error handling for failed asset loads
    window.addEventListener('error', (event) => {
        if (event.target.tagName === 'LINK' || event.target.tagName === 'SCRIPT') {
            const src = event.target.src || event.target.href;
            if (src && (src.includes('_next') || src.includes('webpack') || src.includes('dd3848ba207a239d'))) {
                console.log('🔄 Asset load error intercepted:', src);
                console.log('✅ This is expected - old Next.js assets are no longer needed');
                event.preventDefault();
            }
        }
    }, true);
});

// Handle navigation events
window.addEventListener('popstate', () => {
    console.log('🔄 Navigation detected - checking for old assets');
    setTimeout(handleOldAssets, 100);
});

// Export functions for external use
window.AssetHandler = {
    handleOldAssets,
    redirectFaviconRequests,
    handleNextJsAssets
};

console.log('✅ Asset Handler Ready - Your revolutionary gallery is protected!');
