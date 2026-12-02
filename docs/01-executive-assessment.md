# Executive venture assessment

*Simple Car: an independent, AI-assisted venture study. As of {{asof}}. Commissioning designer: Hayden Lindley.*

> This is a speculative study. Simple Car is not a company, the Van is not an approved product, no manufacturer has been contacted, and nothing here is an offer or investment advice.

## Verdict

**Do not fund a vehicle program. At most, fund a small, time-boxed validation phase (Gate 0, under $3 million) with explicit kill criteria. Pursue it only through a joint-development partner (structure C).**

The idea is coherent and the market gap is real. No new car with a sub-$20,000 base price is left in the US. Vehicles under $30,000 fell from 40% of new sales in 2019 to about 15% in 2025. The compact van segment has had no product since 2023. But on transparent, sourced assumptions, the Simple Car Van cannot be built and sold profitably near its aspirational $14,995–18,995 price. The evidence points to about $29,000–35,000, which is where a better-known competitor already sits.

## Headline results (base case: structure D, existing law, current tariffs, direct sales)

| Measure | Result |
|---|---|
| Break-even MSRP, Standard Range (steady state) | **{{base_req}}** |
| Variable-cost floor (price below which each unit loses money) | {{base_floor}} |
| Modeled steady-state demand (SOM) | {{base_som}} units/yr |
| Break-even volume at the modeled {{base_price}} price | {{base_be}} units/yr |
| Equity required 2027–2036 | {{base_equity}} |
| NPV at 15%, no terminal value | {{base_npv}} |
| First year with positive EBIT | none inside the horizon |
| Start of production | {{base_sop}} |

The best structure tested is C, joint development with an established automaker. It needs {{c_req}} to break even and {{c_be}} units a year. The most favourable combination tested (structure C, upside case, tariff relief, terminal value included) still has an NPV of {{best_npv}} and an IRR of {{best_irr}}, below the 15% hurdle.

At $18,995, even structure C in the upside case loses {{asp_margin}} on every vehicle before any fixed cost. Its variable-cost floor is {{asp_floor}}.

## Why the aspiration fails

1. **Content.** A US-legal four-seat EV must carry full FMVSS crash structure, six airbags, ESC and (from September 2029) automatic emergency braking. The non-battery bill of materials alone is estimated at {{base_bom}}. The battery adds {{base_battery}} at North American LFP pack prices.
2. **Scale.** Fixed costs of about {{base_fixed}} a year (plant, tooling depreciation, engineering, service network, G&A) are spread over fewer than 20,000 vehicles. Slate Auto, the closest US analogue, says it needs about 80,000 a year.
3. **Trade and security policy.** The architectures that are cheap enough are Chinese, such as the Wuling Zhiguang EV at about $7,000 in China. A 100% Section 301 duty, Section 232 tariffs and the Commerce Department's connected-vehicle rule close that route.
4. **Regulation.** No US vehicle class exists between a 25 mph low-speed vehicle and a fully certified passenger car. A "metropolitan class" (Scenario B) is hypothetical, and in the model it shrinks the market more than it cuts cost.

## What remains valuable

- The design and brand proposition: a complete, dignified, largely unbranded vehicle with physical controls, washable materials, published parts prices and no subscriptions. This is a credible counter-position to the industry's direction.
- The fleet and small-business gap left by the discontinued compact vans.
- A public-policy argument for a safe, affordable small-vehicle class, which this study frames as a hypothesis rather than an assumption.

## Recommendation and kill criteria

1. Publish Simple Car as a design and venture study and use it as a portfolio piece.
2. Optional Gate 0 (≤ $3M, 6 months): a fielded price-ladder and conjoint study (n ≥ 2,000), fleet letters of intent, trademark clearance, a regulatory and trade counsel opinion, and partner conversations under NDA.
3. **Stop** if validated willingness-to-pay is more than 10% below the required price, if no established automaker will discuss joint development, or if counsel identifies an unresolvable BIS or tariff barrier.

## What was completed, verified and still hypothetical

**Completed:** {{nsrc}}-entry dated source registry; classified assumption ledger; quarterly 10-year model in JavaScript and Excel; five venture structures, two regulatory scenarios and three cases; sensitivity, TCO, roadmap, risk register; brand system, outlined wordmark and a responsive presentation and workshop site.

**Verified:** the Excel workbook, recalculated independently in LibreOffice, matches the JavaScript engine within a relative tolerance of 1e‑6 across 11 scenarios. The balance sheet balances in every quarter. Consequential regulatory and trade statements are traced to dated sources. The site was inspected in a real browser at desktop and phone widths.

**Hypothetical:** every cost (no supplier quotes), all demand and share figures (no survey fielded), mass, range and crash performance (no CAD, CAE or tests), any partner or licence, and Scenario B.

## The case for abandoning the project

{{abandon_list}}
