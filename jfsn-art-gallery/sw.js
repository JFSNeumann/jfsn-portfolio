// Enhanced Service Worker with Advanced Caching and Performance Features
const CACHE_NAME = 'jfsn-art-gallery-v2.2';
const STATIC_CACHE = 'static-v2.2';
const DYNAMIC_CACHE = 'dynamic-v2.2';
const IMAGE_CACHE = 'images-v2.2';

// Cache strategies
const CACHE_STRATEGIES = {
    CACHE_FIRST: 'cache-first',
    NETWORK_FIRST: 'network-first',
    STALE_WHILE_REVALIDATE: 'stale-while-revalidate',
    NETWORK_ONLY: 'network-only'
};

// Cacheable resources
const STATIC_RESOURCES = [
    '/',
    '/index.html',
    '/art.html',
    '/about.html',
    '/contact.html',
    '/portfolio.html',
    '/design.html',
    '/studies.html',
    '/websites.html',
    '/ai.html',
    '/assets/css/critical-essential.css',
    '/assets/css/performance-optimized.css',
    '/assets/css/art-gallery.css',
    '/assets/css/theme.min.css',
    '/assets/js/performance-loader.js',
    '/assets/js/theme.min.js',
    '/assets/vendor/swiper/swiper-bundle.min.js',
    '/assets/vendor/swiper/swiper-bundle.min.css',
    '/assets/vendor/boxicons/css/boxicons.min.css',
    '/assets/vendor/lightgallery/css/lightgallery-bundle.min.css',
    '/creative-gallery-effects.min.css',
    '/favicon.ico',
    '/apple-touch-icon.png',
    '/favicon-32x32.png',
    '/favicon-16x16.png',
    '/site.webmanifest',
    '/safari-pinned-tab.svg',
    '/browserconfig.xml'
];

// Image optimization patterns
const IMAGE_PATTERNS = [
    /\.(png|jpg|jpeg|gif|webp|svg)$/i,
    /\/web\//,
    /\/thumbs\//,
    /\/images\//
];

// Performance monitoring
class PerformanceMonitor {
    constructor() {
        this.metrics = {
            cacheHits: 0,
            cacheMisses: 0,
            networkRequests: 0,
            offlineRequests: 0
        };
    }

    recordCacheHit() {
        this.metrics.cacheHits++;
        this.logMetrics();
    }

    recordCacheMiss() {
        this.metrics.cacheMisses++;
        this.logMetrics();
    }

    recordNetworkRequest() {
        this.metrics.networkRequests++;
    }

    recordOfflineRequest() {
        this.metrics.offlineRequests++;
    }

    logMetrics() {
        console.log('Service Worker Performance:', this.metrics);
    }
}

const performanceMonitor = new PerformanceMonitor();

// Install event - cache static resources
self.addEventListener('install', event => {
    console.log('🔄 Service Worker installing...');
    
    event.waitUntil(
        Promise.all([
            caches.open(STATIC_CACHE).then(cache => {
                console.log('📦 Caching static resources...');
                return cache.addAll(STATIC_RESOURCES);
            }),
            caches.open(IMAGE_CACHE).then(cache => {
                console.log('🖼️ Preparing image cache...');
                return cache;
            })
        ]).then(() => {
            console.log('✅ Service Worker installed successfully');
            return self.skipWaiting();
        }).catch(error => {
            console.error('❌ Service Worker installation failed:', error);
        })
    );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
    console.log('🚀 Service Worker activating...');
    
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheName !== STATIC_CACHE && 
                        cacheName !== DYNAMIC_CACHE && 
                        cacheName !== IMAGE_CACHE &&
                        cacheName !== CACHE_NAME) {
                        console.log('🗑️ Deleting old cache:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        }).then(() => {
            console.log('✅ Service Worker activated');
            return self.clients.claim();
        })
    );
});

// Fetch event - implement caching strategies
self.addEventListener('fetch', event => {
    const { request } = event;
    const url = new URL(request.url);
    
    // Skip non-GET requests
    if (request.method !== 'GET') {
        return;
    }

    // Handle different resource types with appropriate strategies
    if (isImageRequest(request)) {
        event.respondWith(handleImageRequest(request));
    } else if (isStaticResource(request)) {
        event.respondWith(handleStaticResource(request));
    } else if (isHTMLRequest(request)) {
        event.respondWith(handleHTMLRequest(request));
    } else {
        event.respondWith(handleDynamicResource(request));
    }
});

// Image request handler with cache-first strategy
async function handleImageRequest(request) {
    const cache = await caches.open(IMAGE_CACHE);
    const cachedResponse = await cache.match(request);
    
    if (cachedResponse) {
        performanceMonitor.recordCacheHit();
        return cachedResponse;
    }
    
    try {
        performanceMonitor.recordCacheMiss();
        const networkResponse = await fetch(request);
        
        if (networkResponse.ok) {
            const responseClone = networkResponse.clone();
            cache.put(request, responseClone);
        }
        
        return networkResponse;
    } catch (error) {
        console.log('📡 Network failed for image:', request.url);
        return new Response('Image not available offline', { status: 404 });
    }
}

