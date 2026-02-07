# JCDWS Deployment Guide

> Step-by-step guide for deploying JCDWS to various hosting platforms

---

## Table of Contents

1. [Pre-Deployment Checklist](#pre-deployment-checklist)
2. [Deployment Options](#deployment-options)
3. [GitHub Pages](#github-pages)
4. [Netlify](#netlify)
5. [Vercel](#vercel)
6. [Firebase Hosting](#firebase-hosting)
7. [Custom Server](#custom-server)
8. [Post-Deployment](#post-deployment)
9. [Troubleshooting](#troubleshooting)

---

## Pre-Deployment Checklist

Before deploying, ensure:

- [ ] All files are present and working locally
- [ ] No console errors in browser DevTools
- [ ] All links are relative (not absolute local paths)
- [ ] Images and assets load correctly
- [ ] PWA manifest is valid
- [ ] Service worker registers successfully
- [ ] Test on multiple browsers
- [ ] Test on mobile devices
- [ ] All user roles tested
- [ ] Documentation is up-to-date

---

## Deployment Options

| Platform | Cost | Ease | Features | Best For |
|----------|------|------|----------|----------|
| **GitHub Pages** | Free | Easy | Basic hosting | Open source projects |
| **Netlify** | Free tier | Very Easy | CI/CD, Forms | Most projects |
| **Vercel** | Free tier | Very Easy | CI/CD, Analytics | Modern apps |
| **Firebase** | Free tier | Medium | Database, Auth | Full-stack apps |
| **Custom Server** | Varies | Hard | Full control | Enterprise |

---

## GitHub Pages

### Prerequisites
- GitHub account
- Git installed locally

### Steps

1. **Create GitHub Repository**
   ```bash
   # Initialize git (if not already)
   cd c:\Users\chint\Desktop\jcdws
   git init
   
   # Add all files
   git add .
   
   # Commit
   git commit -m "Initial commit - JCDWS Phase 1"
   ```

2. **Push to GitHub**
   ```bash
   # Create repository on GitHub first, then:
   git remote add origin https://github.com/YOUR_USERNAME/jcdws.git
   git branch -M main
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to repository **Settings**
   - Navigate to **Pages** section
   - Source: Select **main** branch
   - Folder: **/ (root)**
   - Click **Save**

4. **Access Your Site**
   - URL: `https://YOUR_USERNAME.github.io/jcdws/`
   - Wait 2-5 minutes for deployment

### Custom Domain (Optional)
1. Add `CNAME` file with your domain
2. Configure DNS settings
3. Enable HTTPS in GitHub Pages settings

---

## Netlify

### Method 1: Drag & Drop (Easiest)

1. **Create Netlify Account**
   - Go to [netlify.com](https://netlify.com)
   - Sign up (free)

2. **Deploy**
   - Click **"Add new site"** → **"Deploy manually"**
   - Drag and drop the `jcdws` folder
   - Wait for deployment (1-2 minutes)

3. **Access Your Site**
   - Netlify provides a random URL: `https://random-name.netlify.app`
   - Can customize later

### Method 2: Git Integration

1. **Push to GitHub** (see GitHub Pages section)

2. **Connect to Netlify**
   - Click **"Add new site"** → **"Import an existing project"**
   - Select **GitHub**
   - Authorize Netlify
   - Select your repository

3. **Configure Build**
   - Build command: (leave empty)
   - Publish directory: `/`
   - Click **"Deploy site"**

4. **Automatic Deployments**
   - Every git push triggers new deployment
   - Preview deployments for pull requests

### Custom Domain
1. Go to **Domain settings**
2. Click **"Add custom domain"**
3. Follow DNS configuration instructions

### Environment Variables
1. Go to **Site settings** → **Environment variables**
2. Add variables (for Phase 2 backend integration)

---

## Vercel

### Prerequisites
- Vercel account
- Git repository (GitHub, GitLab, or Bitbucket)

### Steps

1. **Install Vercel CLI** (Optional)
   ```bash
   npm install -g vercel
   ```

2. **Deploy via CLI**
   ```bash
   cd c:\Users\chint\Desktop\jcdws
   vercel
   ```
   - Follow prompts
   - Confirm project settings
   - Deployment URL provided

3. **Deploy via Dashboard**
   - Go to [vercel.com](https://vercel.com)
   - Click **"Add New Project"**
   - Import Git repository
   - Configure:
     - Framework Preset: **Other**
     - Build Command: (leave empty)
     - Output Directory: `./`
   - Click **"Deploy"**

4. **Access Your Site**
   - URL: `https://jcdws.vercel.app` (or similar)

### Features
- Automatic HTTPS
- Global CDN
- Instant rollbacks
- Preview deployments
- Analytics (paid)

---

## Firebase Hosting

### Prerequisites
- Google account
- Node.js installed
- Firebase CLI

### Steps

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**
   ```bash
   firebase login
   ```

3. **Initialize Project**
   ```bash
   cd c:\Users\chint\Desktop\jcdws
   firebase init hosting
   ```
   - Select **"Create a new project"** or use existing
   - Public directory: `./`
   - Configure as single-page app: **No**
   - Set up automatic builds: **No**
   - Don't overwrite existing files

4. **Deploy**
   ```bash
   firebase deploy --only hosting
   ```

5. **Access Your Site**
   - URL: `https://PROJECT_ID.web.app`
   - Or: `https://PROJECT_ID.firebaseapp.com`

### Custom Domain
```bash
firebase hosting:channel:deploy CHANNEL_NAME
```

### Features
- Free SSL
- Global CDN
- Easy rollbacks
- Multiple sites per project

---

## Custom Server

### Option 1: Apache

1. **Install Apache**
   - Windows: XAMPP or WAMP
   - Linux: `sudo apt install apache2`

2. **Copy Files**
   ```bash
   # Linux
   sudo cp -r jcdws /var/www/html/
   
   # Windows (XAMPP)
   # Copy to C:\xampp\htdocs\jcdws
   ```

3. **Configure Virtual Host** (Optional)
   ```apache
   <VirtualHost *:80>
       ServerName jcdws.local
       DocumentRoot /var/www/html/jcdws
       <Directory /var/www/html/jcdws>
           Options Indexes FollowSymLinks
           AllowOverride All
           Require all granted
       </Directory>
   </VirtualHost>
   ```

4. **Restart Apache**
   ```bash
   sudo systemctl restart apache2
   ```

### Option 2: Nginx

1. **Install Nginx**
   ```bash
   sudo apt install nginx
   ```

2. **Configure Site**
   ```nginx
   server {
       listen 80;
       server_name jcdws.local;
       root /var/www/jcdws;
       index index.html;
       
       location / {
           try_files $uri $uri/ /index.html;
       }
   }
   ```

3. **Enable Site**
   ```bash
   sudo ln -s /etc/nginx/sites-available/jcdws /etc/nginx/sites-enabled/
   sudo systemctl restart nginx
   ```

### Option 3: Node.js (http-server)

1. **Install http-server**
   ```bash
   npm install -g http-server
   ```

2. **Run Server**
   ```bash
   cd c:\Users\chint\Desktop\jcdws
   http-server -p 8080
   ```

3. **Keep Running** (Production)
   ```bash
   # Using PM2
   npm install -g pm2
   pm2 start http-server -- -p 8080
   pm2 save
   pm2 startup
   ```

---

## Post-Deployment

### 1. Test Deployment

- [ ] Visit deployed URL
- [ ] Test all pages load correctly
- [ ] Verify login functionality
- [ ] Check responsive design
- [ ] Test PWA installation
- [ ] Verify offline mode works
- [ ] Test on multiple devices
- [ ] Check browser console for errors

### 2. Performance Testing

Use **Google Lighthouse**:
1. Open Chrome DevTools (F12)
2. Go to **Lighthouse** tab
3. Select categories:
   - Performance
   - Accessibility
   - Best Practices
   - SEO
   - PWA
4. Click **"Generate report"**

**Target Scores:**
- Performance: > 90
- Accessibility: > 90
- Best Practices: > 90
- SEO: > 80
- PWA: 100

### 3. Security Headers

Add to your hosting configuration:

```
Content-Security-Policy: default-src 'self'
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: no-referrer-when-downgrade
Permissions-Policy: geolocation=(), microphone=(), camera=()
```

### 4. Analytics (Optional)

Add Google Analytics or similar:
```html
<!-- Add to index.html before </head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### 5. Monitoring

Set up:
- Uptime monitoring (UptimeRobot, Pingdom)
- Error tracking (Sentry)
- Performance monitoring (New Relic, Datadog)

---

## Troubleshooting

### Issue: 404 Errors on Refresh

**Solution:** Configure server for SPA routing

**Netlify:** Create `_redirects` file:
```
/*    /index.html   200
```

**Vercel:** Create `vercel.json`:
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### Issue: Service Worker Not Updating

**Solution:**
1. Update version in `service-worker.js`
2. Clear browser cache
3. Hard refresh (Ctrl + Shift + R)

### Issue: HTTPS Mixed Content

**Solution:**
- Ensure all resources use HTTPS
- Update any http:// links to https://
- Use relative URLs where possible

### Issue: Large File Sizes

**Solution:**
1. Minify CSS/JS files
2. Compress images
3. Enable gzip compression
4. Use CDN for assets

---

## Rollback Procedure

### Netlify/Vercel
1. Go to **Deployments**
2. Find previous working deployment
3. Click **"Publish deploy"**

### Firebase
```bash
firebase hosting:rollback
```

### Git-based
```bash
git revert HEAD
git push
```

---

## Maintenance

### Regular Tasks
- [ ] Monitor uptime and performance
- [ ] Review error logs weekly
- [ ] Update dependencies monthly
- [ ] Backup data regularly
- [ ] Test on new browser versions
- [ ] Review security headers
- [ ] Check SSL certificate expiry

---

## Next Steps

After successful deployment:

1. **Share with stakeholders** for user acceptance testing
2. **Gather feedback** and create issue list
3. **Plan Phase 2** backend development
4. **Set up CI/CD** for automated deployments
5. **Configure monitoring** and alerts

---

**Deployment Checklist Complete!** ✅

Your JCDWS application is now live and accessible to users.

---

**Last Updated:** February 7, 2026  
**Version:** 1.0.0
