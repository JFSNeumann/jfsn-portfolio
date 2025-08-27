// Art Gallery Clean JavaScript - Consolidated from art.html

// Page Loading Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Remove page loading screen
    const pageLoading = document.querySelector('.page-loading');
    if (pageLoading) {
        pageLoading.classList.remove('active');
        setTimeout(() => {
            pageLoading.style.display = 'none';
        }, 500);
    }
});

// Enhanced Interaction Functions
function createClickRipple(e) {
    const ripple = document.createElement('div');
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(255, 215, 0, 0.4)';
    ripple.style.transform = 'scale(0)';
    ripple.style.animation = 'ripple 0.6s linear';
    ripple.style.left = (e.clientX - e.target.offsetLeft) + 'px';
    ripple.style.top = (e.clientY - e.target.offsetTop) + 'px';
    ripple.style.width = '20px';
    ripple.style.height = '20px';
    ripple.style.pointerEvents = 'none';
    
    e.target.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

function addHoverGlow(element) {
    element.style.boxShadow = '0 0 20px rgba(255, 215, 0, 0.3)';
    element.style.transition = 'all 0.3s ease';
}

function removeHoverGlow(element) {
    element.style.boxShadow = '';
}

function addHapticFeedback(e) {
    // Simulate haptic feedback with visual effect
    const feedback = document.createElement('div');
    feedback.style.position = 'fixed';
    feedback.style.left = e.clientX + 'px';
    feedback.style.top = e.clientY + 'px';
    feedback.style.width = '100px';
    feedback.style.height = '100px';
    feedback.style.borderRadius = '50%';
    feedback.style.background = 'radial-gradient(circle, rgba(255, 107, 53, 0.3) 0%, transparent 70%)';
    feedback.style.pointerEvents = 'none';
    feedback.style.zIndex = '10000';
    feedback.style.animation = 'hapticWave 0.6s ease-out';
    
    document.body.appendChild(feedback);
    
    setTimeout(() => {
        feedback.remove();
    }, 600);
}

// Filter Scroll Buttons Setup
function setupFilterScrollButtons() {
    const filterContainer = document.querySelector('.filter-tabs-container');
    const scrollLeftBtn = document.querySelector('.filter-scroll-left');
    const scrollRightBtn = document.querySelector('.filter-scroll-right');
    
    if (!filterContainer || !scrollLeftBtn || !scrollRightBtn) {
        console.log('🔍 Filter scroll buttons not found');
        return;
    }
    
    // Show/hide scroll buttons based on scroll position
    function updateScrollButtons() {
        const isAtStart = filterContainer.scrollLeft <= 0;
        const isAtEnd = filterContainer.scrollLeft >= filterContainer.scrollWidth - filterContainer.clientWidth;
        
        scrollLeftBtn.style.display = isAtStart ? 'none' : 'flex';
        scrollRightBtn.style.display = isAtEnd ? 'none' : 'flex';
    }
    
    // Scroll left
    scrollLeftBtn.addEventListener('click', function() {
        filterContainer.scrollBy({
            left: -200,
            behavior: 'smooth'
        });
        setTimeout(updateScrollButtons, 300);
    });
    
    // Scroll right
    scrollRightBtn.addEventListener('click', function() {
        filterContainer.scrollBy({
            left: 200,
            behavior: 'smooth'
        });
        setTimeout(updateScrollButtons, 300);
    });
    
    // Update buttons on scroll
    filterContainer.addEventListener('scroll', updateScrollButtons);
    
    // Initial update
    updateScrollButtons();
    
    console.log('🔍 Filter scroll buttons setup complete');
}

// Clear Filters Button Setup
function setupClearFiltersButton() {
    const clearFiltersBtn = document.querySelector('.clear-filters-btn');
    if (!clearFiltersBtn) {
        console.log('🔍 Clear filters button not found');
        return;
    }
    
    clearFiltersBtn.addEventListener('click', function() {
        // Reset all filters
        document.querySelectorAll('.filter-tab-award-winning').forEach(tab => {
            tab.classList.remove('active');
            tab.setAttribute('aria-selected', 'false');
        });
        
        // Activate "All" filter
        const allFilter = document.querySelector('[data-filter="all"]');
        if (allFilter) {
            allFilter.classList.add('active');
            allFilter.setAttribute('aria-selected', 'true');
        }
        
        // Apply "all" filter
        if (typeof applyFilter === 'function') {
            applyFilter('all');
        }
        
        console.log('🔍 Filters cleared');
    });
    
    console.log('🔍 Clear filters button setup complete');
}

// Enhanced Interaction Setup
function setupEnhancedInteractions() {
    // Interactive buttons
    const interactiveButtons = document.querySelectorAll('.btn, .nav-link, .filter-tab-award-winning');
    interactiveButtons.forEach(element => {
        element.addEventListener('click', function(e) {
            createClickRipple(e);
            addHapticFeedback(e);
        });
        
        element.addEventListener('mouseenter', function() {
            addHoverGlow(this);
        });
        
        element.addEventListener('mouseleave', function() {
            removeHoverGlow(this);
        });
    });
    
    // Enhanced title interaction
    const heroTitle = document.querySelector('.hero-title-award-winning');
    if (heroTitle) {
        heroTitle.addEventListener('mouseenter', function() {
            this.style.textShadow = `
                0 0 40px rgba(255, 255, 255, 1),
                0 0 80px rgba(255, 215, 0, 0.8),
                0 0 120px rgba(255, 107, 53, 0.6),
                0 4px 8px rgba(0,0,0,0.5)
            `;
        });
        
        heroTitle.addEventListener('mouseleave', function() {
            this.style.textShadow = `
                0 0 30px rgba(255, 255, 255, 0.8),
                0 0 60px rgba(255, 215, 0, 0.5),
                0 0 90px rgba(255, 107, 53, 0.3),
                0 4px 8px rgba(0,0,0,0.5)
            `;
        });
    }
    
    // Floating elements interaction
    const floatingElements = document.querySelectorAll('.floating-menu-award-winning, .voice-control-indicator, .ai-assistant');
    floatingElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = this.style.transform + ' scale(1.1)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = this.style.transform.replace(' scale(1.1)', '');
        });
    });
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    setupEnhancedInteractions();
    
    // Setup filter functionality
    setupFilterScrollButtons();
    setupClearFiltersButton();
});

// Service Worker Registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed');
            });
    });
} 