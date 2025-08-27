console.log('✅ hero.js loaded and executing!');
/**
 * Hero Auto-Play System
 * Manages automatic image rotation and airplane animations
 */

/**
 * Random Image Manager
 * Handles automatic image rotation with smooth transitions
 */
class RandomImageManager {
    constructor() {
        this.availableImages = [
            'web/art1010.avif',
            'web/art1008.avif',
            'web/art1009.avif',
            'web/art1021.avif',
            'web/art0476.avif',
            'web/art0373.avif',
            'web/art0331.avif',
            'web/art0241.avif',
            'web/art0258.avif',
            'web/art0233.avif',
            'web/art0214.avif',
            'web/art0145.avif',
            'web/art0172.avif',
            'web/art0153.avif',
            'web/art0138.avif',
            'web/art0026.avif',
            'web/art0021.avif',
            'web/art0083.avif',
            'web/art1081.avif',
            'web/art1056.avif',
            'web/art1074.avif',
            'web/art1070.avif',
            'web/art1066.avif',
            'web/art1065.avif',
            'web/art1062.avif',
            'web/art1047.avif',
            'web/art1042.avif',
            'web/art1055.avif',
            'web/art1011.avif',
            'web/art1005.avif',
            'web/art1084.avif',
            'web/art1083.avif',
            'web/art1082.avif',
            'web/art1080.avif',
            'web/art1079.avif',
            'web/art0731.avif',
            'web/art1077.avif',
            'web/art0635.avif',
            'web/art0637.avif',
            'web/art0583.avif',
            'web/art1071.avif',
            'web/art0485.avif',
            'web/art1068.avif',
            'web/art0479.avif',
            'web/art0958.avif',
            'web/art1063.avif'
        ];
        this.currentImageIndex = 0;
        this.autoPlayInterval = null;
        this.autoPlayDelay = 5000; // 5 seconds between changes
        this.imageChangeCounter = 0; // Track image changes for airplane animation
        
        // Shuffle the array for maximum randomness
        this.shuffleArray(this.availableImages);
    }
    
