// 🚀 Live Reload System - No More Hard Refreshes!
(function() {
    'use strict';
    
    // Configuration
    const RELOAD_INTERVAL = 2000; // Check every 2 seconds
    const DEBUG = true; // Set to false in production
    
    let lastModified = null;
    let reloadCount = 0;
    const MAX_RELOADS = 10; // Prevent infinite reloads
    
    // Log function
    function log(message) {
        if (DEBUG) {
            console.log(`🔄 Live Reload: ${message}`);
        }
    }
    
    // Check if file has changed
    async function checkForChanges() {
        try {
            const response = await fetch(window.location.href, {
                method: 'HEAD',
                cache: 'no-cache'
            });
            
            if (response.ok) {
                const lastModifiedHeader = response.headers.get('Last-Modified');
                
                if (lastModifiedHeader && lastModifiedHeader !== lastModified) {
                    if (lastModified !== null) {
                        log(`File changed! Reloading... (${reloadCount + 1}/${MAX_RELOADS})`);
                        
                        if (reloadCount < MAX_RELOADS) {
                            reloadCount++;
                            window.location.reload(true);
                        } else {
                            log('Max reloads reached. Stopping live reload.');
                        }
                    }
                    lastModified = lastModifiedHeader;
                }
            }
        } catch (error) {
            log(`Error checking for changes: ${error.message}`);
        }
    }
    
    // Start live reload
    function startLiveReload() {
        log('Live reload system started');
        
        // Check for changes every few seconds
        setInterval(checkForChanges, RELOAD_INTERVAL);
        
        // Also check when page becomes visible
        document.addEventListener('visibilitychange', function() {
            if (!document.hidden) {
                checkForChanges();
            }
        });
        
        // Check on focus
        window.addEventListener('focus', checkForChanges);
    }
    
    // Only run in development
    if (window.location.hostname === '127.0.0.1' || 
        window.location.hostname === 'localhost' || 
        window.location.hostname === '0.0.0.0') {
        
        // Start after page loads
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', startLiveReload);
        } else {
            startLiveReload();
        }
        
        // Add visual indicator
        const indicator = document.createElement('div');
        indicator.style.cssText = `
            position: fixed;
            top: 10px;
            right: 10px;
            background: #10b981;
            color: white;
            padding: 5px 10px;
            border-radius: 15px;
            font-size: 12px;
            font-family: monospace;
            z-index: 99999;
            box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        `;
        indicator.textContent = '🔄 Live';
        document.body.appendChild(indicator);
        
        log('Live reload indicator added');
    }
})();
