"""Generate the working Simple Car wordmark as outlined vector paths, plus web fonts.

Outlines are drawn from TeX Gyre Heros (a Helvetica-metric-compatible family
released under the GUST Font License, which permits use and redistribution).
The result is a working wordmark only: a production master should be redrawn
from a properly licensed Helvetica Now / Neue Haas Grotesk master and reviewed
by a type designer, and the name itself is subject to trademark clearance.

Run:  python3 tools/make_brand.py
"""
from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[1]
FONT_DIR = ROOT / "assets-src" / "fonts" / "tex-gyre"
BOLD = FONT_DIR / "texgyreheros-bold.otf"
REG = FONT_DIR / "texgyreheros-regular.otf"
OUT = ROOT / "site" / "brand"
FONTS_OUT = ROOT / "site" / "fonts"

INK = "#141414"
PAPER = "#F3EFE6"


def outline(font_path: Path, text: str, tracking_em: float = -0.035):
    f = TTFont(font_path)
    gs = f.getGlyphSet()
    cmap = f.getBestCmap()
    upm = f["head"].unitsPerEm
    hmtx = f["hmtx"]
    # Pair kerning (GPOS) is not applied; tracking is set manually and reviewed visually.
    top, bottom = 0.0, 0.0
    x = 0.0
    paths = []
    for ch in text:
        gname = cmap[ord(ch)]
        adv = hmtx[gname][0]
        if ch != " ":
            sp = SVGPathPen(gs)
            tp = TransformPen(sp, (1, 0, 0, -1, x, 0))  # flip y for SVG
            gs[gname].draw(tp)
            paths.append(sp.getCommands())
            bp = BoundsPen(gs)
            gs[gname].draw(bp)
            if bp.bounds:
                top = max(top, bp.bounds[3])
                bottom = min(bottom, bp.bounds[1])
        x += adv + tracking_em * upm
    width = x - tracking_em * upm
    asc, desc = top, -bottom  # exact ink bounds
    return " ".join(paths), width, asc, desc, upm


def svg(d, width, asc, desc, fill, bg=None, pad=0.0, title="Simple Car"):
    h = asc + desc
    p = pad * h
    vb = f"{-p:.0f} {-asc - p:.0f} {width + 2 * p:.0f} {h + 2 * p:.0f}"
    rect = f'<rect x="{-p:.0f}" y="{-asc - p:.0f}" width="{width + 2 * p:.0f}" height="{h + 2 * p:.0f}" fill="{bg}"/>' if bg else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="img" aria-labelledby="t">'
            f'<title id="t">{title}</title>{rect}<path fill="{fill}" d="{d}"/></svg>\n')


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    d, w, asc, desc, upm = outline(BOLD, "Simple Car")
    (OUT / "simple-car-wordmark.svg").write_text(svg(d, w, asc, desc, INK))
    (OUT / "simple-car-wordmark-reversed.svg").write_text(svg(d, w, asc, desc, PAPER, bg=INK, pad=0.35))
    (OUT / "simple-car-wordmark-currentcolor.svg").write_text(svg(d, w, asc, desc, "currentColor"))
    # Stacked lockup for square formats (app icon, social avatar)
    d1, w1, a1, de1, _ = outline(BOLD, "Simple")
    d2, w2, _, _, _ = outline(BOLD, "Car")
    lh = a1 * 1.32
    side = max(w1, w2) * 1.24
    ox = (side - max(w1, w2)) / 2
    oy = (side - (lh + a1)) / 2 + a1
    stacked = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {side:.0f} {side:.0f}" role="img" aria-labelledby="t"><title id="t">Simple Car</title>'
               f'<rect width="{side:.0f}" height="{side:.0f}" rx="{side * 0.16:.0f}" fill="{INK}"/>'
               f'<g transform="translate({ox:.0f},{oy:.0f})"><path fill="{PAPER}" d="{d1}"/></g>'
               f'<g transform="translate({ox:.0f},{oy + lh:.0f})"><path fill="{PAPER}" d="{d2}"/></g></svg>\n')
    (OUT / "simple-car-stacked.svg").write_text(stacked)
    (ROOT / "site" / "favicon.svg").write_text(stacked)

    # Self-hosted web fonts (WOFF2) so non-Apple devices render a Helvetica-like face.
    FONTS_OUT.mkdir(parents=True, exist_ok=True)
    for src, nm in ((REG, "heros-regular"), (BOLD, "heros-bold")):
        f = TTFont(src, recalcTimestamp=False)
        f.flavor = "woff2"
        f.save(FONTS_OUT / f"{nm}.woff2")
    (FONTS_OUT / "LICENSE-GUST.txt").write_text(
        "TeX Gyre Heros is distributed under the GUST Font License (GFL), a free license.\n"
        "Copyright 2007-2009 B. Jackowski and J. M. Nowacki (on behalf of TeX Users Groups).\n"
        "Files in this directory are unmodified fonts re-wrapped as WOFF2.\n"
        "See https://www.gust.org.pl/projects/e-foundry/licenses for the license text.\n")
    print("wrote brand SVGs and WOFF2 fonts")


if __name__ == "__main__":
    main()