    /**
     * Shuffle array using Fisher-Yates algorithm for true randomness
     */
    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        console.log('🎲 Shuffled image array for maximum randomness');
    }

    /**
     * Get next image in sequence
     */
    getNextImage() {
        const selectedImage = this.availableImages[this.currentImageIndex];
        
        console.log('🖼️ Getting next image at index:', this.currentImageIndex, 'Image:', selectedImage);
        
        // Move to next image
        this.currentImageIndex = (this.currentImageIndex + 1) % this.availableImages.length;
        
        return {
            optimized: selectedImage,
            large: selectedImage,
            medium: selectedImage,
            small: selectedImage
        };
    }

    /**
     * Get random hero description
     */
    getRandomDescription() {
        const descriptions = [
            "Discover a curated collection of contemporary artwork that explores the boundaries of creative vision and emotional depth.",
            "Journey through a world where imagination meets reality, where every brushstroke tells a unique story.",
            "Experience the raw emotion and bold expression of artists who dare to challenge conventional boundaries.",
            "Immerse yourself in a gallery where color, form, and texture converge to create moments of pure artistic revelation.",
            "Witness the evolution of contemporary art through pieces that speak to the soul and challenge the mind.",
            "Explore a collection where traditional techniques meet modern innovation, creating timeless masterpieces.",
            "Discover artworks that capture the essence of human experience through bold strokes and subtle nuances.",
            "Step into a world where every piece invites contemplation and every detail reveals hidden depths.",
            "Experience art that transcends boundaries, where emotion and intellect dance in perfect harmony.",
            "Journey through a gallery where each piece is a window into the artist's soul and vision.",
            "From the haunting echoes of Guernica's fractured forms to the precision of industrial design—where chaos meets order.",
            "Art school dreams realized: where technique meets rebellion, and every canvas becomes a battlefield of ideas.",
            "Industrial design meets fine art: where function becomes form, and every curve tells a story of human ingenuity.",
            "Picasso's revolutionary spirit lives on—cubist perspectives, fractured realities, and the raw power of artistic truth.",
            "Where art school theory collides with industrial precision, creating a symphony of structured chaos and calculated beauty.",
            "From the monochromatic depths of Guernica to the vibrant spectrum of contemporary expression—art as social commentary.",
            "Industrial design principles meet artistic vision: where every line serves both function and aesthetic revelation.",
            "Art school fundamentals reimagined: composition, color theory, and the eternal dance between tradition and innovation.",
            "Picasso's legacy continues—breaking boundaries, shattering conventions, and rebuilding reality through artistic vision.",
            "Where industrial design's geometric precision meets the organic flow of artistic expression—beauty in calculated imperfection."
        ];
        return descriptions[Math.floor(Math.random() * descriptions.length)];
    }

    /**
     * Update hero description without transitions
     */
    updateHeroDescription() {
        const heroDescription = document.querySelector('.hero-description');
        if (heroDescription) {
            // Update text immediately
            heroDescription.textContent = this.getRandomDescription();
        }
    }

    /**
     * Update hero image with bottom fade animation
     */
    updateHeroImage() {
        // Get a truly random image (not sequential)
        const randomIndex = Math.floor(Math.random() * this.availableImages.length);
        this.currentImageIndex = randomIndex;
        const randomImage = this.availableImages[randomIndex];
        
        const heroImage = document.querySelector('.hero-image');
        const pictureSources = document.querySelectorAll('.hero-image-source');
        const bottomFade = document.querySelector('.bottom-fade-overlay');
        
        if (heroImage) {
            // Increment image change counter
            this.imageChangeCounter++;
            
            console.log('🖼️ Updating to random image:', randomImage, 'at random index:', randomIndex);
            
            // Add visual debugging - show current image in console
            console.log('🔍 Current hero image src:', heroImage.src);
            console.log('🔍 New image will be:', randomImage);
            
            // Bottom fade is always visible - no animation needed
            
            // Update image sources immediately with aggressive cache busting
            const timestamp = Date.now();
            const cacheBuster = `?v=${timestamp}&cb=${Math.random()}`;
            heroImage.src = randomImage + cacheBuster;
            
            // Update responsive sources
            pictureSources.forEach((source, index) => {
                source.srcset = randomImage + cacheBuster;
            });
            
            // Add visual feedback - brief flash effect
            heroImage.style.transition = 'opacity 0.3s ease-in-out';
            heroImage.style.opacity = '0.7';
            setTimeout(() => {
                heroImage.style.opacity = '1';
            }, 150);
            
            // Verify the change took effect
            setTimeout(() => {
                console.log('🔍 After update - hero image src:', heroImage.src);
                console.log('🔍 After update - picture sources:', Array.from(pictureSources).map(s => s.srcset));
                
                // Test if the image actually loaded
                heroImage.onload = () => {
                    console.log('✅ Image loaded successfully:', randomImage);
                };
                heroImage.onerror = () => {
                    console.log('❌ Image failed to load:', randomImage);
                };
            }, 100);
            
            // Update hero description
            this.updateHeroDescription();
            
            // Change bottom fade color for new image
            this.changeFadeColor();
            
            // Trigger airplane animation on every image change (every 5 seconds)
            console.log('🛩️ RandomImageManager: Triggering airplane animation...');
            this.triggerAirplaneAnimation();
        }
    }

    /**
     * Change bottom fade color to random Bootstrap color
     */
    changeFadeColor() {
        // Bootstrap colors: primary, success, danger, warning, info, white & black
        const bootstrapColors = [
            { name: 'primary', rgb: '13, 110, 253' },      // Blue
            { name: 'success', rgb: '25, 135, 84' },       // Green
            { name: 'danger', rgb: '220, 53, 69' },        // Red
            { name: 'warning', rgb: '255, 193, 7' },       // Yellow
            { name: 'info', rgb: '13, 202, 240' },         // Cyan
            { name: 'white', rgb: '255, 255, 255' },       // White
            { name: 'black', rgb: '0, 0, 0' }              // Black
        ];
        
        // Randomly select a color from the Bootstrap palette
        const randomColor = bootstrapColors[Math.floor(Math.random() * bootstrapColors.length)];
        const [r, g, b] = randomColor.rgb.split(',').map(Number);
        
        // Create fade gradient with the selected color
        const fadeGradient = `linear-gradient(to top, rgba(${r}, ${g}, ${b}, 0.95) 0%, rgba(${r}, ${g}, ${b}, 0.8) 20%, rgba(${r}, ${g}, ${b}, 0.6) 40%, rgba(${r}, ${g}, ${b}, 0.3) 70%, transparent 100%)`;
        
        // Apply the gradient to the bottom fade overlay
        const bottomFadeOverlay = document.querySelector('.bottom-fade-overlay');
        if (bottomFadeOverlay) {
            // Remove any existing inline styles first
            bottomFadeOverlay.removeAttribute('style');
            
            // Set both the CSS custom property and the inline style
            bottomFadeOverlay.style.setProperty('--dynamic-fade-color', fadeGradient);
            bottomFadeOverlay.style.setProperty('background', fadeGradient, 'important');
            
            // Force a repaint
            bottomFadeOverlay.offsetHeight;
            
            // Also set it as a CSS custom property as backup
            bottomFadeOverlay.style.setProperty('--js-background', fadeGradient);
            
            // Also try setting it again after a short delay to ensure it sticks
            setTimeout(() => {
                bottomFadeOverlay.style.setProperty('background', fadeGradient, 'important');
            }, 100);
        }
    }

    /**
     * Trigger airplane animation using HTML system
     */
    triggerAirplaneAnimation() {
        if (typeof window.triggerAirplaneAnimation === 'function') {
            window.triggerAirplaneAnimation();
        }
    }

    /**
     * Start auto-play functionality
     */
    startAutoPlay() {
        // Auto-play disabled
        console.log('🖼️ Auto-play disabled - images will not change automatically');
        return;
        
        // this.stopAutoPlay(); // Clear any existing interval
        // console.log('🖼️ Starting auto-play with interval:', this.autoPlayDelay, 'ms');
        // this.autoPlayInterval = setInterval(() => {
        //     console.log('🖼️ Auto-play triggered - updating image...');
        //     this.updateHeroImage();
        // }, this.autoPlayDelay);
    }

    /**
     * Stop auto-play functionality
     */
    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }

    /**
     * Initialize with random image and start auto-play
     */
    initialize() {
        // Set initial random image with better randomization
        const randomIndex = Math.floor(Math.random() * this.availableImages.length);
        this.currentImageIndex = randomIndex; // Set the current index to match random selection
        const randomImage = this.availableImages[randomIndex];
        
        console.log('🖼️ Initializing with random image:', randomImage, 'at index:', randomIndex);
        console.log('🖼️ Total available images:', this.availableImages.length);
        console.log('🖼️ Initialization timestamp:', Date.now());
        
        const heroImage = document.querySelector('.hero-image');
        const pictureSources = document.querySelectorAll('.hero-image-source');
        
        console.log('🔍 Found hero image element:', !!heroImage);
        console.log('🔍 Found picture sources:', pictureSources.length);
        
        if (heroImage) {
            console.log('🔍 Before update - hero image src:', heroImage.src);
            heroImage.src = `${randomImage}?v=${Date.now()}`;
            console.log('🔍 After update - hero image src:', heroImage.src);
        }
        
        // Update responsive sources
        pictureSources.forEach((source, index) => {
            console.log(`🔍 Before update - source ${index} srcset:`, source.srcset);
            source.srcset = `${randomImage}?v=${Date.now()}`;
            console.log(`🔍 After update - source ${index} srcset:`, source.srcset);
        });
        
        // Update hero description
        this.updateHeroDescription();
        
        // Set initial fade color
        this.changeFadeColor();
        
        // Add visual indicator of current image
        console.log('🎯 Current image set to:', randomImage, 'at index:', randomIndex);
        console.log('🎯 Next image will be:', this.availableImages[(randomIndex + 1) % this.availableImages.length]);
        
        // Bottom fade is always visible - change color every 5 seconds
        const bottomFade = document.querySelector('.bottom-fade-overlay');
        if (bottomFade) {
            console.log('🎭 Bottom fade found and visible');
            // Ensure bottom fade is visible immediately
            bottomFade.style.opacity = '1';
            bottomFade.style.display = 'block';
            this.changeFadeColor(); // Change color immediately
        } else {
            console.log('🎭 Bottom fade element not found');
        }
        
        // Auto-play disabled
        console.log('🖼️ Auto-play disabled - images will not change automatically');
        // this.startAutoPlay(); // Commented out to disable auto-play
        
        // Make methods globally accessible for testing
        window.testImageRotation = () => {
            console.log('🧪 Testing image rotation...');
            this.updateHeroImage();
        };
        
        window.getCurrentImageInfo = () => {
            console.log('📊 Current image index:', this.currentImageIndex);
            console.log('📊 Current image:', this.availableImages[this.currentImageIndex]);
            console.log('📊 Total images:', this.availableImages.length);
        };
        
        window.forceNewRandomImage = () => {
            console.log('🎲 Forcing new random image...');
            const randomIndex = Math.floor(Math.random() * this.availableImages.length);
            this.currentImageIndex = randomIndex;
            const randomImage = this.availableImages[randomIndex];
            
            const heroImage = document.querySelector('.hero-image');
            const pictureSources = document.querySelectorAll('.hero-image-source');
            
            if (heroImage) {
                heroImage.src = `${randomImage}?v=${Date.now()}`;
            }
            
            // Update responsive sources
            pictureSources.forEach((source, index) => {
                source.srcset = `${randomImage}?v=${Date.now()}`;
            });
            
            this.updateHeroDescription();
            this.changeFadeColor();
        };
        
        window.resetImageRotation = () => {
            console.log('🔄 Resetting image rotation...');
            this.stopAutoPlay();
            this.imageChangeCounter = 0;
            this.initialize();
        };
        
        window.checkAutoPlayStatus = () => {
            console.log('📊 Auto-play status:');
            console.log('📊 Interval active:', !!this.autoPlayInterval);
            console.log('📊 Current image index:', this.currentImageIndex);
            console.log('📊 Image change counter:', this.imageChangeCounter);
            console.log('📊 Auto-play delay:', this.autoPlayDelay);
        };
        
        window.testImageSequence = () => {
            console.log('🧪 Testing image sequence...');
            for (let i = 0; i < 5; i++) {
                setTimeout(() => {
                    console.log(`🧪 Test ${i + 1}:`);
                    this.updateHeroImage();
                }, i * 1000);
            }
        };
        
        window.forcePageReload = () => {
            console.log('🔄 Forcing page reload with cache clearing...');
            window.location.reload(true);
        };
        
        window.testBottomFade = () => {
            console.log('🎭 Bottom fade is always visible - no testing needed');
        };
        
        window.forceAirplanesVisible = () => {
            console.log('🛩️ Forcing airplanes to be visible...');
            this.airplanes.forEach((airplane, index) => {
                airplane.style.display = 'block';
                airplane.style.opacity = '1';
                airplane.style.top = '50px';
                airplane.style.transform = 'translateY(0)';
                console.log(`🛩️ Airplane ${index + 1} forced visible`);
            });
        };
        
        window.forceAllVisible = () => {
            console.log('🎭🛩️ Forcing all elements to be visible...');
            // Force bottom fade
            const bottomFade = document.querySelector('.bottom-fade-overlay');
            if (bottomFade) {
                bottomFade.style.opacity = '1';
                console.log('🎭 Bottom fade forced visible');
            }
            // Force airplanes
            this.forceAirplanesVisible();
        };
        
        window.testEverything = () => {
            console.log('🧪 Testing everything every 5 seconds...');
            // Test image change
            this.updateHeroImage();
            // Test airplane animation
            this.triggerAirplaneAnimation();
            // Test bottom fade color change
            this.changeFadeColor();
        };
        
        window.checkEverything = () => {
            console.log('🔍 Checking all elements...');
            // Check bottom fade
            const bottomFade = document.querySelector('.bottom-fade-overlay');
            if (bottomFade) {
                console.log('🎭 Bottom fade:', bottomFade.style.cssText);
            }
            // Check airplanes
            this.airplanes.forEach((airplane, index) => {
                console.log(`🛩️ Airplane ${index + 1}:`, airplane.style.cssText);
            });
        };
    }
}

