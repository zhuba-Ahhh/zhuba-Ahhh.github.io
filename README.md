# zhuba-Ahhh.github.io

Personal homepage for **Rush (ZhuBa)** — [https://zhuba-ahhh.github.io/](https://zhuba-ahhh.github.io/).

## Design & Architecture

- **Apple × Claude Aesthetic**: Combines warm alabaster/linen editorial surfaces (`#FAF9F5` / `#F3F1EA`), terracotta accents (`#D97757`), and expressive serif + SF Pro sans typography with Apple-style translucent frosted navigation, interactive product stages, and a 12-column Bento Grid showcase.
- **Zero-Dependency Static Site**: Pure HTML, CSS, and vanilla JavaScript served directly from the repository root via GitHub Pages (`.nojekyll`) with zero build step and zero third-party runtime scripts.
- **Interactive Craft**: Defaults to a warm light theme with persistent charcoal dark mode toggle, instant Chinese / English (`中 / EN`) language switch, interactive Hero studio mode tabs, interactive `threejs-iphone-18` hardware finish switcher, category-filtered Bento works, one-click contact copy with toast feedback, and restrained scroll-reveal choreography respecting `prefers-reduced-motion`.

## Structure

- `index.html` — Main homepage entry served by GitHub Pages at `/`
- `styles.css` — Warm alabaster/charcoal tokens, serif/sans typography, frosted nav, Bento grid, and responsive layout
- `app.js` — Theme toggle, bilingual (`zh`/`en`) switch, studio mode tabs, hardware finish preview, category filters, clipboard copy, pointer sheen, and scroll reveal
- `favicon.svg` — Geometric monogram favicon
- `src/index.html` — Legacy `/src/` path redirect to `/`

## Local Preview

```bash
python3 -m http.server 4173
```

Open `http://127.0.0.1:4173/` in a browser.
