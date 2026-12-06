# Repas de la semaine (PWA)

Static site: no build step. Needs HTTPS to install as an app (localhost works for testing).

## Host it
Drag this folder onto Netlify Drop, Cloudflare Pages or Vercel, or push it to GitHub Pages.

## Install
- iPhone: open the URL in Safari, Share, Add to Home Screen.
- Android: open in Chrome, menu, Install app.

## Set up (Rabais tab, Reglages)
1. Postal code + store name (default Maxi), then Enregistrer, then Synchroniser les rabais.
2. Ideas, ingredient lists and flyer-text import call Gemini directly from the browser. Paste a Gemini API key. It stays on your device, but anyone with your phone can read it, so keep it personal.
3. Sync reads Flipp's unofficial API (flyers-ng.flippback.com). If the browser blocks it (CORS), deploy `worker.js` as a Cloudflare Worker and paste `https://<your-worker>.workers.dev/?url=` in the Proxy field.

Flipp's API is undocumented and may change or be restricted; respect its terms of service.
Deals bundled at first launch: Maxi flyer, 3-9 Dec 2026. After that date they expire and the app syncs if a postal code is set.
