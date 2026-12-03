# Simple Car

**An independent, speculative automotive venture study, published as reusable research.** Simple Car is a provisional working name for an affordable, high-quality, largely unbranded compact electric van for American cities. *We make the car. You make it yours.*

This is a study, not a company, a product programme, an offer or an investment solicitation. No manufacturer, supplier or licensor has been contacted, and nothing here is an announcement of a vehicle. It is AI-assisted research: the analysis, model, site and build were produced with AI assistance under human direction, and every consequential claim is traced to a dated source or to the open model in this repository. Read it as an argument with its assumptions exposed, not as an approved plan. Study and analysis: **Hayden Lindley**, independent market researcher — US urban mobility. Concept and commissioning design: **Hayden Lindley**.

## Verdict (as of 2 December 2026)

**Do not fund a vehicle program. At most, fund a small validation phase (under $3M) with explicit kill criteria, and only through a joint-development partner.**

In the base case (North American assembly, existing US law, current tariffs), the Van must sell for **$35,378** (Standard Range) to break even at steady state, against an aspiration of $14,995–18,995. It needs **$1.68B** of equity over ten years and never reaches operating profit inside the horizon. The best structure, joint development with an established automaker, needs $28,943 and about 21,000 units a year. Even the most favourable combination tested has a negative NPV at 15%. Under existing US law, a Van sold at $18,995 loses money before any fixed cost in all 90 structure, case, tariff and channel combinations tested. The lowest variable-cost floor is $19,045. Only the hypothetical metropolitan vehicle class lowers it, to $16,868 at best, and no combination in that scenario is profitable either. The full reasoning, including the case for abandoning the project, is in the [executive assessment](docs/01-executive-assessment.md).

## What is here

| Deliverable | Location |
|---|---|
| Product-vision scroll story | `/` (`site/index.html`) |
| Interactive venture workshop (12 sections, shareable scenarios) | `/workshop.html` |
| Full presentation and configurator | `/presentation.html` |
| Study reader and downloads | `/study/` |
| Data dictionary, machine-readable downloads, citation | `/data/` |
| Licensing and provenance | `/licensing/` |
| Executive venture assessment | `docs/01-executive-assessment.md` |
| Product requirements (dimensions, powertrain alternatives, mass, energy, charging, thermal, accessibility, serviceability, manufacturing) | `docs/02-product-requirements.md` |
| Brand identity guide + outlined vector wordmarks | `docs/03-brand-identity-guide.md`, `site/brand/` |
| Market research and competitive analysis | `docs/04-market-and-competition.md` |
| Regulatory feasibility (Scenario A existing law; Scenario B hypothetical metro class) | `docs/05-regulatory-feasibility.md` |
| Manufacturing and corporate strategy (structures A–E, Wuling assessment, BOM and supplier map) | `docs/06-manufacturing-strategy.md` |
| Formula-driven financial workbook | `site/downloads/simple-car-financial-model.xlsx` |
| Financial model methodology and results | `docs/07-financial-model.md` |
| Retail, distribution and ownership | `docs/08-retail-and-ownership.md` |
| Development roadmap and stage gates | `docs/09-roadmap.md` |
| Risk register and assumption ledger | `docs/10-risk-register.md` |
| Dated source registry (44 sources) | `docs/11-source-registry.md`, `site/data/sources.json` |
| Technical documentation and acceptance checks | `docs/12-technical-documentation.md`, `ACCEPTANCE.md` |
| Asset manifest and rights notes | `docs/asset-manifest.md`, `site/data/asset-manifest.json` |
| Rendered reports with model numbers injected | `site/reports/` |
| Data exports (CSV) and data dictionary | `site/downloads/`, `/data/` |

The Markdown reports contain `{{placeholders}}` that are filled from the model at build time. The rendered versions, with the numbers in place, are in `site/reports/`.

## Cite this study

**Plain text**

> Lindley, Hayden (2026). *Simple Car: an independent speculative automotive venture study* (Version 1.0.0). Corgi-Verse. https://corgi-verse.github.io/simple-car/. Licensed CC BY 4.0.

**BibTeX**

