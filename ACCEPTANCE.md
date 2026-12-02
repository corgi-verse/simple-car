# Acceptance record

Run on 2026-12-02 in the build container (Node v22.23.5, Python 3.13.18, LibreOffice 24.2.7.2, Chromium via Playwright).

## 1. Unit tests (`npm test`)

```
# tests 13
# pass 13
# fail 0
```

## 2. Workbook vs engine (`npm run verify:workbook`)

```
OK  {}                                            equity=  1683.4M  req MSRP=    35378  NPV=  -994.6M
OK  {"case": "downside"}                          equity=  2279.9M  req MSRP=    48821  NPV= -1192.9M
OK  {"case": "upside"}                            equity=  1375.1M  req MSRP=    30242  NPV=  -847.1M
OK  {"structure": "A"}                            equity=  1420.7M  req MSRP=    34543  NPV=  -795.8M
OK  {"structure": "B"}                            equity=  1672.7M  req MSRP=    36045  NPV=  -985.7M
OK  {"structure": "C"}                            equity=   691.0M  req MSRP=    28943  NPV=  -414.0M
OK  {"structure": "E"}                            equity=  2668.6M  req MSRP=    40275  NPV= -1493.2M
OK  {"reg": "B"}                                  equity=  1764.3M  req MSRP=    44078  NPV=  -879.6M
OK  {"channel": "dealer"}                         equity=  1757.4M  req MSRP=    36622  NPV= -1021.3M
OK  {"tariff": "high", "structure": "B"}          equity=  1915.6M  req MSRP=    38413  NPV= -1077.2M
OK  {"terminalValue": true, "case": "upside", "structure": "C"} equity=   631.5M  req MSRP=    25267  NPV=  -136.8M

11/11 scenarios match within relative tolerance 1e-06.
```

## 3. Browser acceptance and accessibility (`npm run e2e`)

Viewports 1366×900 and 390×844; axe-core 4.10.2, WCAG 2.1 A/AA rule set.

```
PASS  desktop index.html: no horizontal overflow — 0px
PASS  desktop index.html: all images load
PASS  desktop index.html: no console errors or failed requests
PASS  index.html: axe WCAG 2.1 AA — no serious/critical violations — 0 minor
PASS  desktop workshop.html: no horizontal overflow — 0px
PASS  desktop workshop.html: all images load
PASS  desktop workshop.html: no console errors or failed requests
PASS  workshop.html: axe WCAG 2.1 AA — no serious/critical violations — 0 minor
PASS  desktop reports/01-executive-assessment.html: no horizontal overflow — 0px
PASS  desktop reports/01-executive-assessment.html: all images load
PASS  desktop reports/01-executive-assessment.html: no console errors or failed requests
PASS  reports/01-executive-assessment.html: axe WCAG 2.1 AA — no serious/critical violations — 0 minor
PASS  mobile index.html: no horizontal overflow — 0px
PASS  mobile index.html: all images load
PASS  mobile index.html: no console errors or failed requests
PASS  mobile workshop.html: no horizontal overflow — 0px
PASS  mobile workshop.html: all images load
PASS  mobile workshop.html: no console errors or failed requests
PASS  mobile reports/01-executive-assessment.html: no horizontal overflow — 0px
PASS  mobile reports/01-executive-assessment.html: all images load
PASS  mobile reports/01-executive-assessment.html: no console errors or failed requests
PASS  configurator: color choice recolours the vehicle — #E8E2D3 → #DD5A2B
PASS  configurator: Long Range changes price and range — $27,995 → $31,995
PASS  configurator: seating choice updates plan
PASS  packaging: flat-load mode updates note
PASS  configurator: keyboard arrow keys change color — #7F9AAE
PASS  financial: structure switch changes results
PASS  financial: structure synced to URL
PASS  financial: case switch changes results
PASS  scenario tag reflects state — Active scenario: C · Joint development Downside case Regulatory A tariffs per ca
PASS  sensitivity: slider updates results
PASS  sensitivity: tornado metric switch redraws
PASS  regulatory: Scenario B panel shows and model switches
PASS  market: editing an assumption changes sizing
PASS  TCO: changing mileage recalculates
PASS  statements: balance sheet view renders
PASS  evidence: source search filters — 7 rows
PASS  evidence: source anchors exist for chips
PASS  reset returns to base case
PASS  financial: integrity line reports balanced
PASS  URL scenario is restored on load
PASS  reduced motion disables smooth scrolling — auto
42/42 checks passed.
```

## 4. Not verified

- No cost, demand, mass, range or crash value has been validated outside this model. Each is an estimate or hypothesis (see the assumption ledger).
- Legal and regulatory conclusions have not been reviewed by counsel.
- GitHub Pages deployment was not run. It is manual-only and awaits an explicit decision.
- Screen-reader testing (VoiceOver/NVDA) was not performed; only automated axe-core checks were run.
