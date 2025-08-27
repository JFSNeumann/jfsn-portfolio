# 🚀 JFSN Website + Next.js Workspace Setup

## 📚 **Quick Start Guide**

**For detailed documentation, see:** `README.md` (main project guide)

## 🎯 **Daily Development Workflow**

### **1. Start Local Server (Recommended)**
```bash
cd /Users/jeffreyneumann/Documents/Website/jfsn-site
npm run serve
```
**Access at:** `http://127.0.0.1:3000`

### **2. Alternative Commands**
```bash
npm start                    # Same as serve
npm run serve-gallery       # Gallery only
./start-server.sh          # Shell script option
```

## 📁 **Project Structure**
```
~/Documents/Website/
├── jfsn-site/             # Static website (deployed)
├── jfsn-art-gallery/      # Next.js development
└── deploy/                # Output for FTP upload
```

## 🔄 **Gallery Development Cycle**

### **Make Changes**
```bash
cd jfsn-art-gallery/jfsn-art-gallery
# Edit React components in src/components/
```

### **Build & Deploy**
```bash
npm run build
cp -r out/* ../jfsn-site/gallery-built/
```

### **Test Locally**
```bash
cd ../jfsn-site
npm run serve
```

## 🚀 **Production Deployment**

### **Static Site**
```bash
bash deploy_static.sh
```

### **Next.js Gallery**
```bash
bash export_next_to_deploy.sh
```

### **Upload to Server**
Upload **contents of deploy/** via FileZilla to server root.

## ⚠️ **Important Notes**

- **Always start from jfsn-site directory** for local server
- **Use npm run serve** for consistent directory handling
- **Test locally before deploying**
- **Keep backups** before major changes

## 🔗 **Quick Reference**

| Task | Command | Notes |
|------|---------|-------|
| Start server | `npm run serve` | **Daily use** |
| Gallery dev | `cd jfsn-art-gallery` | Edit React components |
| Build gallery | `npm run build` | After making changes |
| Deploy | `bash deploy_static.sh` | Production ready |

---

**📖 For complete documentation, see `README.md`**
**🎨 Happy coding! Your portfolio looks amazing! ✨**
