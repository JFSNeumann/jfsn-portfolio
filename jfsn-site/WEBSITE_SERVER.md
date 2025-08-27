# 🚀 JFSN Website Server - Never Get Directory Confusion Again!

## **🎯 What You Want to See**
Your **Silicon Bootstrap website** with full navigation, styling, and gallery integration at `http://127.0.0.1:3000`

## **✅ 3 Ways to Start Your Server (Choose One)**

### **Option 1: NPM Scripts (RECOMMENDED - Use This Daily!)**
```bash
# Navigate to your project directory
cd /Users/jeffreyneumann/Documents/Website/jfsn-site

# Start your main website (Silicon Bootstrap + Gallery)
npm run serve

# OR use the start command
npm start
```

### **Option 2: Shell Script (Bulletproof)**
```bash
# Navigate to your project directory
cd /Users/jeffreyneumann/Documents/Website/jfsn-site

# Run the startup script
./start-website.sh
```

### **Option 3: Gallery Only (If you want just the Next.js gallery)**
```bash
cd /Users/jeffreyneumann/Documents/Website/jfsn-site
npm run serve-gallery
```

## **🌐 What You'll See**

### **Main Website: `http://127.0.0.1:3000`**
- ✅ **Silicon Bootstrap homepage** with full navigation
- ✅ **About, Portfolio, Contact pages**
- ✅ **All your Silicon Bootstrap styling**
- ✅ **Gallery integration** (links to gallery-built)

### **Gallery Only: `http://127.0.0.1:3000/gallery-built/`**
- ✅ **Next.js art gallery** with all your artwork
- ✅ **Metadata chunks** and art data
- ✅ **Service worker** functionality

## **🚨 Why This Keeps Happening**

1. **Shell working directory** changes between commands
2. **Background processes** start from wrong directory
3. **Relative paths** are ambiguous
4. **PowerShell/terminal** context switching

## **💡 Pro Tips**

- **Always use the npm scripts** - they have absolute paths
- **Keep one terminal tab** for your server
- **Use `./start-website.sh`** if npm scripts aren't working
- **Check the URL** - make sure you're going to `127.0.0.1:3000`

## **🔧 Troubleshooting**

### **If you see a directory listing instead of your website:**
1. Stop the server (`Ctrl+C`)
2. Use `npm run serve` (recommended)
3. Or use `./start-website.sh`

### **If you get "connection refused":**
1. Check if port 3000 is in use
2. Kill any existing servers
3. Start fresh with `npm run serve`

## **🎨 Your New Workflow**

1. **Open terminal**
2. **Navigate:** `cd /Users/jeffreyneumann/Documents/Website/jfsn-site`
3. **Start server:** `npm run serve`
4. **Open browser:** `http://127.0.0.1:3000`
5. **Enjoy your beautiful Silicon Bootstrap website!** ✨
