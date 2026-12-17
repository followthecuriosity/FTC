# Follow the Curiosity — website (followthecuriosity.com)

Static site, built 2026-12-16 from demo v45. Single-page trilingual
(English / Urdu / Hindi) magazine: articles, daily desks, videos, library.

## Structure
- `index.html` — whole site (markup + CSS + JS + article data)
- `assets/img/img-001.webp … img-058.webp` — article/cover images (WebP)
- `assets/og-image.jpg`, `assets/favicon.png`, `assets/apple-touch-icon.png`, `assets/icon-512.png`
- `robots.txt`, `sitemap.xml`, `_headers`
- `wrangler.jsonc` — Cloudflare Workers static assets, project `ftc`

## Deploy
Cloudflare Workers Builds connected to this GitHub repo
(`followthecuriosity/FTC`), deploy command:

    npx wrangler deploy

Every push to `main` redeploys automatically. Custom domains
`followthecuriosity.com` and `www.followthecuriosity.com` are attached
in the Cloudflare dashboard (Workers → ftc → Settings → Domains & Routes);
Cloudflare creates the DNS records itself — do not add A records manually.

## Updating content
Edit `index.html` (article data lives in its script blocks), add new
images under `assets/img/`, bump `sitemap.xml` lastmod, push to `main`.

## Library
Categorized public-domain library at /library/ (catalog.json + books/*.json, separate from index.html).
Rebuild/extend first batch: python3 ~/workspace/ftc-tools/library_build.py
Reader resume: localStorage key ftc-library-progress-v1 (chapter, scroll, percent per book).
