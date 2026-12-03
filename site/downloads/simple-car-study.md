# Simple Car: an independent speculative automotive venture study

**Hayden Lindley** — Independent market researcher — US urban mobility

Version 1.0.0 · model inputs dated 2026-12-02 · published 2026-12-02

Canonical URL: https://corgi-verse.github.io/simple-car/ · Data: https://corgi-verse.github.io/simple-car/data/ · Licensing: https://corgi-verse.github.io/simple-car/licensing/

Licensed CC BY 4.0 (text, data, original imagery). Code MIT. Reference imagery excluded — see the licensing page. AI-assisted research and build.

> Simple Car is not a company, a product, an offer or an investment solicitation. Figures are modelled assumptions and scenario outputs, not quotations, measurements or forecasts.

## Contents

- Executive venture assessment
- Product requirements: Simple Car Van (preliminary)
- Brand identity guide
- Market research and competitive analysis
- Regulatory feasibility report
- Manufacturing and corporate strategy
- Financial model: methodology and results
- Retail, distribution and ownership
- Product development roadmap
- Risk register and assumption ledger
- Source registry
- Technical documentation and acceptance checks
- Asset manifest

---

## Executive venture assessment

*Simple Car: an independent, AI-assisted venture study. As of 2026-12-02. Commissioning designer: Hayden Lindley.*

> This is a speculative study. Simple Car is not a company, the Van is not an approved product, no manufacturer has been contacted, and nothing here is an offer or investment advice.

### Verdict

**Do not fund a vehicle program. At most, fund a small, time-boxed validation phase (Gate 0, under $3 million) with explicit kill criteria. Pursue it only through a joint-development partner (structure C).**

The idea is coherent and the market gap is real. No new car with a sub-$20,000 base price is left in the US. Vehicles under $30,000 fell from 40% of new sales in 2019 to about 15% in 2025. The compact van segment has had no product since 2023. But on transparent, sourced assumptions, the Simple Car Van cannot be built and sold profitably near its aspirational $14,995–18,995 price. The evidence points to about $29,000–35,000, which is where a better-known competitor already sits.

### Headline results (base case: structure D, existing law, current tariffs, direct sales)

| Measure | Result |
|---|---|
| Break-even MSRP, Standard Range (steady state) | **$35,378** |
| Variable-cost floor (price below which each unit loses money) | $21,582 |
| Modeled steady-state demand (SOM) | 18,730 units/yr |
| Break-even volume at the modeled $27,995 price | 40,291 units/yr |
| Equity required 2027–2036 | $1.68B |
| NPV at 15%, no terminal value | −$995M |
| First year with positive EBIT | none inside the horizon |
| Start of production | 2031 Q1 |

The best structure tested is C, joint development with an established automaker. It needs $28,943 to break even and 21,195 units a year. The most favourable combination tested (structure C, upside case, tariff relief, terminal value included) still has an NPV of −$137M and an IRR of 7.6%, below the 15% hurdle.

At $18,995, even structure C in the upside case loses −$48 on every vehicle before any fixed cost. Its variable-cost floor is $19,045.

### Why the aspiration fails

1. **Content.** A US-legal four-seat EV must carry full FMVSS crash structure, six airbags, ESC and (from September 2029) automatic emergency braking. The non-battery bill of materials alone is estimated at $11,520. The battery adds $4,515 at North American LFP pack prices.
2. **Scale.** Fixed costs of about $248M a year (plant, tooling depreciation, engineering, service network, G&A) are spread over fewer than 20,000 vehicles. Slate Auto, the closest US analogue, says it needs about 80,000 a year.
3. **Trade and security policy.** The architectures that are cheap enough are Chinese, such as the Wuling Zhiguang EV at about $7,000 in China. A 100% Section 301 duty, Section 232 tariffs and the Commerce Department's connected-vehicle rule close that route.
4. **Regulation.** No US vehicle class exists between a 25 mph low-speed vehicle and a fully certified passenger car. A "metropolitan class" (Scenario B) is hypothetical, and in the model it shrinks the market more than it cuts cost.

### What remains valuable

- The design and brand proposition: a complete, dignified, largely unbranded vehicle with physical controls, washable materials, published parts prices and no subscriptions. This is a credible counter-position to the industry's direction.
- The fleet and small-business gap left by the discontinued compact vans.
- A public-policy argument for a safe, affordable small-vehicle class, which this study frames as a hypothesis rather than an assumption.

### Recommendation and kill criteria

1. Publish Simple Car as a design and venture study and use it as a portfolio piece.
2. Optional Gate 0 (≤ $3M, 6 months): a fielded price-ladder and conjoint study (n ≥ 2,000), fleet letters of intent, trademark clearance, a regulatory and trade counsel opinion, and partner conversations under NDA.
3. **Stop** if validated willingness-to-pay is more than 10% below the required price, if no established automaker will discuss joint development, or if counsel identifies an unresolvable BIS or tariff barrier.

### What was completed, verified and still hypothetical

**Completed:** 44-entry dated source registry; classified assumption ledger; quarterly 10-year model in JavaScript and Excel; five venture structures, two regulatory scenarios and three cases; sensitivity, TCO, roadmap, risk register; brand system, outlined wordmark and a responsive presentation and workshop site.

**Verified:** the Excel workbook, recalculated independently in LibreOffice, matches the JavaScript engine within a relative tolerance of 1e‑6 across 11 scenarios. The balance sheet balances in every quarter. Consequential regulatory and trade statements are traced to dated sources. The site was inspected in a real browser at desktop and phone widths.

**Hypothetical:** every cost (no supplier quotes), all demand and share figures (no survey fielded), mass, range and crash performance (no CAD, CAE or tests), any partner or licence, and Scenario B.

### The case for abandoning the project

1. Under existing law, the variable-cost floor for the Standard Range Van is $19,045–33,307 across every structure, case, tariff and channel tested. That is above the aspirational price before any fixed cost. Only the hypothetical metropolitan class lowers it (to $16,868 at best), and no combination there is profitable either.
2. Even the best combination tested (upside case, joint development, terminal value included) has a negative NPV at a 15% discount rate.
3. Break-even needs 21,000–71,000 units a year depending on structure, while a transparent market sizing gives about 18,700, and that already assumes a 12% share for an unknown brand.
4. The legal path that would cut cost (a metropolitan vehicle class) does not exist, and in the model it shrinks the market more than it saves.
5. The low-cost architectures that make the aspiration look plausible are Chinese. Tariffs, the connected-vehicle rule and buyer trust all work against them.
6. Incumbents already sell a better-known EV at $28,995, which is close to the price the Van needs in its best structure.

---

## Product requirements: Simple Car Van (preliminary)

*Preliminary PRD, version 0.1, 2026-12-02. All values are targets or engineering estimates. Nothing here is a validated specification, and no rendering is evidence of crashworthiness, homologation or production readiness.*

### 1. Purpose

A compact, four-seat, battery-electric microvan for US metropolitan households, small businesses and urban fleets. It should be complete at purchase, durable and repairable, and almost free of exterior branding.

### 2. Dimensional targets

| Parameter | Target | Notes |
|---|---|---|
| Overall length | 150–158 in (3,810–4,013 mm) | 225–428 mm longer than Wuling Zhiguang EV / VALA Kcar (3,685 mm) |
| Overall width (excl. mirrors) | 67–70 in (1,702–1,778 mm) | 172–248 mm wider than Zhiguang EV; 107–183 mm wider than Kia Ray EV |
| Overall height | 69–73 in (1,753–1,854 mm) | Garage and car-wash compatible below 1,900 mm |
| Wheelbase | ≈ 2,550–2,650 mm (study) | Long wheelbase for second-row legroom and sliding-door aperture |
| Seating | 4 adults, two rows | Five seats rejected: width and side-impact package |
| Doors | 2 hinged front, 2 sliding rear, top-hinged tailgate | Sliding doors must meet FMVSS 206 latch requirements |
| Cargo | ≈ 25 / 45 / 60 cu ft (4-seat / 2-seat / flat load) | Targets to be measured to SAE J1100 |
| Step-in height | ≤ 400 mm | Accessibility target |

The supplied boards are concept intent. A package study (H-points, ingress, vision, crash zones) must come before any design freeze.

### 3. Powertrain alternatives

| Option | Description | Assessment |
|---|---|---|
| **BEV (baseline)** | Single front motor ≈ 70 kW; LFP cell-to-pack 37 kWh (SR) or 52 kWh (LR) | Simplest drivetrain, lowest service burden; cost dominated by battery and the content needed for compliance |
| Hybrid (HEV) | 1.2–1.5 L engine plus small e-motor | Requires a compliant engine supply and EPA certification; no clear cost advantage at low volume; reconsider only if EV demand stays weak (EV share was ≈ 6.5% in Q3 2026) |
| Gasoline (ICE) | 1.2–1.5 L engine, CVT | Cheapest powertrain hardware, but needs emissions certification and evaporative systems; conflicts with a metro and charging-at-home proposition |
| Range-extender | Small generator plus 20 kWh pack | Two powertrains' cost and complexity; not justified |

The investigation recommends BEV as the only engineering hypothesis worth carrying to Gate 1. A combustion variant should be studied only if Gate 0 shows that buyers without home charging are the core market.

### 4. Mass budget (estimate)

| System | kg (Standard Range) | kg (Long Range) |
|---|---|---|
| Body-in-white incl. closures structure | 300 | 300 |
| Closures (doors, sliding mechanisms, tailgate) trim and glass | 70 | 70 |
| Seats, interior trim, IP, HVAC module | 125 | 125 |
| Suspension, steering, brakes, wheels and tires | 210 | 210 |
| E-drive (motor, inverter, reducer) | 75 | 75 |
| Battery pack, 37 kWh LFP cell-to-pack (≈ 150 Wh/kg) | 247 | 347 |
| Thermal system (heat pump, battery loop) | 30 | 30 |
| LV electrical, harness, HMI, ADAS | 45 | 45 |
| Exterior trim, lighting, bumpers | 40 | 40 |
| Restraints, fluids, NVH and miscellaneous | 45 | 45 |
| **Curb mass (estimate)** | **1,187** | **1,287** |


For comparison, the Zhiguang EV weighs 892 kg (17.6 kWh, 1,530 mm wide). The larger, fully FMVSS-structured target will be far heavier. Minimum GVWR (curb + 4 × 150 lb + 150 lb cargo) is about 3,367 lb (SR) and 3,587 lb (LR). Both are above the 3,000 lb low-speed-vehicle ceiling.

### 5. Energy, range and charging

- **Consumption assumption:** 255 Wh/mi label-equivalent. A tall body (estimated CdA ≈ 0.85 m²) penalises highway use. Validate by simulation, then dynamometer and coast-down tests.
- **Usable energy:** 93% of gross.
- **Estimated range:** about 135 mi (37 kWh) and about 190 mi (52 kWh). These are engineering estimates, not EPA values, and they must not be advertised.
- **Charging:** 11 kW AC on-board charger; DC peak about 60 kW (SR) and 80 kW (LR); NACS (SAE J3400) inlet; 10–80% target about 30 minutes, subject to the cell supplier's charge map.
- **Vehicle-to-load:** 1.5 kW outlet (cf. Honda N-VAN e:) as a candidate feature.

### 6. Thermal management

Heat pump with a refrigerant–coolant loop; cold-weather preconditioning while plugged in; LFP cold-charging limits handled by pack heating; cabin heat via the heat pump with a PTC backup for climates below −10 °C. Validate in hot-climate (Phoenix) and cold-climate (Minneapolis) programs before DVT.

### 7. Safety and compliance content (Scenario A)

Full FMVSS compliance as a passenger car or MPV (classification for counsel): six airbags; ESC; ABS; TPMS; rear camera; AEB with pedestrian detection (FMVSS 127, by 1 September 2029); EV pedestrian sound (FMVSS 141); FMVSS 305a electrical safety; UN 38.3 battery qualification. Target IIHS "Good" in small overlap and updated side tests. This is a commercial necessity, not a regulatory one.

### 8. Connectivity and software

Minimal by design, but still connected: Bluetooth phone projection and a telematics unit for safety recalls and over-the-air updates. Under the BIS rule, all VCS and ADS software and hardware must be free of China- or Russia-linked design, development, manufacture or supply. Declarations of conformity are required. There are no paid feature subscriptions. Cybersecurity follows ISO/SAE 21434 practice.

### 9. Accessibility

- Physical controls for climate, audio volume, hazards and defrost. Touchscreen not required for driving tasks.
- Wide sliding-door aperture (≥ 650 mm target) and grab handles at both rows.
- Seat height suitable for older drivers (H-point about 600–650 mm from ground, target).
- High-contrast, large-type cluster; captioned voice prompts; audible and haptic alerts.
- Investigate a factory-prepared wheelchair-accessible variant only as a later derivative, subject to demand.

### 10. Serviceability and durability

- Bolt-on bumper corners and lamps; modular trim clips; washable seat covers.
- Battery pack serviceable at module level where cell-to-pack allows; published repair procedures.
- 10-year parts availability target and a published parts price list.
- Standard 12 V battery position and tools; no proprietary fasteners where avoidable.

### 11. Manufacturing feasibility

