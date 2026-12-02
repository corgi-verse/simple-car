# Technical documentation and acceptance checks

*As of {{asof}}.*

## 1. Repository layout

```
site/                 Static web application (deploy root)
  index.html          Public presentation (brand, product, configurator, family, ownership, campaign)
  workshop.html       Analytical workshop (12 sections)
  css/site.css        Design system
  js/model.js         Financial engine (pure ES module; shared with Node tests)
  js/tco.js           Ownership-cost engine
  js/van-svg.js       Schematic vehicle drawings (visualization only)
  js/charts.js        Accessible SVG charts
  js/presentation.js  Presentation behaviour
  js/workshop.js      Workshop behaviour and URL-synchronised scenario state
  data/*.json         Single source of truth: inputs, sources, benchmarks, risks, roadmap, TCO, vehicle, asset manifest
  img/ref/            Crops of the supplied reference boards
  brand/              Outlined wordmark SVGs
  fonts/              TeX Gyre Heros WOFF2 + licence
  downloads/          Generated Excel workbook
  reports/            Generated HTML reports (from docs/)
docs/                 Report sources (Markdown with \{{placeholders}} filled from the model)
tools/                Build and verification scripts
tests/                Unit tests (node:test) and browser acceptance tests (Playwright + axe-core)
assets-src/reference/ Supplied reference boards (unaltered)
```

## 2. Build

Requirements: Node ≥ 20, Python ≥ 3.11 with `openpyxl`, `Pillow`, `fonttools`, `brotli` and `markdown`, plus LibreOffice for workbook verification. The TeX Gyre fonts are needed only to rebuild the brand assets.

```bash
npm run build          # images, brand assets, workbook, reports
npm run serve          # http://localhost:8080
```

The site is static and must be served over HTTP, because it loads JSON with `fetch`.

## 3. Data flow

`site/data/model-inputs.json` → `js/model.js` (browser and tests) and `tools/build_workbook.py` (Excel formulas). `tools/snapshot.mjs` runs the engine and feeds the report builder, so every number in `site/reports/` comes from the same model run as the website.

## 4. Acceptance checks

| # | Check | Command | Pass criterion |
|---|---|---|---|
| 1 | Accounting identities, market arithmetic, price solving, IRR, TCO | `npm test` | All tests pass |
| 2 | Workbook equals engine | `npm run verify:workbook` | 11/11 scenarios within 1e‑6 relative tolerance; workbook Checks all TRUE |
| 3 | Rendered behaviour, responsive layout and accessibility | `npm run e2e` | No console errors; no horizontal overflow at 1366 and 390 px; configurator, scenario, slider and filter interactions change the dependent output; axe-core reports no serious or critical WCAG 2.1 A/AA violations |
| 4 | Reports have no unresolved placeholders | `npm run build` | Build fails on any unknown `\{{placeholder}}` |

The results of the most recent run are recorded in `ACCEPTANCE.md` at the repository root.

## 5. Interaction contract

- The configurator's color, interior, battery and seating choices re-render the SVG elevation and seat plan, the summary and the model-derived price.
- The workshop's scenario state (structure, case, regulatory scenario, tariffs, channel, MSRP, terminal value) is shared by every section and mirrored in the URL query (`?s=C&c=upside&r=B…`), so a scenario can be shared as a link.
- Market inputs, sensitivity sliders and TCO inputs recalculate the full model on the next animation frame.
- Source chips (e.g. `S07`) link to the registry rows; registry links open the original sources.

## 6. Accessibility and performance

Semantic landmarks; a skip link; every control labelled; native radio and checkbox inputs behind visual swatches and segmented controls; 3 px focus rings; evidence classes always labelled in text; tables for all charted data; `prefers-reduced-motion` respected; no animation. No frameworks; about 60 KB of JavaScript plus the data files; images are lazy-loaded and sized.

## 7. Deployment

`.github/workflows/pages.yml` runs the unit tests and publishes `site/` to GitHub Pages on pushes to `main`. GitHub Pages for a private repository requires a plan that supports it, and Pages must be enabled in the repository settings (Source: GitHub Actions). No other deployment target is configured.

## 8. Limitations

- The vehicle drawings are schematic SVGs. They are not CAD.
- Workbook sensitivity is driven by multiplier cells on the Inputs sheet. The web tornado is not replicated as an Excel data table.
- Reference imagery is low resolution (crops of 1536 × 1024 boards). Production imagery would need re-rendering.
