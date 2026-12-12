# Chimdi Nwawueze — Portfolio

Personal product design portfolio, live at **https://chimmydee.github.io/Portfolio/**.

Static site (HTML, CSS and a little JavaScript) with no build step needed to host it. Designed in Figma first, then built from that design.

## Structure

- `index.html` — home: intro, selected work, experience timeline, how I work, about, contact
- `work/*.html` — case studies: Mapii, Cliqki, VeeStore, Concilium Search
- `assets/css/style.css` — design tokens and all styles
- `assets/js/main.js` — mobile menu, experience accordion, copy email, CV format picker
- `assets/cv/` — CV as PDF and Word
- `assets/img/` — project screens (WebP) and portrait
- `assets/fonts/` — Geist, Geist Mono (Vercel) and Instrument Serif, all SIL Open Font License 1.1
- `tools/build.mjs` — generates the HTML pages from the content at the top of the file

## Editing content

Change the text in `tools/build.mjs`, then run:

```
node tools/build.mjs
```

Commit and push to `main`, then update the `gh-pages` branch, which is the branch GitHub Pages publishes:

```
git push origin main main:gh-pages
```