/**
 * Smooth Scroll Manager
 * Handles smooth scrolling for navigation elements
 */
class SmoothScrollManager {
    constructor() {
        this.scrollIndicator = document.querySelector('.scroll-indicator');
    }

    /**
     * Initialize smooth scroll functionality
     */
    initialize() {
        if (this.scrollIndicator) {
            this.scrollIndicator.addEventListener('click', this.handleScrollClick.bind(this));
        }
    }

    /**
     * Handle scroll indicator click
     */
    handleScrollClick() {
        const gallerySection = document.getElementById('gallery');
        if (gallerySection) {
            gallerySection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
}

/**
 * Enhanced Hero Controls Manager - REMOVED
 */

/**
 * Floating Airplane Manager
 * Handles airplane animations and interactions
 */
class FloatingAirplaneManager {
    constructor() {
        this.airplanes = [];
        this.airplaneImages = [
            'assets/img/airplane-1.svg',
            'assets/img/airplane-2.svg',
            'assets/img/airplane-3.svg'
        ];
    }

    /**
     * Initialize floating airplanes
     */
    initialize() {
        console.log('🛩️ Initializing FloatingAirplaneManager...');
        this.createAirplanes();
        console.log('🛩️ Found airplanes:', this.airplanes.length);
        this.setupEventListeners();
        
        // Debug airplane visibility
        this.airplanes.forEach((airplane, index) => {
            console.log(`🛩️ Airplane ${index + 1} style:`, airplane.style.cssText);
        });
        
        // Start initial animation immediately after setup
        setTimeout(() => {
            console.log('🛩️ Starting initial airplane animation after setup...');
            this.triggerAirplaneAnimation();
        }, 100);
    }

    /**
     * Create airplane elements
     */
    createAirplanes() {
        for (let i = 1; i <= 3; i++) {
            const airplane = document.getElementById(`floating-airplane-${i}`);
            console.log(`🛩️ Looking for airplane ${i}:`, airplane);
            if (airplane) {
                this.setupAirplane(airplane, i - 1);
                this.airplanes.push(airplane);
                console.log(`🛩️ Added airplane ${i} to array`);
            }
        }
    }

    /**
     * Setup individual airplane
     */
    setupAirplane(airplane, index) {
        const airplaneImage = airplane.querySelector('.airplane-image');
        let currentImageIndex = 0;

        // Set different sizes and transparency based on index
        if (index === 0) {
            // Largest - 50% bigger than current size, more opaque
            airplaneImage.style.width = '432px'; // 288px + 50%
            airplaneImage.style.height = '432px';
            airplaneImage.style.opacity = '0.8';
        } else if (index === 1) {
            // Middle - 50% bigger, 50% transparent
            airplaneImage.style.width = '264px'; // 176px + 50%
            airplaneImage.style.height = '264px';
            airplaneImage.style.opacity = '0.45';
        } else if (index === 2) {
            // Smallest - 50% bigger, 50% transparent
            airplaneImage.style.width = '240px'; // 160px + 50%
            airplaneImage.style.height = '240px';
            airplaneImage.style.opacity = '0.4';
        }

        // Set initial position - visible on screen
        airplane.style.position = 'absolute';
        airplane.style.top = '50px';
        airplane.style.left = `${20 + (index * 30)}%`;
        airplane.style.transform = 'translateY(0)';
        airplane.style.display = 'block';
        airplane.style.opacity = '1';
        airplane.style.pointerEvents = 'none';

        // Set random airplane image
        const randomImageIndex = Math.floor(Math.random() * this.airplaneImages.length);
        airplaneImage.src = this.airplaneImages[randomImageIndex];

        // Change airplane image on click
        airplane.addEventListener('click', function() {
            currentImageIndex = (currentImageIndex + 1) % this.airplaneImages.length;
            airplaneImage.src = this.airplaneImages[currentImageIndex];
            
            // Add click animation
            airplane.style.transform = 'scale(1.2) rotate(360deg)';
            setTimeout(() => {
                airplane.style.transform = '';
            }, 300);
        }.bind(this));

        // Make airplane draggable
        this.makeDraggable(airplane);
    }

    /**
     * Make airplane draggable
     */
    makeDraggable(airplane) {
        let isDragging = false;
        let currentX;
        let currentY;
        let initialX;
        let initialY;
        let xOffset = 0;
        let yOffset = 0;

        const dragStart = (e) => {
            if (e.target === airplane || e.target === airplane.querySelector('.airplane-image')) {
                initialX = e.clientX - xOffset;
                initialY = e.clientY - yOffset;
                isDragging = true;
                airplane.style.pointerEvents = 'auto';
            }
        };

        const dragEnd = (e) => {
            initialX = currentX;
            initialY = currentY;
            isDragging = false;
            airplane.style.pointerEvents = 'none';
        };

        const drag = (e) => {
            if (isDragging) {
                e.preventDefault();
                currentX = e.clientX - initialX;
                currentY = e.clientY - initialY;
                xOffset = currentX;
                yOffset = currentY;
                this.setTranslate(currentX, currentY, airplane);
            }
        };

        const setTranslate = (xPos, yPos, el) => {
            el.style.transform = `translate3d(${xPos}px, ${yPos}px, 0)`;
        };

        airplane.addEventListener('mousedown', dragStart);
        document.addEventListener('mousemove', drag);
        document.addEventListener('mouseup', dragEnd);
    }

    /**
     * Set translate for airplane
     */
    setTranslate(xPos, yPos, el) {
        el.style.transform = `translate3d(${xPos}px, ${yPos}px, 0)`;
    }

    /**
     * Animate airplane
     */
    animateAirplane(airplane, index) {
        const duration = 6; // Constant 6 seconds

        airplane.style.animation = `flyDown ${duration}s linear`;
        airplane.style.pointerEvents = 'auto';
    }

    /**
     * Trigger airplane animation
     */
    triggerAirplaneAnimation() {
        console.log('🛩️ Triggering airplane animation...');
        
        if (this.airplanes.length === 0) {
            console.log('🛩️ No airplanes found, reinitializing...');
            this.createAirplanes();
        }
        
        // Generate fresh random positioning for each call
        const freshRandomOffset = Math.floor(Math.random() * 60) - 30; // -30 to +30
        const freshRandomSpacing = 20 + Math.floor(Math.random() * 20); // 20 to 40
        
        this.airplanes.forEach((airplane, index) => {
            console.log('Setting up airplane', index);
            
            // Reset airplane to initial state
            airplane.style.position = 'absolute';
            airplane.style.display = 'block';
            airplane.style.opacity = '1';
            airplane.style.animation = 'none';
            airplane.offsetHeight; // Trigger reflow
            
            // Calculate random starting positions for this call
            const baseLeft = 15 + freshRandomOffset + (index * freshRandomSpacing);
            const leftPosition = Math.max(5, Math.min(85, baseLeft)); // Keep within 5-85% range
            
            // Reset to starting position with random positioning
            airplane.style.top = '-200px';
            airplane.style.left = `${leftPosition}%`;
            airplane.style.transform = 'translateY(0)'; // Clear any transform
            
            // Start animation immediately with minimal delay
            let delay = index * 200; // Reduced delay: 0ms, 200ms, 400ms
            
            setTimeout(() => {
                console.log('Starting 5s animation for airplane', index, 'at position', leftPosition + '%');
                airplane.style.animation = `flyDown 5s linear forwards`;
            }, delay);
        });
    }

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        // Make triggerAirplaneAnimation globally accessible
        window.triggerAirplaneAnimation = this.triggerAirplaneAnimation.bind(this);
        
        // Add manual trigger for testing
        window.testAirplanes = () => {
            console.log('🧪 Testing airplane animation...');
            this.triggerAirplaneAnimation();
        };
        
        window.forceAirplaneAnimation = () => {
            console.log('🛩️ Forcing airplane animation immediately...');
            this.triggerAirplaneAnimation();
        };
        
        // Ensure airplanes are visible immediately
        this.airplanes.forEach((airplane, index) => {
            airplane.style.position = 'absolute';
            airplane.style.display = 'block';
            airplane.style.opacity = '1';
            console.log(`🛩️ Airplane ${index + 1} forced visible`);
        });
        
        // Start airplane animation immediately
        console.log('🛩️ Starting initial airplane animation...');
        this.triggerAirplaneAnimation();
        
        // Airplane animation disabled
        console.log('🛩️ Airplane animation disabled');
        // setInterval(() => {
        //     console.log('🛩️ Airplane animation every 5 seconds...');
        //     this.triggerAirplaneAnimation();
        // }, 5000);
    }
}

/**
 * Scroll Effects Manager
 * Handles scroll-based animations and effects
 */
class ScrollEffectsManager {
    constructor() {
        this.heroSection = document.querySelector('.hero-section');
        this.floatingShapes = document.querySelectorAll('.floating-shape');
    }

