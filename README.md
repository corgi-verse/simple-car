# Simple Car

**An independent, speculative, AI-assisted automotive venture study.** Simple Car is a provisional working name for an affordable, high-quality, largely unbranded compact electric van for American cities. *We make the car. You make it yours.*

> Not an official manufacturer initiative, not an established business, not a solicitation for investment and not an announcement of any vehicle. No manufacturer, supplier or licensor has been contacted. Commissioning designer: Hayden Lindley.

## Verdict (as of 2 December 2026)

**Do not fund a vehicle program. At most, fund a small validation phase (under $3M) with explicit kill criteria, and only through a joint-development partner.**

In the base case (North American assembly, existing US law, current tariffs), the Van must sell for **$35,378** (Standard Range) to break even at steady state, against an aspiration of $14,995–18,995. It needs **$1.68B** of equity over ten years and never reaches operating profit inside the horizon. The best structure, joint development with an established automaker, needs $28,943 and about 21,000 units a year. Even the most favourable combination tested has a negative NPV at 15%. Under existing US law, a Van sold at $18,995 loses money before any fixed cost in all 90 structure, case, tariff and channel combinations tested. The lowest variable-cost floor is $19,045. Only the hypothetical metropolitan vehicle class lowers it, to $16,868 at best, and no combination in that scenario is profitable either. The full reasoning, including the case for abandoning the project, is in the [executive assessment](docs/01-executive-assessment.md).

## What is here

| Deliverable | Location |
|---|---|
| Interactive web application: presentation + venture workshop | `site/index.html`, `site/workshop.html` |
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
| Asset manifest | `docs/asset-manifest.md`, `site/data/asset-manifest.json` |

The Markdown reports contain `{{placeholders}}` that are filled from the model at build time. The rendered versions, with the numbers in place, are in `site/reports/`.

## Run it

```bash
npm install            # axe-core for accessibility tests
npm run serve          # then open http://localhost:8080
```

Rebuild and verify:

```bash
npm run build            # images, brand assets, workbook, reports (Python: openpyxl, Pillow, fonttools, brotli, markdown)
npm test                 # unit tests
npm run verify:workbook  # Excel vs JS engine via LibreOffice recalculation
npm run e2e              # Playwright + axe-core browser acceptance tests
```

## Research integrity

Every model input is classified as verified, corporate, source-estimate, engineering, creative, hypothetical or unresolved, and cites its sources. Concept images are design intent, not engineering evidence. No supplier quotes, survey responses, agreements or investment commitments exist or are implied.

## Deployment

`.github/workflows/pages.yml` can publish `site/` to GitHub Pages, but only when run manually, because publishing is an explicit decision. CI (`ci.yml`) runs the unit tests on every pull request.
