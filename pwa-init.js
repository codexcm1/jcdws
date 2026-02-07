// ===================================
// JCDWS - PWA Initialization
// ===================================

/**
 * PWA Manager
 * Handles Progressive Web App functionality
 */
const PWAManager = {
    // Check if PWA is supported
    isSupported: function () {
        return 'serviceWorker' in navigator;
    },

    // Register service worker
    register: async function () {
        if (!this.isSupported()) {
            console.log('[PWA] Service Worker not supported');
            return false;
        }

        try {
            const registration = await navigator.serviceWorker.register('/service-worker.js', {
                scope: '/'
            });

            console.log('[PWA] Service Worker registered:', registration.scope);

            // Check for updates
            registration.addEventListener('updatefound', () => {
                const newWorker = registration.installing;
                console.log('[PWA] New Service Worker found');

                newWorker.addEventListener('statechange', () => {
                    if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                        // New service worker available
                        this.showUpdateNotification();
                    }
                });
            });

            return registration;
        } catch (error) {
            console.error('[PWA] Service Worker registration failed:', error);
            return false;
        }
    },

    // Show update notification
    showUpdateNotification: function () {
        if (typeof showToast === 'function') {
            const message = 'A new version is available!';
            showToast(message, 'info', 0);

            // Add update button
            setTimeout(() => {
                const toast = document.querySelector('.toast');
                if (toast) {
                    const updateBtn = document.createElement('button');
                    updateBtn.textContent = 'Update Now';
                    updateBtn.className = 'btn btn-sm btn-primary';
                    updateBtn.style.marginTop = '8px';
                    updateBtn.onclick = () => this.update();
                    toast.appendChild(updateBtn);
                }
            }, 100);
        }
    },

    // Update service worker
    update: function () {
        navigator.serviceWorker.getRegistration().then((registration) => {
            if (registration && registration.waiting) {
                registration.waiting.postMessage({ action: 'skipWaiting' });
                window.location.reload();
            }
        });
    },

    // Unregister service worker
    unregister: async function () {
        if (!this.isSupported()) return false;

        try {
            const registration = await navigator.serviceWorker.getRegistration();
            if (registration) {
                await registration.unregister();
                console.log('[PWA] Service Worker unregistered');
                return true;
            }
        } catch (error) {
            console.error('[PWA] Service Worker unregistration failed:', error);
        }
        return false;
    },

    // Check if app is installed
    isInstalled: function () {
        return window.matchMedia('(display-mode: standalone)').matches ||
            window.navigator.standalone === true;
    },

    // Show install prompt
    showInstallPrompt: function () {
        let deferredPrompt;

        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredPrompt = e;

            // Show install button
            this.createInstallButton(deferredPrompt);
        });

        window.addEventListener('appinstalled', () => {
            console.log('[PWA] App installed successfully');
            deferredPrompt = null;

            if (typeof showToast === 'function') {
                showToast('App installed successfully!', 'success');
            }
        });
    },

    // Create install button
    createInstallButton: function (deferredPrompt) {
        // Check if button already exists
        if (document.getElementById('pwa-install-btn')) return;

        const installBtn = document.createElement('button');
        installBtn.id = 'pwa-install-btn';
        installBtn.className = 'btn btn-primary';
        installBtn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 8px;">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            Install App
        `;
        installBtn.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            z-index: 1000;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        `;

        installBtn.onclick = async () => {
            if (!deferredPrompt) return;

            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;

            console.log('[PWA] Install prompt outcome:', outcome);

            if (outcome === 'accepted') {
                installBtn.remove();
            }

            deferredPrompt = null;
        };

        document.body.appendChild(installBtn);
    },

    // Request notification permission
    requestNotificationPermission: async function () {
        if (!('Notification' in window)) {
            console.log('[PWA] Notifications not supported');
            return false;
        }

        if (Notification.permission === 'granted') {
            return true;
        }

        if (Notification.permission !== 'denied') {
            const permission = await Notification.requestPermission();
            return permission === 'granted';
        }

        return false;
    },

    // Show notification
    showNotification: function (title, options = {}) {
        if (Notification.permission === 'granted') {
            navigator.serviceWorker.getRegistration().then((registration) => {
                if (registration) {
                    registration.showNotification(title, {
                        icon: '/assets/icon-192x192.png',
                        badge: '/assets/badge-72x72.png',
                        ...options
                    });
                }
            });
        }
    },

    // Background sync
    registerSync: async function (tag) {
        if (!('sync' in navigator.serviceWorker)) {
            console.log('[PWA] Background Sync not supported');
            return false;
        }

        try {
            const registration = await navigator.serviceWorker.ready;
            await registration.sync.register(tag);
            console.log('[PWA] Background sync registered:', tag);
            return true;
        } catch (error) {
            console.error('[PWA] Background sync failed:', error);
            return false;
        }
    },

    // Clear all caches
    clearCaches: async function () {
        if ('caches' in window) {
            const cacheNames = await caches.keys();
            await Promise.all(
                cacheNames.map(cacheName => caches.delete(cacheName))
            );
            console.log('[PWA] All caches cleared');
            return true;
        }
        return false;
    },

    // Get cache size
    getCacheSize: async function () {
        if ('caches' in window && 'estimate' in navigator.storage) {
            const estimate = await navigator.storage.estimate();
            return {
                usage: estimate.usage,
                quota: estimate.quota,
                percentage: ((estimate.usage / estimate.quota) * 100).toFixed(2)
            };
        }
        return null;
    },

    // Initialize PWA
    init: function () {
        if (!this.isSupported()) {
            console.log('[PWA] Not supported in this browser');
            return;
        }

        // Register service worker
        this.register();

        // Show install prompt
        this.showInstallPrompt();

        // Log installation status
        if (this.isInstalled()) {
            console.log('[PWA] App is running in standalone mode');
        }

        // Request notification permission (optional)
        // Uncomment to enable:
        // this.requestNotificationPermission();
    }
};

// Auto-initialize on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => PWAManager.init());
} else {
    PWAManager.init();
}

// Export for use in other modules
if (typeof window !== 'undefined') {
    window.PWAManager = PWAManager;
}
