# GolfIQ — PWA Deployment Guide

## Your Files
```
golfiq-pwa/
├── index.html       ← The entire app
├── manifest.json    ← PWA config (name, icons, colors)
├── sw.js            ← Service worker (offline support)
├── 404.html         ← GitHub Pages routing fix
├── icons/           ← All app icons (auto-generated)
│   ├── icon-192.png
│   ├── icon-512.png
│   └── ... (all sizes)
└── README.md        ← This file
```

---

## Step-by-Step: Deploy to GitHub Pages

### Step 1 — Create a GitHub account
Go to **github.com** and sign up if you don't have one. It's free.

### Step 2 — Create a new repository
1. Click the **+** icon (top right) → **New repository**
2. Name it exactly: `golfiq` (or anything you like)
3. Set it to **Public**
4. Leave everything else as default
5. Click **Create repository**

### Step 3 — Upload your files
1. On the new repo page, click **"uploading an existing file"** (or drag & drop)
2. Upload ALL files from the `golfiq-pwa` folder:
   - `index.html`
   - `manifest.json`
   - `sw.js`
   - `404.html`
   - The entire `icons/` folder
3. Scroll down, click **Commit changes**

### Step 4 — Enable GitHub Pages
1. Click **Settings** tab (in your repo)
2. Scroll down to **Pages** in the left sidebar
3. Under **Source**, select **Deploy from a branch**
4. Under **Branch**, select **main** and **/ (root)**
5. Click **Save**

### Step 5 — Get your URL
After ~2 minutes, your app will be live at:
```
https://YOUR-USERNAME.github.io/golfiq/
```
(Replace YOUR-USERNAME with your GitHub username)

---

## Install on iPhone

1. Open the URL in **Safari** on your iPhone (must be Safari, not Chrome)
2. Tap the **Share button** (box with arrow at the bottom of Safari)
3. Scroll down and tap **"Add to Home Screen"**
4. Name it **GolfIQ**
5. Tap **Add**

The app will appear on your home screen with the golf icon, and launches full-screen like a native app. **Works offline too** — perfect for the course!

---

## Install on Android

1. Open the URL in **Chrome**
2. Tap the **three-dot menu** (top right)
3. Tap **"Add to Home screen"** or **"Install app"**
4. Follow the prompts

---

## Updating the App

When you want to make changes:
1. Edit the files locally
2. Go back to your GitHub repo
3. Click on the file you want to update
4. Click the **pencil icon** to edit, or drag new files in
5. Commit the changes — the site updates in ~1-2 minutes

The service worker will automatically update on users' phones next time they open the app with internet connection.

---

## Your App URL
Once deployed: `https://YOUR-USERNAME.github.io/golfiq/`
