# 🚀 JFSN Navbar & Footer Template

A complete, production-ready template for responsive navigation and footer systems built with Bootstrap 5 and modern web technologies.

## ✨ Features

### 🧭 **Responsive Navbar**
- **Bootstrap 5** responsive navigation
- **Theme toggle** (light/dark mode)
- **Responsive name display** (adapts to screen size)
- **Mobile dropdown navigation** with smooth animations
- **Fixed positioning** with shadow effects
- **Breakpoint**: `navbar-expand-lg` (992px)

### 🦶 **Sticky Footer**
- **Sticky positioning** that stays at bottom
- **Animated SVG blob patterns** with keyframe animations
- **Interactive avatar** with glowing orb hover effect
- **Curved white wave separator** for visual appeal
- **Background pattern** with subtle opacity
- **Responsive layout** for all screen sizes

### 🎯 **Back-to-Top Button**
- **Fixed positioning** in bottom-right corner
- **Orange theme** with darker hover state
- **Smooth animations** (scale, lift, glow)
- **Pulsing shadow effect** for attention
- **Smooth scroll** to top functionality

### 🎨 **Visual Effects**
- **Jarallax parallax** backgrounds
- **CSS animations** and transitions
- **Hover effects** and micro-interactions
- **Theme-aware styling** (light/dark)
- **Smooth transitions** with custom easing

## 🛠️ Installation

### 1. **Copy Template File**
```bash
cp navbar-footer-template.html your-page.html
```

### 2. **Required Dependencies**
```html
<!-- Bootstrap 5 CSS -->
<link href="assets/css/bootstrap.min.css" rel="stylesheet">

<!-- Bootstrap 5 JS -->
<script src="assets/js/bootstrap.bundle.min.js"></script>

<!-- Theme CSS -->
<link href="assets/css/theme.min.css" rel="stylesheet">

<!-- Vendor Scripts -->
<script src="assets/vendor/jarallax/dist/jarallax.min.js"></script>
<script src="assets/vendor/swiper/swiper-bundle.min.js"></script>
<script src="assets/js/theme.min.js"></script>
```

### 3. **Required Assets**
```
assets/
├── img/
│   ├── me-for-website.png          # Footer avatar
│   └── landing/saas-5/hero-bg-pattern.png  # Footer background
├── css/
│   └── theme.min.css              # Main theme styles
└── js/
    └── theme.min.js               # Theme functionality
```

## 📱 Responsive Breakpoints

### **Navbar Name Display**
- **≥1400px**: "Jeffrey F. S. Neumann" (full name)
- **1200px-1399px**: "Jeffrey Neumann" (first + last)
- **992px-1199px**: "Jeff Neumann" (nickname + last)
- **<992px**: "Jeff Neumann" (nickname + last)

### **Navigation Collapse**
- **≥992px**: Full navigation visible
- **<992px**: Mobile hamburger menu

## 🎨 Customization

### **Colors**
```css
/* Primary theme colors */
:root {
    --primary-color: #6366f1;      /* Purple */
    --secondary-color: #ff8c00;    /* Orange */
    --dark-bg: #0B0F19;           /* Footer background */
    --light-text: #ffffff;        /* Light text */
}
```

### **Back-to-Top Button**
```css
.back-to-top {
    background: orange;                    /* Base color */
}

.back-to-top:hover {
    background: #cc7000;                   /* Hover color */
    transform: translateY(-2px) scale(1.1); /* Hover effects */
}
```

### **Footer Avatar Orb**
```css
.footer-character::before {
    background: radial-gradient(circle, 
        rgba(99, 102, 241, 0.6) 0%,      /* Inner glow */
        rgba(99, 102, 241, 0.3) 50%,     /* Middle glow */
        rgba(99, 102, 241, 0.1) 100%     /* Outer glow */
    );
}
```

## 🔧 JavaScript Features

### **Orb Hover Effect**
```javascript
// Glowing orb effect on avatar hover
const orbTest = document.querySelector('.orb-test');
const footerCharacter = document.querySelector('.footer-character');

footerCharacter.addEventListener('mouseenter', function() {
    orbTest.style.opacity = '1';
});

footerCharacter.addEventListener('mouseleave', function() {
    orbTest.style.opacity = '0';
});
```

### **Mobile Dropdowns**
```javascript
// Mobile dropdown functionality
const mobileDropdownToggles = document.querySelectorAll('.mobile-dropdown-toggle');

mobileDropdownToggles.forEach(toggle => {
    toggle.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        // Toggle dropdown logic
    });
});
```

## 📁 File Structure

```
navbar-footer-template.html
├── <head>
│   ├── Meta tags and viewport
│   ├── Critical CSS (inlined)
│   └── External CSS links
├── <body>
│   ├── Page wrapper
│   ├── Navbar section
│   ├── Content placeholder
│   ├── Footer section
│   └── Scripts
└── JavaScript functionality
```

## 🎯 Usage Examples

### **Basic Implementation**
```html
<!-- Copy the entire template and replace content -->
<div class="page-wrapper">
    <!-- Your page content here -->
    <div class="container">
        <h1>Your Page Title</h1>
        <p>Your page content...</p>
    </div>
</div>
```

### **Custom Navigation Links**
```html
<!-- Modify the navbar navigation -->
<ul class="navbar-nav me-auto">
    <li class="nav-item">
        <a href="your-page.html" class="nav-link">Your Link</a>
    </li>
    <!-- Add more navigation items -->
</ul>
```

### **Custom Footer Content**
```html
<!-- Modify footer content -->
<div class="footer-content">
    <span>Your copyright text</span>
    <img src="your-avatar.png" alt="Your Name" class="footer-character">
    <a href="your-link.com">Your Name</a>
</div>
```

## 🚀 Performance Features

### **Critical CSS Inlining**
- Above-the-fold styles inlined for immediate rendering
- External CSS loaded asynchronously
- Optimized for Core Web Vitals

### **Lazy Loading**
- Images and scripts loaded efficiently
- Smooth animations with hardware acceleration
- Minimal JavaScript footprint

### **Responsive Images**
- Optimized image formats (AVIF, WebP fallbacks)
- Responsive sizing and loading
- Alt text for accessibility

## 🔍 Browser Support

- **Chrome**: 90+
- **Firefox**: 88+
- **Safari**: 14+
- **Edge**: 90+
- **Mobile**: iOS 12+, Android 8+

## 📝 License

This template is created by Jeffrey F. S. Neumann for portfolio and personal website use.

## 🤝 Contributing

Feel free to customize and modify this template for your needs. If you find bugs or have suggestions, please let me know!

## 📞 Support

For questions or support with this template, contact:
- **Email**: [Your Email]
- **Website**: [Your Website]
- **Portfolio**: [Your Portfolio]

---

**Last Updated**: 2025  
**Version**: 1.0  
**Author**: Jeffrey F. S. Neumann