```bibtex
@misc{lindley2026simplecar,
  author       = {Lindley, Hayden},
  title        = {Simple Car: an independent speculative automotive venture study},
  year         = {2026},
  version      = {1.0.0},
  publisher    = {Corgi-Verse},
  howpublished = {\url{https://corgi-verse.github.io/simple-car/}},
  note         = {AI-assisted research and build. Licensed CC BY 4.0.}
}
```

**Cite the model or workbook**

> Lindley, Hayden (2026). *Simple Car financial model* (Version 1.0.0, model inputs dated 2026-12-02) [Computer software and dataset]. https://corgi-verse.github.io/simple-car/data/. Engine: `site/js/model.js`; inputs: `site/data/model-inputs.json`; workbook: `site/downloads/simple-car-financial-model.xlsx`.

There is no DOI. The version string is the repository/model version (`1.0.0`, model inputs dated 2026-12-02); the preliminary product requirements document is separately marked v0.1.

## Data, reuse and limits

The machine-readable artifacts are published deliberately for reuse by researchers and industry: `site/data/*.json` (assumptions, sources, benchmarks, risks, roadmap, TCO, vehicle targets), CSV exports in `site/downloads/`, and the formula-driven workbook. `/data/` documents every file, column and unit.

What the numbers are: **modelled assumptions and scenario outputs**, not measurements, quotations or forecasts. Costs come from public benchmarks and engineering estimates; no supplier quotation exists. Demand and share are desk-research hypotheses; no survey was fielded. Mass, range and crash performance are targets; no CAD, CAE or test has been performed. Scenario B is a hypothetical vehicle class that does not exist in US law. Every input is classified (verified, corporate, source-estimate, engineering, creative, hypothetical, unresolved) and carries its sources. If you reuse a figure, carry the classification and the caveat with it.

## Licensing

- **Code** (`site/js/`, `tools/`, `tests/`, build scripts): MIT, see `LICENSE`.
- **Study text, data, reports and original imagery**: CC BY 4.0, see `LICENSE-docs`. This covers `docs/`, `site/reports/`, the study prose, `site/data/`, `site/downloads/` and original renders/diagrams.
- **Excluded / third-party**: the two supplied reference boards in `assets-src/reference/` and the crops derived from them in `site/img/ref/` are **not** relicensed. Their provenance is recorded in `site/data/asset-manifest.json`; rights remain with the commissioning designer / original supplier. They are included as design reference only. The 3D model file is CC BY 4.0 for reuse of the file, but the underlying vehicle design derives from the supplied concept and no design rights are granted. TeX Gyre Heros is used under the GUST Font License. Cited third-party reports remain their publishers' property.
- See `/licensing/` for the full notice.

## Run it

Requirements: Node ≥ 20 (22 pinned in CI) and Python 3.12 with the pinned toolchain.

```bash
npm ci
python3 -m pip install -r requirements.txt
npm run build            # images, brand assets, workbook, reports, CSV exports, OG cards, story
npm run serve            # then open http://localhost:8080
```

Rebuild and verify:

```bash
npm run build:data       # workbook + reports + CSV exports
npm test                 # unit tests (engine, accounting identities, TCO, source integrity)
npm run verify:workbook  # Excel vs JS engine via LibreOffice recalculation
npm run e2e              # installs Chromium, then Playwright + axe + performance checks
```

The site is static and must be served over HTTP, because it loads JSON and the GLB with `fetch`. The 3D viewer (model-viewer, pinned) is lazy-loaded after the LCP image; the poster is the LCP element.

## Deployment

`.github/workflows/pages.yml` publishes `site/` to GitHub Pages on every push to `main`, and can also be run manually. Pages must be enabled in the repository settings with **Source: GitHub Actions**. No other deployment target is configured. CI (`.github/workflows/ci.yml`) runs the unit tests, a full build with a no-drift check, and a separate browser/accessibility job.

## Research integrity

Every model input is classified as verified, corporate, source-estimate, engineering, creative, hypothetical or unresolved, and cites its sources. Concept images are design intent, not engineering evidence. No supplier quotes, survey responses, agreements or investment commitments exist or are implied. Automated accessibility checks (axe-core) are run on every route; no screen-reader pass is claimed. See `ACCEPTANCE.md` and `docs/12-technical-documentation.md` for what was and was not verified.
