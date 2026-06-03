# CLAUDE.md — AMVI Holdings Website

Guidance for Claude Code when working in this repository.

## What this is
Marketing **landing page** for **A2 AMVI Holdings LLC** (brand name "AMVI Holdings") — a
private real estate investment company in the Rio Grande Valley, South Texas. One-page,
static, **no build step, no dependencies**. Bilingual (EN/ES).

## ⚠️ Security boundary (important)
This is a **standalone, public** repo that lives **outside** the private A2 AMVI document
repository (which holds legal, financial, banking, and credential files). **Never** add or
copy any of those private documents here. Only public marketing assets belong in this repo.

## Structure
```
index.html        · the page (all content + section markup)
styles.css        · styles — design tokens at the top (:root)
script.js         · language toggle, sticky nav, mobile menu, scroll reveals
site.webmanifest  · PWA manifest
_headers          · Cloudflare Pages headers (security + caching)
robots.txt
assets/           · logo (SVG), favicon, social/PWA icons — from the brand package
```

## Brand
- Navy `#16243F`, Gold `#C6A14B`, White `#FFFFFF` (defined as CSS vars in `styles.css`).
- Fonts: **Cormorant Garamond** (display/headings) + **Inter** (body/UI), via Google Fonts.
- Logo concept: two houses forming an "A" (A² = "squared" / two partners). Master assets
  live in the A2 AMVI doc repo under `4_Branding/2026-06-03_Logo-AMVI-Holdings-LLC/`.

## Conventions
- **Bilingual copy:** translatable elements carry `data-en` and `data-es` attributes;
  `script.js` swaps `textContent` on toggle (persisted in `localStorage`). When editing or
  adding copy, **update BOTH** `data-en` and `data-es` (and the default inner text).
- **Stay dependency-free and static** — no frameworks, no bundler. Keep it openable as a
  plain file / simple `http.server`.
- **Reveal animations:** elements with class `reveal` fade in via IntersectionObserver.
  A full-page screenshot from the top won't show below-fold reveals — to screenshot the
  whole page, temporarily neutralize `.reveal{opacity:1}` and `.hero{min-height:auto}`.
- Preserve the responsive breakpoints (860px tablet, 480px phone) and the mobile menu.

## Contact
Currently shows phone **+1 (956) 521-5642** as a `tel:` link (in `index.html`). No email
yet — add one when the company has it.

## Local preview
```bash
python3 -m http.server 8090 --directory .   # → http://localhost:8090
```

## Deploy
- GitHub: **Joseamica/amvi-website** (branch `main`).
- Cloudflare Pages: preset **None**, build command **empty**, output directory **`/`**.
- Pushing to `main` triggers an automatic Cloudflare redeploy.
- Before public launch: set the real domain in `robots.txt` (sitemap) + OG URL in `index.html`.
