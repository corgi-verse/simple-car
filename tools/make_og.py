"""Generate deterministic 1200×630 social cards from the hero render.

Run:  python3 tools/make_og.py
Output: site/img/og/{story,presentation,workshop,study,data,licensing,report}.png
"""
from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"
POSTER = SITE / "img" / "hero" / "poster-1600.webp"
FONT_DIR = ROOT / "assets-src" / "fonts" / "tex-gyre"
OUT = SITE / "img" / "og"

PAPER = (243, 239, 230, 255)
DIM = (214, 206, 191, 255)
ACCENT = (221, 90, 43, 255)

CARDS = [
    ("story", "A van for American cities.", "The maths says not yet."),
    ("presentation", "Simple Car", "Design study: a compact electric van for US cities."),
    ("workshop", "The venture workshop", "Model, evidence and scenarios. Change the assumptions."),
    ("study", "The study", "Twelve reports, one open model."),
    ("data", "Data and model", "Inputs, scenarios and deterministic exports."),
    ("licensing", "Licensing and provenance", "What you may reuse, and what is excluded."),
    ("report", "Reports", "The working record behind the argument."),
]


def wrap(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont, width: int) -> list[str]:
    words, lines, line = text.split(), [], ""
    for word in words:
        trial = f"{line} {word}".strip()
        if draw.textlength(trial, font=font) <= width or not line:
            line = trial
        else:
            lines.append(line)
            line = word
    if line:
        lines.append(line)
    return lines


def card(name: str, title: str, subtitle: str) -> None:
    base = Image.open(POSTER).convert("RGB")
    base = ImageOps.fit(base, (1200, 630), method=Image.Resampling.LANCZOS, centering=(0.58, 0.5))

    shade = Image.new("RGBA", base.size, (0, 0, 0, 0))
    px = shade.load()
    for y in range(base.height):
        a = int(70 + 150 * (y / base.height) ** 1.6)
        for x in range(base.width):
            px[x, y] = (7, 8, 10, a)
    base = Image.alpha_composite(base.convert("RGBA"), shade)

    draw = ImageDraw.Draw(base)
    bold = ImageFont.truetype(str(FONT_DIR / "texgyreheros-bold.otf"), 74)
    regular = ImageFont.truetype(str(FONT_DIR / "texgyreheros-regular.otf"), 36)
    small = ImageFont.truetype(str(FONT_DIR / "texgyreheros-bold.otf"), 22)

    draw.text((72, 56), "S I M P L E   C A R", font=small, fill=DIM)
    draw.line((72, 96, 132, 96), fill=ACCENT, width=4)

    lines = wrap(draw, title, bold, 900)
    y = 330 if len(lines) == 1 else 286
    for line in lines:
        draw.text((72, y), line, font=bold, fill=PAPER)
        y += 82

    for line in wrap(draw, subtitle, regular, 880)[:2]:
        draw.text((74, y + 12), line, font=regular, fill=DIM)
        y += 46

    draw.text((72, 572), "corgi-verse.github.io/simple-car", font=small, fill=(190, 182, 168, 255))
    OUT.mkdir(parents=True, exist_ok=True)
    base.convert("RGB").save(OUT / f"{name}.png", format="PNG", optimize=True, compress_level=9)
    print(f"wrote {OUT.relative_to(ROOT) / (name + '.png')}")


def main() -> None:
    if not POSTER.exists():
        raise SystemExit(f"missing poster: {POSTER}")
    for name, title, subtitle in CARDS:
        card(name, title, subtitle)


if __name__ == "__main__":
    main()