- Steel unibody (stamped high-strength and ultra-high-strength steel) is preferred to castings at fewer than 60,000 units a year.
- Low-variant build: 5 colors × 4 interiors × 2 batteries = 40 combinations, with no option packages.
- Paint and body shops dominate plant capital. Structure D assumes a brownfield site of about $400M, similar in scale to Slate Auto's reported Indiana investment.
- First-time-quality target ≥ 90% at PVT; PPAP for 100% of parts before SOP.

### 12. Open questions

1. Can a 1,700–1,780 mm wide, about 1,800 mm tall body pass the FMVSS 214 pole test and 216a roof crush at the mass budget?
2. What is the real highway consumption, and is about 135 miles acceptable to buyers?
3. Is an LFP supply chain without China-linked cells available at about $105/kWh landed?
4. Passenger car or MPV classification, and the CAFE light-truck criteria for flat-floor vehicles after MY2030?

---

## Brand identity guide

*Provisional working name: Simple Car. Version 0.1, 2026-12-02. This guide does not claim legal clearance of the name.*

### 1. Position

**We make the car. You make it yours.**

Simple Car identifies the company, not the owner. The brand appears where a buyer needs to find, trust and contact the maker: website, studios, documents, service, packaging. It stays almost entirely off the vehicle.

### 2. Wordmark

- The wordmark is the two words **Simple Car** set in a neo-grotesque bold, tracked slightly tight (−35/1000 em), in sentence case.
- No symbol, monogram, shield, emblem or mascot. The ® designation shown on the reference board has been **removed**: no registration exists.
- Files: `brand/simple-car-wordmark.svg` (ink), `-reversed.svg` (paper on ink), `-currentcolor.svg` (inherits text color), `simple-car-stacked.svg` (square lockup for app icon and avatar). All are outlined paths and need no font to render.
- **Clear space:** the height of the capital "S" on all sides. **Minimum size:** 16 px or 5 mm high for the horizontal mark.
- **Working master:** outlined from TeX Gyre Heros Bold (GUST Font License). Before any commercial use, redraw the master from a licensed Helvetica Now Display or Neue Haas Grotesk and have a type designer kern it optically.

### 3. Typography

| Role | Typeface | Weight | Size (web) |
|---|---|---|---|
| Display | Helvetica Neue / Helvetica Now Display | Bold | 40–80 px, tracking −3.5% |
| Headings | Helvetica Neue | Bold | 20–44 px, tracking −2% |
| Body | Helvetica Neue | Regular | 16 px / 1.5 |
| Small print, labels | Helvetica Neue | Bold, uppercase, +8% tracking | 12–13 px |

**Licensing:** Helvetica Neue and Helvetica Now are Monotype products. Desktop, web and app licences are needed for commercial use. **Legally usable fallback:** TeX Gyre Heros (GUST Font License, free to use and redistribute), self-hosted as WOFF2 in `site/fonts/` with its licence notice. The CSS stack is `"Helvetica Neue", Helvetica, "Heros", Arial, sans-serif`. Apple devices use the system Helvetica Neue; others use Heros.

Composition rules: flush-left, ragged-right; never centred body text; no all-caps headlines; one weight change per hierarchy step; hairline rules (1 px) instead of boxes and cards.

### 4. Color

| Token | Hex | Use |
|---|---|---|
| Paper | `#F3EFE6` | Page background |
| Ink | `#141414` | Text, wordmark, rules |
| Ink 2 | `#4A4946` | Secondary text (≥ 7:1 on Paper) |
| Porcelain | `#E8E2D3` | Exterior color (standard) |
| Sage | `#A7B596` | Exterior color |
| Bluefog | `#7F9AAE` | Exterior color |
| Graphite | `#4B4E51` | Exterior color, charts |
| Terracotta | `#DD5A2B` | Exterior color; accent fill only |
| Terracotta text | `#B5401B` | Accent text (≥ 4.5:1 on Paper) |

Exterior colors are paint references from board 05, to be matched to OEM paint standards by spectrophotometer. Never use Terracotta for body text.

### 5. Materials and finishes

- **Interior textiles:** Light Gray (standard), Charcoal, Sand (woven, washable, removable covers), and All-Weather (cleanable vinyl). All are no-cost choices.
- **Molded surfaces:** grained, through-colored polypropylene; no piano-black gloss; no chrome.
- **Exterior trim:** unpainted textured black on bumpers and lower cladding for low repair cost.
- **Seat label:** a small woven textile tag (board 03) is the only interior brand identification.

### 6. Vehicle identification: what goes on the car

| Category | Requirement | Simple Car treatment |
|---|---|---|
| Legally required | VIN plate (49 CFR 565), certification label (Part 567), tire and loading placard (FMVSS 110), airbag warnings (FMVSS 208), EPA fuel economy and range label (removable) | Present, as required, in standard locations |
| Corporate identification | Manufacturer name on certification label and in documentation | Present on labels only |
| Consumer-facing badging | Model name, logos, "EV" badges | **None on the exterior.** The tailgate lettering on board 01 is retired, and the tailgate is plain. |

The owner can add their own marks; the brand supplies none. Studio and service signage carries the wordmark at human scale (board 01 blade sign).

### 7. Photography and advertising

- Natural light, real streets, eye-level camera. People are owners doing ordinary things (board 07: Commute, Explore, Create, Live).
- No speed blur, no dramatic low angles, no luxury props, no stock-photo smiles.
- One-word captions in white bold on the image, lower left.
- Every factual claim (price, range, safety, cost of ownership) must be substantiated before publication, as the FTC Act requires. Range claims follow EPA label rules. Concept imagery must be labelled as concept.

### 8. Retail, service and packaging

- Studios: plain storefronts, a blade sign with the wordmark, and a single vehicle on display.
- Service: "Simple Car Service" on partner signage, in the wordmark style, with partner identity retained.
- Print: A4/Letter grid of 12 columns, 15 mm margins, wordmark at top left, hairline rules.
- Packaging (parts, accessories): unbleached kraft, one-color ink print, part number in large type, no lifestyle imagery.

### 9. Digital design system

The site implements the system in `site/css/site.css`: tokens, a type scale, a 1,200 px measure, a 16–40 px gutter, hairline tables, segmented controls, accessible swatches, and evidence chips that always carry a text label (color is never the only signal). Focus rings are 3 px `#1F4E9E`. All motion is disabled under `prefers-reduced-motion`.

### 10. Name risk

"Simple Car" is descriptive and therefore weak as a mark. Trademark aggregators list a live **SIMPLECAR** registration (Reg. 6577927, Class 39, transport services) and other "Simple Car"-formative marks in automotive services (source S42). These were not verified in USPTO TSDR. Domain availability was not checked; querying registrars could signal interest and was out of scope without authorisation. **Required next step:** a professional clearance search covering US Classes 12, 35, 37 and 39, the EUIPO and WIPO Madrid systems, and common-law use.

---

## Market research and competitive analysis

*Desk research as of 2026-12-02. Sources are listed in the [source registry](11-source-registry.html). No primary customer research has been conducted, and no survey responses exist.*

### 1. US context

- **Affordability collapse.** The average new-vehicle transaction price reached a record $51,109 in October 2026; EVs averaged $56,220 (S10). Vehicles under $30,000 were about 15% of 2025 sales, against 40% in 2019, and only 0.2% sold for $20,000 or less (S22). After the Nissan Versa's discontinuation, no new car with a sub-$20,000 base price remains. The cheapest now start around $22,000–23,000 (S21).
- **Financing strain.** The average new-car APR was 7.0% in Q3 2026, the average payment a record $787 a month, and the average term 70.5 months (S23).
- **Ownership cost.** AAA puts the average new vehicle at $12,863 a year. A small sedan costs about $0.62 per mile (S24). Full-coverage insurance averages $2,697 a year (S25).
- **EV demand.** EV share fell to about 5.8% in Q2 2026 and recovered to about 6.5% in Q3. That is down about 39% from the record Q3 2025, which came before the federal credit ended (S11). The CAFE reset (S30) removes regulatory pressure on incumbents to sell EVs.
- **Charging access.** NREL estimates at least a quarter of the population will not have reliable home charging. Renters and multifamily residents are most affected (S40). Unfortunately, they are also a core "metro" audience.
- **Vehicle availability.** 92% of households have a vehicle (S41). The opportunity is replacement and additional vehicles, not first-time mobility.

### 2. Market sizing (TAM → SAM → SOM)

The sizing does not treat the urban population as a buying market. It starts from observed new-vehicle purchases.

| Step | Formula | Base value |
|---|---|---|
| TAM (consumer) | 16.2M new sales × 15% under $30k | 2,430,000 units/yr |
| SAM (consumer) | TAM × 80% metro × 20% accept a tall microvan × 35% able and willing to own a BEV | ≈ 136,000 |
| SAM (fleet) | 50,000 historic compact-van demand × 40% suited to short-range urban BEV | 20,000 |
| SAM total | | 156,080 |
| SOM | SAM × 12% attainable share for an unknown entrant | **18,730 units/yr** |

Every filter after the TAM is a hypothesis (see the assumption ledger), and the 12% share is aggressive for a new brand. The workshop lets each filter be changed live, and the change flows into the financial model. Slate's reported 180,000 reservations (S19) show interest in cheap EVs but are not orders, and they were taken against a lower, pre-credit-expiry price story.

### 3. Customer archetypes (hypotheses)

1. **Second-car metro household:** owns a driveway or garage, makes short trips, and wants the cheapest reliable new car with space.
2. **Small trades and food businesses:** lost their compact van when the segment exited (S39).
3. **Urban fleets:** municipal, campus, utility and delivery fleets running depot-charged routes under 80 miles a day.
4. **Practical first-time buyer:** priced out of new cars, comparing against a 3-year-old used compact.
5. **Older driver:** wants a high seating position, wide openings and simple controls.

### 4. Proposed validation study

- **Sample:** n ≥ 2,000 recent or intending new-vehicle buyers across 12 metros (quota on housing type and charging access), plus 40 fleet-manager interviews.
- **Instruments:** Gabor-Granger price ladder; choice-based conjoint (price, range, body, brand familiarity, unbranded vs branded, service access); a static clinic with a full-size property model; a fleet total-cost workshop.
- **Hypotheses to falsify:** (H1) at least 30% purchase intent at the model's required price; (H2) "unbranded" is neutral or positive; (H3) trust in an unknown maker is not the deciding barrier when warranty and service are partner-backed; (H4) a tall microvan body is acceptable to at least 20% of the target market.
- **Cost:** about $0.6–1.0M (estimate). **Decision:** feeds Gate 0.

### 5. Consumer attitudes to Chinese-origin vehicles

Results depend on question wording. Cox Automotive (n = 802) found 38% extremely or very likely to cross-shop Chinese brands and 39% who would not. Willingness rose to 76% if a US automaker was the partner (S12). AutoPacific reports that 51–52% would "consider" one (S13). Gen Z is markedly more open. For Simple Car this matters twice: as a sourcing risk, and as evidence that **partner backing changes trust**, which supports structure C.

### 6. Competitive benchmarks

| Vehicle | Maker | L × W × H (mm) | kWh | Range | Price | US status | Takeaway | Sources |
|---|---|---|---|---|---|---|---|---|
| Wuling Zhiguang EV | SAIC-GM-Wuling (CN) | 3685 × 1530 × 1750 | 17.6 | 201 km CLTC | RMB 47,800–50,800 at launch (≈ $6.6–7.0k) | Not sold; blocked in practice by 100% Section 301 duty, BIS connected-vehicle rule and FMVSS | Closest architectural reference. Narrower than the Simple Car target by 172–248 mm, so 'adaptation' approaches a new body. | S14 |
| VALA Kcar | VALA with Wuling (CN) | 3685 × 1530 × 1980 | 30.6 | 305 km CLTC | RMB 99,800 standard; 139,600 equipped | Not sold | Lifestyle conversion of the Zhiguang EV doubles its price; 90 deliveries in Q3 2026 show how niche the camper use case is. | S15 |
| Kia Ray EV | Kia (KR) | 3595 × 1595 × 1710 | 35.2 | 205 km combined (KR) | From KRW 28.07m (≈ $20k) | Not sold; Korea-market crash/regulatory basis | Best proof that a tall, sliding-door micro-EV with an LFP pack can be built by a mainstream OEM at about $20k in its home market. | S16 |
| Honda N-VAN e: | Honda (JP) | 3395 × 1475 × 1960 | 29.6 | 245 km WLTC | JPY 2.70–2.92m incl. tax (≈ $17–19k) | Not sold; kei class does not exist in US law | Kei dimensions are 300–600 mm shorter than the target. Japan's price point relies on kei tax, insurance and safety rules. | S17 |
| Changan Ruixing EV (50 kWh) | Changan Kaicene (CN) | — | 50 | n/a | From RMB 76,900 | Not sold | Commercial microvan pricing in China; a utility rather than consumer benchmark. | S18 |
| Slate Truck | Slate Auto (US) | — | ≈53 (reported at 2025 reveal; not re-verified) | ≈150 mi (reported; not re-verified) | $24,950 base (June 2026) | Deliveries planned Q4 2026; Warsaw, Indiana | The most relevant US start-up comparison. It reaches its price by selling a deliberately unfinished base vehicle; it claims break-even only at ~80,000 units a year. | S19, S44 |
| 2027 Chevrolet Bolt LT | General Motors (US) | — | ≈65 LFP (reported; not re-verified) | ≈255 mi (reported; not re-verified) | $28,995 incl. destination | On sale | Sets the realistic price ceiling: a known brand, twice the range, near the model's required price for Simple Car. | S20 |
| 2026 Hyundai Venue | Hyundai (KR) | — | gasoline | n/a | ≈ $22,150–22,650 incl. destination | On sale; among the cheapest new vehicles after the Versa's exit | The cheapest new vehicles in the US now start above $22,000; no sub-$20,000 new car remains. | S21 |


