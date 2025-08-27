# 🚀 JFSN Gallery Server Setup Guide

## **Why This Keeps Happening**
The directory confusion issue occurs because:
1. **Shell working directory** changes between commands
2. **Background processes** may start from wrong directory
3. **Relative paths** can be ambiguous
4. **PowerShell/terminal** context switching

## **✅ Solutions (Choose One)**

### **Option 1: Use NPM Scripts (Recommended)**
```bash
# Always starts from correct directory
npm run serve

# Or use the start command
npm start
```

### **Option 2: Use the Shell Script**
```bash
# Make sure you're in the jfsn-site directory
cd /Users/jeffreyneumann/Documents/Website/jfsn-site

# Run the startup script
./start-server.sh
```

### **Option 3: Manual Command (Not Recommended)**
```bash
# Always use absolute path to prevent confusion
cd /Users/jeffreyneumann/Documents/Website/jfsn-site/gallery-built
python3 -m http.server 3000 --bind 127.0.0.1
```

## **🔧 What Each Solution Does**

### **NPM Scripts (`npm run serve`)**
- ✅ **Always starts from correct directory** (`gallery-built`)
- ✅ **Uses IPv4 binding** (`127.0.0.1`) for better compatibility
- ✅ **Port 3000** consistently
- ✅ **Easy to remember** - just `npm run serve`

### **Shell Script (`./start-server.sh`)**
- ✅ **Directory verification** - checks if files exist
- ✅ **Absolute path navigation** - never gets lost
- ✅ **Error handling** - tells you if something's wrong
- ✅ **Clear feedback** - shows exactly where it's running

### **Manual Command**
- ❌ **Prone to directory confusion**
- ❌ **Easy to make mistakes**
- ❌ **No verification**

## **🚨 Troubleshooting**

### **If you still get directory listing instead of gallery:**
1. **Check current directory:** `pwd`
2. **Verify files exist:** `ls -la index.html _next/`
3. **Kill existing server:** `lsof -i :3000` then `kill [PID]`
4. **Use npm script:** `npm run serve`

### **If port 3000 is busy:**
```bash
# Find what's using the port
lsof -i :3000

# Kill the process
kill [PID]

# Or use a different port
python3 -m http.server 3001 --bind 127.0.0.1
```

## **🎯 Best Practice Workflow**

1. **Always start from jfsn-site directory:**
   ```bash
   cd /Users/jeffreyneumann/Documents/Website/jfsn-site
   ```

2. **Use npm script (easiest):**
   ```bash
   npm run serve
   ```

3. **Access your site at:** `http://127.0.0.1:3000`

4. **To stop server:** `Ctrl+C` in the terminal

## **💡 Pro Tips**

- **Bookmark the npm command** - `npm run serve` is your friend
- **Use `127.0.0.1` instead of `localhost`** - more reliable
- **Check the terminal output** - it should show the correct directory
- **If in doubt, restart** - kill the server and start fresh

## **🔗 Quick Reference**

| Command | What it does | When to use |
|---------|--------------|-------------|
| `npm run serve` | Start server from correct directory | **Daily use** |
| `./start-server.sh` | Start server with verification | Alternative option |
| `lsof -i :3000` | Check what's using port 3000 | Troubleshooting |
| `kill [PID]` | Stop server process | When restarting |

**Remember: `npm run serve` is your new best friend! 🎨✨**
