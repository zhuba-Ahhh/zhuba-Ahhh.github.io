# zhuba-Ahhh.github.io

Personal homepage for **Rush (zhuba-Ahhh)** — [https://zhuba-ahhh.github.io/](https://zhuba-ahhh.github.io/).

## Overview

- **Pure Apple Minimalism**: Crisp white (`#FFFFFF`) and light gray (`#F5F5F7`) surfaces, `#1D1D1F` ink, restrained Apple blue (`#0071E3`) links, pure SF Pro / PingFang sans-serif typography, frosted sticky navigation, and pure black (`#000000`) dark mode.
- **Minimalist Index Structure**: Concise one-line introduction, hairline-separated filterable works index (`All`, `3D`, `AI`, `Tools`), and understated contact list with one-click copy.
- **Zero-Dependency Static Site**: Pure HTML, CSS, and vanilla JavaScript served directly from the repository root via GitHub Pages (`.nojekyll`), with bilingual `中 / EN` switching and persisted Light/Dark theme.

## Structure

- `index.html` — Main homepage served at `/`
- `styles.css` — Apple minimal light/dark palette, typography, and responsive hairline layout
- `app.js` — Theme toggle, bilingual (`zh`/`en`) switch, index category filter, and clipboard copy
- `favicon.svg` — Minimal geometric favicon
- `src/index.html` — Legacy `/src/` redirect to `/`

## Local Preview

```bash
python3 -m http.server 4173
```

Open `http://127.0.0.1:4173/` in a browser.
