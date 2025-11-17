# Deployment Guide - Systech Website

## 🚀 Quick Deployment to Vercel (Recommended)

### Step 1: Create a Vercel Account
1. Go to https://vercel.com/signup
2. Sign up with GitHub, GitLab, or Email (FREE - no credit card required)

### Step 2: Deploy via Vercel CLI

From the `systech-website` directory, run:

```bash
cd systech-website
vercel
```

You'll be prompted:
- Login to Vercel (follow the prompts)
- Set up and deploy project
- Get your temporary URL immediately!

### Step 3: Get Your Live URL

After deployment completes, Vercel will give you URLs:
- **Preview URL**: `https://systech-website-xxxxx.vercel.app` (temporary)
- **Production URL**: `https://systech-website.vercel.app` (permanent free domain)

---

## 📦 Alternative: Build & Manual Deployment

If you prefer traditional hosting (cPanel, etc.):

### Build the Project

```bash
cd systech-website
npm run build
```

This creates an optimized production build in `.next` folder.

### Export Static Files (if needed)

For static hosting, add to `package.json`:

```json
"scripts": {
  "export": "next build && next export"
}
```

Then run:
```bash
npm run export
```

This creates an `out` folder with static HTML files.

### Deploy the Files

**Option A: ZIP the build folder**
```bash
zip -r systech-website-build.zip .next public package.json package-lock.json next.config.js
```

**Option B: ZIP the static export**
```bash
zip -r systech-website-static.zip out
```

Send the ZIP to your hosting provider.

---

## 🔧 Vercel Deployment - Detailed Steps

### Method 1: CLI Deployment (Terminal)

```bash
# Navigate to project
cd systech-website

# Login to Vercel
vercel login

# Deploy (first time)
vercel

# Follow prompts:
# - Set up and deploy? Yes
# - Which scope? (Select your account)
# - Link to existing project? No
# - Project name? systech-website
# - Directory? ./
# - Override settings? No

# You'll get a URL like: https://systech-website-xxxxx.vercel.app
```

### Method 2: GitHub + Vercel (Recommended for Teams)

1. **Push code to GitHub**
   ```bash
   cd systech-website
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to https://vercel.com/new
   - Import your GitHub repository
   - Click "Deploy"
   - Done! Auto-deploys on every push

### Method 3: Vercel Dashboard (Drag & Drop)

1. Build locally:
   ```bash
   npm run build
   ```

2. Go to https://vercel.com/new
3. Drag the entire `systech-website` folder
4. Wait for deployment
5. Get your URL!

---

## 🌐 Environment Variables (for future)

When you add Sanity CMS or other services, add environment variables:

### In Vercel Dashboard:
1. Go to your project settings
2. Navigate to "Environment Variables"
3. Add variables:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID`
   - `NEXT_PUBLIC_SANITY_DATASET`
   - etc.

### Or via CLI:
```bash
vercel env add NEXT_PUBLIC_SANITY_PROJECT_ID
```

---

## 📊 What Gets Deployed?

- All your pages (Home, Industries, etc.)
- All components and styling
- Optimized images
- Fast, production-ready code

## 🔒 Security Notes

- Never commit `.env.local` files
- Use Vercel environment variables for secrets
- `.gitignore` already configured correctly

---

## 🎯 Current Build Size (Estimated)

- **Total Build**: ~15-20 MB
- **Page Load**: < 3 seconds
- **Lighthouse Score**: 90+ expected

---

## 🆘 Troubleshooting

### Build Fails?
```bash
# Clear cache and rebuild
rm -rf .next
rm -rf node_modules
npm install
npm run build
```

### Deployment Fails?
- Check you're in the correct directory
- Ensure `package.json` exists
- Verify all dependencies installed

---

## 📞 Support

- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs

---

## 🎉 After Deployment

Your website will be live at:
- **Temporary URL**: `https://systech-website-xxxxx.vercel.app`
- **Custom Domain** (optional): Can add your own domain later

### Share the URL:
- Send to stakeholders for review
- Test on different devices
- Collect feedback
- Make updates (automatically redeploys!)

---

**Ready to deploy? Run: `vercel` from the systech-website directory!**