    /**
     * Initialize scroll effects
     */
    initialize() {
        this.setupScrollProgress();
        this.setupParallaxEffects();
        this.setupMouseEffects();
    }

    /**
     * Setup scroll progress indicator
     */
    setupScrollProgress() {
        const progressFill = document.querySelector('.progress-fill');
        
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            const docHeight = document.body.offsetHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            
            if (progressFill) {
                progressFill.style.width = scrollPercent + '%';
            }
        });
    }

    /**
     * Setup parallax effects
     */
    setupParallaxEffects() {
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            const heroHeight = this.heroSection.offsetHeight;
            
            // Parallax effect for floating shapes
            this.floatingShapes.forEach((shape, index) => {
                const speed = 0.5 + (index * 0.2);
                const yPos = -(scrollTop * speed);
                shape.style.transform = `translateY(${yPos}px)`;
            });
        });
    }

    /**
     * Setup mouse move effects
     */
    setupMouseEffects() {
        document.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const centerX = window.innerWidth / 2;
            const centerY = window.innerHeight / 2;
            
            this.floatingShapes.forEach((shape, index) => {
                const speed = 0.02 + (index * 0.01);
                const x = (clientX - centerX) * speed;
                const y = (clientY - centerY) * speed;
                
                shape.style.transform += ` translate(${x}px, ${y}px)`;
            });
        });
    }
}

