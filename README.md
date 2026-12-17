# Sumanth V T — Personal Matrimonial Profile

A premium, mobile-friendly matrimonial profile website with a prominent portrait, personal details, education, profession, family background and an elegant photo gallery.

## Features

- Professional profile photograph at the top
- Warm, minimal matrimonial presentation
- Initially shows three gallery photographs
- View-all gallery expansion
- Responsive photo lightbox with next and previous controls
- 3-column desktop gallery and 2-column mobile gallery
- Consistent 4:5 image proportions
- Responsive desktop, tablet and mobile layouts
- Share-profile button

## Preview

Open `index.html`, or run:

```powershell
py -m http.server 8000
```

Visit `http://localhost:8000`.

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
