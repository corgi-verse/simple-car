# Technical documentation and acceptance checks

*As of {{asof}}.*

## 1. Repository layout

```
site/                 Static web application (deploy root)
  index.html          Generated scroll story (seven beats; crawlable without JS)
  presentation.html   Presentation (brand, product, configurator, family, ownership, campaign)
  workshop.html       Analytical workshop (12 sections)
  study/              Generated study overview and report index
  data/               Generated data dictionary, downloads and model citation
  licensing/          Generated licensing and provenance record
  css/site.css        Design system
  css/story.css       Scroll-story layout and motion
  css/pages.css       Study, data and licensing pages
  js/model.js         Financial engine (pure ES module; shared with Node tests and Python reports)
  js/tco.js           Ownership-cost engine
  js/van-svg.js       Schematic vehicle drawings (visualization only)
  js/charts.js        Accessible SVG charts
  js/presentation.js  Presentation behaviour
  js/workshop.js      Workshop behaviour and URL-synchronised scenario state
  js/story.js         Story behaviour: configurator, cost bridge, gates, lazy 3D
  models/             Exported Web GLB of the concept van (geometry unchanged from Blender source)
  vendor/             Pinned model-viewer bundle (UMD, loaded after LCP)
  data/*.json         Single source of truth: inputs, sources, benchmarks, risks, roadmap, TCO, vehicle, asset manifest
  img/ref/            Crops of the supplied reference boards
  img/hero/           Rendered hero poster (AVIF/WebP)
  img/og/             Generated per-route social cards
  brand/              Outlined wordmark SVGs
  fonts/              TeX Gyre Heros WOFF2 + licence
  downloads/          Generated Excel workbook, consolidated study and data CSVs
  reports/            Generated HTML reports (from docs/)
  sitemap.xml         Generated route index
  robots.txt          Generated crawl policy
docs/                 Report sources (Markdown with \{{placeholders}} filled from the model)
templates/            HTML templates for the story, study, data and licensing pages
tools/                Build and verification scripts
tests/                Unit tests (node:test) and browser acceptance tests (Playwright + axe-core)
assets-src/reference/ Supplied reference boards (unaltered)
assets-src/fonts/     Source fonts used to build the brand and social cards
assets/silver-kei-van/ Blender source for the exported GLB (not served)
```

## 2. Build

Requirements: Node 22 and Python 3.12. Python dependencies are pinned in `requirements.txt` (openpyxl, Pillow, fonttools, brotli, Markdown) and the interpreter version in `.python-version`; install with `python -m pip install -r requirements.txt`. LibreOffice is needed only for `npm run verify:workbook`. The Blender source is not re-exported by the build; the GLB is committed.

```bash
npm ci                 # pinned dev dependencies (Playwright, axe-core)
npm run build          # images, brand, workbook, reports, study markdown, CSVs, social cards, story and study pages
npm test               # engine and data-integrity unit tests
npm run e2e            # Playwright + axe across every route
npm run serve          # http://localhost:8080
```

The site is static and must be served over HTTP, because it loads JSON with `fetch`. The build is deterministic: CI rebuilds and fails on any `git diff` in generated files.

## 3. Data flow

`site/data/model-inputs.json` → `js/model.js` (browser and tests) and `tools/build_workbook.py` (Excel formulas). `tools/snapshot.mjs` runs the engine and feeds the report builder, so every number in `site/reports/` comes from the same model run as the website.

## 4. Acceptance checks

| # | Check | Command | Pass criterion |
|---|---|---|---|
| 1 | Accounting identities, market arithmetic, price solving, IRR, TCO | `npm test` | All tests pass |
| 2 | Workbook equals engine | `npm run verify:workbook` | 11/11 scenarios within 1e‑6 relative tolerance; workbook Checks all TRUE |
| 3 | Rendered behaviour, responsive layout and accessibility | `npm run e2e` | No console errors or failed requests; no horizontal overflow at 1366, 390 and 360 px; configurator, story, scenario, slider and filter interactions change the dependent output; axe-core reports no serious or critical WCAG 2.1 A/AA violations on every route |
| 4 | Generated artifacts do not drift | `npm run build && git diff --exit-code` | CI fails if any generated page, report, CSV or social card differs from the committed file |
| 5 | Reports have no unresolved placeholders | `npm run build` | Build fails on any unknown `\{{placeholder}}` |

The results of the most recent run are recorded in `ACCEPTANCE.md` at the repository root.

## 5. Interaction contract

- The configurator's color, interior, battery and seating choices re-render the SVG elevation and seat plan, the summary and the model-derived price.
- The workshop's scenario state (structure, case, regulatory scenario, tariffs, channel, MSRP, terminal value) is shared by every section and mirrored in the URL query (`?s=C&c=upside&r=B…`), so a scenario can be shared as a link.
- Market inputs, sensitivity sliders and TCO inputs recalculate the full model on the next animation frame.
- Source chips (e.g. `S07`) link to the registry rows; registry links open the original sources.
- The scroll story adds a colour, seating, battery, layout and wrap configurator with a live modelled price; a price toggle switches between modelled MSRP and break-even; a cost-bridge chart with tariff and battery levers recomputes from `model.js`; gate cards scroll horizontally with buttons and keyboard. The 3D viewer loads after the poster (LCP) and is only enhancement: the poster remains when WebGL or JavaScript is unavailable. Every beat's copy is prerendered in the HTML, so the argument is crawlable and readable without JavaScript.

## 6. Accessibility and performance

Semantic landmarks; one `h1` per route; a skip link; every control labelled; native radio and checkbox inputs behind visual swatches and segmented controls; 3 px focus rings; evidence classes always labelled in text; tables for all charted data; `prefers-reduced-motion` respected (reveals and auto-rotation disabled); no scroll-jacking; scroll-snap is limited to the sourced-stat section on narrow screens and released elsewhere. No frameworks; about 60 KB of JavaScript plus the data files for the presentation/workshop, plus a lazy 3D viewer; images are lazy-loaded, sized and served as AVIF/WebP. Key routes carry canonical URLs, Open Graph cards and JSON-LD; `sitemap.xml` and `robots.txt` are generated.

## 7. Deployment

`.github/workflows/pages.yml` runs the unit tests and publishes the committed `site/` directory to GitHub Pages on pushes to `main` and on manual dispatch. It does not rebuild the site: `.github/workflows/ci.yml` rebuilds on every push and pull request and fails if generated files drift, so the deployed tree is always the verified tree. Pages must be enabled once in the repository settings with Source: GitHub Actions. No other deployment target is configured.

## 8. Limitations

- The vehicle drawings are schematic SVGs. They are not CAD.
- Workbook sensitivity is driven by multiplier cells on the Inputs sheet. The web tornado is not replicated as an Excel data table.
- Reference imagery is low resolution (crops of 1536 × 1024 boards). Production imagery would need re-rendering.
