# Animix

An anime streaming app: catalog, search, watchlist, resume playback and an HLS/MP4 player.
Ships as an installable **PWA** and can be wrapped into an **Android APK** with Capacitor.

## Stack

- React 19 + Vite
- hls.js for HLS streams
- localStorage for watchlist and playback progress
- Capacitor (in CI only) for the Android build

## Develop locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build
```

On Android (Termux or any browser): open the dev URL, or install the production
build via "Add to Home screen" - it opens fullscreen like a native app.

## Content

The demo catalog lives in `src/data/anime.js`. Replace the episode `src`
values with your own MP4/HLS URLs from sources you have the rights to use.
No copyrighted streams are bundled.

## Build & deploy on GitHub

1. Create a repo on GitHub and push this project:

   ```bash
   git init && git add . && git commit -m "Animix v1"
   git remote add origin https://github.com/<you>/animix.git
   git push -u origin main
   ```

2. **PWA (GitHub Pages):** in the repo go to *Settings → Pages* and set
   *Source* to **GitHub Actions**. Every push to `main` deploys the app via
   `.github/workflows/deploy-pages.yml`.

3. **Android APK:** run the *Build Android APK* workflow
   (*Actions → Build Android APK → Run workflow*), or push a tag like `v1.0.0`.
   The debug APK is attached as a workflow artifact - download it on your phone
   and install it.