**Adjacent but excluded from direct comparison:** minivans (Toyota Sienna, Kia Carnival, Chrysler Pacifica) and full-size or electric cargo vans (Ford E-Transit and similar, about $43,000+). They solve different problems at much higher prices.

### 7. Underserved segments

- **Compact cargo and utility vans** for small business and fleets, empty since 2023.
- **New vehicles under $25,000**: 4.7% of 2025 sales (S22).
- **Simple, durable, repairable** vehicles with physical controls and no subscriptions. This is a positioning gap, not a measured segment.

### 8. Likely competitive responses

- Incumbents already price a known-brand EV (Bolt LT, $28,995) at roughly Simple Car's required price (S20).
- Slate competes on price by selling an unfinished base vehicle. Simple Car's "complete vehicle" stance costs more by design.
- If a small-vehicle class ever opens (Scenario B), Japanese and Korean OEMs with proven kei and micro-EVs (Honda N-VAN e:, Kia Ray EV) are better placed than a start-up.

### 9. International microvan markets (context)

China's microvan and mini-EV market is very large and cheap. SAIC-GM-Wuling built about 789,000 vehicles in January–July 2026 (S43). It is shaped by local safety rules, pricing and policy that do not transfer to the US. Japan's kei segment is protected by tax, insurance and dimensional rules specific to Japan. Neither market's prices are a valid US benchmark without adjusting for regulation and tariffs.

---

## Regulatory feasibility report

*As of 2026-12-02. This is a research summary for planning, **not legal advice**. Every conclusion needs review by qualified regulatory, trade and trademark counsel.*

### Scenario A: existing US law

#### A1. Vehicle classification

The Van would be self-certified as a **passenger car** or **multipurpose passenger vehicle** to every applicable FMVSS (49 CFR 571), with the certification label under Part 567. For fuel-economy purposes, flat-floor vehicles with removable rear seats can meet light-truck criteria. The September 2026 CAFE reset introduces new classification criteria from MY2030 and ends credit trading from MY2028 (S30). Counsel must confirm the classification.

#### A2. Low-speed vehicle route: not viable

FMVSS 500 low-speed vehicles are limited to a top speed of 20–25 mph and a GVWR **below 3,000 lb** (S28). GVWR must cover curb mass, 150 lb per seat and rated cargo. The estimated curb mass of 1,187 kg (SR) or 1,287 kg (LR) gives a minimum GVWR of about 3,367 lb or 3,587 lb. Even ignoring speed, the four-seat Van cannot be an LSV. Some states let LSVs use roads posted up to 35 mph, and a few have "medium-speed" categories. Neither changes the federal GVWR ceiling.

#### A3. Key FMVSS and federal obligations

| Area | Requirement | Note |
|---|---|---|
| Crashworthiness | FMVSS 201, 202a, 206, 207, 208, 209, 210, 212/219, 214 (incl. pole), 216a, 225, 226, 301/305a | Tall, narrow body plus EV mass is the central engineering risk |
| Crash avoidance | FMVSS 101–111, 114, 126 (ESC), 135, 138, 141 | Standard content |
| AEB | FMVSS 127 compliance 1 Sep 2029 (small-volume makers 1 Sep 2030) (S31) | DOT announced a plan to revise it in March 2026; litigation in abeyance (S32) |
| Exemptions | Part 555: ≤ 2,500 vehicles per 12 months (S33) | Not a volume pathway |
| Identification | Parts 565 (VIN), 566 (manufacturer identification), 567 (certification) | |
| Defects and recalls | Parts 573, 577, 579 (early warning reporting) | Reporting systems needed before SOP |
| Emissions and labeling | EPA certificate and fuel economy/range label; CARB where applicable | BEV range tested per SAE J1634 |
| Battery | UN 38.3; 49 CFR 173.185 (Class 9 transport); FMVSS 305a | |

#### A4. Trade (status volatile)

- **Section 232:** 25% on imported passenger vehicles and light trucks (from 3 April 2025) and listed parts (from 3 May 2025). Caps of 15% for the EU, Japan and Korea under trade arrangements. USMCA-qualifying vehicles pay on non-US content only; USMCA-qualifying parts are not yet subject (S03, S04).
- **Section 301 (China):** 100% on Chinese EVs; 25% on Li-ion EV batteries (2024) and non-EV Li-ion batteries (1 January 2026) (S05). An additional 12.5% Section 301 "forced labor" duty applies from 24 July 2026 (S02, S06).
- **IEEPA:** the Supreme Court held on 20 February 2026 that IEEPA does not authorise tariffs. Refunds were remanded to the CIT (S01). The Section 122 replacement tariff expired on 24 July 2026 and was largely replaced by Section 301 actions, which are under legal challenge (S02).
- **Mexico** raised its tariff on Chinese light vehicles to 50% from 1 January 2026 (S35). This closes the "build in Mexico from Chinese kits" route for the Mexican market and signals regional alignment.

The model treats tariffs as **scenarios** (relief / current / escalation), not forecasts.

#### A5. Connected-vehicle rule (Commerce/BIS)

The final rule (published January 2025) prohibits **VCS and ADS software** designed, developed, manufactured or supplied by persons linked to China or Russia, from **model year 2027**, and VCS hardware from **MY2030** (or 1 January 2029 for units without a model year). It also prohibits manufacturers owned or controlled by, or subject to the jurisdiction of, China or Russia from selling connected vehicles in the US, **even if the vehicles are assembled here**. Declarations of conformity are due at least 60 days before the first import or sale of each model year (S07, S08). Bluetooth, Wi-Fi, cellular and satellite functions fall within VCS. **Domestic assembly, foreign partnerships and reduced connectivity do not, on their own, take a vehicle out of scope.**

#### A6. State law

- **Direct sales:** about 14–28 states prohibit or restrict manufacturer direct sales, depending on how restrictions are counted, with carve-outs that differ by state (S36).
- **Registration, insurance and lemon laws:** standard obligations apply in each state of sale.
- **Warranty:** Magnuson-Moss Warranty Act disclosure rules; state emissions-warranty rules where applicable.

#### A7. Consumer protection and advertising

FTC Act §5 requires substantiation of objective claims before publication (price, range, savings, safety). EPA rules govern fuel-economy and range advertising. State unfair and deceptive practices statutes apply. "Concept" imagery must be labelled as concept.

### Scenario B: a hypothetical metropolitan vehicle class

> **Hypothetical.** No such class exists in federal or state law. In December 2025 the President said he had authorised DOT to approve production of "tiny cars" (kei-style). A secondary review of the Federal Register found **no** NHTSA kei or small-vehicle rulemaking as of 7 November 2026 (S29).

#### B1. Proposed framework (for policy discussion only)

| Element | Proposal |
|---|---|
| Definition | 4 wheels, ≤ 4 seats, ≤ 4,000 mm long, ≤ 1,800 mm wide, GVWR ≤ 4,000 lb, governed top speed 55 mph |
| Road access | Roads posted ≤ 55 mph; excluded from limited-access highways |
| Occupant protection | FMVSS 208 frontal at a reduced speed; 214 side and pole retained; 216a at a mass-scaled factor; ESC, AEB and airbags mandatory |
| Lighting and visibility | Full FMVSS 108 and 111 |
| Geography | State opt-in; possible metro-area registration |
| Enforcement | Speed governor tamper rules; registration class visible to police; insurance class |
| Evaluation | Independent crash and field data review after five years, with a sunset clause |

#### B2. Public-policy implications

- **For:** lower purchase and running cost, lower emissions, less road wear, better use of parking.
- **Against:** a lower safety tier in mixed traffic with heavy SUVs and pickups, which may fall disproportionately on lower-income households; a patchwork of state road-access rules; enforcement burden; reduced resale outside participating states.
- **Path:** NHTSA rulemaking (ANPRM, NPRM, final rule, typically years), plus state legislation in each market. The model assumes eight quarters of delay, which is optimistic.

#### B3. Modelled effect

Applied in the model as −$1,600 BOM, 30/44 kWh packs, 30% lower certification cost, eight quarters' delay and a 45% smaller addressable market. In the base case the break-even price **rises** under Scenario B. Road-access limits remove more volume than the simplification saves in cost. See the financial model report.

### Questions requiring qualified professional review

1. Passenger car versus MPV versus light-truck classification after the MY2030 CAFE criteria.
2. Whether licensing mechanical IP from a China-linked entity, with a non-Chinese VCS/ADS stack, satisfies the BIS rule, including the "subject to the jurisdiction" test for the selling entity.
3. Landed duty on LFP cells and modules by origin; exposure to refunds and successor tariff actions.
4. USMCA regional value content achievable for each sourcing scenario.
5. FMVSS 214 pole and 216a performance at the mass budget (engineering, not legal).
6. State direct-sales and franchise obligations in the first 12 target metros.
7. Product-liability insurance indications and an adequate warranty and recall reserve for a new entrant.
8. Trademark clearance for SIMPLE CAR (Classes 12, 35, 37, 39) given the existing SIMPLECAR registration (S42).

---

## Manufacturing and corporate strategy

*As of 2026-12-02. All structure parameters are engineering estimates. No manufacturer, licensor or supplier has been contacted, and no partnership is implied.*

### 1. Structures evaluated

| ID | Structure | Summary |
|---|---|---|
| A | Contract manufacturing | Simple Car engineers the vehicle with an engineering-services firm; a contract assembler builds it outside the US and it is imported (15% finished-vehicle duty cap modelled) |
| B | Licensed architecture | License an existing microvan architecture, adapt it for FMVSS, and assemble in a North American brownfield plant |
| C | Joint development | Co-develop with an established automaker that contributes components, purchasing and a plant slot |
| D | North American assembly (base) | Own brownfield assembly in North America with compliant sourcing; engineering bought in and owned |
| E | Fully independent | Greenfield engineering organisation and plant |

### 2. Parameters

| Parameter | A | B | C | D | E |
|---|---|---|---|---|---|
| Name | Contract manufacturing | Licensed architecture | Joint development | North American assembly | Fully independent |
| Development | $420M | $300M | $220M | $380M | $650M |
| Prototypes | $40M | $30M | $25M | $40M | $60M |
| Certification and testing | $55M | $55M | $40M | $55M | $70M |
| Tooling (capitalised) | $170M | $140M | $90M | $170M | $230M |
| Facility and equipment | $0M | $380M | $0M | $400M | $950M |
| Months to SOP | 48 | 42 | 48 | 48 | 60 |
| Assembly conversion $/unit | $3,100 | $2,300 | $2,600 | $2,300 | $2,200 |
| Fixed manufacturing $/yr | $12M | $55M | $15M | $60M | $80M |
| BOM factor | 1.00 | 0.92 | 0.90 | 1.00 | 1.02 |
| Imported content / duty | 45% @ 20% | 55% @ 45% | 30% @ 20% | 35% @ 20% | 30% @ 20% |
| Finished-vehicle duty | 15% | 0% | 0% | 0% | 0% |
| Royalty $/unit | $0 | $450 | $300 | $0 | $0 |
| Capacity units/yr | 30,000 | 60,000 | 40,000 | 60,000 | 100,000 |
| IP | Simple Car owns design IP and tooling | Licensor retains platform IP; Simple Car owns NA adaptations and tooling | Shared; partner usually owns platform | Simple Car owns design, tooling and process | Simple Car owns everything |
| Engineering responsibility | Simple Car, via engineering-services contractor | Shared; FMVSS re-engineering by Simple Car | Partner leads; Simple Car leads design and brand | Simple Car with engineering-services support | Simple Car in-house |


### 3. Results (base case, Scenario A, current tariffs)

| Structure | Dev + proto + cert | Tooling + facility | SOP | Variable mfg cost/unit | Break-even MSRP (SR) | Break-even units/yr | Equity 2027–36 | NPV @15% |
|---|---|---|---|---|---|---|---|---|
| A Contract manufacturing | $515M | $170M | 2031 Q1 | $23,733 | $34,543 | 71,378 | $1.42B | −$796M |
| B Licensed architecture | $385M | $520M | 2030 Q3 | $21,163 | $36,045 | 48,768 | $1.67B | −$986M |
| C Joint development | $285M | $90M | 2031 Q1 | $19,078 | $28,943 | 21,195 | $0.69B | −$414M |
| D North American assembly | $475M | $570M | 2031 Q1 | $19,832 | $35,378 | 40,291 | $1.68B | −$995M |
| E Fully independent | $780M | $1,180M | 2032 Q1 | $19,864 | $40,275 | 54,785 | $2.67B | −$1,493M |


### 4. Comparison of qualitative factors

