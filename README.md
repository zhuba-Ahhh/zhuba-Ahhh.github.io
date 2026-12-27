# zhuba-Ahhh.github.io

Personal homepage for **Rush (ZhuBa)** — [https://zhuba-ahhh.github.io/](https://zhuba-ahhh.github.io/).

## Highlights

- **AI-Era Positioning**: Showcases recent focus across Web 3D & interactive graphics (`Three.js` / `WebGL 2`), AI-assisted multimodal asset pipelines, interactive front-end performance, and local-first tools.
- **Zero-Dependency Static Site**: Pure HTML, CSS, and vanilla JavaScript served directly from the repository root via GitHub Pages (`.nojekyll`), with zero third-party runtime scripts or blocking web fonts.
- **Thoughtful UX**: Defaults to a clean light studio palette with persistent dark mode toggle, instant Chinese / English (`中 / EN`) language switch, filterable project showcase, one-click contact copy, and responsive desktop + mobile layout.

## Structure

- `index.html` — Main homepage entry served by GitHub Pages at `/`
- `styles.css` — Design system tokens, light/dark themes, and responsive layout
- `app.js` — Theme toggle, bilingual (`zh`/`en`) switch, category filters, clipboard copy, and on-demand precision dot-grid canvas
- `favicon.svg` — Geometric SVG favicon
- `src/index.html` — Legacy `/src/` path redirect to `/`

## Local Preview

```bash
python3 -m http.server 4173
```

Open `http://127.0.0.1:4173/` in a browser.
