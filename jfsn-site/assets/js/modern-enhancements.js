/**
 * MODERN UX/UI ENHANCEMENTS
 * Inspired by Bootstrap Theme 104975
 * Comprehensive JavaScript enhancements for modern web experience
 */

(function() {
    'use strict';

    // ===================================
    // 1. SCROLL-BASED ANIMATIONS
    // ===================================
    
    class ScrollAnimations {
        constructor() {
            this.observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };
            this.init();
        }

        init() {
            this.setupIntersectionObserver();
            this.setupScrollEffects();
        }

        setupIntersectionObserver() {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        if (entry.target.classList.contains('stagger-children')) {
                            this.animateStaggerChildren(entry.target);
                        }
                    }
                });
            }, this.observerOptions);

            // Observe all elements with animation classes
            document.querySelectorAll('.page-transition, .fade-in-up, .stagger-children').forEach(el => {
                observer.observe(el);
            });
        }

        animateStaggerChildren(container) {
            const children = container.children;
            Array.from(children).forEach((child, index) => {
                setTimeout(() => {
                    child.style.opacity = '1';
                    child.style.transform = 'translateY(0)';
                }, index * 100);
            });
        }

        setupScrollEffects() {
            let ticking = false;
            
            const updateScrollEffects = () => {
                const scrolled = window.pageYOffset;
                const navbar = document.querySelector('.navbar');
                
                if (navbar) {
                    if (scrolled > 50) {
                        navbar.classList.add('scrolled');
                    } else {
                        navbar.classList.remove('scrolled');
                    }
                }
                
                ticking = false;
            };

            const requestTick = () => {
                if (!ticking) {
                    requestAnimationFrame(updateScrollEffects);
                    ticking = true;
                }
            };

            window.addEventListener('scroll', requestTick);
        }
    }

    // ===================================
    // 2. LAZY LOADING SYSTEM
    // ===================================
    
    class LazyLoader {
        constructor() {
            this.images = document.querySelectorAll('img[data-src]');
            this.init();
        }

        init() {
            if ('IntersectionObserver' in window) {
                this.setupIntersectionObserver();
            } else {
                this.loadAllImages();
            }
        }

        setupIntersectionObserver() {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.loadImage(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            });

            this.images.forEach(img => imageObserver.observe(img));
        }

        loadImage(img) {
            const src = img.dataset.src;
            if (!src) return;

            // Create skeleton loading effect
            this.createSkeleton(img);

            // Load image
            const tempImage = new Image();
            tempImage.onload = () => {
                img.src = src;
                img.classList.remove('lazy-image');
                img.classList.add('loaded');
                this.removeSkeleton(img);
            };
            tempImage.src = src;
        }

        createSkeleton(img) {
            const skeleton = document.createElement('div');
            skeleton.className = 'skeleton skeleton-line';
            skeleton.style.width = img.offsetWidth + 'px';
            skeleton.style.height = img.offsetHeight + 'px';
            
            img.parentNode.insertBefore(skeleton, img);
            img.style.display = 'none';
        }

        removeSkeleton(img) {
            const skeleton = img.parentNode.querySelector('.skeleton');
            if (skeleton) {
                skeleton.remove();
            }
            img.style.display = '';
        }

        loadAllImages() {
            this.images.forEach(img => this.loadImage(img));
        }
    }

    // ===================================
    // 3. ENHANCED NAVIGATION
    // ===================================
    
    class EnhancedNavigation {
        constructor() {
            this.navbar = document.querySelector('.navbar');
            this.navItems = document.querySelectorAll('.nav-item');
            this.init();
        }

        init() {
            this.setupNavbarEffects();
            this.setupNavItemAnimations();
            this.setupMobileNavigation();
        }

        setupNavbarEffects() {
            if (!this.navbar) return;

            // Add enhanced class
            this.navbar.classList.add('navbar-enhanced');

            // Smooth scroll for anchor links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', (e) => {
                    e.preventDefault();
                    const target = document.querySelector(anchor.getAttribute('href'));
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                });
            });
        }

        setupNavItemAnimations() {
            this.navItems.forEach(item => {
                const link = item.querySelector('a');
                if (link) {
                    link.addEventListener('mouseenter', () => {
                        item.classList.add('hover');
                    });
                    
                    link.addEventListener('mouseleave', () => {
                        item.classList.remove('hover');
                    });
                }
            });
        }

        setupMobileNavigation() {
            const mobileToggles = document.querySelectorAll('.mobile-dropdown-toggle');
            
            mobileToggles.forEach(toggle => {
                toggle.addEventListener('click', (e) => {
                    e.preventDefault();
                    const targetId = toggle.getAttribute('data-target');
                    const targetMenu = document.getElementById(targetId);
                    const arrow = toggle.querySelector('.dropdown-arrow');
                    
                    if (targetMenu) {
                        targetMenu.classList.toggle('show');
                        if (arrow) {
                            arrow.style.transform = targetMenu.classList.contains('show') 
                                ? 'rotate(180deg)' 
                                : 'rotate(0deg)';
                        }
                    }
                });
            });
        }
    }

    // ===================================
    // 4. MICRO-INTERACTIONS
    // ===================================
    
    class MicroInteractions {
        constructor() {
            this.init();
        }

        init() {
            this.setupButtonEffects();
            this.setupCardHoverEffects();
            this.setupFormEnhancements();
            this.setupTooltips();
        }

        setupButtonEffects() {
            document.querySelectorAll('.btn-modern').forEach(button => {
                button.addEventListener('mouseenter', () => {
                    button.style.transform = 'translateY(-2px)';
                });
                
                button.addEventListener('mouseleave', () => {
                    button.style.transform = 'translateY(0)';
                });
            });
        }

        setupCardHoverEffects() {
            document.querySelectorAll('.modern-card, .portfolio-card').forEach(card => {
                card.addEventListener('mouseenter', () => {
                    card.style.transform = 'translateY(-8px)';
                });
                
                card.addEventListener('mouseleave', () => {
                    card.style.transform = 'translateY(0)';
                });
            });
        }

        setupFormEnhancements() {
            const inputs = document.querySelectorAll('input, textarea, select');
            
            inputs.forEach(input => {
                // Floating label effect
                if (input.value) {
                    input.classList.add('has-value');
                }
                
                input.addEventListener('focus', () => {
                    input.parentNode.classList.add('focused');
                });
                
                input.addEventListener('blur', () => {
                    input.parentNode.classList.remove('focused');
                    if (input.value) {
                        input.classList.add('has-value');
                    } else {
                        input.classList.remove('has-value');
                    }
                });
                
                input.addEventListener('input', () => {
                    if (input.value) {
                        input.classList.add('has-value');
                    } else {
                        input.classList.remove('has-value');
                    }
                });
            });
        }

        setupTooltips() {
            document.querySelectorAll('.tooltip-enhanced').forEach(element => {
                element.addEventListener('mouseenter', () => {
                    const tooltip = element.getAttribute('data-tooltip');
                    if (tooltip) {
                        this.showTooltip(element, tooltip);
                    }
                });
                
                element.addEventListener('mouseleave', () => {
                    this.hideTooltip(element);
                });
            });
        }

        showTooltip(element, text) {
            const tooltip = document.createElement('div');
            tooltip.className = 'custom-tooltip';
            tooltip.textContent = text;
            tooltip.style.cssText = `
                position: absolute;
                background: #1e293b;
                color: white;
                padding: 8px 12px;
                border-radius: 6px;
                font-size: 14px;
                white-space: nowrap;
                z-index: 1000;
                pointer-events: none;
                opacity: 0;
                transform: translateY(10px);
                transition: all 0.3s ease;
            `;
            
            document.body.appendChild(tooltip);
            
            const rect = element.getBoundingClientRect();
            tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
            tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
            
            setTimeout(() => {
                tooltip.style.opacity = '1';
                tooltip.style.transform = 'translateY(0)';
            }, 10);
            
            element._tooltip = tooltip;
        }

        hideTooltip(element) {
            if (element._tooltip) {
                element._tooltip.style.opacity = '0';
                element._tooltip.style.transform = 'translateY(10px)';
                setTimeout(() => {
                    if (element._tooltip && element._tooltip.parentNode) {
                        element._tooltip.parentNode.removeChild(element._tooltip);
                    }
                    element._tooltip = null;
                }, 300);
            }
        }
    }

    // ===================================
    // 5. PERFORMANCE OPTIMIZATIONS
    // ===================================
    
    class PerformanceOptimizer {
        constructor() {
            this.init();
        }

        init() {
            this.setupImageOptimization();
            this.setupScrollOptimization();
            this.setupResizeOptimization();
        }

        setupImageOptimization() {
            // Preload critical images
            const criticalImages = document.querySelectorAll('img[data-critical]');
            criticalImages.forEach(img => {
                const link = document.createElement('link');
                link.rel = 'preload';
                link.as = 'image';
                link.href = img.src;
                document.head.appendChild(link);
            });
        }

        setupScrollOptimization() {
            let scrollTimeout;
            
            const handleScroll = () => {
                if (scrollTimeout) {
                    clearTimeout(scrollTimeout);
                }
                
                scrollTimeout = setTimeout(() => {
                    // Perform scroll-based operations here
                }, 16); // ~60fps
            };
            
            window.addEventListener('scroll', handleScroll, { passive: true });
        }

        setupResizeOptimization() {
            let resizeTimeout;
            
            const handleResize = () => {
                if (resizeTimeout) {
                    clearTimeout(resizeTimeout);
                }
                
                resizeTimeout = setTimeout(() => {
                    // Perform resize-based operations here
                }, 250);
            };
            
            window.addEventListener('resize', handleResize, { passive: true });
        }
    }

    // ===================================
    // 6. ACCESSIBILITY ENHANCEMENTS
    // ===================================
    
    class AccessibilityEnhancer {
        constructor() {
            this.init();
        }

        init() {
            this.setupKeyboardNavigation();
            this.setupFocusManagement();
            this.setupARIALabels();
        }

        setupKeyboardNavigation() {
            // Enhanced keyboard navigation for custom components
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    const target = e.target;
                    if (target.classList.contains('mobile-dropdown-toggle')) {
                        e.preventDefault();
                        target.click();
                    }
                }
            });
        }

        setupFocusManagement() {
            // Ensure focus is properly managed for modals and dropdowns
            document.addEventListener('focusin', (e) => {
                const target = e.target;
                if (target.classList.contains('focus-visible')) {
                    target.classList.add('focused');
                }
            });
            
            document.addEventListener('focusout', (e) => {
                const target = e.target;
                if (target.classList.contains('focus-visible')) {
                    target.classList.remove('focused');
                }
            });
        }

        setupARIALabels() {
            // Add missing ARIA labels for better screen reader support
            const buttons = document.querySelectorAll('button:not([aria-label]):not([aria-labelledby])');
            buttons.forEach(button => {
                if (button.textContent.trim()) {
                    button.setAttribute('aria-label', button.textContent.trim());
                }
            });
        }
    }

    // ===================================
    // 7. TOUCH GESTURE SUPPORT
    // ===================================
    
    class TouchGestureSupport {
        constructor() {
            this.init();
        }

        init() {
            this.setupSwipeGestures();
            this.setupTouchOptimizations();
        }

        setupSwipeGestures() {
            let startX, startY, endX, endY;
            
            document.addEventListener('touchstart', (e) => {
                startX = e.touches[0].clientX;
                startY = e.touches[0].clientY;
            }, { passive: true });
            
            document.addEventListener('touchend', (e) => {
                endX = e.changedTouches[0].clientX;
                endY = e.changedTouches[0].clientY;
                
                this.handleSwipe(startX, startY, endX, endY);
            }, { passive: true });
        }

        handleSwipe(startX, startY, endX, endY) {
            const deltaX = endX - startX;
            const deltaY = endY - startY;
            const threshold = 50;
            
            if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > threshold) {
                if (deltaX > 0) {
                    this.handleSwipeRight();
                } else {
                    this.handleSwipeLeft();
                }
            }
        }

        handleSwipeRight() {
            // Handle right swipe (e.g., open mobile menu)
            const mobileMenu = document.querySelector('#navbarNav');
            if (mobileMenu && !mobileMenu.classList.contains('show')) {
                // Trigger mobile menu open
                const toggle = document.querySelector('.navbar-toggler');
                if (toggle) toggle.click();
            }
        }

        handleSwipeLeft() {
            // Handle left swipe (e.g., close mobile menu)
            const mobileMenu = document.querySelector('#navbarNav');
            if (mobileMenu && mobileMenu.classList.contains('show')) {
                // Trigger mobile menu close
                const closeBtn = mobileMenu.querySelector('.btn-close');
                if (closeBtn) closeBtn.click();
            }
        }

        setupTouchOptimizations() {
            // Ensure touch targets are properly sized
            document.querySelectorAll('.touch-target').forEach(element => {
                const rect = element.getBoundingClientRect();
                if (rect.width < 44 || rect.height < 44) {
                    element.style.minWidth = '44px';
                    element.style.minHeight = '44px';
                }
            });
        }
    }

    // ===================================
    // 8. THEME SYSTEM ENHANCEMENTS
    // ===================================
    
    class ThemeEnhancer {
        constructor() {
            this.init();
        }

        init() {
            this.setupThemeTransitions();
            this.setupColorSchemeDetection();
        }

        setupThemeTransitions() {
            // Smooth transitions when switching themes
            const style = document.createElement('style');
            style.textContent = `
                * {
                    transition: background-color 0.3s ease, 
                               color 0.3s ease, 
                               border-color 0.3s ease,
                               box-shadow 0.3s ease;
                }
            `;
            document.head.appendChild(style);
        }

        setupColorSchemeDetection() {
            // Detect system color scheme preference
            if (window.matchMedia) {
                const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
                
                const handleChange = (e) => {
                    if (e.matches) {
                        document.documentElement.setAttribute('data-bs-theme', 'dark');
                    } else {
                        document.documentElement.setAttribute('data-bs-theme', 'light');
                    }
                };
                
                mediaQuery.addListener(handleChange);
                handleChange(mediaQuery);
            }
        }
    }

    // ===================================
    // 9. ANALYTICS AND MONITORING
    // ===================================
    
    class PerformanceMonitor {
        constructor() {
            this.init();
        }

        init() {
            this.monitorCoreWebVitals();
            this.monitorUserInteractions();
        }

        monitorCoreWebVitals() {
            // Monitor Largest Contentful Paint (LCP)
            if ('PerformanceObserver' in window) {
                const observer = new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    entries.forEach(entry => {
                        if (entry.entryType === 'largest-contentful-paint') {
                            console.log('LCP:', entry.startTime);
                        }
                    });
                });
                
                observer.observe({ entryTypes: ['largest-contentful-paint'] });
            }
        }

        monitorUserInteractions() {
            // Track user engagement metrics
            let interactionCount = 0;
            
            const trackInteraction = () => {
                interactionCount++;
                if (interactionCount === 1) {
                    // First interaction
                    console.log('First user interaction detected');
                }
            };
            
            document.addEventListener('click', trackInteraction, { passive: true });
            document.addEventListener('scroll', trackInteraction, { passive: true });
        }
    }

    // ===================================
    // 10. INITIALIZATION
    // ===================================
    
    // Initialize all enhancements when DOM is ready
    document.addEventListener('DOMContentLoaded', () => {
        new ScrollAnimations();
        new LazyLoader();
        new EnhancedNavigation();
        new MicroInteractions();
        new PerformanceOptimizer();
        new AccessibilityEnhancer();
        new TouchGestureSupport();
        new ThemeEnhancer();
        new PerformanceMonitor();
        
        console.log('🚀 Modern UX/UI Enhancements Loaded Successfully!');
    });

    // Export classes for external use
    window.ModernEnhancements = {
        ScrollAnimations,
        LazyLoader,
        EnhancedNavigation,
        MicroInteractions,
        PerformanceOptimizer,
        AccessibilityEnhancer,
        TouchGestureSupport,
        ThemeEnhancer,
        PerformanceMonitor
    };

})();