/**
 * Personalization Manager
 * Handles user preferences and adaptive content
 */
class PersonalizationManager {
    constructor() {
        this.userPreferences = {
            artStyle: localStorage.getItem('preferredStyle') || 'contemporary',
            interactionLevel: localStorage.getItem('interactionLevel') || 'medium',
            colorScheme: localStorage.getItem('colorScheme') || 'warm'
        };
        this.interactionCount = 0;
    }

    /**
     * Initialize personalization
     */
    initialize() {
        this.setupInteractionTracking();
        this.applyUserPreferences();
        this.setupSeasonalColors();
    }

    /**
     * Setup interaction tracking
     */
    setupInteractionTracking() {
        const heroSection = document.querySelector('.hero-section');

        // Monitor user engagement
        heroSection.addEventListener('click', () => {
            this.interactionCount++;
            if (this.interactionCount > 3) {
                this.userPreferences.interactionLevel = 'high';
                localStorage.setItem('interactionLevel', 'high');
                this.enhanceInteractions();
            }
        });
    }

    /**
     * Apply user preferences
     */
    applyUserPreferences() {
        // Adaptive content based on preferences
        if (this.userPreferences.interactionLevel === 'high') {
            this.enhanceInteractions();
        }

        // Dynamic color adaptation
        if (this.userPreferences.colorScheme === 'cool') {
            document.documentElement.style.setProperty('--accent-color', '#4facfe');
        }
    }

