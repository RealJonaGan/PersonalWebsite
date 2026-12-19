# jonathan-gan.com

Personal website of Jonathan Gan: data, digital and tennis.
Plain HTML, CSS and JavaScript. No build step.

## Files

| File | What it does |
| --- | --- |
| `index.html` | The page, section by section |
| `privacy.html` | Privacy policy (linked from the cookie banner) |
| `CNAME` | Tells GitHub Pages to serve the site on jonathan-gan.com |
| `robots.txt`, `sitemap.xml` | Help Google find and index the pages |
| `assets/css/style.css` | Colours, fonts and layout |
| `assets/js/consent.js` | Cookie banner and Google Analytics (G-KEDYZ91RNH, only after Accept) |
| `assets/js/sections.js` | Skill bars and project cards: edit the lists at the top |
| `assets/js/serve-chart.js` | Serve chart on a real tennis court |
| `data/knltb-ratings.xlsx` | KNLTB ratings: open in Excel, add a row per new season, upload again |
| `assets/js/rating-chart.js` | Reads the Excel file and draws the rating chart |
| `assets/js/hero-3d.js` | 3D tennis ball scene (three.js) |
| `assets/img/jonathan-nadal.jpg` | Portrait photo |
| `assets/img/og-image.jpg` | Preview image when the link is shared (LinkedIn, WhatsApp) |
| `assets/img/favicon.svg` | Tab and Google results icon |

## Run it locally

    python3 -m http.server 8000

Then open http://localhost:8000

## Publish on GitHub Pages

1. Create a repository on GitHub and upload all files in this folder (keep the folder structure).
2. In the repository: Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. Under Custom domain, check it says `jonathan-gan.com`, then tick "Enforce HTTPS".
4. Only one GitHub Pages site can use the domain: remove `jonathan-gan.com` from the old shop repository first.

## After going live: Google

1. Add the site in Google Search Console (https://search.google.com/search-console), verify with the DNS option for jonathan-gan.com.
2. Submit `https://jonathan-gan.com/sitemap.xml` under Sitemaps.
3. Check the social preview with LinkedIn Post Inspector (https://www.linkedin.com/post-inspector/).