// Static resource handler with cache-first strategy
async function handleStaticResource(request) {
    const cache = await caches.open(STATIC_CACHE);
    const cachedResponse = await cache.match(request);
    
    if (cachedResponse) {
        performanceMonitor.recordCacheHit();
        return cachedResponse;
    }
    
    try {
        performanceMonitor.recordCacheMiss();
        const networkResponse = await fetch(request);
        
        if (networkResponse.ok) {
            const responseClone = networkResponse.clone();
            cache.put(request, responseClone);
        }
        
        return networkResponse;
    } catch (error) {
        console.log('📡 Network failed for static resource:', request.url);
        return new Response('Resource not available offline', { status: 404 });
    }
}

// HTML request handler with network-first strategy
async function handleHTMLRequest(request) {
    const cache = await caches.open(DYNAMIC_CACHE);
    
    try {
        performanceMonitor.recordNetworkRequest();
        const networkResponse = await fetch(request);
        
        if (networkResponse.ok) {
            const responseClone = networkResponse.clone();
            cache.put(request, responseClone);
        }
        
        return networkResponse;
    } catch (error) {
        console.log('📡 Network failed for HTML:', request.url);
        const cachedResponse = await cache.match(request);
        
        if (cachedResponse) {
            performanceMonitor.recordCacheHit();
            return cachedResponse;
        }
        
        performanceMonitor.recordOfflineRequest();
        return new Response('Page not available offline', { status: 404 });
    }
}

// Dynamic resource handler with stale-while-revalidate strategy
async function handleDynamicResource(request) {
    const cache = await caches.open(DYNAMIC_CACHE);
    const cachedResponse = await cache.match(request);
    
    const fetchPromise = fetch(request).then(networkResponse => {
        if (networkResponse.ok) {
            const responseClone = networkResponse.clone();
            cache.put(request, responseClone);
        }
        return networkResponse;
    }).catch(error => {
        console.log('📡 Network failed for dynamic resource:', request.url);
        return null;
    });
    
    if (cachedResponse) {
        performanceMonitor.recordCacheHit();
        return cachedResponse;
    }
    
    const networkResponse = await fetchPromise;
    if (networkResponse) {
        performanceMonitor.recordCacheMiss();
        return networkResponse;
    }
    
    performanceMonitor.recordOfflineRequest();
    return new Response('Resource not available offline', { status: 404 });
}

// Helper functions
function isImageRequest(request) {
    return IMAGE_PATTERNS.some(pattern => pattern.test(request.url));
}

function isStaticResource(request) {
    const url = new URL(request.url);
    return url.pathname.includes('/assets/') || 
           url.pathname.includes('/vendor/') ||
           url.pathname.endsWith('.css') ||
           url.pathname.endsWith('.js') ||
           url.pathname.endsWith('.ico') ||
           url.pathname.endsWith('.png') ||
           url.pathname.endsWith('.svg');
}

function isHTMLRequest(request) {
    const url = new URL(request.url);
    return url.pathname.endsWith('.html') || url.pathname === '/';
}

// Background sync for offline actions
self.addEventListener('sync', event => {
    if (event.tag === 'background-sync') {
        event.waitUntil(doBackgroundSync());
    }
});

async function doBackgroundSync() {
    console.log('🔄 Performing background sync...');
    
    try {
        // Sync any pending actions
        const clients = await self.clients.matchAll();
        clients.forEach(client => {
            client.postMessage({
                type: 'background-sync-complete',
                timestamp: Date.now()
            });
        });
    } catch (error) {
        console.error('❌ Background sync failed:', error);
    }
}

// Push notification handler
self.addEventListener('push', event => {
    const options = {
        body: event.data ? event.data.text() : 'New content available!',
        icon: '/apple-touch-icon.png',
        badge: '/favicon-32x32.png',
        vibrate: [100, 50, 100],
        data: {
            dateOfArrival: Date.now(),
            primaryKey: 1
        },
        actions: [
            {
                action: 'explore',
                title: 'Explore Gallery',
                icon: '/favicon-16x16.png'
            },
            {
                action: 'close',
                title: 'Close',
                icon: '/favicon-16x16.png'
            }
        ]
    };
    
    event.waitUntil(
        self.registration.showNotification('Art Gallery Update', options)
    );
});

// Notification click handler
self.addEventListener('notificationclick', event => {
    event.notification.close();
    
    if (event.action === 'explore') {
        event.waitUntil(
            clients.openWindow('/art.html')
        );
    }
});

// Message handler for communication with main thread
self.addEventListener('message', event => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
    
    if (event.data && event.data.type === 'GET_CACHE_INFO') {
        event.ports[0].postMessage({
            cacheNames: Object.keys(caches),
            performanceMetrics: performanceMonitor.metrics
        });
    }
});

// Error handling
self.addEventListener('error', event => {
    console.error('❌ Service Worker error:', event.error);
});

self.addEventListener('unhandledrejection', event => {
    console.error('❌ Service Worker unhandled rejection:', event.reason);
});

console.log('🎨 Enhanced Service Worker loaded successfully'); 