"""Crop the two supplied reference boards into web-ready anchor images.

Every crop is recorded in site/data/asset-manifest.json (written by this script)
so that origin, intended use and modifications stay traceable.

Run:  python3 tools/make_images.py
"""
import hashlib
import json
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "assets-src" / "reference"
OUT = ROOT / "site" / "img" / "ref"
MANIFEST = ROOT / "site" / "data" / "asset-manifest.json"

BOARD_A = "board-A_brand-identity_vehicle-master_lifestyle.webp"
BOARD_B = "board-B_interior_packaging_colors_family.webp"

# (output name, board, (left, top, right, bottom), brief reference, subject, intended use)
CROPS = [
    ("badge-tail.webp", BOARD_A, (840, 0, 1536, 202), "01-brand-identity", "Tail lamp and tailgate lettering study", "Brand guide: exterior lettering reconsidered"),
    ("retail-sign.webp", BOARD_A, (655, 210, 890, 370), "08-retail-and-ownership (partial)", "Blade sign on storefront", "Retail signage reference"),
    ("seat-label.webp", BOARD_A, (655, 375, 890, 535), "03-interior-architecture", "Woven seat label", "Brand guide: soft-goods identification"),
    ("view-front.webp", BOARD_A, (14, 656, 222, 812), "02-vehicle-design-master", "Front elevation", "Product showcase"),
    ("view-rear.webp", BOARD_A, (222, 656, 398, 812), "02-vehicle-design-master", "Rear elevation", "Product showcase"),
    ("view-side-open.webp", BOARD_A, (398, 656, 664, 812), "02-vehicle-design-master", "Side, sliding door open", "Product showcase / packaging"),
    ("view-rear-open.webp", BOARD_A, (676, 656, 900, 812), "02-vehicle-design-master", "Rear, tailgate open with cargo", "Product showcase / packaging"),
    ("hero-commute.webp", BOARD_A, (8, 822, 256, 984), "07-everyday-american-life", "Van at curb (caption band removed by crop)", "Presentation hero"),
    ("life-commute.webp", BOARD_A, (8, 822, 256, 1016), "07-everyday-american-life", "Commute: van at curb", "Campaign / use cases"),
    ("life-explore.webp", BOARD_A, (260, 822, 526, 1016), "07-everyday-american-life", "Explore: lakeside camp", "Campaign / use cases"),
    ("life-create.webp", BOARD_A, (529, 822, 756, 1016), "07-everyday-american-life", "Create: coffee cart", "Campaign / use cases"),
    ("life-live.webp", BOARD_A, (759, 822, 1000, 1016), "07-everyday-american-life", "Live: family at school", "Campaign / use cases"),
    ("family-board.webp", BOARD_A, (918, 636, 1530, 760), "06-product-family", "Van, Compact, Pickup, Wagon studies", "Product family"),
    ("interior-dash.webp", BOARD_B, (0, 150, 745, 437), "03-interior-architecture", "Instrument panel and front seats", "Interior section"),
    ("interior-details.webp", BOARD_B, (0, 440, 745, 560), "03-interior-architecture", "Fabric, controls, power, steering, screen", "Interior section"),
    ("packaging-cabin.webp", BOARD_B, (752, 134, 1252, 386), "04-intelligent-packaging", "Cabin with sliding door open", "Packaging section"),
    ("packaging-uses.webp", BOARD_B, (765, 395, 1530, 516), "04-intelligent-packaging", "Cargo, folded seats, bicycle, sleep setup", "Packaging section"),
    ("colors-lineup.webp", BOARD_B, (0, 698, 745, 890), "05-colors-and-materials", "Five exterior colors, front three-quarter", "Configurator / colors"),
    ("materials-swatches.webp", BOARD_B, (410, 920, 740, 1012), "05-colors-and-materials", "Interior material swatches", "Configurator / materials"),
    ("family-lineup.webp", BOARD_B, (752, 690, 1536, 830), "06-product-family", "Family lineup at sunset", "Product family"),
]


def sha(p: Path) -> str:
    return hashlib.sha256(p.read_bytes()).hexdigest()


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    boards = {b: Image.open(SRC / b).convert("RGB") for b in (BOARD_A, BOARD_B)}
    records = []
    for name, board, box, ref, subject, use in CROPS:
        im = boards[board].crop(box)
        w, h = im.size
        # Mild 1.5x Lanczos upscale only for small crops so they are legible on
        # standard-density screens. This adds no detail; it is recorded below.
        scale = 1.5 if w < 400 else 1.0
        if scale != 1.0:
            im = im.resize((round(w * scale), round(h * scale)), Image.LANCZOS)
        dest = OUT / name
        im.save(dest, "WEBP", quality=86, method=6)
        records.append({
            "file": f"img/ref/{name}",
            "origin": f"assets-src/reference/{board}",
            "originSha256": sha(SRC / board),
            "briefReference": ref,
            "subject": subject,
            "intendedUse": use,
            "cropBox": list(box),
            "outputSize": list(im.size),
            "modifications": "Cropped" + (f"; Lanczos upscale x{scale}" if scale != 1.0 else "") + "; re-encoded WebP q86. No retouching, compositing or generative alteration.",
            "status": "Concept-design intent. Not a production photograph, measured drawing or evidence of manufacturer participation.",
        })
    manifest = {
        "generated": "by tools/make_images.py",
        "supplied": [
            {"file": f"assets-src/reference/{BOARD_A}", "sha256": sha(SRC / BOARD_A), "size": list(boards[BOARD_A].size),
             "covers": ["01-brand-identity", "02-vehicle-design-master", "06-product-family (small studies)", "07-everyday-american-life (four vignettes)", "08-retail-and-ownership (storefront sign only)"],
             "note": "Supplied as a single composite board (\"Project Prompt Package\"). Original per-image filenames were not supplied; matched by subject."},
            {"file": f"assets-src/reference/{BOARD_B}", "sha256": sha(SRC / BOARD_B), "size": list(boards[BOARD_B].size),
             "covers": ["03-interior-architecture", "04-intelligent-packaging", "05-colors-and-materials", "06-product-family"],
             "note": "Supplied as a four-panel composite (panels 03/09 to 06/09)."},
        ],
        "notSupplied": [
            {"briefReference": "07-everyday-american-life.png", "handling": "Only the four small vignettes on board A were available; used as-is."},
            {"briefReference": "08-retail-and-ownership.png", "handling": "Not supplied. Retail direction derived from the storefront blade sign on board A and written guidance; no new imagery generated."},
            {"briefReference": "09-launch-campaign.png", "handling": "Not supplied. Campaign layouts in the presentation are typographic compositions of the supplied vignettes and are labelled as such."},
        ],
        "derived": records,
        "generatedVectors": [
            {"file": "brand/simple-car-wordmark.svg", "origin": "Outlined from TeX Gyre Heros Bold (GUST Font License) by tools/make_brand.py", "status": "Working wordmark; production version should be redrawn from a licensed Helvetica Now / Neue Haas master."},
            {"file": "js/van-svg.js", "origin": "Hand-built schematic side elevation following board A proportions", "status": "Visualization only; not CAD, not dimensionally certified."},
        ],
    }
    MANIFEST.write_text(json.dumps(manifest, indent=2))
    print(f"wrote {len(records)} crops and {MANIFEST.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
