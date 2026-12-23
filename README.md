# Meyer LAGA website

Website for Meyer Landschafts- und Gartenbau, Fabian Meyer, Sevelen SG.

## Where the site files live

- `public/` — the website files that are deployed
  - `public/index.html` — main page (home, Über uns, Arbeiten, Besichtigung buchen, Schnellofferte)
  - `public/impressum.html` — Impressum page
  - `public/styles.css` — styles
  - `public/script.js` — mobile menu, calculator, booking form
  - `public/preise.js` — price table for the Schnellofferte calculator
  - `public/images/` — gallery photos
- `worker.js` — static-asset worker for Freebuff Sites
- `deploy.json` — deploy manifest for Freebuff Sites
- `SITE_ID.txt` — the Freebuff Sites site ID

## How Fabian edits the prices

Edit `public/preise.js` with any text editor:

1. Open `public/preise.js`.
2. Change the number after the colon (e. g. `200 → 220`).
   - Only numbers, no units.
   - No thousands separator (`1200`, not `1'200`).
   - Decimal point instead of comma (`1.5`).
3. Save and reload the website in the browser.

All prices are rough estimates in CHF, including VAT.

## How to redeploy the site

The site is hosted on Freebuff Sites. Redeploy after any change:

```
sites deploy --siteId <site-id> --environment production --manifestPath deploy.json
sites set_published --environment production --published true
```

The site ID is in `SITE_ID.txt`. The live site is at:
https://meyer-laga-dgyi1l.freebuff.site

## Git backup

This folder is a local Git repo on branch `main`. Commit changes with:

```
git add -A
git commit -m "Your message"
```

There is no remote yet. To push to GitHub, create a repository there and run:

```
git remote add origin <github-repo-url>
git branch -M main
git push -u origin main
```
