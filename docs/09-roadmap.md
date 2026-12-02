# Product development roadmap

*As of {{asof}}. Indicative for structure D, base case (SOP {{base_sop}}). Standards (APQP, PPAP, DFMEA, PFMEA, IATF 16949, ISO 26262, ISO/SAE 21434) are applied conceptually as planning references. No certification has been obtained and no engineering validation has been performed.*

## Principles

- Each gate has measurable acceptance criteria and a stop condition. Capital is committed one gate at a time.
- Tooling and plant capital (Gate 4) are released only against signed demand.
- Derivatives (Compact, Pickup, Wagon) are not on the timeline. Each needs its own evidence.

## Stage gates

{{gates}}

## Standards: how they would apply

| Standard | Where it applies | Note |
|---|---|---|
| APQP (AIAG) | Gates 1–5 | Planning, product and process design, validation, launch |
| DFMEA / PFMEA (AIAG-VDA) | Gate 1 onward / Gate 4 onward | Living documents tied to the control plan |
| PPAP | Gate 5 | All suppliers, level 3 by default |
| IATF 16949 | Supplier selection (Gate 2); plant certification target after SOP | Certification requires audited operation |
| ISO 26262 | Item definition and HARA at Gate 1; development through Gate 5 | ASIL targets for steering, braking, AEB and the battery management system |
| ISO/SAE 21434 | TARA at Gate 1; operations after SOP | Supports BIS declarations and recall readiness |
| UN R155/R156 | Voluntary practice in the US | Useful for any export option |

## Product family: contingent, not planned

{{family_table}}

Shared parts (e-drive, battery modules, HMI, seats) are plausible. A shared platform is **not assumed**. A pickup bed or a longer wagon changes crash load paths, and that needs its own CAE study.
