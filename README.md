# Sumanth V T — Interactive Profile Showcase

A polished, mobile-friendly single-page matrimonial profile showcase with an automatic photo carousel and concise profile information.

## Preview locally

Open `index.html` directly or run:

```powershell
py -m http.server 8000
```

Visit `http://localhost:8000`.

## Features

- Automatically advancing photo carousel
- Manual photo dots and mobile swipe support
- One-page profile with professional and educational details
- Copy-link sharing button
- Responsive desktop and mobile layout

## Recommended hosting: GitHub Pages

The site is completely static and can be hosted publicly for free.

1. Create a public repository named `matrimonial-profile` if it does not exist.
2. Push all files in this folder to the repository's `main` branch.
3. Open **Settings → Pages**.
4. Choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.

Your public URL will usually be:

`https://<github-username>.github.io/matrimonial-profile/`

Before publishing, remove or replace any photograph or detail that should not be publicly visible.

## Alternative hosting

Drag this folder into **Netlify Drop** or **Vercel** for a faster hosted URL. Netlify and Vercel can offer a private unlisted URL, but the files must still be hosted on a third-party service.

## Files

- `index.html` — page content
- `styles.css` — responsive design
- `script.js` — photo carousel and sharing
- `assets/gallery/` — optimized profile photographs
- `conversation_export.md` — source profile notes
