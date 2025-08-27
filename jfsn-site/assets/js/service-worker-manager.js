// 🚀 SERVICE WORKER MANAGER - REGISTRATION & MANAGEMENT
// This script manages service worker registration, updates, and provides user controls

class ServiceWorkerManager {
    constructor() {
        this.registration = null;
        this.updateAvailable = false;
        this.init();
    }
    
    async init() {
        try {
            if ('serviceWorker' in navigator) {
                console.log('🚀 Service Worker: Supported, initializing...');
                await this.registerServiceWorker();
                this.setupEventListeners();
                this.createUpdateUI();
            } else {
                console.log('❌ Service Worker: Not supported');
            }
        } catch (error) {
            console.error('❌ Service Worker: Initialization failed:', error);
        }
    }
    
    async registerServiceWorker() {
        try {
            this.registration = await navigator.serviceWorker.register('/sw.js', {
                scope: '/'
            });
            
            console.log('✅ Service Worker: Registered successfully:', this.registration);
            
            // Check for updates
            this.registration.addEventListener('updatefound', () => {
                console.log('🔄 Service Worker: Update found');
                this.handleUpdate();
            });
            
            // Handle controller change
            navigator.serviceWorker.addEventListener('controllerchange', () => {
                console.log('🔄 Service Worker: Controller changed');
                this.handleControllerChange();
            });
            
        } catch (error) {
            console.error('❌ Service Worker: Registration failed:', error);
        }
    }
    
    setupEventListeners() {
        // Listen for messages from service worker
        navigator.serviceWorker.addEventListener('message', (event) => {
            console.log('💬 Message from Service Worker:', event.data);
            this.handleServiceWorkerMessage(event.data);
        });
        
        // Listen for service worker errors
        navigator.serviceWorker.addEventListener('error', (error) => {
            console.error('❌ Service Worker Error:', error);
        });
    }
    
