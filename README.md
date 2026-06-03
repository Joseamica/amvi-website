# AMVI Holdings — Website

One-page marketing site for **A2 AMVI Holdings LLC** (real estate investment, Rio Grande Valley, TX).
Static HTML/CSS/JS — no build step, no dependencies. Bilingual (EN/ES).

> ⚠️ **This is a standalone, public repository.** It lives **outside** the private
> A2 AMVI document repository on purpose — none of the company's legal, financial,
> or credential files are here, and they must never be added.

## Structure
```
index.html         · the page
styles.css         · styles (navy #16243F / gold #C6A14B)
script.js          · language toggle, nav, scroll reveals
site.webmanifest   · PWA manifest
_headers           · Cloudflare Pages headers (security + caching)
robots.txt
assets/            · logo (SVG), favicon, social/PWA icons
```

## Run locally
Just open `index.html`, or serve it:
```bash
cd ~/amvi-website
python3 -m http.server 8080   # → http://localhost:8080
```

## Deploy — GitHub + Cloudflare Pages
1. **Create the repo & push:**
   ```bash
   cd ~/amvi-website
   git init && git add -A && git commit -m "AMVI Holdings landing"
   gh repo create amvi-website --public --source=. --push   # or create on github.com and push
   ```
2. **Cloudflare Pages:** Dashboard → *Workers & Pages* → *Create* → *Pages* →
   *Connect to Git* → pick `amvi-website`.
   - Framework preset: **None**
   - Build command: *(leave empty)*
   - Build output directory: **`/`**
   - Deploy. You get `https://amvi-website.pages.dev`.
3. **Custom domain** (optional): Pages → *Custom domains* → add `amviholdings.com`
   (point the domain's DNS to Cloudflare first).

## To update before launch
- **Contact:** phone `+1 (956) 521-5642` (`tel:` link in `index.html`). Add email later when available.
- **Domain:** `robots.txt` sitemap line + OG URL once the real domain is set.
- Principal titles / project copy: edit the `data-en` / `data-es` attributes in `index.html`.
