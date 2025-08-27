/**
 * Mobile-Optimized Service Worker
 * Enhanced caching and offline support for mobile devices
 */

const CACHE_NAME = 'jfsn-mobile-v1.0';
const STATIC_CACHE = 'jfsn-static-v1.0';
const IMAGE_CACHE = 'jfsn-images-v1.0';
const API_CACHE = 'jfsn-api-v1.0';

// Critical resources to cache immediately
const CRITICAL_RESOURCES = [
    '/',
    '/index.html',
    '/assets/css/art-gallery-clean.min.css',
    '/assets/css/theme.min.css',
    '/assets/js/art-gallery-core.js',
    '/assets/js/theme.min.js',
    '/bootstrap-minimal.css'
];

// Static assets to cache
const STATIC_RESOURCES = [
    '/assets/vendor/swiper/swiper-bundle.min.css',
    '/assets/vendor/swiper/swiper-bundle.min.js',
    '/assets/vendor/lightgallery/css/lightgallery-bundle.min.css',
    '/assets/vendor/lightgallery/lightgallery.min.js',
    '/assets/vendor/boxicons/css/boxicons.min.css',
    '/creative-gallery-effects.min.css',
    '/assets/js/art-gallery-main.min.js',
    '/assets/js/art-gallery-ui.js',
    '/assets/js/art-gallery-modals.js',
    '/assets/js/art-gallery-performance.js',
    '/assets/js/loading-states.js',
    '/assets/js/scroll-animations.js',
    '/assets/js/floating-labels.js',
    '/assets/js/theme-switcher.js',
    '/performance-monitor.js'
];

// Image patterns to cache
const IMAGE_PATTERNS = [
    /\.(jpg|jpeg|png|webp|avif)$/i,
    /\/web\//,
    /\/thumbs\//,
    /\/thumbs-blur\//
];

// API endpoints to cache
const API_PATTERNS = [
    /\/api\//,
    /\.json$/
];

// Install event - cache critical resources
self.addEventListener('install', (event) => {
    console.log('Mobile Service Worker installing...');
    
    event.waitUntil(
        Promise.all([
            // Cache critical resources
            caches.open(CACHE_NAME).then(cache => {
                console.log('Caching critical resources...');
                return cache.addAll(CRITICAL_RESOURCES);
            }),
            
            // Cache static resources
            caches.open(STATIC_CACHE).then(cache => {
                console.log('Caching static resources...');
                return cache.addAll(STATIC_RESOURCES);
            })
        ]).then(() => {
            console.log('Mobile Service Worker installed successfully');
            return self.skipWaiting();
        })
    );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
    console.log('Mobile Service Worker activating...');
    
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheName !== CACHE_NAME && 
                        cacheName !== STATIC_CACHE && 
                        cacheName !== IMAGE_CACHE && 
                        cacheName !== API_CACHE) {
                        console.log('Deleting old cache:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        }).then(() => {
            console.log('Mobile Service Worker activated');
            return self.clients.claim();
        })
    );
});

// Fetch event - serve from cache when possible
self.addEventListener('fetch', (event) => {
    const { request } = event;
    const url = new URL(request.url);
    
    // Skip non-GET requests
    if (request.method !== 'GET') {
        return;
    }
    
    // Skip chrome-extension and other non-http requests
    if (!url.protocol.startsWith('http')) {
        return;
    }
    
    // Handle different types of requests
    if (isImageRequest(request)) {
        event.respondWith(handleImageRequest(request));
    } else if (isAPIRequest(request)) {
        event.respondWith(handleAPIRequest(request));
    } else if (isStaticResource(request)) {
        event.respondWith(handleStaticRequest(request));
    } else {
        event.respondWith(handlePageRequest(request));
    }
});

// Check if request is for an image
function isImageRequest(request) {
    const url = new URL(request.url);
    return IMAGE_PATTERNS.some(pattern => {
        if (pattern instanceof RegExp) {
            return pattern.test(url.pathname);
        }
        return url.pathname.includes(pattern);
    });
}

// Check if request is for an API
function isAPIRequest(request) {
    const url = new URL(request.url);
    return API_PATTERNS.some(pattern => {
        if (pattern instanceof RegExp) {
            return pattern.test(url.pathname);
        }
        return url.pathname.includes(pattern);
    });
}

// Check if request is for a static resource
function isStaticResource(request) {
    const url = new URL(request.url);
    return url.pathname.includes('/assets/') || 
           url.pathname.includes('/vendor/') ||
           url.pathname.endsWith('.css') ||
           url.pathname.endsWith('.js');
}