    /**
     * Enhance interactions for high-engagement users
     */
    enhanceInteractions() {
        const shapes = document.querySelectorAll('.floating-shape');
        shapes.forEach(shape => {
            shape.style.pointerEvents = 'auto';
            shape.style.cursor = 'pointer';
            
            shape.addEventListener('click', () => {
                shape.style.animation = 'pulse 0.5s ease';
                setTimeout(() => {
                    shape.style.animation = 'float 6s ease-in-out infinite';
                }, 500);
            });
        });
    }

    /**
     * Setup seasonal colors
     */
    setupSeasonalColors() {
        const currentDate = new Date();
        const month = currentDate.getMonth();
        let season = 'summer'; // default

        // Determine season based on month
        if (month >= 2 && month <= 4) {
            season = 'spring';
        } else if (month >= 5 && month <= 7) {
            season = 'summer';
        } else if (month >= 8 && month <= 10) {
            season = 'autumn';
        } else {
            season = 'winter';
        }

        // Apply seasonal theme to body
        document.body.setAttribute('data-season', season);

        console.log('Seasonal theme applied:', season);
    }
}

/**
 * Dynamic Text Manager
 * Handles dynamic text additions to gallery items
 */
class DynamicTextManager {
    constructor() {
        this.dynamicTexts = [
            "Shadows dance in silent rhythm",
            "Colors whisper ancient secrets",
            "Lines converge in hidden stories",
            "Texture speaks of forgotten dreams",
            "Light bends around unseen corners",
            "Form emerges from chaos",
            "Space holds infinite possibilities",
            "Time flows through static moments",
            "Energy pulses beneath the surface",
            "Harmony finds discord beautiful",
            "Silence echoes in vibrant hues",
            "Movement frozen in stillness",
            "Reality bends to imagination",
            "Beauty hides in imperfection",
            "Truth lies in abstraction",
            "Emotion flows through geometry",
            "Spirit captured in pigment",
            "Memory painted in light",
            "Dreams manifest in color",
            "Soul reflected in shadow",
            "Wisdom written in texture",
            "Magic woven in composition",
            "Life breathed into canvas",
            "Mystery solved in detail",
            "Grace found in asymmetry",
            "Power contained in restraint",
            "Freedom expressed in structure",
            "Passion cooled in reflection",
            "Chaos ordered by vision",
            "Simplicity reveals complexity"
        ];
    }

