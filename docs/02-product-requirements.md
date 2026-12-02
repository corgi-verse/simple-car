# Product requirements: Simple Car Van (preliminary)

*Preliminary PRD, version 0.1, {{asof}}. All values are targets or engineering estimates. Nothing here is a validated specification, and no rendering is evidence of crashworthiness, homologation or production readiness.*

## 1. Purpose

A compact, four-seat, battery-electric microvan for US metropolitan households, small businesses and urban fleets. It should be complete at purchase, durable and repairable, and almost free of exterior branding.

## 2. Dimensional targets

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

## 3. Powertrain alternatives

| Option | Description | Assessment |
|---|---|---|
| **BEV (baseline)** | Single front motor ≈ 70 kW; LFP cell-to-pack 37 kWh (SR) or 52 kWh (LR) | Simplest drivetrain, lowest service burden; cost dominated by battery and the content needed for compliance |
| Hybrid (HEV) | 1.2–1.5 L engine plus small e-motor | Requires a compliant engine supply and EPA certification; no clear cost advantage at low volume; reconsider only if EV demand stays weak (EV share was ≈ 6.5% in Q3 2026) |
| Gasoline (ICE) | 1.2–1.5 L engine, CVT | Cheapest powertrain hardware, but needs emissions certification and evaporative systems; conflicts with a metro and charging-at-home proposition |
| Range-extender | Small generator plus 20 kWh pack | Two powertrains' cost and complexity; not justified |

The investigation recommends BEV as the only engineering hypothesis worth carrying to Gate 1. A combustion variant should be studied only if Gate 0 shows that buyers without home charging are the core market.

## 4. Mass budget (estimate)

{{mass_table}}

For comparison, the Zhiguang EV weighs 892 kg (17.6 kWh, 1,530 mm wide). The larger, fully FMVSS-structured target will be far heavier. Minimum GVWR (curb + 4 × 150 lb + 150 lb cargo) is about {{gvwr_sr}} lb (SR) and {{gvwr_lr}} lb (LR). Both are above the 3,000 lb low-speed-vehicle ceiling.

## 5. Energy, range and charging

- **Consumption assumption:** 255 Wh/mi label-equivalent. A tall body (estimated CdA ≈ 0.85 m²) penalises highway use. Validate by simulation, then dynamometer and coast-down tests.
- **Usable energy:** 93% of gross.
- **Estimated range:** about {{range_sr}} mi (37 kWh) and about {{range_lr}} mi (52 kWh). These are engineering estimates, not EPA values, and they must not be advertised.
- **Charging:** 11 kW AC on-board charger; DC peak about 60 kW (SR) and 80 kW (LR); NACS (SAE J3400) inlet; 10–80% target about 30 minutes, subject to the cell supplier's charge map.
- **Vehicle-to-load:** 1.5 kW outlet (cf. Honda N-VAN e:) as a candidate feature.

## 6. Thermal management

Heat pump with a refrigerant–coolant loop; cold-weather preconditioning while plugged in; LFP cold-charging limits handled by pack heating; cabin heat via the heat pump with a PTC backup for climates below −10 °C. Validate in hot-climate (Phoenix) and cold-climate (Minneapolis) programs before DVT.

## 7. Safety and compliance content (Scenario A)

Full FMVSS compliance as a passenger car or MPV (classification for counsel): six airbags; ESC; ABS; TPMS; rear camera; AEB with pedestrian detection (FMVSS 127, by 1 September 2029); EV pedestrian sound (FMVSS 141); FMVSS 305a electrical safety; UN 38.3 battery qualification. Target IIHS "Good" in small overlap and updated side tests. This is a commercial necessity, not a regulatory one.

## 8. Connectivity and software

Minimal by design, but still connected: Bluetooth phone projection and a telematics unit for safety recalls and over-the-air updates. Under the BIS rule, all VCS and ADS software and hardware must be free of China- or Russia-linked design, development, manufacture or supply. Declarations of conformity are required. There are no paid feature subscriptions. Cybersecurity follows ISO/SAE 21434 practice.

## 9. Accessibility

- Physical controls for climate, audio volume, hazards and defrost. Touchscreen not required for driving tasks.
- Wide sliding-door aperture (≥ 650 mm target) and grab handles at both rows.
- Seat height suitable for older drivers (H-point about 600–650 mm from ground, target).
- High-contrast, large-type cluster; captioned voice prompts; audible and haptic alerts.
- Investigate a factory-prepared wheelchair-accessible variant only as a later derivative, subject to demand.

## 10. Serviceability and durability

- Bolt-on bumper corners and lamps; modular trim clips; washable seat covers.
- Battery pack serviceable at module level where cell-to-pack allows; published repair procedures.
- 10-year parts availability target and a published parts price list.
- Standard 12 V battery position and tools; no proprietary fasteners where avoidable.

## 11. Manufacturing feasibility

- Steel unibody (stamped high-strength and ultra-high-strength steel) is preferred to castings at fewer than 60,000 units a year.
- Low-variant build: 5 colors × 4 interiors × 2 batteries = 40 combinations, with no option packages.
- Paint and body shops dominate plant capital. Structure D assumes a brownfield site of about $400M, similar in scale to Slate Auto's reported Indiana investment.
- First-time-quality target ≥ 90% at PVT; PPAP for 100% of parts before SOP.

## 12. Open questions

1. Can a 1,700–1,780 mm wide, about 1,800 mm tall body pass the FMVSS 214 pole test and 216a roof crush at the mass budget?
2. What is the real highway consumption, and is about {{range_sr}} miles acceptable to buyers?
3. Is an LFP supply chain without China-linked cells available at about $105/kWh landed?
4. Passenger car or MPV classification, and the CAFE light-truck criteria for flat-floor vehicles after MY2030?
