# Brand identity guide

*Provisional working name: Simple Car. Version 0.1, {{asof}}. This guide does not claim legal clearance of the name.*

## 1. Position

**We make the car. You make it yours.**

Simple Car identifies the company, not the owner. The brand appears where a buyer needs to find, trust and contact the maker: website, studios, documents, service, packaging. It stays almost entirely off the vehicle.

## 2. Wordmark

- The wordmark is the two words **Simple Car** set in a neo-grotesque bold, tracked slightly tight (−35/1000 em), in sentence case.
- No symbol, monogram, shield, emblem or mascot. The ® designation shown on the reference board has been **removed**: no registration exists.
- Files: `brand/simple-car-wordmark.svg` (ink), `-reversed.svg` (paper on ink), `-currentcolor.svg` (inherits text color), `simple-car-stacked.svg` (square lockup for app icon and avatar). All are outlined paths and need no font to render.
- **Clear space:** the height of the capital "S" on all sides. **Minimum size:** 16 px or 5 mm high for the horizontal mark.
- **Working master:** outlined from TeX Gyre Heros Bold (GUST Font License). Before any commercial use, redraw the master from a licensed Helvetica Now Display or Neue Haas Grotesk and have a type designer kern it optically.

## 3. Typography

| Role | Typeface | Weight | Size (web) |
|---|---|---|---|
| Display | Helvetica Neue / Helvetica Now Display | Bold | 40–80 px, tracking −3.5% |
| Headings | Helvetica Neue | Bold | 20–44 px, tracking −2% |
| Body | Helvetica Neue | Regular | 16 px / 1.5 |
| Small print, labels | Helvetica Neue | Bold, uppercase, +8% tracking | 12–13 px |

**Licensing:** Helvetica Neue and Helvetica Now are Monotype products. Desktop, web and app licences are needed for commercial use. **Legally usable fallback:** TeX Gyre Heros (GUST Font License, free to use and redistribute), self-hosted as WOFF2 in `site/fonts/` with its licence notice. The CSS stack is `"Helvetica Neue", Helvetica, "Heros", Arial, sans-serif`. Apple devices use the system Helvetica Neue; others use Heros.

Composition rules: flush-left, ragged-right; never centred body text; no all-caps headlines; one weight change per hierarchy step; hairline rules (1 px) instead of boxes and cards.

## 4. Color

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

## 5. Materials and finishes

- **Interior textiles:** Light Gray (standard), Charcoal, Sand (woven, washable, removable covers), and All-Weather (cleanable vinyl). All are no-cost choices.
- **Molded surfaces:** grained, through-colored polypropylene; no piano-black gloss; no chrome.
- **Exterior trim:** unpainted textured black on bumpers and lower cladding for low repair cost.
- **Seat label:** a small woven textile tag (board 03) is the only interior brand identification.

## 6. Vehicle identification: what goes on the car

| Category | Requirement | Simple Car treatment |
|---|---|---|
| Legally required | VIN plate (49 CFR 565), certification label (Part 567), tire and loading placard (FMVSS 110), airbag warnings (FMVSS 208), EPA fuel economy and range label (removable) | Present, as required, in standard locations |
| Corporate identification | Manufacturer name on certification label and in documentation | Present on labels only |
| Consumer-facing badging | Model name, logos, "EV" badges | **None on the exterior.** The tailgate lettering on board 01 is retired, and the tailgate is plain. |

The owner can add their own marks; the brand supplies none. Studio and service signage carries the wordmark at human scale (board 01 blade sign).

## 7. Photography and advertising

- Natural light, real streets, eye-level camera. People are owners doing ordinary things (board 07: Commute, Explore, Create, Live).
- No speed blur, no dramatic low angles, no luxury props, no stock-photo smiles.
- One-word captions in white bold on the image, lower left.
- Every factual claim (price, range, safety, cost of ownership) must be substantiated before publication, as the FTC Act requires. Range claims follow EPA label rules. Concept imagery must be labelled as concept.

## 8. Retail, service and packaging

- Studios: plain storefronts, a blade sign with the wordmark, and a single vehicle on display.
- Service: "Simple Car Service" on partner signage, in the wordmark style, with partner identity retained.
- Print: A4/Letter grid of 12 columns, 15 mm margins, wordmark at top left, hairline rules.
- Packaging (parts, accessories): unbleached kraft, one-color ink print, part number in large type, no lifestyle imagery.

## 9. Digital design system

The site implements the system in `site/css/site.css`: tokens, a type scale, a 1,200 px measure, a 16–40 px gutter, hairline tables, segmented controls, accessible swatches, and evidence chips that always carry a text label (color is never the only signal). Focus rings are 3 px `#1F4E9E`. All motion is disabled under `prefers-reduced-motion`.

## 10. Name risk

"Simple Car" is descriptive and therefore weak as a mark. Trademark aggregators list a live **SIMPLECAR** registration (Reg. 6577927, Class 39, transport services) and other "Simple Car"-formative marks in automotive services (source S42). These were not verified in USPTO TSDR. Domain availability was not checked; querying registrars could signal interest and was out of scope without authorisation. **Required next step:** a professional clearance search covering US Classes 12, 35, 37 and 39, the EUIPO and WIPO Madrid systems, and common-law use.
