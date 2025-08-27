# 🚀 Social Icons Component - Installation Guide

## 📋 **What This Component Provides**
- **9 Social Media Platforms** with consistent styling
- **Responsive Carousel** that adapts to all screen sizes
- **Professional Layout** with proper spacing and typography
- **Swiper Integration** for smooth navigation
- **Ready-to-use** HTML, CSS, and JavaScript

## 🔧 **Quick Installation (3 Steps)**

### **Step 1: Copy the Component**
Copy the entire content from `social-icons-component.html` and paste it where you want the social icons to appear on your page.

### **Step 2: Add Required Dependencies**
Add these files to your `<head>` section if not already present:

```html
<!-- Required CSS -->
<link rel="stylesheet" href="assets/vendor/swiper/swiper-bundle.min.css">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.8.1/font/bootstrap-icons.min.css">
<link rel="stylesheet" href="assets/vendor/boxicons/css/boxicons.min.css">
```

### **Step 3: Add Required JavaScript**
Add this before your closing `</body>` tag if not already present:

```html
<!-- Required JavaScript -->
<script src="assets/vendor/swiper/swiper-bundle.min.js"></script>
```

## 📱 **Responsive Breakpoints**
The component automatically adjusts for different screen sizes:
- **Mobile**: 2 slides visible
- **500px+**: 3 slides visible
- **650px+**: 4 slides visible
- **900px+**: 5 slides visible
- **1100px+**: 6 slides visible
- **1400px+**: 7 slides visible

## 🎨 **Customization Options**

### **Change Colors**
Modify the button classes in the HTML:
```html
<!-- Example: Change from btn-secondary to btn-primary -->
<a href="..." class="btn btn-icon btn-primary btn-facebook btn-lg">
```

### **Add/Remove Platforms**
Simply copy/paste the slide structure:
```html
<!-- New Platform Template -->
<div class="swiper-slide">
    <div class="position-relative text-center border-end mx-n1">
        <a href="YOUR_LINK" class="btn btn-icon btn-secondary btn-YOUR_PLATFORM btn-lg stretched-link" aria-label="Platform Name" target="_blank">
            <i class="bx bxl-YOUR_PLATFORM"></i>
        </a>
        <div class="pt-4">
            <h6 class="mb-1">Platform Name</h6>
            <p class="fs-sm text-muted mb-0">@your_username</p>
        </div>
    </div>
</div>
```

### **Modify Spacing**
Adjust the CSS variables:
```css
.swiper-slide {
    min-height: 200px;  /* Change card height */
}

.swiper-slide .btn-icon {
    margin-bottom: 1rem;  /* Change icon spacing */
}
```

## 📍 **Where to Place the Component**

### **Common Locations:**
- **Before footer** - Most common placement
- **After main content** - Good for portfolio pages
- **In sidebar** - For compact layouts
- **As standalone section** - For dedicated social pages

### **Example Placement:**
```html
<!-- Your main content -->
<main>
    <!-- Your page content here -->
</main>

<!-- Social Icons Component -->
<!-- Paste the component here -->

<!-- Footer -->
<footer>
    <!-- Your footer content -->
</footer>
```

## ✅ **Features Included**
- ✅ **Responsive design** for all devices
- ✅ **Swiper carousel** with pagination
- ✅ **Proper spacing** and typography
- ✅ **Accessibility** with ARIA labels
- ✅ **External links** with target="_blank"
- ✅ **Consistent styling** with your theme
- ✅ **Easy customization** and modification

## 🚨 **Troubleshooting**

### **Icons Not Showing**
- Check if `boxicons` CSS is loaded
- Verify the icon class names are correct

### **Carousel Not Working**
- Ensure Swiper JS is loaded
- Check browser console for errors

### **Styling Issues**
- Verify your theme CSS is loaded
- Check for CSS conflicts with existing styles

## 🎯 **Pro Tips**
1. **Test on mobile** - The carousel is optimized for touch
2. **Update links** - Make sure all social media URLs are current
3. **Brand consistency** - Use your brand colors for buttons
4. **Performance** - The component is lightweight and fast

---

**🎉 Your social icons component is now ready to use across all pages!**
