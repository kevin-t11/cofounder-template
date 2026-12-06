# Cofounder design system

Design system and homepage replica extracted from [cofounder.co](https://cofounder.co).

| Path | What it is |
| --- | --- |
| `web/` | Next.js 16 + Bun + Tailwind v4 app: homepage replica at `/`, component library at `/design-system`, light/dark themes |
| `design-system/` | Portable tokens (`tokens.css`, `tokens.json`) |
| `site/` | Plain HTML/CSS showcase built from the first token pass |
| `.extract-design-system/` | Raw output from `extract-design-system` plus per-page computed-style crawls |
| `.firecrawl/` | Site map and homepage branding scrape |
| `scripts/deep-extract.mjs` | Playwright crawler that collects computed styles and screenshots |
| `screenshots/` | Reference captures of cofounder.co, plus `compare/` side-by-side checks against the replica |

## Run the app

```bash
cd web
bun install
bun dev
```

## Re-run the visual comparison

```bash
npm install            # installs Playwright at the repo root
node screenshots/compare/compare.mjs
```

Fonts, video and pixel-art images in the replica load from cofounder.co and belong to Cofounder.
