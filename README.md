# Shri Nrityadikshalaya

Static visiting page for the Kathak gurukul of Tushi Naskar.

## Run locally

Open `index.html` in Edge, or serve the folder:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Structure

- `index.html` · page content and SVG illustrations
- `styles.css` · layout, type, motion, responsive rules
- `script.js` · language switching, scroll story, pointer effect
- `fonts.css` · self-hosted font faces
- `assets/` · logo, portraits, fonts
- `_headers` · security headers for hosts that support it

## Languages

English is the default. Hindi and Bengali are available from the header switcher. The choice is stored in `localStorage`.

## Deployment

Live site: https://syn460.github.io/shri-nrityadikshalaya/

GitHub Pages serves the `main` branch. `_headers` is ignored by GitHub Pages; the meta CSP in `index.html` still applies. Netlify or Cloudflare Pages can apply the full header set.

## Privacy

The page intentionally includes the school's public phone, email and address. Review that before sharing the link more widely.
