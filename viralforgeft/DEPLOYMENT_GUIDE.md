# 🚀 ViralForge GitHub Pages Deployment Guide

**Author:** MiniMax Agent  
**Date:** November 20, 2025  

## 🎯 **Quick Deploy to GitHub Pages**

### **Your Live Website Will Be:**
```
https://yourusername.github.io/viralforge
```

### **Admin Dashboard Access:**
- **URL:** https://yourusername.github.io/viralforge
- **Admin Panel** → Password: `2211`

---

## 📋 **Step-by-Step Deployment**

### **1. Create GitHub Repository**

#### **Option A: Using GitHub Website** *(Easiest)*
1. Go to [github.com](https://github.com) and sign in
2. Click **"New repository"** (green button)
3. **Repository name:** `viralforge`
4. **Description:** `AI-Powered Video Creator & Repurposing Platform`
5. **Public** ✅ (required for free GitHub Pages)
6. **Don't** initialize with README (we already have files)
7. Click **"Create repository"**

#### **Option B: Using Git Command Line**
```bash
# Create repository on GitHub first, then:
git clone https://github.com/yourusername/viralforge.git
cd viralforge
# Copy all ViralForge files here
git add .
git commit -m "Initial commit: ViralForge platform"
git push origin main
```

### **2. Upload Your Files**

#### **Method 1: Web Interface** *(Recommended for beginners)*
1. In your new repository, click **"uploading an existing file"**
2. **Drag and drop** all ViralForge files:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `ai-video-integration.js`
   - `video-repurposing.js`
   - `admin-dashboard.js`
   - `*.md` files
   - `.gitignore`
   - `.github/workflows/deploy.yml`
   - `CNAME`
3. **Commit message:** `Initial deployment: ViralForge platform`
4. Click **"Commit changes"**

#### **Method 2: Git Command Line**
```bash
# In your local viralforge folder:
git add .
git commit -m "Deploy ViralForge to GitHub Pages"
git push origin main
```

### **3. Enable GitHub Pages**

1. Go to your repository: `https://github.com/yourusername/viralforge`
2. Click **"Settings"** tab
3. Scroll down to **"Pages"** in left sidebar
4. **Source:** Select **"GitHub Actions"**
5. **Save** the settings

### **4. Wait for Deployment**

- **Initial deployment:** 2-5 minutes
- **Updates:** 1-2 minutes after pushes
- **Check status:** Settings → Pages → Status

### **5. Access Your Live Website**

Your ViralForge platform will be live at:
```
https://yourusername.github.io/viralforge
```

Replace `yourusername` with your actual GitHub username!

---

## 🔧 **GitHub Actions Setup**

### **Automatic Deployment**
The `.github/workflows/deploy.yml` file ensures your site deploys automatically when you push updates.

### **Manual Deployment** *(Alternative)*
If you prefer manual deployment:

1. **Settings** → **Pages**
2. **Source:** Select **"Deploy from a branch"**
3. **Branch:** Select **"main"** and **"/ (root)"**
4. Click **"Save"**

---

## 🌐 **Custom Domain** *(Optional)*

### **Use Your Own Domain**
1. **Purchase** domain (e.g., `viralforge.com`)
2. **Edit** `CNAME` file:
   ```
   viralforge.com
   ```
3. **Configure DNS**:
   ```
   Type: CNAME
   Name: www
   Value: yourusername.github.io
   ```
   ```
   Type: A
   Name: @
   Value: 185.199.108.153
   ```
4. **GitHub Settings** → **Pages** → **Custom domain:** `viralforge.com`
5. **Enable** "Enforce HTTPS"

### **Subdomain** *(Easier)*
```
viralforge.yourdomain.com
```

1. **Edit** `CNAME`:
   ```
   viralforge.yourdomain.com
   ```
2. **DNS Configuration**:
   ```
   Type: CNAME
   Name: viralforge
   Value: yourusername.github.io
   ```

---

## 🔑 **Admin Dashboard Configuration**

Once your site is live:

### **1. Access Admin Panel**
1. Visit: `https://yourusername.github.io/viralforge`
2. Click **"Admin Panel"** in sidebar
3. Enter password: **`2211`**

### **2. Configure APIs**
In Admin Dashboard:

#### **Runway ML API** *(Primary)*
- **Status:** Configure
- **Action:** Click "Configure"
- **Enter Key:** Your Runway ML API key
- **Test:** System will verify connection

#### **Pika Labs API** *(Alternative)*
- **Status:** Setup
- **Action:** Click "Setup"  
- **Enter Key:** Your Pika Labs API key
- **Test:** Verify connection

#### **Stability AI API** *(Additional)*
- **Status:** Configure
- **Action:** Click "Configure"
- **Enter Key:** Your Stability AI key
- **Test:** Confirm working

#### **OpenAI API** *(Content Analysis)*
- **Status:** Configure
- **Action:** Click "Configure" 
- **Enter Key:** Your OpenAI API key
- **Test:** Validate access

### **3. System Monitoring**
- **Storage:** Monitor used/total storage
- **API Health:** Check all service statuses
- **Active Users:** Real-time user count
- **Recent Activity:** Live activity feed

### **4. Maintenance**
- **Clear Cache:** Optimize performance
- **Create Backup:** Download system data
- **View Logs:** Debug and monitor
- **Maintenance Mode:** Safe updates

---

## 🎬 **Using Your Live Platform**

### **Video Repurposing**
1. **Visit:** `https://yourusername.github.io/viralforge`
2. **Click:** "Video Repurposing"
3. **Choose:** URL Import or File Upload
4. **Input:** Facebook, Instagram, YouTube Shorts URL
5. **Select:** Repurposing type (Script/Style/Aspect)
6. **Target Platform:** TikTok, Instagram, YouTube, Facebook
7. **Process:** Click "Start Repurposing"
8. **Download:** Your new original video!

### **AI Video Generation**
1. **Admin Panel** → Configure APIs first
2. **AI Script Generator** → Create viral script
3. **Generate Video** → AI creates video from script
4. **Edit** → Timeline editor for fine-tuning
5. **Export** → Download optimized for platform

### **Template Gallery**
- **Browse** pre-built viral templates
- **Filter** by platform and style
- **Customize** colors, text, effects
- **Export** ready-to-use videos

---

## 🔧 **Troubleshooting**

### **Deployment Issues**

#### **"Repository not found"**
- **Solution:** Check repository name and ownership
- **Verify:** URL is `https://github.com/yourusername/viralforge`

#### **"Pages site not found"**
- **Wait:** Up to 10 minutes for initial deployment
- **Check:** Settings → Pages → Source is "GitHub Actions"
- **Retry:** Push a small update to trigger deployment

#### **"Build failed"**
- **Check:** `.github/workflows/deploy.yml` file exists
- **Verify:** All required files are uploaded
- **Review:** GitHub Actions tab for error details

### **Website Issues**

#### **Blank page or 404**
- **Verify:** `index.html` is in root directory
- **Check:** Browser console for JavaScript errors
- **Refresh:** Clear browser cache

#### **Admin Panel won't load**
- **Password:** Must be exactly `2211`
- **Check:** JavaScript files are loading correctly
- **Browser:** Try different browser

#### **API Configuration Fails**
- **Verify:** API keys are valid and have credits
- **Test:** API keys work in external tools
- **Check:** Network connectivity from GitHub Pages

### **Performance Issues**

#### **Slow Loading**
- **Cache:** Use Admin Panel to clear cache
- **Files:** Check file sizes and optimize
- **CDN:** GitHub Pages has built-in CDN

#### **API Timeouts**
- **Check:** API service status
- **Rate Limits:** Verify usage within limits
- **Alternative:** Try different API provider

---

## 📊 **Monitoring Your Deployment**

### **GitHub Dashboard**
- **Repository:** `https://github.com/yourusername/viralforge`
- **Actions:** `https://github.com/yourusername/viralforge/actions`
- **Pages:** `https://github.com/yourusername/viralforge/settings/pages`

### **Analytics** *(Optional)*
Add to `index.html` for visitor tracking:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
```

---

## 🚀 **Going Live Checklist**

### **Before Deployment**
- [ ] All files uploaded to GitHub repository
- [ ] Repository set to public
- [ ] GitHub Pages enabled with GitHub Actions
- [ ] CNAME configured (if using custom domain)

### **After Deployment**
- [ ] Website loads at `https://yourusername.github.io/viralforge`
- [ ] Admin Panel accessible (password: 2211)
- [ ] All navigation links working
- [ ] Video repurposing functional
- [ ] AI video generation ready (with API keys)

### **API Configuration**
- [ ] Runway ML API configured and tested
- [ ] Pika Labs API (optional) configured
- [ ] Stability AI API configured
- [ ] OpenAI API configured
- [ ] All services showing "Connected" status

---

## 🎉 **You're Live!**

### **Share Your Platform**
```
🌐 Live Website: https://yourusername.github.io/viralforge
🔑 Admin Access: Click "Admin Panel" → Password 2211
🎬 Start Creating: Upload videos or paste social media URLs!
```

### **Features Available**
✅ **Video Repurposing** - Transform any social media video  
✅ **AI Video Generation** - Create videos from scripts  
✅ **Admin Dashboard** - Complete system management  
✅ **Multi-Platform Export** - TikTok, Instagram, YouTube, Facebook  
✅ **Professional Tools** - Timeline editor, templates, effects  

### **Next Steps**
1. **Configure APIs** for full AI functionality
2. **Test video repurposing** with your content
3. **Create first viral video** using AI generation
4. **Monitor usage** through admin dashboard
5. **Share with others** - your platform is ready!

---

## 📞 **Support**

### **GitHub Issues**
- Check repository Issues tab
- Search existing issues first
- Provide detailed error information

### **Documentation**
- **README.md** - Main platform overview
- **ENHANCED_FEATURES_GUIDE.md** - Detailed feature documentation
- **AI_SETUP_GUIDE.md** - API configuration guide

### **Live Demo**
Visit your platform: `https://yourusername.github.io/viralforge`

---

**🎬 Your ViralForge platform is ready to create amazing viral content and transform any video into fresh, original content!**

*Deployment completed by MiniMax Agent | Powered by GitHub Pages*