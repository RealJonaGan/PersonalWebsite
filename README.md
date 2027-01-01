# jonathan-gan.com

Personal website of Jonathan Gan: data, digital and tennis.
Plain HTML, CSS and JavaScript. No build step.

## Files

| File | What it does |
| --- | --- |
| `index.html` | The home page, section by section |
| `tennis-analysis.html` | Service page: Tennis × Data session on court, and analysis of your own video |
| `privacy.html` | Privacy policy (linked from the cookie banner) |
| `CNAME` | Tells GitHub Pages to serve the site on jonathan-gan.com |
| `robots.txt`, `sitemap.xml` | Help Google find and index the pages |
| `assets/css/style.css` | Colours, fonts and layout |
| `assets/js/settings.js` | **Prices of both tennis services and your WhatsApp number** |
| `assets/js/translations.js` | **All texts, in English and Dutch.** Change or translate words here only |
| `assets/js/i18n.js` | Language dropdown with flags, and puts the texts on the page |
| `assets/img/flags/` | Flags for the language dropdown |
| `assets/js/whatsapp.js` | WhatsApp and booking buttons (the number is in `settings.js`) |
| `assets/js/consent.js` | Cookie banner and Google Analytics (G-KEDYZ91RNH, only after Accept) |
| `assets/js/sections.js` | Skill bars and project cards: edit the lists at the top |
| `assets/js/serve-chart.js` | Serve chart on a real tennis court |
| `assets/js/rally-replay.js` | Example rally on the service page: edit the RALLY list at the top |
| `data/knltb-ratings.xlsx` | KNLTB ratings: open in Excel, add a row per new season, upload again |
| `assets/js/rating-chart.js` | Reads the Excel file and draws the rating chart |
| `assets/js/hero-3d.js` | 3D tennis ball scene (three.js) |
| `assets/img/jonathan-nadal.jpg` | Portrait photo |
| `assets/reports/sample-match-report.pdf` | Sample report on the service page |
| `assets/img/sample-report-1.webp`, `-2.webp` | Pictures of its two pages |
| `assets/img/og-image.jpg` | Preview image when the link is shared (LinkedIn, WhatsApp) |
| `assets/img/favicon.svg` | Tab and Google results icon |

## Change text or add a language

All words are in `assets/js/translations.js`. Every text has its English and Dutch line right next to each other:

    "nav.about": {
      en: "About",
      nl: "Over mij",
    },

Elements in `index.html` point to a text with `data-i18n="key"`.

- Change a text: edit its `en` and `nl` lines.
- New text: add a key with an `en` and an `nl` line, then add `data-i18n="key"` to the element.
- New language: add it to `LANGUAGES`, add a flag SVG in `assets/img/flags/`, and add a line for it under each key.

Visitors with a Dutch browser get Dutch automatically; their own pick in the dropdown is remembered.
A link with `?lang=nl` or `?lang=en` opens the page in that language.

## Change a price

Change it in `assets/js/settings.js`: `tennisDataPrice` (session on court) or `videoAnalysisPrice` (own video). The texts follow, in both languages.
Set a price to `0` to show no price at all. In `translations.js`, put the words around a price between `[` and `]`; that part is left out when the price is 0.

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
