# silicamentis.eu

Source for the SilicaMentis Strategy website: static HTML and assets, no build step.

## Files
- `index.html` – home page
- `white-papers.html`, `check.html` (Free Strategy Check), `ai-market-scan.html`, `prototyping.html`, `about.html` – the sequence pages in the top navigation
- `scan-example.html` (worked AI Market Scan example, invented business), `vlog.html` (VLog placeholder; videos go here)
- `e/` – funnel counter pages, loaded invisibly by `assets/track.js` so Metricool counts Check starts and finishes, results sent, paper downloads and waitlist joins (read them in Metricool as visits to /e/…)
- `assets/site.css` – shared styles for the home, AI Market Scan, Prototyping and About pages
- `privacy.html` – privacy notice
- `assets/` – images, logos and other site files
- Netlify settings are in `netlify.toml` at the repo root (base directory `website`, response headers)

## How changes go live
1. Until Netlify is linked to this repo, the site is deployed by drag-and-drop of this folder in Netlify. Always drag from this folder, so the repo matches what is live.
2. Once linked: changes are made on a branch, Netlify builds a deploy preview, and Kieran reviews and merges to `main`. Merging to `main` publishes to silicamentis.eu.

## Rules
- Claude (and any other agent) may push branches and open pull requests here, which only create deploy previews. Merging to `main` publishes the live site, so Kieran merges, unless he authorises a specific merge in writing (in chat or in the pull request). Agreed 3 Dec 2026.
- Nothing secret goes in this repo (no keys, passwords or tokens). The `.gitignore` blocks the common ones.
- Pages under `/admin/` are never linked from the site and are kept out of search engines (see the root `netlify.toml`).

Owner: Kieran Hanrahan, kieran@silicamentis.eu
