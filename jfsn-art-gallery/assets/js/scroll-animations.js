// Scroll-Based Animations & Parallax Effects
class ScrollAnimationManager {
    constructor() {
        this.lastScrollY = 0;
        this.ticking = false;
        this.init();
    }

    init() {
        this.setupScrollProgress();
        this.setupParallaxEffects();
        // Removed setupStickyNavigation() to prevent navigation changes
        this.setupScrollAnimations();
        this.setupIntersectionObserver();
        this.bindEvents();
    }

    setupScrollProgress() {
        // Create scroll progress bar
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        document.body.appendChild(progressBar);

        this.progressBar = progressBar;
    }

    setupParallaxEffects() {
        // Parallax for hero sections
        const heroSections = document.querySelectorAll('.hero-section, .hero-parallax');
        heroSections.forEach(section => {
            const bg = section.querySelector('.hero-bg, .hero-image');
            const content = section.querySelector('.hero-content');
            
            if (bg) {
                this.createParallaxElement(bg, 0.5);
            }
            if (content) {
                this.createParallaxElement(content, -0.3);
            }
        });

        // Parallax for background elements
        const parallaxBgs = document.querySelectorAll('.parallax-bg');
        parallaxBgs.forEach(bg => {
            this.createParallaxElement(bg, 0.3);
        });
    }

    createParallaxElement(element, speed) {
        const updateParallax = () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * speed;
            element.style.transform = `translateY(${rate}px)`;
        };

        window.addEventListener('scroll', updateParallax);
        updateParallax(); // Initial position
    }

    setupStickyNavigation() {
        const navbar = document.querySelector('.navbar');
        if (!navbar) return;

        let lastScrollTop = 0;
        const scrollThreshold = 100;

        const handleScroll = () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // Add scrolled class for styling
            if (scrollTop > scrollThreshold) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            // Hide/show navbar on scroll
            if (scrollTop > lastScrollTop && scrollTop > 200) {
                navbar.classList.add('scroll-down');
                navbar.classList.remove('scroll-up');
            } else {
                navbar.classList.remove('scroll-down');
                navbar.classList.add('scroll-up');
            }

            lastScrollTop = scrollTop;
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Initial state
    }

    setupScrollAnimations() {
        // Animate elements on scroll
        const animateOnScroll = () => {
            const elements = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right, .fade-in-scale, .section-animate, .text-reveal, .image-reveal');
            
            elements.forEach(element => {
                const elementTop = element.getBoundingClientRect().top;
                const elementVisible = 150;
                
                if (elementTop < window.innerHeight - elementVisible) {
                    element.classList.add('visible');
                }
            });
        };

        window.addEventListener('scroll', animateOnScroll);
        animateOnScroll(); // Initial check
    }

    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible', 'animate-in');
                    
                    // Add staggered animations for child elements
                    const staggeredElements = entry.target.querySelectorAll('.stagger-1, .stagger-2, .stagger-3, .stagger-4, .stagger-5, .stagger-6');
                    staggeredElements.forEach(el => {
                        el.classList.add('visible');
                    });
                }
            });
        }, observerOptions);

        // Observe all animation elements
        const animationElements = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right, .fade-in-scale, .section-animate, .text-reveal, .image-reveal, .loading-with-scroll');
        animationElements.forEach(el => {
            observer.observe(el);
        });
    }

    updateScrollProgress() {
        if (!this.progressBar) return;

        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        this.progressBar.style.width = scrollPercent + '%';
    }

    bindEvents() {
        // Throttled scroll handler
        const handleScroll = () => {
            this.lastScrollY = window.pageYOffset;
            
            if (!this.ticking) {
                requestAnimationFrame(() => {
                    this.updateScrollProgress();
                    this.ticking = false;
                });
                this.ticking = true;
            }
        };

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', handleScroll);
        
        // Initial call
        handleScroll();
    }

    // Method to manually trigger animations
    triggerAnimation(element, animationClass = 'visible') {
        if (element) {
            element.classList.add(animationClass);
        }
    }

    // Method to reset animations
    resetAnimation(element) {
        if (element) {
            element.classList.remove('visible', 'animate-in');
        }
    }

    // Method to add parallax to any element
    addParallax(element, speed = 0.5) {
        this.createParallaxElement(element, speed);
    }

    // Method to smooth scroll to element
    smoothScrollTo(element, offset = 0) {
        if (element) {
            const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
            const offsetPosition = elementPosition - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    }
}

// Initialize scroll animation manager when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.scrollAnimationManager = new ScrollAnimationManager();
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ScrollAnimationManager;
} 