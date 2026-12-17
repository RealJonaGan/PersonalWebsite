# jonathan-gan.com

Personal website of Jonathan Gan: data, digital and tennis.
Plain HTML, CSS and JavaScript. No build step.

## Files

| File | What it does |
| --- | --- |
| `index.html` | The page, section by section |
| `privacy.html` | Privacy policy (linked from the cookie banner) |
| `CNAME` | Tells GitHub Pages to serve the site on jonathan-gan.com |
| `assets/css/style.css` | Colours, fonts and layout |
| `assets/js/consent.js` | Cookie banner and Google Analytics (G-KEDYZ91RNH, only after Accept) |
| `assets/js/sections.js` | Skill bars and project cards: edit the lists at the top |
| `assets/js/serve-chart.js` | Serve chart on a real tennis court |
| `assets/js/rating-chart.js` | KNLTB rating chart: add a line per new season |
| `assets/js/hero-3d.js` | 3D tennis ball scene (three.js) |
| `assets/img/jonathan-nadal.jpg` | Portrait photo |

## Run it locally

    python3 -m http.server 8000

Then open http://localhost:8000

## Publish on GitHub Pages

1. Create a repository on GitHub and upload all files in this folder (keep the folder structure).
2. In the repository: Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. Under Custom domain, check it says `jonathan-gan.com`, then tick "Enforce HTTPS".
4. Only one GitHub Pages site can use the domain: remove `jonathan-gan.com` from the old shop repository first.
