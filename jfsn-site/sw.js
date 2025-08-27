// 🚀 REVOLUTIONARY SERVICE WORKER - OFFLINE FUNCTIONALITY & PERFORMANCE BOOST
// This service worker provides offline functionality, intelligent caching, and performance optimizations

const CACHE_NAME = 'jfsn-gallery-v1.0.0';
const STATIC_CACHE = 'jfsn-static-v1.0.0';
const DYNAMIC_CACHE = 'jfsn-dynamic-v1.0.0';
const IMAGE_CACHE = 'jfsn-images-v1.0.0';

// ===== CACHE STRATEGIES =====
const CACHE_STRATEGIES = {
    STATIC: 'cache-first',      // CSS, JS, fonts
    IMAGES: 'stale-while-revalidate', // Images with fallback
    DYNAMIC: 'network-first',   // API calls, dynamic content
    OFFLINE: 'cache-only'       // Offline fallbacks
};

// ===== STATIC ASSETS TO CACHE =====
const STATIC_ASSETS = [
    '/',
    '/index.html',
    '/critical-optimized-gallery.html',
    '/assets/css/theme.min.css',
    '/assets/css/advanced-animations.css',
    '/assets/css/mobile-first-revolution.css',
    '/assets/css/modern-enhancements.css',
    '/assets/js/theme-switcher.js',
    '/assets/js/pre-load-nuclear-protection.js',
    '/assets/js/asset-handler.js',
    '/assets/js/404-error-eliminator.js',
    '/assets/js/super-aggressive-404-eliminator.js',
    '/assets/js/hard-refresh-cache-clear.js',
    '/assets/vendor/bootstrap/css/bootstrap.min.css',
    '/assets/vendor/boxicons/css/boxicons.min.css',
    '/assets/vendor/swiper/swiper-bundle.min.css',
    '/assets/vendor/lightgallery/css/lightgallery-bundle.min.css',
    '/assets/favicon/favicon.ico',
    '/assets/favicon/apple-touch-icon.png',
    '/assets/favicon/site.webmanifest'
];

// ===== IMAGE ASSETS TO CACHE =====
const IMAGE_ASSETS = [
    '/assets/img/me-for-website.png',
    '/assets/img/landing/saas-5/hero-bg-pattern.png'
];

// ===== OFFLINE FALLBACK PAGES =====
const OFFLINE_FALLBACKS = {
    '/': '/offline.html',
    '/gallery': '/offline-gallery.html'
};

// ===== INSTALL EVENT - CACHE STATIC ASSETS =====
self.addEventListener('install', event => {
    console.log('🚀 Service Worker: Installing...');
    
    event.waitUntil(
        Promise.all([
            // Cache static assets
            caches.open(STATIC_CACHE).then(cache => {
                console.log('📦 Caching static assets...');
                return cache.addAll(STATIC_ASSETS);
            }),
            
            // Cache image assets
            caches.open(IMAGE_CACHE).then(cache => {
                console.log('🖼️ Caching image assets...');
                return cache.addAll(IMAGE_ASSETS);
            })
        ]).then(() => {
            console.log('✅ Service Worker: Installation complete!');
            return self.skipWaiting();
        })
    );
});

// ===== ACTIVATE EVENT - CLEAN UP OLD CACHES =====
self.addEventListener('activate', event => {
    console.log('🔄 Service Worker: Activating...');
    
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheName !== STATIC_CACHE && 
                        cacheName !== DYNAMIC_CACHE && 
                        cacheName !== IMAGE_CACHE) {
                        console.log('🗑️ Deleting old cache:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        }).then(() => {
            console.log('✅ Service Worker: Activation complete!');
            return self.clients.claim();
        })
    );
});

// ===== FETCH EVENT - INTELLIGENT CACHING STRATEGIES =====
self.addEventListener('fetch', event => {
    const { request } = event;
    const url = new URL(request.url);
    
    // Skip non-GET requests
    if (request.method !== 'GET') return;
    
    // Skip external requests
    if (url.origin !== location.origin) return;
    
    // Skip browser extensions
    if (url.protocol === 'chrome-extension:') return;
    
    console.log('🌐 Service Worker: Fetching:', url.pathname);
    
    // ===== STATIC ASSETS - CACHE FIRST =====
    if (isStaticAsset(request)) {
        event.respondWith(cacheFirst(request, STATIC_CACHE));
        return;
    }
    
    // ===== IMAGES - STALE WHILE REVALIDATE =====
    if (isImage(request)) {
        event.respondWith(staleWhileRevalidate(request, IMAGE_CACHE));
        return;
    }
    
    // ===== HTML PAGES - NETWORK FIRST =====
    if (isHTML(request)) {
        event.respondWith(networkFirst(request, DYNAMIC_CACHE));
        return;
    }
    
    // ===== API CALLS - NETWORK FIRST =====
    if (isAPI(request)) {
        event.respondWith(networkFirst(request, DYNAMIC_CACHE));
        return;
    }
    
    // ===== DEFAULT - NETWORK FIRST =====
    event.respondWith(networkFirst(request, DYNAMIC_CACHE));
});

// ===== CACHE STRATEGIES IMPLEMENTATION =====

