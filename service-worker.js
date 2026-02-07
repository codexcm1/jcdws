// ===================================
// JCDWS - Service Worker
// Progressive Web App Support
// ===================================

const CACHE_NAME = 'jcdws-v1.0.0';
const RUNTIME_CACHE = 'jcdws-runtime';

// Files to cache on install
const STATIC_ASSETS = [
    '/',
    '/index.html',
    '/login.html',
    '/dashboard-lawyer.html',
    '/dashboard-admin.html',
    '/dashboard-client.html',
    '/cases.html',
    '/case-detail.html',
    '/documents.html',
    '/hearings.html',
    '/messages.html',
    '/notifications.html',
    '/profile.html',
    '/settings.html',
    '/analytics.html',
    '/audit-logs.html',
    '/advanced-search.html',
    '/styles.css',
    '/components.css',
    '/enhanced-components.css',
    '/ui-polish.css',
    '/mock-data.js',
    '/components.js',
    '/utils.js',
    '/rbac.js',
    '/case-workflow.js',
    '/accessibility.js',
    '/enhanced-components.js',
    '/ui-polish.js',
    '/manifest.json'
];

// Install event - cache static assets
self.addEventListener('install', (event) => {
    console.log('[Service Worker] Installing...');

    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('[Service Worker] Caching static assets');
                return cache.addAll(STATIC_ASSETS);
            })
            .then(() => {
                console.log('[Service Worker] Installation complete');
                return self.skipWaiting();
            })
            .catch((error) => {
                console.error('[Service Worker] Installation failed:', error);
            })
    );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
    console.log('[Service Worker] Activating...');

    event.waitUntil(
        caches.keys()
            .then((cacheNames) => {
                return Promise.all(
                    cacheNames
                        .filter((cacheName) => {
                            return cacheName !== CACHE_NAME && cacheName !== RUNTIME_CACHE;
                        })
                        .map((cacheName) => {
                            console.log('[Service Worker] Deleting old cache:', cacheName);
                            return caches.delete(cacheName);
                        })
                );
            })
            .then(() => {
                console.log('[Service Worker] Activation complete');
                return self.clients.claim();
            })
    );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
    const { request } = event;
    const url = new URL(request.url);

    // Skip cross-origin requests
    if (url.origin !== location.origin) {
        return;
    }

    // Network-first strategy for API calls (when backend is implemented)
    if (url.pathname.startsWith('/api/')) {
        event.respondWith(networkFirst(request));
        return;
    }

    // Cache-first strategy for static assets
    event.respondWith(cacheFirst(request));
});

// Cache-first strategy
async function cacheFirst(request) {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);

    if (cached) {
        console.log('[Service Worker] Serving from cache:', request.url);
        return cached;
    }

    try {
        const response = await fetch(request);

        // Cache successful responses
        if (response.status === 200) {
            const runtimeCache = await caches.open(RUNTIME_CACHE);
            await runtimeCache.put(request, response.clone());
        }

        return response;
    } catch (error) {
        console.error('[Service Worker] Fetch failed:', error);

        // Return offline page for navigation requests
        if (request.mode === 'navigate') {
            return caches.match('/offline.html');
        }

        throw error;
    }
}

// Network-first strategy (for API calls)
async function networkFirst(request) {
    try {
        const response = await fetch(request);

        // Cache successful API responses
        if (response.status === 200) {
            const runtimeCache = await caches.open(RUNTIME_CACHE);
            await runtimeCache.put(request, response.clone());
        }

        return response;
    } catch (error) {
        console.log('[Service Worker] Network failed, trying cache:', request.url);

        const cached = await caches.match(request);
        if (cached) {
            return cached;
        }

        throw error;
    }
}

// Background sync for offline actions
self.addEventListener('sync', (event) => {
    console.log('[Service Worker] Background sync:', event.tag);

    if (event.tag === 'sync-cases') {
        event.waitUntil(syncCases());
    } else if (event.tag === 'sync-documents') {
        event.waitUntil(syncDocuments());
    } else if (event.tag === 'sync-messages') {
        event.waitUntil(syncMessages());
    }
});

// Sync functions (placeholder for backend integration)
async function syncCases() {
    console.log('[Service Worker] Syncing cases...');
    // TODO: Implement case sync when backend is ready
    return Promise.resolve();
}

async function syncDocuments() {
    console.log('[Service Worker] Syncing documents...');
    // TODO: Implement document sync when backend is ready
    return Promise.resolve();
}

async function syncMessages() {
    console.log('[Service Worker] Syncing messages...');
    // TODO: Implement message sync when backend is ready
    return Promise.resolve();
}

// Push notifications
self.addEventListener('push', (event) => {
    console.log('[Service Worker] Push notification received');

    const options = {
        body: event.data ? event.data.text() : 'New notification from JCDWS',
        icon: '/assets/icon-192x192.png',
        badge: '/assets/badge-72x72.png',
        vibrate: [200, 100, 200],
        data: {
            dateOfArrival: Date.now(),
            primaryKey: 1
        },
        actions: [
            {
                action: 'view',
                title: 'View',
                icon: '/assets/icon-view.png'
            },
            {
                action: 'close',
                title: 'Close',
                icon: '/assets/icon-close.png'
            }
        ]
    };

    event.waitUntil(
        self.registration.showNotification('JCDWS', options)
    );
});

// Notification click handler
self.addEventListener('notificationclick', (event) => {
    console.log('[Service Worker] Notification clicked:', event.action);

    event.notification.close();

    if (event.action === 'view') {
        event.waitUntil(
            clients.openWindow('/')
        );
    }
});

// Message handler (for communication with main thread)
self.addEventListener('message', (event) => {
    console.log('[Service Worker] Message received:', event.data);

    if (event.data.action === 'skipWaiting') {
        self.skipWaiting();
    } else if (event.data.action === 'clearCache') {
        event.waitUntil(
            caches.keys().then((cacheNames) => {
                return Promise.all(
                    cacheNames.map((cacheName) => caches.delete(cacheName))
                );
            })
        );
    }
});

console.log('[Service Worker] Loaded successfully');
