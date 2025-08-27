# 🚀 JFSN Website - Quick Reference Guide

## 📍 Project Location
```
/Users/jeffreyneumann/Documents/Website/jfsn-site
```

## 🔧 Quick Start Commands

### **Start Development Server (Recommended)**
```bash
cd /Users/jeffreyneumann/Documents/Website/jfsn-site
python3 simple-dev-server.py
```
- **URL**: http://127.0.0.1:3000
- **Auto-opens**: Browser automatically
- **Stop**: Press `Ctrl+C`

### **Alternative Server Options**
```bash
# Python built-in server
python3 -m http.server 8000
# URL: http://localhost:8000

# Node.js (if available)
npm run dev
# URL: http://localhost:3000
```

## 📁 Key Files to Test

### **Main Pages**
- `index.html` - Homepage with gallery
- `portfolio.html` - **Portfolio with fixed MOBILE SCREENS badge**
- `about.html` - About page
- `contact.html` - **Contact with working footer**
- `design.html` - Design portfolio
- `ai.html` - AI/UX work
- `studies.html` - Case studies

### **Deployment Packages**
- `deploy-comprehensive/` - **Complete package (2.5GB, 13,222 files)**
- `deploy-minimal/` - Minimal package (9.2MB, 204 files)

## 🎯 What's Fixed

### **✅ MOBILE SCREENS Badge**
- **File**: `portfolio.html`
- **CSS**: Circular design with dashed border
- **Text**: "MOBILE" at top, "SCREENS" at bottom
- **Image**: 3D character head centered
- **Animation**: Smooth scroll-triggered animation

### **✅ Footer Issues**
- **Files**: `contact.html`, `portfolio.html`
- **CSS**: `!important` declarations to override conflicts
- **Structure**: Proper HTML nesting and container structure

## 🚨 If Terminal is Killed

### **Option 1: Restart Server**
```bash
cd /Users/jeffreyneumann/Documents/Website/jfsn-site
python3 simple-dev-server.py
```

### **Option 2: View Files Directly**
1. **Finder**: Navigate to project folder
2. **Double-click**: Any `.html` file
3. **Browser**: File will open locally

### **Option 3: Command Line**
```bash
cd /Users/jeffreyneumann/Documents/Website/jfsn-site
open index.html
open portfolio.html
open contact.html
```

## 🔍 Troubleshooting

### **Badge Not Showing**
- Check `portfolio.html` has updated CSS
- Verify `images/ME-MOBILE.png` exists
- Check browser console for errors

### **Footer Not Working**
- Compare `contact.html` and `portfolio.html` footer structures
- Ensure CSS has `!important` declarations
- Check HTML nesting

### **Server Won't Start**
- Ensure you're in correct directory
- Check Python is installed: `python3 --version`
- Try different port: `python3 -m http.server 8080`

## 📱 File Viewing Methods

### **With Server (Recommended)**
- Full functionality
- All assets load correctly
- Proper URL structure
- Gallery works

### **Without Server**
- Basic HTML display
- Some assets may not load
- Limited functionality
- Good for quick checks

## 🎯 Current Status

- **Portfolio Badge**: ✅ Fixed and working
- **Footer**: ✅ Fixed and working
- **Deployment**: ✅ Ready (comprehensive package)
- **Local Development**: ✅ Ready (multiple server options)

## 📞 Quick Commands Reference

```bash
# Navigate to project
cd /Users/jeffreyneumann/Documents/Website/jfsn-site

# Start server
python3 simple-dev-server.py

# View specific files
open portfolio.html
open contact.html
open index.html

# Check file status
ls -la *.html
ls -la deploy-comprehensive/
```

---
**Last Updated**: August 2025  
**Status**: All major issues fixed, ready for deployment
