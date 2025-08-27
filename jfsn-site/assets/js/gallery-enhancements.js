// ENHANCED GALLERY FEATURES - Loaded asynchronously after critical content

(function() {
    'use strict';

    // Advanced Touch Gestures for Mobile
    class TouchGestureHandler {
        constructor() {
            this.startX = 0;
            this.startY = 0;
            this.currentX = 0;
            this.currentY = 0;
            this.isTracking = false;
            this.threshold = 50;
            
            this.init();
        }

        init() {
            const galleryItems = document.querySelectorAll('.gallery-item');
            galleryItems.forEach(item => {
                item.addEventListener('touchstart', this.handleTouchStart.bind(this), { passive: true });
                item.addEventListener('touchmove', this.handleTouchMove.bind(this), { passive: true });
                item.addEventListener('touchend', this.handleTouchEnd.bind(this), { passive: true });
            });
        }

        handleTouchStart(e) {
            const touch = e.touches[0];
            this.startX = touch.clientX;
            this.startY = touch.clientY;
            this.isTracking = true;
        }

        handleTouchMove(e) {
            if (!this.isTracking) return;
            
            const touch = e.touches[0];
            this.currentX = touch.clientX;
            this.currentY = touch.clientY;
        }

        handleTouchEnd(e) {
            if (!this.isTracking) return;
            
            const deltaX = this.currentX - this.startX;
            const deltaY = this.currentY - this.startY;
            
            if (Math.abs(deltaX) > this.threshold || Math.abs(deltaY) > this.threshold) {
                this.handleGesture(deltaX, deltaY, e.target.closest('.gallery-item'));
            }
            
            this.isTracking = false;
        }

        handleGesture(deltaX, deltaY, item) {
            if (Math.abs(deltaX) > Math.abs(deltaY)) {
                // Horizontal swipe
                if (deltaX > 0) {
                    this.handleSwipeRight(item);
                } else {
                    this.handleSwipeLeft(item);
                }
            } else {
                // Vertical swipe
                if (deltaY > 0) {
                    this.handleSwipeDown(item);
                } else {
                    this.handleSwipeUp(item);
                }
            }
        }

        handleSwipeRight(item) {
            // Like/favorite action
            this.showFeedback(item, '❤️', 'Liked!');
        }

        handleSwipeLeft(item) {
            // Share action
            this.showFeedback(item, '📤', 'Shared!');
        }

        handleSwipeUp(item) {
            // View details
            this.showFeedback(item, '👁️', 'Viewing details...');
        }

        handleSwipeDown(item) {
            // Close/minimize
            this.showFeedback(item, '⬇️', 'Minimized');
        }

        showFeedback(item, emoji, message) {
            const feedback = document.createElement('div');
            feedback.className = 'touch-feedback';
            feedback.innerHTML = `<span>${emoji} ${message}</span>`;
            feedback.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: rgba(0,0,0,0.8);
                color: white;
                padding: 0.5rem 1rem;
                border-radius: 20px;
                font-size: 0.875rem;
                z-index: 1000;
                pointer-events: none;
            `;
            
            item.style.position = 'relative';
            item.appendChild(feedback);
            
            setTimeout(() => {
                feedback.remove();
            }, 1500);
        }
    }

    // Advanced Performance Monitoring
    class PerformanceMonitor {
        constructor() {
            this.metrics = {
                fcp: 0,
                lcp: 0,
                fid: 0,
                cls: 0,
                ttfb: 0
            };
            
            this.init();
        }

        init() {
            this.observeCoreWebVitals();
            this.observeImageLoading();
            this.observeUserInteractions();
        }

        observeCoreWebVitals() {
            // First Contentful Paint
            new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach(entry => {
                    if (entry.name === 'first-contentful-paint') {
                        this.metrics.fcp = entry.startTime;
                        this.updateMetricsDisplay();
                    }
                });
            }).observe({ entryTypes: ['paint'] });

            // Largest Contentful Paint
            new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach(entry => {
                    this.metrics.lcp = entry.startTime;
                    this.updateMetricsDisplay();
                });
            }).observe({ entryTypes: ['largest-contentful-paint'] });

            // First Input Delay
            new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach(entry => {
                    this.metrics.fid = entry.processingStart - entry.startTime;
                    this.updateMetricsDisplay();
                });
            }).observe({ entryTypes: ['first-input'] });

            // Cumulative Layout Shift
            new PerformanceObserver((list) => {
                let cls = 0;
                list.getEntries().forEach(entry => {
                    if (!entry.hadRecentInput) {
                        cls += entry.value;
                    }
                });
                this.metrics.cls = cls;
                this.updateMetricsDisplay();
            }).observe({ entryTypes: ['layout-shift'] });
        }

        observeImageLoading() {
            const images = document.querySelectorAll('.gallery-image');
            images.forEach(img => {
                if (img.complete) {
                    this.recordImageLoad(img);
                } else {
                    img.addEventListener('load', () => this.recordImageLoad(img));
                    img.addEventListener('error', () => this.recordImageError(img));
                }
            });
        }

        observeUserInteractions() {
            let firstInteraction = true;
            
            ['click', 'touchstart', 'keydown'].forEach(eventType => {
                document.addEventListener(eventType, () => {
                    if (firstInteraction) {
                        this.metrics.fid = performance.now() - this.metrics.fcp;
                        firstInteraction = false;
                        this.updateMetricsDisplay();
                    }
                }, { once: true });
            });
        }

        recordImageLoad(img) {
            const loadTime = performance.now();
            const imgSize = img.naturalWidth * img.naturalHeight;
            
            // Log image performance
            console.log(`Image loaded: ${img.src}`, {
                loadTime: Math.round(loadTime),
                size: `${imgSize.toLocaleString()} pixels`,
                dimensions: `${img.naturalWidth}x${img.naturalHeight}`
            });
        }

        recordImageError(img) {
            console.warn(`Image failed to load: ${img.src}`);
        }

        updateMetricsDisplay() {
            const metricsEl = document.getElementById('performanceMetrics');
            if (!metricsEl) return;

            // Update existing metrics
            const fcpEl = document.getElementById('fcp');
            const lcpEl = document.getElementById('lcp');
            const fidEl = document.getElementById('fid');
            const clsEl = document.getElementById('cls');

            if (fcpEl) fcpEl.textContent = Math.round(this.metrics.fcp);
            if (lcpEl) lcpEl.textContent = Math.round(this.metrics.lcp);
            if (fidEl) fcpEl.textContent = Math.round(this.metrics.fid);
            if (clsEl) clsEl.textContent = this.metrics.cls.toFixed(3);

            // Calculate performance score
            const score = this.calculatePerformanceScore();
            const scoreEl = document.getElementById('performanceScore');
            if (scoreEl) scoreEl.textContent = score;
        }

        calculatePerformanceScore() {
            let score = 100;
            
            // FCP penalty (target: < 1.8s)
            if (this.metrics.fcp > 1800) score -= 20;
            else if (this.metrics.fcp > 1000) score -= 10;
            
            // LCP penalty (target: < 2.5s)
            if (this.metrics.lcp > 2500) score -= 25;
            else if (this.metrics.lcp > 1500) score -= 15;
            
            // FID penalty (target: < 100ms)
            if (this.metrics.fid > 100) score -= 20;
            else if (this.metrics.fid > 50) score -= 10;
            
            // CLS penalty (target: < 0.1)
            if (this.metrics.cls > 0.1) score -= 25;
            else if (this.metrics.cls > 0.05) score -= 15;
            
            return Math.max(0, score);
        }
    }

    // Advanced Search with Debouncing and Suggestions
    class AdvancedSearch {
        constructor() {
            this.searchInput = document.getElementById('searchInput');
            this.suggestionsContainer = null;
            this.searchTimeout = null;
            this.recentSearches = this.loadRecentSearches();
            
            this.init();
        }

        init() {
            if (!this.searchInput) return;
            
            this.createSuggestionsContainer();
            this.bindEvents();
            this.loadSearchHistory();
        }

        createSuggestionsContainer() {
            this.suggestionsContainer = document.createElement('div');
            this.suggestionsContainer.className = 'search-suggestions';
            this.suggestionsContainer.style.cssText = `
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                background: white;
                border: 1px solid #e2e8f0;
                border-radius: 10px;
                box-shadow: 0 10px 25px rgba(0,0,0,0.1);
                z-index: 1000;
                max-height: 300px;
                overflow-y: auto;
                display: none;
            `;
            
            this.searchInput.parentNode.appendChild(this.suggestionsContainer);
        }

        bindEvents() {
            this.searchInput.addEventListener('input', this.handleInput.bind(this));
            this.searchInput.addEventListener('focus', this.showSuggestions.bind(this));
            this.searchInput.addEventListener('blur', this.hideSuggestions.bind(this));
            
            // Keyboard navigation
            this.searchInput.addEventListener('keydown', this.handleKeydown.bind(this));
        }

        handleInput(e) {
            const query = e.target.value.trim();
            
            clearTimeout(this.searchTimeout);
            
            if (query.length < 2) {
                this.hideSuggestions();
                return;
            }
            
            this.searchTimeout = setTimeout(() => {
                this.performSearch(query);
                this.showSuggestions(query);
            }, 300);
        }

        performSearch(query) {
            // Add to recent searches
            this.addToRecentSearches(query);
            
            // Filter gallery (existing functionality)
            if (window.filterGallery) {
                window.filterGallery(query);
            }
        }

        showSuggestions(query = '') {
            if (!this.suggestionsContainer) return;
            
            const suggestions = this.generateSuggestions(query);
            this.renderSuggestions(suggestions);
            this.suggestionsContainer.style.display = 'block';
        }

        hideSuggestions() {
            if (this.suggestionsContainer) {
                setTimeout(() => {
                    this.suggestionsContainer.style.display = 'none';
                }, 200);
            }
        }

        generateSuggestions(query) {
            const suggestions = [];
            
            // Recent searches
            if (this.recentSearches.length > 0) {
                suggestions.push({
                    type: 'recent',
                    text: 'Recent Searches',
                    items: this.recentSearches.filter(s => s.toLowerCase().includes(query.toLowerCase()))
                });
            }
            
            // Popular searches
            const popularSearches = ['digital', 'traditional', 'abstract', 'landscape', 'portrait'];
            const matchingPopular = popularSearches.filter(s => s.toLowerCase().includes(query.toLowerCase()));
            if (matchingPopular.length > 0) {
                suggestions.push({
                    type: 'popular',
                    text: 'Popular Searches',
                    items: matchingPopular
                });
            }
            
            return suggestions;
        }

        renderSuggestions(suggestions) {
            if (!this.suggestionsContainer) return;
            
            let html = '';
            suggestions.forEach(section => {
                if (section.items.length > 0) {
                    html += `<div class="suggestion-section">
                        <div class="suggestion-header">${section.text}</div>
                        ${section.items.map(item => `
                            <div class="suggestion-item" data-query="${item}">
                                <span class="suggestion-icon">${section.type === 'recent' ? '🕒' : '🔥'}</span>
                                ${item}
                            </div>
                        `).join('')}
                    </div>`;
                }
            });
            
            this.suggestionsContainer.innerHTML = html;
            
            // Bind suggestion clicks
            this.suggestionsContainer.querySelectorAll('.suggestion-item').forEach(item => {
                item.addEventListener('click', () => {
                    const query = item.dataset.query;
                    this.searchInput.value = query;
                    this.performSearch(query);
                    this.hideSuggestions();
                });
            });
        }

        handleKeydown(e) {
            if (e.key === 'Escape') {
                this.hideSuggestions();
            }
        }

        addToRecentSearches(query) {
            if (!query || this.recentSearches.includes(query)) return;
            
            this.recentSearches.unshift(query);
            this.recentSearches = this.recentSearches.slice(0, 10); // Keep last 10
            this.saveRecentSearches();
        }

        loadRecentSearches() {
            try {
                return JSON.parse(localStorage.getItem('jfsn_recent_searches') || '[]');
            } catch {
                return [];
            }
        }

        saveRecentSearches() {
            try {
                localStorage.setItem('jfsn_recent_searches', JSON.stringify(this.recentSearches));
            } catch (e) {
                console.warn('Could not save recent searches:', e);
            }
        }

        loadSearchHistory() {
            // Load search history from localStorage
            const history = this.loadRecentSearches();
            if (history.length > 0) {
                this.searchInput.placeholder = `Search artworks... (${history.length} recent searches)`;
            }
        }
    }

    // Initialize enhanced features when DOM is ready
    function initEnhancedFeatures() {
        // Initialize touch gestures
        new TouchGestureHandler();
        
        // Initialize performance monitoring
        new PerformanceMonitor();
        
        // Initialize advanced search
        new AdvancedSearch();
        
        console.log('🚀 Enhanced gallery features loaded successfully!');
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initEnhancedFeatures);
    } else {
        initEnhancedFeatures();
    }

})();