| Factor | A | B | C | D | E |
|---|---|---|---|---|---|
| Minimum efficient scale | Set by contract assembler's line | ≈ 40–60k | Partner's line | ≈ 40–60k | ≈ 80–150k |
| Capital required | Medium (no plant) | High | **Lowest** | High | Highest |
| Engineering responsibility | Simple Car (outsourced) | Shared | Partner-led | Simple Car | Simple Car |
| IP and tooling ownership | Simple Car | Licensor keeps platform | Shared / partner | Simple Car | Simple Car |
| Supplier access | Weak (no volume history) | Licensor's supply base (often China) | **Strong** | Weak | Weak |
| Tariff exposure | Finished-vehicle duty | High (Chinese parts) | Low–medium | Medium | Medium |
| Technology restrictions | Low | **High (BIS rule)** | Low if non-Chinese partner | Low | Low |
| Quality assurance | Contract-defined | Shared | Partner's IATF system | Build from zero | Build from zero |
| Service obligations | Simple Car | Simple Car | Partner network possible | Simple Car | Simple Car |
| Supply-chain resilience | Low | Low | **High** | Medium | Medium |
| Brand control | High | Medium | **Low** | High | High |

### 5. Wuling / SAIC-GM-Wuling as a hypothetical technical partner

**Relevance:** SGMW (SAIC 50.1%, GM 44%, Guangxi Automobile Group 5.9%) builds the Zhiguang EV (3,685 × 1,530 × 1,750 mm, 17.6 kWh LFP, about RMB 48–51k at launch). It is the closest production analogue to the Van, and the VALA Kcar camper is built on it (S14, S15, S34).

**Obstacles:**

- The target body is 172–248 mm wider and was designed for FMVSS 208/214/216a, which the Zhiguang EV was not. "Adaptation" is effectively a new body-in-white, which is why structure B's development cost stays high.
- A China-built vehicle faces a 100% Section 301 duty plus Section 232 tariffs. Chinese parts into a US or Mexican plant face 232 and 301 duties (modelled at an average of 45% on imported content).
- Under the BIS rule, VCS/ADS software linked to China is prohibited from MY2027 and hardware from MY2030. A seller subject to Chinese jurisdiction cannot sell connected vehicles in the US.
- GM's 44% stake does not make SGMW a US entity for these purposes; counsel would have to assess any arrangement.

**Conclusion:** a Wuling partnership could at most supply mechanical IP and know-how. It would not make the aspirational price reachable, and it adds regulatory and reputational risk. Geely, Chery and Changan face the same constraints. A Japanese or Korean partner (structure C) avoids the BIS problem, but such a partner has little reason to share kei or micro-EV technology with a competitor.

### 6. Preliminary bill of materials and supplier-category map

| Category | $/vehicle | Share | Supplier category | BIS scope |
|---|---|---|---|---|
| Body-in-white (stamped steel, HSS/UHSS, joining) | $1,450 | 13% | Stamping / body suppliers or in-house press shop | — |
| Closures incl. two sliding doors, tailgate, mechanisms | $650 | 6% | Closure systems and latch suppliers | — |
| Paint and corrosion materials | $250 | 2% | Coatings suppliers | — |
| Glazing | $320 | 3% | Automotive glass | — |
| Exterior trim and LED lighting | $600 | 5% | Lighting and trim suppliers | — |
| Seats (4, folding), trim, IP, headliner, flooring | $1,500 | 13% | Seating and interior system suppliers | — |
| Restraints: airbags, belts, crash sensing | $480 | 4% | Occupant safety suppliers | — |
| Suspension, EPS steering, brakes, wheels, tires | $1,450 | 13% | Chassis, brake and tire suppliers | — |
| E-drive: ~70 kW motor, inverter, reducer | $1,250 | 11% | E-axle suppliers | — |
| On-board charger, NACS inlet, DC-DC converter | $650 | 6% | Power electronics suppliers | — |
| Heat pump HVAC and battery thermal management | $750 | 7% | Thermal systems suppliers | — |
| Harness, 12 V battery, body and gateway controllers | $800 | 7% | Wiring and electronics suppliers | yes |
| Cluster, 8-in display with phone projection, controls | $400 | 3% | Display and HMI suppliers | yes |
| AEB/ADAS camera, radar and ECU (FMVSS 127) | $450 | 4% | ADAS suppliers | yes |
| Telematics unit for safety recalls and OTA | $120 | 1% | Telematics suppliers (non-China/Russia; BIS rule) | yes |
| Fasteners, NVH, fluids, labels, misc. | $400 | 3% | Various | — |
| **Total non-battery** | **$11,520** | 100% |  |  |


**Battery:** $4,515 per vehicle at the 40% Long Range mix and $105/kWh landed (non-China LFP). BNEF's 2025 survey found LFP packs at $81/kWh globally, with North American prices about 44% above China's (S09).

**Classification of cost evidence:** no supplier quotations exist. Public benchmarks (BNEF battery prices, reported plant investments) are labelled as source estimates; every BOM line is an engineering estimate.

### 7. Recommended path if work continues

Only **structure C** reaches a break-even volume (21,195/yr) near the market estimate. It also needs the least equity ($0.69B). It depends entirely on a partner that does not exist and would dilute brand control.

- **E** is dominated on every measure.
- **B** gives no meaningful advantage over D (similar equity and NPV, a higher required price) and adds BIS, tariff and reputational risk.
- **A** needs less equity than D and has a similar required price. It relies on scarce contract-assembly capacity, pays a finished-vehicle duty, and its 30,000-unit capacity caps the upside.
- **D** is the reference case because it assumes no partner.

---

## Financial model: methodology and results

*As of 2026-12-02. Engine: `site/js/model.js`. Workbook: `site/downloads/simple-car-financial-model.xlsx` (every calculated cell is a formula; inputs are blue on yellow). Inputs: `site/data/model-inputs.json`.*

### 1. Design principles

