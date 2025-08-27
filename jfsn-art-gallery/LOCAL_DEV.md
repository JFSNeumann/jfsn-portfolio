## Local Development Guide

This document captures the steps to reliably preview the legacy site and the embedded Next.js gallery locally on macOS. Use these at the start of every new session.

### Prerequisites
- Node.js and npm installed (for Next.js)
- Python 3 (for a quick static server)

### Start servers
1) Start the static server from the project root (serves HTML and assets):

```bash
python3 -m http.server 8080 --directory /Users/jeffreyneumann/Documents/Website
```

2) Start the Next.js dev server for the gallery (expected at port 3000):

```bash
cd /Users/jeffreyneumann/Documents/Website/jfsn-art-gallery && npm install --no-fund --no-audit && npm run dev -- -p 3000
```

If you see EADDRINUSE for 3000, free the port and retry:

```bash
lsof -i :3000 | awk 'NR>1 {print $2}' | xargs -r kill -9
npm run dev -- -p 3000
```

Note: The `legacy/design.html` iframe points at `http://localhost:3000/?embed=1`. Keep Next.js on 3000 for local preview unless you also update the iframe URL.

### Open the legacy page

```bash
open http://localhost:8080/legacy/design.html
```

### Fixing missing assets (404s) in legacy preview
When opening `http://localhost:8080/legacy/design.html`, relative paths like `assets/...` resolve under `/legacy` (e.g., `/legacy/assets/...`), which causes 404s. Use one of these options:

- Option A (recommended for local only): temporarily add the following line inside the `<head>` of `legacy/design.html` while developing locally, then remove before commit/deploy.

```html
<base href="/">
```

- Option B: create local symlinks so `/legacy/assets` and `/legacy/images` point to the root folders. Run once:

```bash
ln -sfn /Users/jeffreyneumann/Documents/Website/assets /Users/jeffreyneumann/Documents/Website/legacy/assets
ln -sfn /Users/jeffreyneumann/Documents/Website/images /Users/jeffreyneumann/Documents/Website/legacy/images
```

- Option C: update the asset paths in `legacy/design.html` to be root‑relative (e.g., `/assets/...`, `/images/...`). This is a code change but is the most robust long‑term fix.

### Quick one‑liner boot (zsh)
In a separate terminal tab/window, you can run the two servers quickly:

```bash
python3 -m http.server 8080 --directory /Users/jeffreyneumann/Documents/Website &
cd /Users/jeffreyneumann/Documents/Website/jfsn-art-gallery && npm run dev -- -p 3000
```

If you need to switch the gallery to a different port temporarily (not preferred), remember to also change the iframe `src` in `legacy/design.html` to match.

### Troubleshooting
- 3000 in use: free the port using the `lsof` command above, then retry.
- Blank iframe: ensure Next.js is compiled and available at `http://localhost:3000/`.
- Asset 404s: apply one of the three options in the "Fixing missing assets" section.

### Performance checklist for legacy pages (apply one at a time and test)
- [ ] Use root‑relative asset paths (e.g., `/assets/...`, `/images/...`) to avoid environment‑specific 404s
- [ ] Lazy‑load non‑hero images and async decode:

  ```html
  <img src="/assets/images/example.jpg" alt="..." loading="lazy" decoding="async">
  ```

- [ ] Stabilize image layout to reduce CLS (set explicit height or width/height to match CSS):

  ```html
  <img src="/assets/images/example.jpg" alt="..." height="350">
  ```

- [ ] For autoplaying videos not needed immediately, use metadata preload:

  ```html
  <video autoplay loop muted preload="metadata">...</video>
  ```

- [ ] Defer non‑critical scripts loaded near the end of `body`:

  ```html
  <script src="assets/vendor/swiper/swiper-bundle.min.js" defer></script>
  ```

- [ ] Remove missing/404 script or asset references to save wasted requests
- [ ] Lazy‑load offscreen decorative images (e.g., footer avatars)
- [ ] Preconnect to iframe origin during local dev to speed handshake:

  ```html
  <link rel="preconnect" href="http://localhost:3001" crossorigin>
  ```

Tip: After each change, reload the page and glance at the Network tab for fewer initial requests and no new errors.

### Routine
At the start of each session:
1. Start static server on 8080
2. Start Next.js on 3000 (free port if needed)
3. Open `http://localhost:8080/legacy/design.html`
4. If assets 404, apply Option A/B/C above