    /**
     * Initialize dynamic text
     */
    initialize() {
        this.addDynamicTextToGallery();
    }

    /**
     * Add dynamic text to gallery items
     */
    addDynamicTextToGallery() {
        // Find all gallery items and add dynamic text
        const galleryItems = document.querySelectorAll('.gallery-item, .card, [class*="gallery"]');
        galleryItems.forEach((item, index) => {
            // Check if dynamic text already exists
            if (!item.querySelector('.dynamic-text-container')) {
                const dynamicText = this.dynamicTexts[index % this.dynamicTexts.length];
                
                // Find the card body or create one
                let cardBody = item.querySelector('.card-body');
                if (!cardBody) {
                    cardBody = document.createElement('div');
                    cardBody.className = 'card-body';
                    item.appendChild(cardBody);
                }
                
                // Add dynamic text container
                const textContainer = document.createElement('div');
                textContainer.className = 'dynamic-text-container';
                textContainer.innerHTML = `<small class="dynamic-text">${dynamicText}</small>`;
                cardBody.appendChild(textContainer);
            }
        });
    }
}

/**
 * Main Hero Manager
 * Orchestrates all hero functionality
 */
class HeroManager {
    constructor() {
        this.randomImageManager = new RandomImageManager();
        this.smoothScrollManager = new SmoothScrollManager();
        this.airplaneManager = new FloatingAirplaneManager();
        this.scrollEffectsManager = new ScrollEffectsManager();
        this.personalizationManager = new PersonalizationManager();
        this.dynamicTextManager = new DynamicTextManager();
    }