    handleUpdate() {
        const newWorker = this.registration.installing;
        
        newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                console.log('🔄 Service Worker: Update ready');
                this.updateAvailable = true;
                this.showUpdateNotification();
            }
        });
    }
    
    handleControllerChange() {
        // Reload page to use new service worker
        if (this.updateAvailable) {
            console.log('🔄 Service Worker: Reloading page for update');
            window.location.reload();
        }
    }
    
    handleServiceWorkerMessage(data) {
        switch (data.type) {
            case 'CACHE_UPDATED':
                console.log('💾 Cache updated:', data.cacheName);
                this.showCacheNotification(data.cacheName);
                break;
            case 'OFFLINE_MODE':
                console.log('📱 Offline mode activated');
                this.showOfflineNotification();
                break;
            case 'SYNC_COMPLETE':
                console.log('🔄 Background sync complete');
                this.showSyncNotification();
                break;
        }
    }
    
    createUpdateUI() {
        // Create floating update button
        const updateButton = document.createElement('div');
        updateButton.id = 'sw-update-button';
        updateButton.innerHTML = `
            <div class="sw-update-content">
                <span class="sw-update-icon">🔄</span>
                <span class="sw-update-text">Update Available</span>
                <button class="sw-update-apply">Apply</button>
            </div>
        `;
        
        // Add styles
        const styles = `
            #sw-update-button {
                position: fixed;
                bottom: 20px;
                right: 20px;
                background: linear-gradient(45deg, #6366f1, #a855f7);
                color: white;
                padding: 15px 20px;
                border-radius: 25px;
                box-shadow: 0 4px 20px rgba(99, 102, 241, 0.3);
                z-index: 10000;
                transform: translateY(100px);
                opacity: 0;
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                cursor: pointer;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            }
            
            #sw-update-button.show {
                transform: translateY(0);
                opacity: 1;
            }
            
            .sw-update-content {
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .sw-update-icon {
                font-size: 1.2rem;
            }
            
            .sw-update-text {
                font-weight: 500;
                font-size: 0.9rem;
            }
            
            .sw-update-apply {
                background: rgba(255, 255, 255, 0.2);
                border: none;
                color: white;
                padding: 5px 12px;
                border-radius: 15px;
                font-size: 0.8rem;
                cursor: pointer;
                transition: all 0.2s ease;
            }
            
            .sw-update-apply:hover {
                background: rgba(255, 255, 255, 0.3);
                transform: scale(1.05);
            }
            
            @media (max-width: 768px) {
                #sw-update-button {
                    bottom: 80px;
                    right: 15px;
                    left: 15px;
                    text-align: center;
                }
                
                .sw-update-content {
                    justify-content: center;
                }
            }
        `;
        
        const styleSheet = document.createElement('style');
        styleSheet.textContent = styles;
        document.head.appendChild(styleSheet);
        
        // Add to page
        document.body.appendChild(updateButton);
        
        // Add event listener
        updateButton.querySelector('.sw-update-apply').addEventListener('click', () => {
            this.applyUpdate();
        });
    }
    
    showUpdateNotification() {
        const updateButton = document.getElementById('sw-update-button');
        if (updateButton) {
            updateButton.classList.add('show');
        }
    }
    
    async applyUpdate() {
        if (this.registration && this.registration.waiting) {
            console.log('🔄 Service Worker: Applying update...');
            
            // Send message to waiting service worker
            this.registration.waiting.postMessage({ type: 'SKIP_WAITING' });
            
            // Hide update button
            const updateButton = document.getElementById('sw-update-button');
            if (updateButton) {
                updateButton.classList.remove('show');
            }
        }
    }
    
    showCacheNotification(cacheName) {
        this.showToast(`Cache updated: ${cacheName}`, 'success');
    }
    
    showOfflineNotification() {
        this.showToast('You are now offline', 'warning');
    }
    
    showSyncNotification() {
        this.showToast('Background sync complete', 'info');
    }
    
    showToast(message, type = 'info') {
        // Create toast notification
        const toast = document.createElement('div');
        toast.className = `sw-toast sw-toast-${type}`;
        toast.innerHTML = `
            <span class="sw-toast-icon">${this.getToastIcon(type)}</span>
            <span class="sw-toast-message">${message}</span>
        `;
        
        // Add toast styles if not already added
        if (!document.getElementById('sw-toast-styles')) {
            const styles = `
                .sw-toast {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: white;
                    color: #333;
                    padding: 15px 20px;
                    border-radius: 10px;
                    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
                    z-index: 10001;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    transform: translateX(100%);
                    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                    max-width: 300px;
                }
                
                .sw-toast.show {
                    transform: translateX(0);
                }
                
                .sw-toast-success {
                    border-left: 4px solid #10b981;
                }
                
                .sw-toast-warning {
                    border-left: 4px solid #f59e0b;
                }
                
                .sw-toast-info {
                    border-left: 4px solid #6366f1;
                }
                
                .sw-toast-icon {
                    font-size: 1.2rem;
                }
                
                .sw-toast-message {
                    font-size: 0.9rem;
                    font-weight: 500;
                }
                
                @media (max-width: 768px) {
                    .sw-toast {
                        right: 15px;
                        left: 15px;
                        max-width: none;
                    }
                }
            `;
            
            const styleSheet = document.createElement('style');
            styleSheet.id = 'sw-toast-styles';
            styleSheet.textContent = styles;
            document.head.appendChild(styleSheet);
        }
        
        // Add to page
        document.body.appendChild(toast);
        
        // Show toast
        setTimeout(() => toast.classList.add('show'), 100);
        
        // Hide and remove toast
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }, 3000);
    }
    
    getToastIcon(type) {
        switch (type) {
            case 'success': return '✅';
            case 'warning': return '⚠️';
            case 'info': return 'ℹ️';
            default: return 'ℹ️';
        }
    }
    
    // Public methods for external use
    async checkForUpdates() {
        if (this.registration) {
            await this.registration.update();
        }
    }
    
    async clearCaches() {
        if ('caches' in window) {
            const cacheNames = await caches.keys();
            await Promise.all(
                cacheNames.map(name => caches.delete(name))
            );
            console.log('🗑️ All caches cleared');
        }
    }
    
    getStatus() {
        return {
            registered: !!this.registration,
            updateAvailable: this.updateAvailable,
            scope: this.registration?.scope || null
        };
    }
}

// Initialize service worker manager when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.serviceWorkerManager = new ServiceWorkerManager();
});

// Export for module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ServiceWorkerManager;
}
