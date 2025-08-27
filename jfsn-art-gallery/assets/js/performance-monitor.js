/**
 * Comprehensive Performance Monitoring System
 * Tracks real-time metrics, user experience, and provides optimization insights
 */

class PerformanceMonitor {
    constructor() {
        this.metrics = {
            navigation: {},
            paint: {},
            layout: {},
            resources: {},
            user: {},
            errors: []
        };
        
        this.observers = {
            navigation: null,
            paint: null,
            layout: null,
            resources: null
        };
        
        this.init();
    }

    init() {
        this.setupNavigationObserver();
        this.setupPaintObserver();
        this.setupLayoutObserver();
        this.setupResourceObserver();
        this.setupUserTracking();
        this.setupErrorTracking();
        this.setupPerformanceMonitoring();
        
        console.log('🎯 Performance Monitor initialized');
    }

    setupNavigationObserver() {
        if ('PerformanceObserver' in window) {
            try {
                this.observers.navigation = new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    entries.forEach(entry => {
                        this.metrics.navigation = {
                            domContentLoaded: entry.domContentLoadedEventEnd - entry.domContentLoadedEventStart,
                            loadComplete: entry.loadEventEnd - entry.loadEventStart,
                            totalLoadTime: entry.loadEventEnd - entry.fetchStart,
                            firstByte: entry.responseStart - entry.requestStart,
                            domInteractive: entry.domInteractive - entry.fetchStart,
                            redirectCount: entry.redirectCount,
                            transferSize: entry.transferSize
                        };
                    });
                });
                
                this.observers.navigation.observe({ entryTypes: ['navigation'] });
            } catch (error) {
                console.warn('Navigation observer not supported:', error);
            }
        }
    }

    setupPaintObserver() {
        if ('PerformanceObserver' in window) {
            try {
                this.observers.paint = new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    entries.forEach(entry => {
                        if (entry.name === 'first-paint') {
                            this.metrics.paint.firstPaint = entry.startTime;
                        }
                        if (entry.name === 'first-contentful-paint') {
                            this.metrics.paint.firstContentfulPaint = entry.startTime;
                        }
                        if (entry.name === 'largest-contentful-paint') {
                            this.metrics.paint.largestContentfulPaint = entry.startTime;
                        }
                    });
                });
                
                this.observers.paint.observe({ entryTypes: ['paint', 'largest-contentful-paint'] });
            } catch (error) {
                console.warn('Paint observer not supported:', error);
            }
        }
    }

    setupLayoutObserver() {
        if ('PerformanceObserver' in window) {
            try {
                this.observers.layout = new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    let totalShift = 0;
                    let shiftCount = 0;
                    
                    entries.forEach(entry => {
                        totalShift += entry.value;
                        shiftCount++;
                    });
                    
                    this.metrics.layout = {
                        cumulativeLayoutShift: totalShift,
                        layoutShiftCount: shiftCount,
                        averageLayoutShift: totalShift / shiftCount
                    };
                });
                
                this.observers.layout.observe({ entryTypes: ['layout-shift'] });
            } catch (error) {
                console.warn('Layout observer not supported:', error);
            }
        }
    }

    setupResourceObserver() {
        if ('PerformanceObserver' in window) {
            try {
                this.observers.resources = new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    let totalSize = 0;
                    let resourceCount = 0;
                    
                    entries.forEach(entry => {
                        totalSize += entry.transferSize || 0;
                        resourceCount++;
                        
                        // Track slow resources
                        if (entry.duration > 1000) {
                            console.warn('Slow resource detected:', entry.name, entry.duration + 'ms');
                        }
                    });
                    
                    this.metrics.resources = {
                        totalSize,
                        resourceCount,
                        averageSize: totalSize / resourceCount
                    };
                });
                
                this.observers.resources.observe({ entryTypes: ['resource'] });
            } catch (error) {
                console.warn('Resource observer not supported:', error);
            }
        }
    }

    setupUserTracking() {
        // Track user interactions
        let interactionCount = 0;
        let lastInteraction = Date.now();
        
        const trackInteraction = () => {
            interactionCount++;
            lastInteraction = Date.now();
        };
        
        // Track various user interactions
        ['click', 'scroll', 'keydown', 'mousemove'].forEach(eventType => {
            document.addEventListener(eventType, trackInteraction, { passive: true });
        });
        
        // Track scroll depth
        let maxScrollDepth = 0;
        window.addEventListener('scroll', () => {
            const scrollDepth = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
            maxScrollDepth = Math.max(maxScrollDepth, scrollDepth);
        }, { passive: true });
        
        // Update user metrics periodically
        setInterval(() => {
            this.metrics.user = {
                interactionCount,
                lastInteraction,
                maxScrollDepth,
                sessionDuration: Date.now() - performance.timing.navigationStart,
                viewportSize: `${window.innerWidth}x${window.innerHeight}`,
                devicePixelRatio: window.devicePixelRatio
            };
        }, 5000);
    }

    setupErrorTracking() {
        // Track JavaScript errors
        window.addEventListener('error', (event) => {
            this.metrics.errors.push({
                type: 'javascript',
                message: event.message,
                filename: event.filename,
                lineno: event.lineno,
                colno: event.colno,
                timestamp: Date.now()
            });
        });
        
        // Track unhandled promise rejections
        window.addEventListener('unhandledrejection', (event) => {
            this.metrics.errors.push({
                type: 'promise',
                message: event.reason,
                timestamp: Date.now()
            });
        });
    }

    setupPerformanceMonitoring() {
        // Monitor memory usage
        if ('memory' in performance) {
            setInterval(() => {
                const memory = performance.memory;
                console.log('Memory Usage:', {
                    used: Math.round(memory.usedJSHeapSize / 1048576) + 'MB',
                    total: Math.round(memory.totalJSHeapSize / 1048576) + 'MB',
                    limit: Math.round(memory.jsHeapSizeLimit / 1048576) + 'MB'
                });
            }, 10000);
        }
        
        // Monitor network conditions
        if ('connection' in navigator) {
            const connection = navigator.connection;
            console.log('Network Info:', {
                effectiveType: connection.effectiveType,
                downlink: connection.downlink + 'Mbps',
                rtt: connection.rtt + 'ms',
                saveData: connection.saveData
            });
        }
    }

    getMetrics() {
        return {
            ...this.metrics,
            timestamp: Date.now(),
            url: window.location.href,
            userAgent: navigator.userAgent
        };
    }

    getPerformanceScore() {
        const metrics = this.metrics;
        let score = 100;
        
        // Deduct points for poor performance
        if (metrics.navigation.totalLoadTime > 3000) score -= 20;
        if (metrics.paint.firstContentfulPaint > 2000) score -= 15;
        if (metrics.paint.largestContentfulPaint > 4000) score -= 20;
        if (metrics.layout.cumulativeLayoutShift > 0.1) score -= 15;
        if (metrics.resources.totalSize > 5000000) score -= 10;
        if (metrics.errors.length > 5) score -= 20;
        
        return Math.max(0, score);
    }

    getOptimizationRecommendations() {
        const recommendations = [];
        const metrics = this.metrics;
        
        if (metrics.navigation.totalLoadTime > 3000) {
            recommendations.push('Consider optimizing server response time and reducing initial bundle size');
        }
        
        if (metrics.paint.firstContentfulPaint > 2000) {
            recommendations.push('Optimize critical rendering path and reduce render-blocking resources');
        }
        
        if (metrics.paint.largestContentfulPaint > 4000) {
            recommendations.push('Optimize largest contentful paint by improving image loading and font loading');
        }
        
        if (metrics.layout.cumulativeLayoutShift > 0.1) {
            recommendations.push('Fix layout shifts by setting explicit dimensions for images and avoiding dynamic content insertion');
        }
        
        if (metrics.resources.totalSize > 5000000) {
            recommendations.push('Reduce total page size by optimizing images, minifying code, and removing unused resources');
        }
        
        if (metrics.errors.length > 5) {
            recommendations.push('Fix JavaScript errors that may be affecting user experience');
        }
        
        return recommendations;
    }

    logReport() {
        const score = this.getPerformanceScore();
        const recommendations = this.getOptimizationRecommendations();
        
        console.group('🎯 Performance Report');
        console.log('Overall Score:', score + '/100');
        console.log('Navigation Metrics:', this.metrics.navigation);
        console.log('Paint Metrics:', this.metrics.paint);
        console.log('Layout Metrics:', this.metrics.layout);
        console.log('Resource Metrics:', this.metrics.resources);
        console.log('User Metrics:', this.metrics.user);
        console.log('Error Count:', this.metrics.errors.length);
        
        if (recommendations.length > 0) {
            console.group('🔧 Optimization Recommendations');
            recommendations.forEach(rec => console.log('•', rec));
            console.groupEnd();
        }
        
        console.groupEnd();
    }

    exportData() {
        return {
            metrics: this.getMetrics(),
            score: this.getPerformanceScore(),
            recommendations: this.getOptimizationRecommendations(),
            exportTime: new Date().toISOString()
        };
    }

    destroy() {
        // Clean up observers
        Object.values(this.observers).forEach(observer => {
            if (observer) {
                observer.disconnect();
            }
        });
        
        console.log('🎯 Performance Monitor destroyed');
    }
}

// Initialize performance monitor
window.performanceMonitor = new PerformanceMonitor();

// Export for global access
window.getPerformanceReport = () => {
    window.performanceMonitor.logReport();
    return window.performanceMonitor.exportData();
};

// Auto-log report after page load
window.addEventListener('load', () => {
    setTimeout(() => {
        window.performanceMonitor.logReport();
    }, 2000);
});

console.log('🎯 Performance Monitoring System loaded'); 