- The aspirational price is **not** an input. The model calculates the price required to break even and the price required for a target margin, then explains the gap.
- Each input is classified (verified, corporate, source-estimate, engineering, creative, hypothetical, unresolved) and carries its sources. See the [assumption ledger](10-risk-register.html#assumption-ledger).
- There is no arbitrary growth. Volume ramps 40% → 75% → 100% of a steady state derived from market sizing and capped by plant capacity. It does not grow after that.
- Terminal value is **off** by default. A perpetuity of losses is not meaningful. IRR is reported only when the cash flows change sign.

### 2. Structure and timing

- Horizon: 40 quarters, 2027 Q1 to 2036 Q4, with an annual roll-up.
- SOP quarter = round(structure months to SOP ÷ 3) + case delay + regulatory-scenario delay + sensitivity delay.
- Development, prototypes and certification (× (1 + overrun)) plus the cost of any regulatory delay are expensed evenly from 2027 Q1 to SOP.
- Tooling is spent over the six quarters before SOP and depreciated over 20 quarters. Facility and equipment are spent over eight quarters and depreciated over 40.

### 3. Key formulas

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

### 4. Base-case results (structure D, Scenario A, current tariffs, direct)

- Blended MSRP $29,595 (SR modeled at $27,995). Variable manufacturing cost $19,832; all-in variable cost $22,141.
- Fixed costs at steady state are $248M a year. The steady-state EBIT margin is -23.9%.
- Required SR MSRP: **$35,378**. For a 6% EBIT margin: $37,830. Variable-cost floor: $21,582.
- Break-even volume at the modeled price: 40,291 units/yr, against SOM 18,730.
- Equity 2027–2036: **$1.68B**. NPV @15%: −$995M. Founders' stake after illustrative rounds: 1.9%.

| Year | Units | Revenue | Gross profit | EBIT | Free cash flow | Equity raised |
|---|---|---|---|---|---|---|
| 2027 | 0 | $0M | $0M | −$143M | −$143M | $218M |
| 2028 | 0 | $0M | $0M | −$143M | −$143M | $143M |
| 2029 | 0 | $0M | $0M | −$143M | −$399M | $399M |
| 2030 | 0 | $0M | $0M | −$183M | −$496M | $496M |
| 2031 | 7,492 | $220M | −$71M | −$202M | −$127M | $127M |
| 2032 | 14,047 | $413M | −$15M | −$161M | −$83M | $83M |
| 2033 | 18,730 | $553M | $25M | −$132M | −$52M | $52M |
| 2034 | 18,730 | $555M | $26M | −$131M | −$54M | $54M |
| 2035 | 18,730 | $558M | $27M | −$131M | −$56M | $56M |
| 2036 | 18,730 | $560M | $62M | −$96M | −$56M | $56M |


### 5. Cases and scenarios

Downside: volume ×0.6, price ×0.97, battery ×1.2, BOM ×1.08, warranty 4.5%, +40% engineering overrun, +4 quarters delay, tariff escalation. Upside: volume ×1.3, battery ×0.85, BOM ×0.96, warranty 2.5%, tariff relief. These multipliers are scenario definitions, not forecasts.

| Case | Regulatory | Structure | Steady units/yr | Break-even MSRP | Equity | NPV | First EBIT+ year |
|---|---|---|---|---|---|---|---|
| downside | A | C | 11,238 | $38,219 | $1.26B | −$642M | none |
| downside | A | D | 11,238 | $48,821 | $2.28B | −$1,193M | none |
| downside | B | C | 6,181 | $46,607 | $1.17B | −$559M | none |
| downside | B | D | 6,181 | $64,796 | $2.06B | −$969M | none |
| base | A | C | 18,730 | $28,943 | $0.69B | −$414M | 2036 |
| base | A | D | 18,730 | $35,378 | $1.68B | −$995M | none |
| base | B | C | 10,301 | $33,220 | $0.90B | −$458M | none |
| base | B | D | 10,301 | $44,078 | $1.76B | −$880M | none |
| upside | A | C | 24,348 | $25,267 | $0.63B | −$269M | 2032 |
| upside | A | D | 24,348 | $30,242 | $1.38B | −$847M | none |
| upside | B | C | 13,392 | $28,235 | $0.78B | −$411M | none |
| upside | B | D | 13,392 | $36,568 | $1.61B | −$833M | none |


The most favourable combination tested is structure C, upside case, Scenario A, tariff relief, terminal value included. Its NPV is still −$137M, its IRR 7.6%, its required MSRP $25,267, and it needs $0.63B of equity.

### 6. Sensitivity (one at a time, base case)

Total equity required:

| Driver (one at a time, base case D) | Adverse | Favourable |
|---|---|---|
| Retail price ±10% | $1.94B | $1.42B |
| Non-battery BOM ±15% | $1.86B | $1.50B |
| Sales volume ±25% | $1.84B | $1.53B |
| Engineering overrun +50% vs none | $1.92B | $1.68B |
| Battery $/kWh ±25% | $1.79B | $1.57B |
| Tariffs: escalation vs relief | $1.80B | $1.63B |
| Warranty 5% vs 2% of revenue | $1.72B | $1.66B |
| Regulatory delay +4 quarters vs none | $1.69B | $1.68B |


Required MSRP:

| Driver | Adverse | Favourable |
|---|---|---|
| Sales volume ±25% | $39,999 | $32,605 |
| Non-battery BOM ±15% | $37,341 | $33,415 |
| Battery $/kWh ±25% | $36,578 | $34,178 |
| Tariffs: escalation vs relief | $36,604 | $34,800 |
| Warranty 5% vs 2% of revenue | $36,161 | $34,999 |
| Retail price ±10% | $35,378 | $35,378 |
| Engineering overrun +50% vs none | $35,378 | $35,378 |
| Regulatory delay +4 quarters vs none | $35,378 | $35,378 |


Price, BOM and volume dominate. No single favourable movement closes the gap to the aspiration.

### 7. Consumer total cost of ownership (5 years, 10,000 mi/yr)

| Vehicle | Price | Monthly payment | Depreciation | Interest | Energy | Insurance | Maintenance | Charger | 5-yr total | $/mile |
|---|---|---|---|---|---|---|---|---|---|---|
| Simple Car Van SR at modeled MSRP | $27,995 | $540 | $21,876 | $5,124 | $3,500 | $12,811 | $2,250 | $1,400 | $46,962 | $0.94 |
| Simple Car Van SR at break-even MSRP | $35,378 | $679 | $27,487 | $6,449 | $3,500 | $12,811 | $2,250 | $1,400 | $53,898 | $1.08 |
| Simple Car Van at aspirational $18,995 | $18,995 | $370 | $15,036 | $3,510 | $3,500 | $12,811 | $2,250 | $1,400 | $38,507 | $0.77 |
| 2027 Chevrolet Bolt LT | $28,995 | $558 | $20,896 | $5,304 | $3,912 | $14,159 | $2,250 | $1,400 | $47,922 | $0.96 |
| 2026 Hyundai Venue (gasoline) | $22,650 | $439 | $14,416 | $4,165 | $6,306 | $12,811 | $4,250 | $0 | $41,949 | $0.84 |
| Used compact sedan, ~3 years old (gasoline) | $21,000 | $443 | $14,040 | $6,020 | $5,924 | $12,136 | $5,000 | $0 | $43,121 | $0.86 |


At its required price, the Van costs more to own than a gasoline Hyundai Venue or a used compact. At the modeled price it roughly matches the better-known Chevrolet Bolt, which has about twice the range. Only at the aspirational price is its ownership cost compelling. Under existing law, that price is below the variable-cost floor in every combination tested.

### 8. Validation

- `node --test tests/` runs unit tests on accounting identities, market arithmetic, TCO and monotonic responses.
- `python3 tools/verify_workbook.py` builds the workbook for 11 scenarios, recalculates each in LibreOffice and compares 13 metrics, annual revenue, EBIT, equity and TCO totals with the JavaScript engine within a relative tolerance of 1e‑6.
- Workbook "Checks" sheet: the balance sheet balances in every quarter, cash ≥ minimum, units ≤ capacity, cumulative FCF + equity = cash, and annual totals = quarterly totals.

### 9. Limitations

No inflation indexing; no debt, grants, customer deposits or government loans; equity is raised just in time, which understates dilution timing risk. Pre-money valuations are placeholders. Parts revenue is excluded from the required-price calculation (conservative). Steady state uses one representative year. Every cost is an estimate.

---

## Retail, distribution and ownership

*As of 2026-12-02. The intended policies below are design commitments. Their economics are included in the financial model, and none has been validated with partners.*

### 1. Channel options

| Model | How it works | Pros | Cons | Modelled as |
|---|---|---|---|---|
| Direct (online + studios) | Fixed national price; small urban studios; home delivery | Price transparency; no dealer margin; brand control | Prohibited or restricted in about 14–28 states (S36); Simple Car carries inventory and delivery cost | $1,100 per retail unit + $850 outbound |
| Dealer partners | Franchised or multi-brand dealers sell at a published price | Legal in every state; existing service bays | About 6% margin; add-on pressure conflicts with "no hidden fees" | 6% of MSRP + $250 support + $850 outbound |
| Independent service network | Certified independent shops with published labour times and parts prices | Wide coverage at low fixed cost; supports repairability | Training and quality assurance burden | $18M/yr service network fixed cost |
| Fleet | Direct contracts with municipal, utility, campus and small-business fleets | Volume certainty; depot charging | Lower price (8% discount modelled); demanding uptime | ≈ 13% of volume (from the SAM split) |

**Recommended:** a hybrid model. Sell direct where legal, use dealer or service partners elsewhere, run independent service everywhere, and have a fleet desk from launch. Switching the model's channel from direct to dealer raises the required price by about $1,200 in the base case.

### 2. Customer journey commitments

| Stage | Commitment |
|---|---|
| Discovery | One public price including destination; no negotiation; no market adjustments |
| Configuration | Color, interior and battery only; no packages; no mandatory accessories |
| Purchase | Plain-language contract; optional financing disclosed as APR and total cost |
| Delivery | Home or studio handover; 30-minute walkthrough |
| Charging | NACS port; home-charger installation referral; honest range including a highway figure |
| Servicing | Published labour times; parts and manuals sold to independents and owners |
| Warranty | Plain-language bumper-to-bumper and battery warranty, with terms set after validation; claims tracked publicly |
| Replacement parts | 10-year availability target; public price list |
| Resale | Battery health certificate on request; no feature lock-outs on transfer |

### 3. Economics of parts, service and support

- Parts revenue: $140 per vehicle in operation per year at a 30% margin (estimate). At about 96,000 cumulative units by 2036 (base case), parts are a small profit contribution and do not change the verdict.
- Service network and parts depots: $18M a year fixed from SOP. Customer support and software operations are within G&A ($6M a year for software, security and OTA).
- Warranty and recall reserve: 3.5% of vehicle revenue (base), paid over 12 quarters. A new entrant should hold the reserve in a restricted account to support customer trust (risk R06).

### 4. What "no artificial trim hierarchy" costs

Offering one fully equipped vehicle removes the incumbent trick of a low advertised base price. The model's price already includes the content (heat pump, AEB, six airbags, phone projection, physical controls). This is a positioning choice that raises the entry price compared with Slate's stripped base truck, which starts at $24,950 before options (S19).

---

## Product development roadmap

*As of 2026-12-02. Indicative for structure D, base case (SOP 2031 Q1). Standards (APQP, PPAP, DFMEA, PFMEA, IATF 16949, ISO 26262, ISO/SAE 21434) are applied conceptually as planning references. No certification has been obtained and no engineering validation has been performed.*

### Principles

- Each gate has measurable acceptance criteria and a stop condition. Capital is committed one gate at a time.
- Tooling and plant capital (Gate 4) are released only against signed demand.
- Derivatives (Compact, Pickup, Wagon) are not on the timeline. Each needs its own evidence.

### Stage gates

#### G0 · Concept and feasibility (2027 Q1–Q2; < $3m)

**Activities:** Customer validation study (see Market); Trademark clearance; Regulatory counsel opinion on Scenario A path and BIS rule; Partner discussions under NDA (no commitments).

**Acceptance criteria:** ≥ 30% of qualified metro respondents state purchase intent at the model's required MSRP in a price-ladder test (n ≥ 2,000); Written fleet letters of intent for ≥ 3,000 units/yr (non-binding); Counsel confirms no BIS or tariff barrier for the proposed sourcing.

**Stop / go:** Required MSRP above validated willingness-to-pay by > 10%, or no partner willing to discuss structure C.

#### G1 · Requirements definition (2027 Q3–Q4; $10–20m)

**Activities:** Product requirements document frozen; Architecture selection; Target cost tear-down vs Kia Ray EV / Zhiguang EV; Preliminary DFMEA.

**Acceptance criteria:** Target cost within 5% of the cost needed for the validated price; CAE shows a feasible path to FMVSS 208/214/216a with mass ≤ budget.

**Standards applied conceptually:** DFMEA (AIAG-VDA); ISO 26262 item definition and HARA; ISO/SAE 21434 TARA.

**Stop / go:** Target cost gap > 10% with no credible reduction plan.

#### G2 · Architecture and design development (2028; $80–150m)

**Activities:** Design freeze (exterior, interior); Supplier sourcing RFQs; Battery supply agreement (non-China cells or compliant); Plant or partner slot decision.

**Acceptance criteria:** Binding quotes cover ≥ 80% of BOM value within target; Funding secured through G4.

**Standards applied conceptually:** APQP phase 1–2; IATF 16949 supplier selection criteria.

**Stop / go:** Quoted BOM > target by > 7%, or funding not secured.

#### G3 · Engineering validation prototypes (EVT) (2029; $120–200m)

**Activities:** EVT builds (~40 vehicles); Development crash tests; Thermal and range validation.

**Acceptance criteria:** Development crash results meet FMVSS with margin; Consumption ≤ 260 Wh/mi label-equivalent.

**Standards applied conceptually:** ISO 26262 system/hardware/software development; UN 38.3 battery testing; FMVSS 305a.

**Stop / go:** Structural redesign needed that breaks cost or timing.

#### G4 · Design validation (DVT) and tooling release (2029 Q3–2030 Q2; Tooling $170m + facility $400m)

**Activities:** DVT builds on soft tools; Tooling kick-off; Plant build-out; Service network design.

**Acceptance criteria:** All DVT test plans passed; Signed demand ≥ 60% of year-1 volume (fleet + reservations with deposits).

**Standards applied conceptually:** APQP phase 3; PFMEA; Control plans.

**Stop / go:** Signed demand below threshold → do not release tooling.

#### G5 · Production validation (PVT) and certification (2030 Q3–Q4; Included above)

**Activities:** PVT builds on production tools; Compliance testing and self-certification; EPA certificate / labeling; BIS declarations of conformity; Recall and early-warning reporting systems.

**Acceptance criteria:** PPAP approved for 100% of parts; First-pass yield ≥ 90%.

**Standards applied conceptually:** PPAP (all suppliers); FMVSS self-certification (49 CFR 567); 49 CFR 573/579 readiness.

**Stop / go:** Compliance failure without fix inside 2 quarters.

#### G6 · Start of production and service readiness (2031 Q1; Working capital)

**Activities:** SOP and ramp; Parts depots stocked; Service partners trained.

**Acceptance criteria:** Ramp ≥ 40% of steady rate in year 1; Parts availability ≥ 95% next-day in served metros.

**Standards applied conceptually:** IATF 16949 certification of plant (target).

**Stop / go:** —

#### G7 · Post-launch monitoring (2031 onward; Sustaining)

**Activities:** Field quality and warranty analytics; Cybersecurity monitoring; Derivative-model decision reviews.

**Acceptance criteria:** Warranty cost ≤ 3% of revenue; Steady-state EBIT ≥ 0 by year 3.

**Standards applied conceptually:** UN R155/R156 practices (voluntary in US); ISO/SAE 21434 operations.

**Stop / go:** Two consecutive years of negative contribution → wind down with service continuity plan.


### Standards: how they would apply

| Standard | Where it applies | Note |
|---|---|---|
| APQP (AIAG) | Gates 1–5 | Planning, product and process design, validation, launch |
| DFMEA / PFMEA (AIAG-VDA) | Gate 1 onward / Gate 4 onward | Living documents tied to the control plan |
| PPAP | Gate 5 | All suppliers, level 3 by default |
| IATF 16949 | Supplier selection (Gate 2); plant certification target after SOP | Certification requires audited operation |
| ISO 26262 | Item definition and HARA at Gate 1; development through Gate 5 | ASIL targets for steering, braking, AEB and the battery management system |
| ISO/SAE 21434 | TARA at Gate 1; operations after SOP | Supports BIS declarations and recall readiness |
| UN R155/R156 | Voluntary practice in the US | Useful for any export option |

### Product family: contingent, not planned

| Vehicle | Purpose | Contingent on |
|---|---|---|
| Small | Compact personal transportation | Van reaches steady-state EBIT ≥ 0; Shared front structure and e-drive validated by CAE; Separate demand study |
| Pickup | Small, practical utility vehicle | Fleet demand evidenced by signed LOIs; Frame/unibody feasibility study (Van platform not assumed); Competitive response to Slate Truck assessed |
| Wagon | Flexible family transportation | Van customer data shows family use; Third-row or extended-body crash feasibility; Capacity available in Van plant |


Shared parts (e-drive, battery modules, HMI, seats) are plausible. A shared platform is **not assumed**. A pickup bed or a longer wagon changes crash load paths, and that needs its own CAE study.

---

## Risk register and assumption ledger

*As of 2026-12-02. Likelihood (L) and impact (I) are scored 1–5; score = L × I. Sorted by score.*

### Risk register

| ID | Category | Risk | L | I | Score | Evidence | Mitigation | Status |
|---|---|---|---|---|---|---|---|---|
| R01 | Economics | Required price exceeds what buyers will pay for a small, short-range van from an unknown brand | 5 | 5 | 25 | Model: required MSRP $28.9k–$40.3k across structures vs a $14,995–18,995 aspiration; Bolt LT is $28,995 (S20) | Partner-led structure (C); fleet-anchored volume; stop at Gate 1 if validated willingness-to-pay is < required MSRP | Open – likely fatal |
| R02 | Economics | Volume never reaches break-even (40k/yr in base structure D; Slate cites ~80k) | 5 | 5 | 25 | Model break-even volume vs SOM of ~18.7k (S19) | Shared-plant structure, fleet contracts before tooling commitment | Open |
| R11 | Capital | $0.6–2.7 billion of equity required before profitability, if ever | 5 | 5 | 25 | Model total equity by structure | Stage-gated capital; do not fund tooling until Gate 3 criteria met | Open |
| R03 | Regulatory | No federal vehicle class between LSV (≤25 mph, <3,000 lb GVWR) and full FMVSS passenger vehicle | 5 | 4 | 20 | 49 CFR 571.3/571.500 (S28); no kei/small-vehicle rulemaking found (S29) | Plan on Scenario A; treat Scenario B as advocacy, not a plan | Open |
| R05 | Regulatory | BIS connected-vehicle rule excludes Chinese-linked software/hardware and Chinese-linked manufacturers | 5 | 4 | 20 | Software prohibitions from MY2027, hardware from MY2030 (S07, S08) | Non-Chinese VCS/ADS stack from day one; legal review of any licensed architecture | Open |
| R06 | Market | Buyers distrust an unfamiliar car company (service, resale, survival) | 4 | 5 | 20 | Start-up failures; Cox: willingness rises to 76% only with a US-automaker partner (S12) | Partner-backed warranty and service network; transparent parts pricing; escrowed warranty reserve | Open |
| R04 | Trade | Tariff regime shifts (232, 301, successor authorities) change landed cost of parts and batteries | 4 | 4 | 16 | IEEPA tariffs struck down Feb 2026 (S01); new Section 301 duties from July 2026 under challenge (S02) | USMCA-qualifying sourcing; scenario-tested BOM; avoid single-country battery dependency | Open |
| R13 | Competition | Incumbents respond with cheap EVs or kei-style imports if a class opens | 4 | 4 | 16 | Bolt at $28,995 (S20); Kia Ray EV, Honda N-VAN e: exist abroad (S16, S17) | Differentiate on packaging and ownership terms; partner rather than compete | Open |
| R08 | Engineering | Tall, narrow body struggles with side-pole, small-overlap and roof-crush performance at target mass and cost | 3 | 5 | 15 | FMVSS 214, 216a; IIHS ratings expected by buyers | CAE crash studies at Gate 1; budget mass for structure | Open |
| R10 | Retail | State franchise laws block direct sales in roughly 14–28 states | 5 | 3 | 15 | S36 | Hybrid model: direct where legal, independent service partners/dealers elsewhere | Open |
| R07 | Market | 'Unbranded' is not a meaningful purchase driver; buyers choose on price, range and dealer access | 3 | 4 | 12 | No validated research; MUJI Car 1000 was a 1,000-unit limited run (S37) | Test the proposition explicitly in the validation study; do not rely on it for volume | Open |
| R12 | Legal | Descriptive name 'Simple Car' is weak and potentially conflicting (live SIMPLECAR mark, Class 39) | 4 | 3 | 12 | S42 (aggregator; TSDR not inspected) | Professional clearance search in Class 12/35/37/39; keep name provisional | Open |
| R14 | Operations | Warranty and recall costs exceed reserve for a first product | 3 | 4 | 12 | Model sensitivity: warranty 5% vs 2% | Conservative reserve; DFMEA/PFMEA; supplier warranty back-charges | Open |
| R15 | Policy | EV demand weakness after federal credit expiry and CAFE reset | 4 | 3 | 12 | EV share 6.5% in Q3 2026, down ~39% y/y (S11); CAFE reset (S30) | Evaluate a hybrid/ICE variant only if a compliant, affordable powertrain source exists | Open |
| R09 | Engineering | Range on highway shorter than label due to frontal area | 3 | 3 | 9 | Engineering estimate 255 Wh/mi; not tested | Aero development; honest range communication | Open |


### The case for abandoning the project

1. Under existing law, the variable-cost floor for the Standard Range Van is $19,045–33,307 across every structure, case, tariff and channel tested. That is above the aspirational price before any fixed cost. Only the hypothetical metropolitan class lowers it (to $16,868 at best), and no combination there is profitable either.
2. Even the best combination tested (upside case, joint development, terminal value included) has a negative NPV at a 15% discount rate.
3. Break-even needs 21,000–71,000 units a year depending on structure, while a transparent market sizing gives about 18,700, and that already assumes a 12% share for an unknown brand.
4. The legal path that would cut cost (a metropolitan vehicle class) does not exist, and in the model it shrinks the market more than it saves.
5. The low-cost architectures that make the aspiration look plausible are Chinese. Tariffs, the connected-vehicle rule and buyer trust all work against them.
6. Incumbents already sell a better-known EV at $28,995, which is close to the price the Van needs in its best structure.

### Assumption ledger

Every scalar input of the financial model with its classification. Structure, case, tariff, regulatory-scenario and BOM tables are in the [manufacturing report](06-manufacturing-strategy.html) and the workbook.

| Group | ID | Assumption | Value | Unit | Class | Confidence | Sources | Note |
|---|---|---|---|---|---|---|---|---|
| Market | `us_lv_sales` | US new light-vehicle sales (2025) | 16,200,000 | units/yr | source-estimate | high | S38 |  |
| Market | `under30k_share` | Share of new sales under $30,000 (2025) | 15.0% | share | source-estimate | medium | S22 |  |
| Market | `metro_share` | Share of that demand in metropolitan areas | 80.0% | share | engineering | low |  | Verify against Census MSA population and new-vehicle registration data. |
| Market | `body_acceptance` | Buyers who would accept a tall microvan body | 20.0% | share | hypothetical | low |  | Primary validation target of the customer study. |
| Market | `bev_acceptance` | Of those, buyers able and willing to own a BEV | 35.0% | share | hypothetical | low | S11, S40 | EV share was ~6.5% of all sales in Q3 2026; the higher figure assumes home/workplace charging and short duty cycles. |
| Market | `fleet_tam` | Historic US compact cargo-van demand | 50,000 | units/yr | source-estimate | low | S39 | Transit Connect alone sold 34,596 in 2020; segment has had no US product since 2023. |
| Market | `fleet_bev_fit` | Fleet demand suited to a short-range urban BEV | 40.0% | share | hypothetical | low |  |  |
| Market | `entrant_share` | Attainable share of SAM for an unknown entrant at maturity | 12.0% | share | hypothetical | low | S12, S19 | Aggressive for a new brand; Slate's 180k reservations indicate interest in cheap EVs but are not orders. |
| Volume | `ramp_y1` | Production year 1 output vs steady state | 40.0% | share | engineering | medium |  |  |
| Volume | `ramp_y2` | Production year 2 output vs steady state | 75.0% | share | engineering | medium |  |  |
| Price | `msrp_std` | Modeled MSRP, Standard Range (incl. destination) | $27,995 | $ | engineering | low | S20, S21 | Input, not a target. Required prices are calculated separately. |
| Price | `lr_premium` | Long Range price premium | $4,000 | $ | creative | medium |  |  |
| Price | `lr_mix` | Long Range share of production | 40.0% | share | hypothetical | low |  |  |
| Price | `fleet_discount` | Fleet price discount vs MSRP | 8.0% | share | engineering | medium |  |  |
| Price | `aspirational_low` | Aspirational entry price (low) | $14,995 | $ | creative | high |  |  |
| Price | `aspirational_high` | Aspirational entry price (high) | $18,995 | $ | creative | high |  |  |
| Vehicle | `usable_fraction` | Usable share of gross pack energy | 93.0% | share | engineering | medium |  |  |
| Vehicle | `consumption_wh_mi` | Label-equivalent consumption | 255 | Wh/mi | engineering | low |  | Tall body (est. CdA ~0.85 m²) penalises highway use; validate by simulation then test. |
| Unit cost | `battery_cost_kwh` | LFP pack cost, landed, non-China cells | $105 | $/kWh | source-estimate | medium | S09 | BNEF 2025: LFP $81/kWh global, China $84/kWh all chemistries, North America ~44% above China. |
| Unit cost | `logistics_inbound` | Inbound logistics per vehicle | $450 | $/unit | engineering | low |  |  |
| Unit cost | `scrap_rate` | Scrap and rework (share of material) | 1.5% | share | engineering | medium |  |  |
| Unit cost | `warranty_rate` | Warranty reserve (share of vehicle revenue) | 3.0% | share | engineering | medium |  | New entrants typically run above incumbent warranty rates of ~2–3%. |
| Unit cost | `recall_rate` | Recall contingency (share of vehicle revenue) | 0.5% | share | engineering | low |  |  |
| Unit cost | `claims_quarters` | Quarters over which reserve is paid out | 12 | quarters | engineering | medium |  |  |
| Channel | `direct_cost_unit` | Direct sales and delivery cost per retail unit | $1,100 | $/unit | engineering | low |  |  |
| Channel | `outbound_unit` | Outbound freight and pre-delivery per unit | $850 | $/unit | engineering | medium |  |  |
| Channel | `dealer_margin` | Dealer partner margin (share of MSRP) | 6.0% | share | engineering | medium |  |  |
| Channel | `dealer_support_unit` | Manufacturer dealer support per retail unit | $250 | $/unit | engineering | low |  |  |
| Fixed cost | `ga_pre_q` | G&A per quarter before SOP | $6,000,000 | $/qtr | engineering | low |  |  |
| Fixed cost | `ga_post_q` | G&A per quarter after SOP | $11,000,000 | $/qtr | engineering | low |  |  |
| Fixed cost | `sustaining_eng_y` | Sustaining engineering after SOP | $30,000,000 | $/yr | engineering | low |  |  |
| Fixed cost | `marketing_launch` | Launch marketing (4 quarters before SOP) | $40,000,000 | $ | engineering | low |  |  |
| Fixed cost | `marketing_fixed_y` | Ongoing brand marketing | $12,000,000 | $/yr | engineering | low |  |  |
| Fixed cost | `marketing_unit` | Variable marketing per unit | $350 | $/unit | engineering | low |  |  |
| Fixed cost | `software_y` | Software, security and OTA operations | $6,000,000 | $/yr | engineering | low | S07 |  |
| Fixed cost | `insurance_y` | Product liability insurance (fixed) | $4,000,000 | $/yr | engineering | low |  |  |
| Fixed cost | `insurance_unit` | Product liability insurance per unit | $150 | $/unit | engineering | low |  |  |
| Fixed cost | `service_network_y` | Service network, parts depots, support | $18,000,000 | $/yr | engineering | low |  |  |
| Fixed cost | `delay_cost_q` | Cost per quarter of regulatory delay | $9,000,000 | $/qtr | engineering | low |  |  |
| Fixed cost | `parts_rev_vip_y` | Parts revenue per vehicle in operation | $140 | $/vehicle/yr | engineering | low |  |  |
| Fixed cost | `parts_margin` | Parts gross margin | 30.0% | share | engineering | low |  |  |
| Capital | `tooling_life_q` | Tooling depreciation life | 20 | quarters | engineering | medium |  |  |
| Capital | `facility_life_q` | Facility and equipment depreciation life | 40 | quarters | engineering | medium |  |  |
| Capital | `tooling_lead_q` | Tooling spend window before SOP | 6 | quarters | engineering | medium |  |  |
| Capital | `facility_lead_q` | Facility spend window before SOP | 8 | quarters | engineering | medium |  |  |
| Working capital | `inventory_days` | Inventory (days of COGS) | 45 | days | engineering | medium |  |  |
| Working capital | `ap_days` | Payables (days of material purchases) | 45 | days | engineering | medium |  |  |
| Working capital | `fleet_ar_days` | Fleet receivables (days) | 30 | days | engineering | medium |  |  |
| Finance | `tax_rate` | Blended income tax rate | 25.0% | share | engineering | medium |  |  |
| Finance | `nol_limit` | NOL usage limit (share of taxable income) | 80.0% | share | verified | high |  | Federal post-2017 NOL rule; state treatment varies. |
| Finance | `min_cash` | Minimum cash balance | $75,000,000 | $ | engineering | medium |  |  |
| Finance | `discount_rate` | Discount rate (venture-risk adjusted) | 15.0% | share/yr | engineering | low |  |  |
| Finance | `terminal_growth` | Terminal growth (only if terminal value enabled) | 0.0% | share/yr | engineering | low |  |  |
| Finance | `target_ebit_margin` | Target steady-state EBIT margin for 'target price' | 6.0% | share | engineering | medium |  |  |


### Evidence classes

- **verified:** fact from a primary or authoritative source
- **corporate:** documented company statement, not independently verified
- **source-estimate:** estimate derived from a dated third-party source
- **engineering:** engineering or financial assumption made in this study
- **creative:** creative or product decision
- **hypothetical:** scenario value requiring validation
- **unresolved:** open question; placeholder only

---

## Source registry

*44 sources, accessed 2026-12-02. Method: web search with result review. Where a primary source (agency, court, manufacturer) was found it is cited. Secondary reporting is labelled. Paywalled reports (e.g. BNEF) are cited by their published press figures only. Each source's role is in the "claims supported" column.*

| ID | Source | Publisher | Published | Class | Confidence | Claims supported |
|---|---|---|---|---|---|---|
| S01 | [Supreme Court strikes down tariffs (Learning Resources v. Trump; IEEPA)](https://www.scotusblog.com/2026/02/supreme-court-strikes-down-tariffs/) | SCOTUSblog / NPR | 2026-02-20 | secondary | high | IEEPA does not authorize tariffs (6–3); fentanyl and reciprocal IEEPA tariffs struck; refunds remanded to CIT |
| S02 | [US Administration rebuilds global tariff program under Section 301](https://www.morganlewis.com/pubs/2026/07/us-administration-rebuilds-global-tariff-program-under-section-301) | Morgan Lewis | 2026-07 | secondary | medium | Section 122 tariffs expired 2026-07-24; New Section 301 duties of 10% or 12.5% on 60 trading partners from 2026-07-24; legal challenges pending |
| S03 | [2026 USMCA Autos Report to Congress](https://ustr.gov/sites/default/files/files/agreements/FTA/USMCA/2026%20USMCA%20Autos%20Report%20to%20Congress_070126.pdf) | Office of the U.S. Trade Representative | 2026-07-01 | verified | high | Section 232 25% tariff on imported passenger vehicles/light trucks (from 2025-04-03) and listed parts (from 2025-05-03); USMCA-qualifying parts not yet subject to 232 pending Commerce process |
| S04 | [Section 232 autos: 25%, capped at 15% for EU, Japan and South Korea](https://importivity.com/tariff-news/section-232-autos-auto-parts/) | Importivity (tariff tracker) | 2026 | secondary | medium | Partner caps of 15% for EU, Japan, Korea under trade arrangements |
| S05 | [Section 301 China tariffs 2026: rates by product](https://cargotransinc.com/blog/ev-battery-tariff/) | Great Lakes Customs Law / CargoTrans | 2026 | secondary | medium | 100% Section 301 duty on Chinese EVs (2024 four-year review); 25% on Chinese Li-ion EV batteries (2024) and non-EV Li-ion batteries (2026-01-01) |
| S06 | [Fluence Energy Form 10-K FY2026 (tariff disclosure)](https://www.sec.gov/Archives/edgar/data/0001868941/000186894126000057/flnc-20260930.htm) | U.S. SEC EDGAR | 2026-11 | corporate | medium | Chinese battery-related imports subject to 25% Section 301, 12.5% Section 301 forced-labor tariff and 3.4% base tariff |
| S07 | [Connected Vehicles (ICTS) final rule and program page](https://www.bis.gov/connected-vehicles) | U.S. Department of Commerce, Bureau of Industry and Security | 2025-01-14 | verified | high | Prohibits VCS/ADS software linked to China or Russia from model year 2027; VCS hardware from MY2030 (or 2029-01-01 for units without MY); Prohibits China/Russia-linked manufacturers from selling connected vehicles in the US even if built in the US; Declarations of Conformity required |
| S08 | [Connected vehicles rule takes effect](https://www.dlapiper.com/en-cn/insights/publications/2026/04/connected-vehicles-rule-takes-effect) | DLA Piper | 2026-04-15 | secondary | high | Software prohibitions in effect for vehicles offered for sale; declarations at least 60 days before first import or sale of each MY |
| S09 | [Lithium-ion battery pack prices fall to $108/kWh (2025 survey)](https://about.bnef.com/insights/clean-transport/lithium-ion-battery-pack-prices-fall-to-108-per-kilowatt-hour/) | BloombergNEF | 2025-12-09 | estimate | medium | Global average pack $108/kWh; BEV packs $99/kWh; LFP $81/kWh; China $84/kWh; North America ~44% higher than China; 2026 outlook ~$105/kWh |
| S10 | [October 2026 Kelley Blue Book Average Transaction Price report](https://www.coxautoinc.com/insights/oct-2026-atp-report/) | Cox Automotive / Kelley Blue Book | 2026-11 | estimate | high | New-vehicle ATP $51,109 (record); EV ATP $56,220; incentives 6.8% of ATP |
| S11 | [Q3 2026 EV sales report commentary](https://www.coxautoinc.com/insights/q3-2026-ev-sales-report-commentary/) | Cox Automotive | 2026-10 | estimate | high | EV share ~6.5% of new sales in Q3 2026 (5.8% in Q2); down ~39% y/y from record Q3 2025 (10.5%) |
| S12 | [Chinese auto brands: what U.S. consumers and dealers think](https://www.coxautoinc.com/insights/chinese-auto-brands-what-u-s-consumers-and-dealers-think/) | Cox Automotive | 2026-03 | estimate | medium | 38% extremely/very likely to cross-shop Chinese brands; 39% would not; 40% support entry; 69% of Gen Z would consider; 76% would consider with a US-automaker partner (n=802) |
| S13 | [AutoPacific study: about half would consider a Chinese vehicle](https://insideevs.com/news/776071/china-survey-usa-desire-analysis/) | InsideEVs (reporting AutoPacific) | 2025 | secondary | medium | 51–52% would consider Chinese vehicles if available (up from 41% in 2024) |
| S14 | [Wuling Zhiguang EV database entry and launch reports](https://carnewschina.com/2025/01/17/wuling-zhiguang-ev-kei-car-started-pre-sales-in-china-starts-at-6520-usd/) | CarNewsChina | 2025-01-17 | secondary | medium | 3,685 x 1,530 x 1,750 mm; 2,600 mm wheelbase; 17.6 kWh LFP; 30 kW rear motor; 201 km CLTC; 892 kg; launch price RMB 47,800–50,800 |
| S15 | [Vala Kcar (camper van co-developed with Wuling)](https://baike.baidu.com/en/item/Vala%20Kcar/4530974) | Baidu Baike / Sina / TipRanks | 2026-08 | secondary | low | Launched 2026-08-08 at RMB 99,800 (standard); based on Wuling Zhiguang EV; 3,685 x 1,530 x ~1,980 mm; 30.6 kWh LFP; 305 km CLTC; 90 units delivered in Q3 2026 (TipRanks) |
| S16 | [Kia Ray EV specification and price list (Korea)](https://www.kia.com/kr/vehicles/ray-ev/specification) | Kia Corporation | 2026 | corporate | high | 3,595 x 1,595 x 1,710 mm; 2,520 mm wheelbase; 35.2 kWh LFP; 205 km combined (Korea); from KRW 28.07m (van) |
| S17 | [Honda to begin sales of new N-VAN e: commercial-use mini-EV in Japan](https://global.honda/en/newsroom/news/2024/4240613eng-n-van-e.html) | Honda Motor Co. | 2024-06-13 | corporate | high | On sale 2024-10-10; JPY 2,699,400–2,919,400 incl. tax; 3,395 x 1,475 x 1,960 mm; WLTC 245 km |
| S18 | [Changan Ruixing EV (50 kWh) launch](https://english.news18a.com/news/english_243281.html) | news18a / CarNewsChina database | 2026-03-30 | secondary | low | New-generation Ruixing EV 50 kWh from RMB 76,900; EM60 41.86 kWh, ~1,535 kg, 260 km |
| S19 | [Slate launches US$24,950 electric pickup for America](https://www.automotiveworld.com/news/slate-launches-us24950-electric-pickup-for-america/) | Automotive World / CarGurus / Carscoops | 2026-06-24 | corporate | medium | Base price $24,950; Warsaw, Indiana plant (~$400m, 150k capacity); break-even ~80k vehicles/yr; >180k reservations; deliveries Q4 2026 |
| S20 | [How Chevrolet made the 2027 Bolt the most affordable EV in America](https://news.chevrolet.com/newsroom.detail.html/Pages/topic/us/en/2026/mar/0309-how-chevrolet-made-the-2027-bolt-the-most-affordable-ev-in-america.html) | General Motors | 2026-03-09 | corporate | high | 2027 Bolt LT from $28,995 incl. destination |
| S21 | [Nissan discontinues the Versa, the cheapest new vehicle in the U.S.](https://www.cars.com/articles/nissan-discontinues-the-versa-the-cheapest-new-vehicle-in-the-u-s-519898/) | Cars.com / Kelley Blue Book | 2025-12 | secondary | medium | No new car with sub-$20,000 base price remains; Hyundai Venue ~ $22,150–22,650 among cheapest |
| S22 | [Edmunds Insights: cheap car report Q2 2026](https://www.edmunds.com/car-news/edmunds-insights-cheap-car-report-q2-2026.html) | Edmunds | 2026-07 | estimate | medium | Vehicles under $30,000 ~15% of new sales in 2025 (40% in 2019); 4.7% under $25,000; 0.2% under $20,000 |
| S23 | [New car financing records pile up in Q3](https://www.edmunds.com/press/new-car-financing-records-pile-up-in-q3-as-buyers-borrow-more-and-stretch-loans-longer-according-to-edmunds.html) | Edmunds | 2026-10 | estimate | high | New-car APR 7.0% Q3 2026; payment $787; term 70.5 months; used APR 10.6% |
| S24 | [AAA: New vehicle ownership costs top $12,000 annually (Your Driving Costs 2026)](https://mwg.aaa.com/news/press-release/september-15-2026) | AAA | 2026-09-15 | estimate | high | $12,863/yr average new-vehicle cost; small sedan $0.6173/mile; depreciation $4,422/yr; methodology changed vs 2025 |
| S25 | [Average cost of car insurance (2026)](https://www.bankrate.com/insurance/car/rates/) | Bankrate (Quadrant Information Services data) | 2026-03-05 | estimate | medium | Full coverage national average $2,697/yr; minimum coverage $820/yr |
| S26 | [Short-Term Energy Outlook, table 7c / residential electricity price](https://www.eia.gov/outlooks/steo/tables/pdf/7ctab.pdf) | U.S. Energy Information Administration | 2026 | estimate | medium | Residential electricity ~18.2 ¢/kWh forecast for 2026 |
| S27 | [AAA national average gas price (2026-11-12)](https://gasprices.aaa.com/) | AAA Gas Prices | 2026-11-12 | verified | high | Regular gasoline national average $3.908/gal on 2026-11-12 |
| S28 | [49 CFR 571.3 and 571.500 (low-speed vehicles)](https://www.law.cornell.edu/cfr/text/49/571.500) | eCFR / Cornell LII | current | verified | high | LSV: 4-wheeled, max speed >20 and ≤25 mph, GVWR < 3,000 lb (1,361 kg); FMVSS 500 equipment requirements |
| S29 | [Trump: Japan's kei cars are coming to America](https://www.motor1.com/news/780870/trump-kei-cars-coming-america/) | Motor1 / carmanji (Federal Register search) | 2025-12 / 2026-11 | secondary | medium | December 2025 presidential statement directing DOT on 'tiny cars'; no NHTSA kei/small-vehicle rulemaking located in the Federal Register as of 2026-11-07 (secondary report) |
| S30 | [Freedom Means Affordable Cars: CAFE reset final rule (SAFE III, MY2022–2031)](https://www.transportation.gov/briefing-room/president-trump-transportation-secretary-duffy-finalize-freedom-means-affordable-cars) | U.S. DOT / NHTSA | 2026-09-28 | verified | high | CAFE standards reset; credit trading ends MY2028; new classification criteria MY2030 |
| S31 | [FMVSS No. 127 Automatic Emergency Braking final rule](https://www.federalregister.gov/documents/2024/11/26/2024-27349/federal-motor-vehicle-safety-standards-automatic-emergency-braking-systems-for-light-vehicles) | NHTSA / Federal Register 89 FR 93199 | 2024-11-26 | verified | high | Compliance 2029-09-01; small-volume manufacturers 2030-09-01 |
| S32 | [The road ahead for FMVSS 127](https://www.nelsonmullins.com/insights/blogs/driving-forward-developments-in-transportation-law-and-innovation/all/the-road-ahead-for-fmvss-127-whither-the-automatic-emergency-braking-mandate) | Nelson Mullins | 2026-04 | secondary | medium | DOT signalled (2026-03-23) plan to revise FMVSS 127; litigation in abeyance; 2029 date remains unless changed |
| S33 | [49 CFR Part 555 and NHTSA exemption streamlining](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-555) | eCFR / NHTSA | 2025-06-13 (letter); current | verified | high | Temporary exemptions capped at 2,500 vehicles per 12 months per manufacturer |
| S34 | [GM and SAIC Motor extend China joint venture through 2047](https://www.wardsauto.com/news/gm-and-saic-motor-extend-china-joint-venture-through-2047/827354/) | WardsAuto / Reuters | 2026-08-06 | secondary | medium | SAIC-GM-Wuling ownership: SAIC 50.1%, GM 44%, Guangxi Automobile Group 5.9% |
| S35 | [Mexico hits Chinese-made cars with 50% tariffs](https://www.automotiveworld.com/news/mexico-hits-chinese-made-cars-with-50-tariffs/) | Automotive World / Caixin | 2025-12-11 | secondary | medium | Mexico tariff on Chinese light vehicles raised from 20% to 50% effective 2026-01-01; no Chinese OEM producing locally in early 2026 |
| S36 | [EV startups fighting to sell cars without dealers](https://www.kbb.com/car-news/ev-startups-fighting-to-sell-cars-without-dealers/) | Kelley Blue Book / InsideEVs | 2026 | secondary | medium | Roughly 14–28 states ban or restrict manufacturer direct sales depending on definition; carve-outs vary |
| S37 | [Nissan / Ryohin Keikaku 'MUJI Car 1000' release](https://global.nissannews.com/ja-JP/releases/010419-02) | Nissan Motor Co. | 2001-04-19 | corporate | high | 1,000-unit limited model based on Nissan March; online reservation via MUJI.net from 2001-04-20; JPY 930,000 excl. tax |
| S38 | [NADA Market Beat: 2025 new light-vehicle sales 16.2 million](https://www.nada.org/nada/nada-headlines/december-2025-market-beat-new-light-vehicle-sales-totaled-162-million-units) | National Automobile Dealers Association | 2026-01 | estimate | high | 16.2 million new light vehicles sold in the US in 2025; Cox forecasts 15.8m for 2026 |
| S39 | [The compact van is dead in America](https://www.kbb.com/car-news/the-compact-van-is-dead-in-america) | Kelley Blue Book / Automotive Fleet | 2022–2023 | secondary | medium | Transit Connect, ProMaster City, NV200 and Metris exited the US; Transit Connect sold 34,596 (2020) and 26,112 (2021) |
| S40 | [There's No Place Like Home: Residential Parking, Electrical Access, and Implications for the Future of EV Charging Infrastructure](https://www.nrel.gov/docs/fy22osti/81065.pdf) | National Renewable Energy Laboratory (NREL/TP-5400-81065) | 2021-10 | verified | high | At least a quarter of the US population is unlikely to have reliable home charging long term; renters and multifamily residents most affected |
| S41 | [1 in 10 Americans rarely or never drive a car](https://www.pewresearch.org/short-reads/2024/11/14/1-in-10-americans-rarely-or-never-drive-a-car/) | Pew Research Center (ACS 2023) | 2024-11-14 | estimate | high | 92% of US households have at least one vehicle; ~8% have none |
| S42 | [SIMPLECAR trademark (Reg. 6577927, Class 39) and related marks](https://trademarkdir.com/owner/simplecar-inc) | Trademark aggregators (trademarkdir, Justia) – USPTO TSDR not inspected | 2021-11-30 (registration) | secondary | low | Live SIMPLECAR mark owned by SimpleCar, Inc. (Class 39 transport services); other SIMPLE CAR-formative marks exist |
| S43 | [Wuling Hongguang / SGMW volume Jan–Jul 2026](https://www.electrive.net/2026/08/06/saic-und-gm-verlaengern-joint-venture-bis-2047/) | electrive | 2026-08-06 | secondary | medium | SAIC-GM-Wuling ~789,000 units Jan–Jul 2026 |
| S44 | [Slate CEO interview / profitability plan](https://www.carscoops.com/2026/06/slate-ev-profitability/) | InsideEVs / Carscoops | 2026-06 | secondary | medium | Slate positions a stripped base vehicle with paid customization; claims profitability on low content |


### Known gaps

- USPTO TSDR records, the Federal Register and NHTSA pages could not be fetched directly from the build environment. Trademark and rulemaking status rely on secondary reports and must be re-checked at the source.
- No 2025 ACS household totals were available; 2023 ACS-based figures are used.
- A national 2022 NHTS average trip length was not retrieved. The TCO uses an explicit 10,000 mi/yr metro assumption instead.
- Slate Truck and Chevrolet Bolt battery and range figures are reported values that were not re-verified for this study.

---

## Technical documentation and acceptance checks

*As of 2026-12-02.*

### 1. Repository layout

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
docs/                 Report sources (Markdown with {{placeholders}} filled from the model)
templates/            HTML templates for the story, study, data and licensing pages
tools/                Build and verification scripts
tests/                Unit tests (node:test) and browser acceptance tests (Playwright + axe-core)
assets-src/reference/ Supplied reference boards (unaltered)
assets-src/fonts/     Source fonts used to build the brand and social cards
assets/silver-kei-van/ Blender source for the exported GLB (not served)
```

### 2. Build

Requirements: Node 22 and Python 3.12. Python dependencies are pinned in `requirements.txt` (openpyxl, Pillow, fonttools, brotli, Markdown) and the interpreter version in `.python-version`; install with `python -m pip install -r requirements.txt`. LibreOffice is needed only for `npm run verify:workbook`. The Blender source is not re-exported by the build; the GLB is committed.

```bash
npm ci                 # pinned dev dependencies (Playwright, axe-core)
npm run build          # images, brand, workbook, reports, study markdown, CSVs, social cards, story and study pages
npm test               # engine and data-integrity unit tests
npm run e2e            # Playwright + axe across every route
npm run serve          # http://localhost:8080
```

The site is static and must be served over HTTP, because it loads JSON with `fetch`. The build is deterministic: CI rebuilds and fails on any `git diff` in generated files.

### 3. Data flow

`site/data/model-inputs.json` → `js/model.js` (browser and tests) and `tools/build_workbook.py` (Excel formulas). `tools/snapshot.mjs` runs the engine and feeds the report builder, so every number in `site/reports/` comes from the same model run as the website.

### 4. Acceptance checks

| # | Check | Command | Pass criterion |
|---|---|---|---|
| 1 | Accounting identities, market arithmetic, price solving, IRR, TCO | `npm test` | All tests pass |
| 2 | Workbook equals engine | `npm run verify:workbook` | 11/11 scenarios within 1e‑6 relative tolerance; workbook Checks all TRUE |
| 3 | Rendered behaviour, responsive layout and accessibility | `npm run e2e` | No console errors or failed requests; no horizontal overflow at 1366, 390 and 360 px; configurator, story, scenario, slider and filter interactions change the dependent output; axe-core reports no serious or critical WCAG 2.1 A/AA violations on every route |
| 4 | Generated artifacts do not drift | `npm run build && git diff --exit-code` | CI fails if any generated page, report, CSV or social card differs from the committed file |
| 5 | Reports have no unresolved placeholders | `npm run build` | Build fails on any unknown `{{placeholder}}` |

The results of the most recent run are recorded in `ACCEPTANCE.md` at the repository root.

### 5. Interaction contract

- The configurator's color, interior, battery and seating choices re-render the SVG elevation and seat plan, the summary and the model-derived price.
- The workshop's scenario state (structure, case, regulatory scenario, tariffs, channel, MSRP, terminal value) is shared by every section and mirrored in the URL query (`?s=C&c=upside&r=B…`), so a scenario can be shared as a link.
- Market inputs, sensitivity sliders and TCO inputs recalculate the full model on the next animation frame.
- Source chips (e.g. `S07`) link to the registry rows; registry links open the original sources.
- The scroll story adds a colour, seating, battery, layout and wrap configurator with a live modelled price; a price toggle switches between modelled MSRP and break-even; a cost-bridge chart with tariff and battery levers recomputes from `model.js`; gate cards scroll horizontally with buttons and keyboard. The 3D viewer loads after the poster (LCP) and is only enhancement: the poster remains when WebGL or JavaScript is unavailable. Every beat's copy is prerendered in the HTML, so the argument is crawlable and readable without JavaScript.

### 6. Accessibility and performance

Semantic landmarks; one `h1` per route; a skip link; every control labelled; native radio and checkbox inputs behind visual swatches and segmented controls; 3 px focus rings; evidence classes always labelled in text; tables for all charted data; `prefers-reduced-motion` respected (reveals and auto-rotation disabled); no scroll-jacking; scroll-snap is limited to the sourced-stat section on narrow screens and released elsewhere. No frameworks; about 60 KB of JavaScript plus the data files for the presentation/workshop, plus a lazy 3D viewer; images are lazy-loaded, sized and served as AVIF/WebP. Key routes carry canonical URLs, Open Graph cards and JSON-LD; `sitemap.xml` and `robots.txt` are generated.

### 7. Deployment

`.github/workflows/pages.yml` runs the unit tests and publishes the committed `site/` directory to GitHub Pages on pushes to `main` and on manual dispatch. It does not rebuild the site: `.github/workflows/ci.yml` rebuilds on every push and pull request and fails if generated files drift, so the deployed tree is always the verified tree. Pages must be enabled once in the repository settings with Source: GitHub Actions. No other deployment target is configured.

### 8. Limitations

- The vehicle drawings are schematic SVGs. They are not CAD.
- Workbook sensitivity is driven by multiplier cells on the Inputs sheet. The web tornado is not replicated as an Excel data table.
- Reference imagery is low resolution (crops of 1536 × 1024 boards). Production imagery would need re-rendering.

---

## Asset manifest

*Generated from `site/data/asset-manifest.json` (written by `tools/make_images.py`). Reference images are concept-design intent. They are not measured engineering drawings, certified designs, production photographs or evidence of manufacturer participation.*

### Supplied reference files

| Supplied file | SHA-256 | Pixels | Covers | Note |
|---|---|---|---|---|
| `assets-src/reference/board-A_brand-identity_vehicle-master_lifestyle.webp` | `0910b218392d434e…` | 1536×1024 | 01-brand-identity; 02-vehicle-design-master; 06-product-family (small studies); 07-everyday-american-life (four vignettes); 08-retail-and-ownership (storefront sign only) | Supplied as a single composite board ("Project Prompt Package"). Original per-image filenames were not supplied; matched by subject. |
| `assets-src/reference/board-B_interior_packaging_colors_family.webp` | `38d98592f7d31e60…` | 1536×1024 | 03-interior-architecture; 04-intelligent-packaging; 05-colors-and-materials; 06-product-family | Supplied as a four-panel composite (panels 03/09 to 06/09). |


### Briefed references not supplied

| Reference | Handling |
|---|---|
| 07-everyday-american-life.png | Only the four small vignettes on board A were available; used as-is. |
| 08-retail-and-ownership.png | Not supplied. Retail direction derived from the storefront blade sign on board A and written guidance; no new imagery generated. |
| 09-launch-campaign.png | Not supplied. Campaign layouts in the presentation are typographic compositions of the supplied vignettes and are labelled as such. |


### Derived web images

| File | Brief reference | Subject | Intended use | Crop box (px) | Modifications |
|---|---|---|---|---|---|
| `img/ref/badge-tail.webp` | 01-brand-identity | Tail lamp and tailgate lettering study | Brand guide: exterior lettering reconsidered | 840, 0, 1536, 202 | Cropped; re-encoded WebP q86. No retouching, compositing or generative alteration. |
| `img/ref/retail-sign.webp` | 08-retail-and-ownership (partial) | Blade sign on storefront | Retail signage reference | 655, 210, 890, 370 | Cropped; Lanczos upscale x1.5; re-encoded WebP q86. No retouching, compositing or generative alteration. |
| `img/ref/seat-label.webp` | 03-interior-architecture | Woven seat label | Brand guide: soft-goods identification | 655, 375, 890, 535 | Cropped; Lanczos upscale x1.5; re-encoded WebP q86. No retouching, compositing or generative alteration. |
| `img/ref/view-front.webp` | 02-vehicle-design-master | Front elevation | Product showcase | 14, 656, 222, 812 | Cropped; Lanczos upscale x1.5; re-encoded WebP q86. No retouching, compositing or generative alteration. |
| `img/ref/view-rear.webp` | 02-vehicle-design-master | Rear elevation | Product showcase | 222, 656, 398, 812 | Cropped; Lanczos upscale x1.5; re-encoded WebP q86. No retouching, compositing or generative alteration. |
| `img/ref/view-side-open.webp` | 02-vehicle-design-master | Side, sliding door open | Product showcase / packaging | 398, 656, 664, 812 | Cropped; Lanczos upscale x1.5; re-encoded WebP q86. No retouching, compositing or generative alteration. |
| `img/ref/view-rear-open.webp` | 02-vehicle-design-master | Rear, tailgate open with cargo | Product showcase / packaging | 676, 656, 900, 812 | Cropped; Lanczos upscale x1.5; re-encoded WebP q86. No retouching, compositing or generative alteration. |
| `img/ref/hero-commute.webp` | 07-everyday-american-life | Van at curb (caption band removed by crop) | Presentation hero | 8, 822, 256, 984 | Cropped; Lanczos upscale x1.5; re-encoded WebP q86. No retouching, compositing or generative alteration. |
| `img/ref/life-commute.webp` | 07-everyday-american-life | Commute: van at curb | Campaign / use cases | 8, 822, 256, 1016 | Cropped; Lanczos upscale x1.5; re-encoded WebP q86. No retouching, compositing or generative alteration. |
| `img/ref/life-explore.webp` | 07-everyday-american-life | Explore: lakeside camp | Campaign / use cases | 260, 822, 526, 1016 | Cropped; Lanczos upscale x1.5; re-encoded WebP q86. No retouching, compositing or generative alteration. |
| `img/ref/life-create.webp` | 07-everyday-american-life | Create: coffee cart | Campaign / use cases | 529, 822, 756, 1016 | Cropped; Lanczos upscale x1.5; re-encoded WebP q86. No retouching, compositing or generative alteration. |
| `img/ref/life-live.webp` | 07-everyday-american-life | Live: family at school | Campaign / use cases | 759, 822, 1000, 1016 | Cropped; Lanczos upscale x1.5; re-encoded WebP q86. No retouching, compositing or generative alteration. |
| `img/ref/family-board.webp` | 06-product-family | Van, Compact, Pickup, Wagon studies | Product family | 918, 636, 1530, 760 | Cropped; re-encoded WebP q86. No retouching, compositing or generative alteration. |
| `img/ref/interior-dash.webp` | 03-interior-architecture | Instrument panel and front seats | Interior section | 0, 150, 745, 437 | Cropped; re-encoded WebP q86. No retouching, compositing or generative alteration. |
| `img/ref/interior-details.webp` | 03-interior-architecture | Fabric, controls, power, steering, screen | Interior section | 0, 440, 745, 560 | Cropped; re-encoded WebP q86. No retouching, compositing or generative alteration. |
| `img/ref/packaging-cabin.webp` | 04-intelligent-packaging | Cabin with sliding door open | Packaging section | 752, 134, 1252, 386 | Cropped; re-encoded WebP q86. No retouching, compositing or generative alteration. |
| `img/ref/packaging-uses.webp` | 04-intelligent-packaging | Cargo, folded seats, bicycle, sleep setup | Packaging section | 765, 395, 1530, 516 | Cropped; re-encoded WebP q86. No retouching, compositing or generative alteration. |
| `img/ref/colors-lineup.webp` | 05-colors-and-materials | Five exterior colors, front three-quarter | Configurator / colors | 0, 698, 745, 890 | Cropped; re-encoded WebP q86. No retouching, compositing or generative alteration. |
| `img/ref/materials-swatches.webp` | 05-colors-and-materials | Interior material swatches | Configurator / materials | 410, 920, 740, 1012 | Cropped; Lanczos upscale x1.5; re-encoded WebP q86. No retouching, compositing or generative alteration. |
| `img/ref/family-lineup.webp` | 06-product-family | Family lineup at sunset | Product family | 752, 690, 1536, 830 | Cropped; re-encoded WebP q86. No retouching, compositing or generative alteration. |


### Generated vectors

| File | Origin | Status |
|---|---|---|
| `brand/simple-car-wordmark.svg` | Outlined from TeX Gyre Heros Bold (GUST Font License) by tools/make_brand.py | Working wordmark; production version should be redrawn from a licensed Helvetica Now / Neue Haas master. |
| `js/van-svg.js` | Hand-built schematic side elevation following board A proportions | Visualization only; not CAD, not dimensionally certified. |


### Fonts

`site/fonts/heros-regular.woff2` and `heros-bold.woff2` are TeX Gyre Heros, unmodified, re-wrapped as WOFF2 under the GUST Font License (`site/fonts/LICENSE-GUST.txt`).

---

## Reuse and limitations

The JSON inputs, CSV exports, workbook and JavaScript engine are published so the argument can be checked and reused. They are modelled assumptions and scenario outputs: no supplier quotation exists; demand and share are desk-research hypotheses; mass, range and crash performance are targets; scenario B is a hypothetical vehicle class that does not exist in US law.

Text, data and original imagery are licensed CC BY 4.0. Attribution: Lindley, Hayden (2026). *Simple Car: an independent speculative automotive venture study* (Version 1.0.0). Corgi-Verse. https://corgi-verse.github.io/simple-car/. Reference imagery supplied by third parties is excluded from that licence. The code in `site/js/` and `tools/` is MIT licensed. See https://corgi-verse.github.io/simple-car/licensing/ for the full provenance record.