// Handle image requests with progressive loading
async function handleImageRequest(request) {
    const cache = await caches.open(IMAGE_CACHE);
    
    try {
        // Try network first for images
        const networkResponse = await fetch(request);
        
        if (networkResponse.ok) {
            // Cache the response for future use
            cache.put(request, networkResponse.clone());
            return networkResponse;
        }
    } catch (error) {
        console.log('Network failed for image:', request.url);
    }
    
    // Fall back to cache
    const cachedResponse = await cache.match(request);
    if (cachedResponse) {
        return cachedResponse;
    }
    
    // Return a placeholder image if nothing is cached
    return new Response(
        '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="#f0f0f0"/><text x="200" y="150" text-anchor="middle" fill="#999">Image Loading...</text></svg>',
        {
            headers: { 'Content-Type': 'image/svg+xml' }
        }
    );
}

// Handle API requests with cache-first strategy
async function handleAPIRequest(request) {
    const cache = await caches.open(API_CACHE);
    
    // Try cache first
    const cachedResponse = await cache.match(request);
    if (cachedResponse) {
        // Update cache in background
        fetch(request).then(response => {
            if (response.ok) {
                cache.put(request, response);
            }
        }).catch(() => {
            // Ignore network errors for background updates
        });
        
        return cachedResponse;
    }
    
    // Try network
    try {
        const networkResponse = await fetch(request);
        if (networkResponse.ok) {
            cache.put(request, networkResponse.clone());
            return networkResponse;
        }
    } catch (error) {
        console.log('Network failed for API:', request.url);
    }
    
    // Return empty response if nothing is available
    return new Response('{}', {
        headers: { 'Content-Type': 'application/json' }
    });
}

// Handle static resource requests
async function handleStaticRequest(request) {
    const cache = await caches.open(STATIC_CACHE);
    
    // Try cache first
    const cachedResponse = await cache.match(request);
    if (cachedResponse) {
        return cachedResponse;
    }
    
    // Try network
    try {
        const networkResponse = await fetch(request);
        if (networkResponse.ok) {
            cache.put(request, networkResponse.clone());
            return networkResponse;
        }
    } catch (error) {
        console.log('Network failed for static resource:', request.url);
    }
    
    // Return 404 if not found
    return new Response('Not Found', { status: 404 });
}

// Handle page requests with network-first strategy
async function handlePageRequest(request) {
    const cache = await caches.open(CACHE_NAME);
    
    try {
        // Try network first
        const networkResponse = await fetch(request);
        
        if (networkResponse.ok) {
            // Cache the response
            cache.put(request, networkResponse.clone());
            return networkResponse;
        }
    } catch (error) {
        console.log('Network failed for page:', request.url);
    }
    
    // Fall back to cache
    const cachedResponse = await cache.match(request);
    if (cachedResponse) {
        return cachedResponse;
    }
    
    // Return offline page
    return cache.match('/offline.html') || new Response('Offline', { status: 503 });
}

// Background sync for offline actions
self.addEventListener('sync', (event) => {
    if (event.tag === 'background-sync') {
        event.waitUntil(doBackgroundSync());
    }
});

// Handle background sync
async function doBackgroundSync() {
    try {
        // Sync any pending actions
        console.log('Performing background sync...');
        
        // You can add specific sync logic here
        // For example, syncing favorites, comments, etc.
        
    } catch (error) {
        console.error('Background sync failed:', error);
    }
}

// Push notification handling
self.addEventListener('push', (event) => {
    if (event.data) {
        const data = event.data.json();
        
        const options = {
            body: data.body || 'New artwork available!',
            icon: '/assets/img/favicon/android-chrome-192x192.png',
            badge: '/assets/img/favicon/android-chrome-192x192.png',
            vibrate: [200, 100, 200],
            data: {
                url: data.url || '/'
            },
            actions: [
                {
                    action: 'view',
                    title: 'View',
                    icon: '/assets/img/favicon/android-chrome-192x192.png'
                },
                {
                    action: 'close',
                    title: 'Close',
                    icon: '/assets/img/favicon/android-chrome-192x192.png'
                }
            ]
        };
        
        event.waitUntil(
            self.registration.showNotification(data.title || 'JFSN Art Gallery', options)
        );
    }
});

// Notification click handling
self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    
    if (event.action === 'view') {
        event.waitUntil(
            clients.openWindow(event.notification.data.url)
        );
    }
});

// Message handling for communication with main thread
self.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
    
    if (event.data && event.data.type === 'CACHE_IMAGES') {
        event.waitUntil(cacheImages(event.data.urls));
    }
});

// Cache multiple images
async function cacheImages(urls) {
    const cache = await caches.open(IMAGE_CACHE);
    
    const promises = urls.map(url => {
        return fetch(url).then(response => {
            if (response.ok) {
                return cache.put(url, response);
            }
        }).catch(error => {
            console.log('Failed to cache image:', url, error);
        });
    });
    
    await Promise.all(promises);
    console.log('Cached', urls.length, 'images');
}

console.log('Mobile Service Worker loaded'); 