// Cache First Strategy
async function cacheFirst(request, cacheName) {
    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
        console.log('📦 Cache hit:', request.url);
        return cachedResponse;
    }
    
    try {
        const networkResponse = await fetch(request);
        if (networkResponse.ok) {
            const cache = await caches.open(cacheName);
            cache.put(request, networkResponse.clone());
            console.log('💾 Cached new resource:', request.url);
        }
        return networkResponse;
    } catch (error) {
        console.log('❌ Network failed, using cache:', request.url);
        return cachedResponse || new Response('Network error', { status: 503 });
    }
}

// Network First Strategy
async function networkFirst(request, cacheName) {
    try {
        const networkResponse = await fetch(request);
        if (networkResponse.ok) {
            const cache = await caches.open(cacheName);
            cache.put(request, networkResponse.clone());
            console.log('💾 Cached dynamic resource:', request.url);
        }
        return networkResponse;
    } catch (error) {
        console.log('🌐 Network failed, checking cache:', request.url);
        const cachedResponse = await caches.match(request);
        if (cachedResponse) {
            return cachedResponse;
        }
        
        // Return offline fallback
        return getOfflineFallback(request);
    }
}

// Stale While Revalidate Strategy
async function staleWhileRevalidate(request, cacheName) {
    const cachedResponse = await caches.match(request);
    
    // Return cached response immediately
    if (cachedResponse) {
        console.log('🖼️ Image cache hit:', request.url);
        
        // Update cache in background
        fetch(request).then(response => {
            if (response.ok) {
                caches.open(cacheName).then(cache => {
                    cache.put(request, response);
                    console.log('🔄 Image cache updated:', request.url);
                });
            }
        }).catch(() => {
            // Silently fail background update
        });
        
        return cachedResponse;
    }
    
    // No cache, fetch from network
    try {
        const networkResponse = await fetch(request);
        if (networkResponse.ok) {
            const cache = await caches.open(cacheName);
            cache.put(request, networkResponse.clone());
            console.log('💾 Cached new image:', request.url);
        }
        return networkResponse;
    } catch (error) {
        console.log('❌ Image fetch failed:', request.url);
        return new Response('Image not available', { status: 503 });
    }
}

// ===== UTILITY FUNCTIONS =====

function isStaticAsset(request) {
    const url = request.url.toLowerCase();
    return url.includes('.css') || 
           url.includes('.js') || 
           url.includes('.woff') || 
           url.includes('.woff2') ||
           url.includes('favicon') ||
           url.includes('manifest');
}

function isImage(request) {
    const url = request.url.toLowerCase();
    return url.includes('.jpg') || 
           url.includes('.jpeg') || 
           url.includes('.png') || 
           url.includes('.gif') || 
           url.includes('.webp') || 
           url.includes('.avif') ||
           url.includes('.svg');
}

function isHTML(request) {
    const url = request.url.toLowerCase();
    return url.endsWith('.html') || 
           url.endsWith('/') || 
           url.includes('text/html');
}

function isAPI(request) {
    const url = request.url.toLowerCase();
    return url.includes('/api/') || 
           url.includes('json') || 
           url.includes('xml');
}

async function getOfflineFallback(request) {
    const url = new URL(request.url);
    const fallback = OFFLINE_FALLBACKS[url.pathname] || '/offline.html';
    
    try {
        const cachedFallback = await caches.match(fallback);
        if (cachedFallback) {
            console.log('📱 Returning offline fallback:', fallback);
            return cachedFallback;
        }
    } catch (error) {
        console.log('❌ Offline fallback not found');
    }
    
    // Return basic offline message
    return new Response(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Offline - JFSN Gallery</title>
            <style>
                body { font-family: -apple-system, sans-serif; text-align: center; padding: 50px; }
                .offline-icon { font-size: 4rem; margin-bottom: 20px; }
            </style>
        </head>
        <body>
            <div class="offline-icon">📱</div>
            <h1>You're Offline</h1>
            <p>This content requires an internet connection.</p>
            <p>Some features may still work from cache.</p>
        </body>
        </html>
    `, {
        headers: { 'Content-Type': 'text/html' }
    });
}

// ===== BACKGROUND SYNC =====
self.addEventListener('sync', event => {
    console.log('🔄 Background sync triggered:', event.tag);
    
    if (event.tag === 'background-sync') {
        event.waitUntil(doBackgroundSync());
    }
});

async function doBackgroundSync() {
    try {
        console.log('🔄 Performing background sync...');
        // Implement background sync logic here
        // e.g., sync offline data, update caches, etc.
    } catch (error) {
        console.error('❌ Background sync failed:', error);
    }
}

// ===== PUSH NOTIFICATIONS =====
self.addEventListener('push', event => {
    console.log('🔔 Push notification received');
    
    if (event.data) {
        const data = event.data.json();
        const options = {
            body: data.body || 'New content available!',
            icon: '/assets/favicon/apple-touch-icon.png',
            badge: '/assets/favicon/favicon-32x32.png',
            vibrate: [200, 100, 200],
            data: data
        };
        
        event.waitUntil(
            self.registration.showNotification(data.title || 'JFSN Gallery', options)
        );
    }
});

// ===== NOTIFICATION CLICK =====
self.addEventListener('notificationclick', event => {
    console.log('👆 Notification clicked');
    
    event.notification.close();
    
    event.waitUntil(
        clients.openWindow('/')
    );
});

// ===== MESSAGE HANDLING =====
self.addEventListener('message', event => {
    console.log('💬 Message received:', event.data);
    
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
    
    if (event.data && event.data.type === 'GET_VERSION') {
        event.ports[0].postMessage({ version: CACHE_NAME });
    }
});

console.log('🚀 Service Worker: Loaded and ready!');