    /**
     * Initialize all hero functionality
     */
    initialize() {
        console.log('🚀 Initializing HeroManager...');
        this.randomImageManager.initialize();
        this.smoothScrollManager.initialize();
        this.airplaneManager.initialize();
        this.scrollEffectsManager.initialize();
        this.personalizationManager.initialize();
        this.dynamicTextManager.initialize();
        
        // Make randomImageManager globally accessible
        window.randomImageManager = this.randomImageManager;
        
        // Setup page load behaviors
        this.setupPageLoadBehaviors();
        console.log('🚀 HeroManager initialization complete');
    }

    /**
     * Setup page load behaviors
     */
    setupPageLoadBehaviors() {
        // Scroll to top when page loads/refreshes
        window.addEventListener('load', function() {
            window.scrollTo({
                top: 0,
                left: 0,
                behavior: 'smooth'
            });
            console.log('Scrolled to top of page');
        });

        // Also scroll to top on page refresh
        window.addEventListener('beforeunload', function() {
            // Store scroll position to ensure we start at top
            sessionStorage.setItem('scrollToTop', 'true');
        });

        // Check if we should scroll to top
        document.addEventListener('DOMContentLoaded', function() {
            if (sessionStorage.getItem('scrollToTop') === 'true') {
                window.scrollTo({
                    top: 0,
                    left: 0,
                    behavior: 'instant'
                });
                sessionStorage.removeItem('scrollToTop');
                console.log('Scrolled to top on refresh');
            }
        });

        // Force scroll to top on page refresh (backup method)
        if (performance.navigation.type === 1) {
            // This is a page refresh
            setTimeout(() => {
                window.scrollTo({
                    top: 0,
                    left: 0,
                    behavior: 'instant'
                });
                console.log('Forced scroll to top on refresh');
            }, 100);
        }

        // Also change fade color on page refresh
        window.addEventListener('beforeunload', function() {
            // This ensures the color changes on each page load
            localStorage.setItem('lastFadeColor', Date.now().toString());
        });
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('📄 DOM Content Loaded - starting hero initialization...');
    console.log('📄 Page refresh detected:', performance.navigation.type === 1);
    console.log('📄 Timestamp:', Date.now());
    
    // Clear any existing intervals to prevent conflicts
    const existingIntervals = window.setInterval(() => {}, 999999999);
    for (let i = 1; i <= existingIntervals; i++) {
        window.clearInterval(i);
    }
    
    const heroManager = new HeroManager();
    heroManager.initialize();
    
    // Immediate check for elements
    setTimeout(() => {
        console.log('🔍 Immediate element check...');
        const bottomFade = document.querySelector('.bottom-fade-overlay');
        const airplanes = document.querySelectorAll('.floating-airplane');
        
        if (bottomFade) {
            bottomFade.style.opacity = '1';
            console.log('🎭 Bottom fade forced visible');
        }
        
        airplanes.forEach((airplane, index) => {
            airplane.style.position = 'absolute';
            airplane.style.display = 'block';
            airplane.style.opacity = '1';
            console.log(`🛩️ Airplane ${index + 1} forced visible`);
        });
    }, 100);
});

        // Also initialize on window load as backup
        window.addEventListener('load', function() {
            console.log('📄 Window Loaded - backup initialization...');
            if (!window.heroManager) {
                console.log('📄 Creating new HeroManager instance...');
                window.heroManager = new HeroManager();
                window.heroManager.initialize();
            }
            
            // Bottom fade is always visible - no backup needed
        }); 