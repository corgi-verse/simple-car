# Financial model: methodology and results

*As of {{asof}}. Engine: `site/js/model.js`. Workbook: `site/downloads/simple-car-financial-model.xlsx` (every calculated cell is a formula; inputs are blue on yellow). Inputs: `site/data/model-inputs.json`.*

## 1. Design principles

- The aspirational price is **not** an input. The model calculates the price required to break even and the price required for a target margin, then explains the gap.
- Each input is classified (verified, corporate, source-estimate, engineering, creative, hypothetical, unresolved) and carries its sources. See the [assumption ledger](10-risk-register.html#assumption-ledger).
- There is no arbitrary growth. Volume ramps 40% → 75% → 100% of a steady state derived from market sizing and capped by plant capacity. It does not grow after that.
- Terminal value is **off** by default. A perpetuity of losses is not meaningful. IRR is reported only when the cash flows change sign.

## 2. Structure and timing

- Horizon: 40 quarters, 2027 Q1 to 2036 Q4, with an annual roll-up.
- SOP quarter = round(structure months to SOP ÷ 3) + case delay + regulatory-scenario delay + sensitivity delay.
- Development, prototypes and certification (× (1 + overrun)) plus the cost of any regulatory delay are expensed evenly from 2027 Q1 to SOP.
- Tooling is spent over the six quarters before SOP and depreciated over 20 quarters. Facility and equipment are spent over eight quarters and depreciated over 40.

## 3. Key formulas

| Quantity | Formula |
|---|---|
| TAM (consumer) | US sales × share under $30k |
| SAM | TAM × metro × body acceptance × BEV acceptance × regulatory market factor + fleet TAM × fleet BEV fit × regulatory market factor |
| SOM | SAM × entrant share |
| Steady units | min(SOM × case volume × slider, structure capacity) |
| Non-battery BOM | (Σ BOM + regulatory delta) × structure BOM factor × case × slider |
| Battery per unit | $/kWh × case × slider × tariff multiplier × (SR kWh × (1 − LR mix) + LR kWh × LR mix) |
| Component duty | BOM × imported share × duty rate × tariff multiplier |
| Finished-vehicle duty | vehicle-duty rate × tariff multiplier × (materials + conversion) |
| Variable manufacturing cost | materials + duties + inbound logistics + conversion + royalty + scrap |
| Net revenue per unit | blended MSRP × (1 − fleet share × fleet discount − dealer margin on retail units, if dealer channel) |
| Warranty and recall | (warranty + recall rate) × net vehicle revenue; paid out evenly over the following 12 quarters |
| Parts | vehicles in operation × $/vehicle/yr ÷ 4, at a 30% margin |
| Tax | 25% of EBIT after NOL use capped at 80% of taxable income |
| Working capital | inventory = 45 days of COGS; payables = 45 days of material; receivables = 30 days of fleet revenue |
| Equity | just-in-time: max(0, minimum cash − (opening cash + free cash flow)) |
| NPV | Σ FCF_q ÷ (1 + r)^((q+1)/4), r = 15% (venture-risk adjusted) |
| Required MSRP (SR) | [(steady fixed costs − parts profit) ÷ steady units + all-in variable cost] ÷ [net factor × (1 − warranty rate)] − LR mix × LR premium |
| Break-even volume | (fixed − parts profit) ÷ (net factor × blended MSRP × (1 − warranty rate) − all-in variable cost) |

"Steady state" means the third production year, or the last four quarters if that falls outside the horizon.

## 4. Base-case results (structure D, Scenario A, current tariffs, direct)

- Blended MSRP {{base_pavg}} (SR modeled at {{base_price}}). Variable manufacturing cost {{base_unitvar}}; all-in variable cost {{base_allinvar}}.
- Fixed costs at steady state are {{base_fixed}} a year. The steady-state EBIT margin is {{base_margin}}.
- Required SR MSRP: **{{base_req}}**. For a 6% EBIT margin: {{base_target}}. Variable-cost floor: {{base_floor}}.
- Break-even volume at the modeled price: {{base_be}} units/yr, against SOM {{base_som}}.
- Equity 2027–2036: **{{base_equity}}**. NPV @15%: {{base_npv}}. Founders' stake after illustrative rounds: {{base_founders}}.

{{annual_table}}

## 5. Cases and scenarios

Downside: volume ×0.6, price ×0.97, battery ×1.2, BOM ×1.08, warranty 4.5%, +40% engineering overrun, +4 quarters delay, tariff escalation. Upside: volume ×1.3, battery ×0.85, BOM ×0.96, warranty 2.5%, tariff relief. These multipliers are scenario definitions, not forecasts.

{{cases_table}}

The most favourable combination tested is structure C, upside case, Scenario A, tariff relief, terminal value included. Its NPV is still {{best_npv}}, its IRR {{best_irr}}, its required MSRP {{best_req}}, and it needs {{best_equity}} of equity.

## 6. Sensitivity (one at a time, base case)

Total equity required:

{{tornado_equity}}

Required MSRP:

{{tornado_req}}

Price, BOM and volume dominate. No single favourable movement closes the gap to the aspiration.

## 7. Consumer total cost of ownership (5 years, 10,000 mi/yr)

{{tco_table}}

At its required price, the Van costs more to own than a gasoline Hyundai Venue or a used compact. At the modeled price it roughly matches the better-known Chevrolet Bolt, which has about twice the range. Only at the aspirational price is its ownership cost compelling. Under existing law, that price is below the variable-cost floor in every combination tested.

## 8. Validation

- `node --test tests/` runs unit tests on accounting identities, market arithmetic, TCO and monotonic responses.
- `python3 tools/verify_workbook.py` builds the workbook for 11 scenarios, recalculates each in LibreOffice and compares 13 metrics, annual revenue, EBIT, equity and TCO totals with the JavaScript engine within a relative tolerance of 1e‑6.
- Workbook "Checks" sheet: the balance sheet balances in every quarter, cash ≥ minimum, units ≤ capacity, cumulative FCF + equity = cash, and annual totals = quarterly totals.

## 9. Limitations

No inflation indexing; no debt, grants, customer deposits or government loans; equity is raised just in time, which understates dilution timing risk. Pre-money valuations are placeholders. Parts revenue is excluded from the required-price calculation (conservative). Steady state uses one representative year. Every cost is an estimate.
