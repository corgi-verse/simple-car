"""Render docs/*.md to site/reports/*.html, filling {{placeholders}} from the model.

Tables and headline numbers are computed by the JS engine (tools/snapshot.mjs)
and the JSON data files, so the written reports cannot drift from the model.

Run:  python3 tools/build_reports.py
"""
import html
import json
import re
import subprocess
from pathlib import Path

import markdown

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
OUT = ROOT / "site" / "reports"
DATA = ROOT / "site" / "data"
SITE = "https://corgi-verse.github.io/simple-car"
AUTHOR = "Hayden Lindley"
AUTHOR_ROLE = "Independent market researcher — US urban mobility"


def load(name):
    return json.loads((DATA / name).read_text())


def usd(v):
    if v is None or v != v or abs(v) > 1e14:
        return "not reachable"
    return ("−$" if v < 0 else "$") + f"{abs(round(v)):,}"


def musd(v):
    return ("−$" if v < 0 else "$") + f"{abs(v) / 1e6:,.0f}M"


def busd(v):
    return ("−$" if v < 0 else "$") + f"{abs(v) / 1e9:,.2f}B"


def n(v):
    if v is None or v != v or abs(v) > 1e14:
        return "not reachable"
    return f"{round(v):,}"


def pct(v, d=1):
    return "n/m" if v is None else f"{v * 100:.{d}f}%"


def table(head, rows):
    out = "| " + " | ".join(head) + " |\n|" + "|".join("---" for _ in head) + "|\n"
    for r in rows:
        out += "| " + " | ".join(str(c).replace("|", "/").replace("\n", " ") for c in r) + " |\n"
    return out


def build_context():
    snap = json.loads(subprocess.check_output(["node", str(ROOT / "tools" / "snapshot.mjs")]))
    inputs, sources, risks = load("model-inputs.json"), load("sources.json"), load("risks.json")
    bench, roadmap, vehicle, manifest = load("benchmarks.json"), load("roadmap.json"), load("vehicle.json"), load("asset-manifest.json")
    b = snap["base"]
    C = next(s for s in snap["structures"] if s["id"] == "C")
    ctx = {
        "asof": inputs["meta"]["asOf"], "nsrc": str(len(sources["sources"])),
        "base_req": usd(b["req"]), "base_target": usd(b["target"]), "base_floor": usd(b["floor"]), "base_equity": busd(b["totalEquity"]),
        "base_npv": musd(b["npv"]), "base_be": n(b["beVolume"]), "base_som": n(b["som"]), "base_sam": n(b["sam"]), "base_tam": n(b["tam"]),
        "base_units": n(b["steadyUnits"]), "base_sop": b["sop"], "base_price": usd(b["pStd"]), "base_pavg": usd(b["pAvg"]),
        "base_unitvar": usd(b["unitVar"]), "base_allinvar": usd(b["allInVar"]), "base_fixed": musd(b["fixed"]), "base_margin": pct(b["ebitMargin"]),
        "base_founders": pct(b["founders"]), "base_bom": usd(b["bomNB"]), "base_battery": usd(b["battery"]), "base_duties": usd(b["duties"]),
        "c_req": usd(C["req"]), "c_be": n(C["be"]), "c_equity": busd(C["equity"]), "c_npv": musd(C["npv"]),
        "best_npv": musd(snap["best"]["npv"]), "best_irr": pct(snap["best"]["irr"]), "best_req": usd(snap["best"]["req"]), "best_equity": busd(snap["best"]["equity"]),
        "asp_floor": usd(snap["aspirationAtC"]["floor"]), "asp_margin": usd(snap["aspirationAtC"]["unitMargin"]),
    }
    ctx["structures_table"] = table(
        ["Structure", "Dev + proto + cert", "Tooling + facility", "SOP", "Variable mfg cost/unit", "Break-even MSRP (SR)", "Break-even units/yr", "Equity 2027–36", "NPV @15%"],
        [[f"{s['id']} {s['name']}", musd(s["devTotal"]), musd(s["capex"]), s["sop"], usd(s["unitVar"]), usd(s["req"]), n(s["be"]), busd(s["equity"]), musd(s["npv"])] for s in snap["structures"]])
    ctx["cases_table"] = table(
        ["Case", "Regulatory", "Structure", "Steady units/yr", "Break-even MSRP", "Equity", "NPV", "First EBIT+ year"],
        [[c["case"], c["reg"], c["structure"], n(c["steadyUnits"]), usd(c["req"]), busd(c["totalEquity"]), musd(c["npv"]), c["firstEbitYear"] or "none"] for c in snap["cases"]])
    ctx["tornado_equity"] = table(["Driver (one at a time, base case D)", "Adverse", "Favourable"],
                                  [[r["label"], busd(r["lo"]), busd(r["hi"])] for r in snap["tornadoEquity"]["rows"]])
    ctx["tornado_req"] = table(["Driver", "Adverse", "Favourable"], [[r["label"], usd(r["lo"]), usd(r["hi"])] for r in snap["tornadoReq"]["rows"]])
    ctx["tco_table"] = table(["Vehicle", "Price", "Monthly payment", "Depreciation", "Interest", "Energy", "Insurance", "Maintenance", "Charger", "5-yr total", "$/mile"],
                             [[t["label"], usd(t["price"]), usd(t["monthly"]), usd(t["depreciation"]), usd(t["interest"]), usd(t["energy"]), usd(t["insurance"]), usd(t["maintenance"]), usd(t["charger"]), usd(t["total"]), f"${t['perMile']:.2f}"] for t in snap["tco"]])
    ctx["annual_table"] = table(["Year", "Units", "Revenue", "Gross profit", "EBIT", "Free cash flow", "Equity raised"],
                                [[y["year"], n(y["units"]), musd(y["revenue"]), musd(y["gross"]), musd(y["ebit"]), musd(y["fcf"]), musd(y["equity"])] for y in snap["baseAnnual"]])
    ctx["sources_table"] = table(["ID", "Source", "Publisher", "Published", "Class", "Confidence", "Claims supported"],
                                 [[s["id"], f"[{s['title']}]({s['url']})", s["publisher"], s["published"], s["type"], s["confidence"], "; ".join(s["claims"])] for s in sources["sources"]])

    def fv(s):
        if s["unit"] in ("share", "share/yr"):
            return pct(s["value"])
        if s["unit"].startswith("$"):
            return usd(s["value"])
        return n(s["value"])
    ctx["assumptions_table"] = table(["Group", "ID", "Assumption", "Value", "Unit", "Class", "Confidence", "Sources", "Note"],
                                     [[s["group"], f"`{s['id']}`", s["label"], fv(s), s["unit"], s["class"], s["confidence"], ", ".join(s.get("sources", [])), s.get("note", "")] for s in inputs["scalars"]])
    ctx["risks_table"] = table(["ID", "Category", "Risk", "L", "I", "Score", "Evidence", "Mitigation", "Status"],
                               [[r["id"], r["category"], r["risk"], r["likelihood"], r["impact"], r["likelihood"] * r["impact"], r["evidence"], r["mitigation"], r["status"]]
                                for r in sorted(risks["risks"], key=lambda r: -r["likelihood"] * r["impact"])])
    ctx["abandon_list"] = "\n".join(f"{i}. {a}" for i, a in enumerate(risks["abandonCase"], 1))
    tot = sum(x["cost"] for x in inputs["bom"])
    ctx["bom_table"] = table(["Category", "$/vehicle", "Share", "Supplier category", "BIS scope"],
                             [[x["category"], usd(x["cost"]), pct(x["cost"] / tot, 0), x["supplier"], "yes" if x["connected"] else "—"] for x in inputs["bom"]] + [["**Total non-battery**", f"**{usd(tot)}**", "100%", "", ""]])
    ctx["structure_params"] = table(["Parameter"] + [s["id"] for s in inputs["structures"]],
                                    [["Name"] + [s["name"] for s in inputs["structures"]],
                                     ["Development"] + [musd(s["dev"]) for s in inputs["structures"]],
                                     ["Prototypes"] + [musd(s["proto"]) for s in inputs["structures"]],
                                     ["Certification and testing"] + [musd(s["cert"]) for s in inputs["structures"]],
                                     ["Tooling (capitalised)"] + [musd(s["tooling"]) for s in inputs["structures"]],
                                     ["Facility and equipment"] + [musd(s["facility"]) for s in inputs["structures"]],
                                     ["Months to SOP"] + [str(s["monthsToSop"]) for s in inputs["structures"]],
                                     ["Assembly conversion $/unit"] + [usd(s["conversion"]) for s in inputs["structures"]],
                                     ["Fixed manufacturing $/yr"] + [musd(s["fixedMfgY"]) for s in inputs["structures"]],
                                     ["BOM factor"] + [f"{s['bomFactor']:.2f}" for s in inputs["structures"]],
                                     ["Imported content / duty"] + [f"{pct(s['importShare'], 0)} @ {pct(s['dutyRate'], 0)}" for s in inputs["structures"]],
                                     ["Finished-vehicle duty"] + [pct(s["vehicleDuty"], 0) for s in inputs["structures"]],
                                     ["Royalty $/unit"] + [usd(s["royalty"]) for s in inputs["structures"]],
                                     ["Capacity units/yr"] + [n(s["capacity"]) for s in inputs["structures"]],
                                     ["IP"] + [s["ip"] for s in inputs["structures"]],
                                     ["Engineering responsibility"] + [s["engineering"] for s in inputs["structures"]]])
    ctx["benchmarks_table"] = table(["Vehicle", "Maker", "L × W × H (mm)", "kWh", "Range", "Price", "US status", "Takeaway", "Sources"],
                                    [[v["label"], v["maker"], f"{v['lengthMm']} × {v['widthMm']} × {v['heightMm']}" if v["lengthMm"] else "—", v["kwh"], v["range"], v["price"], v["us"], v["takeaway"], ", ".join(v["sources"])] for v in bench["vehicles"]])
    ctx["gates"] = "\n".join(
        f"### {g['id']} · {g['name']} ({g['window']}; {g['spend']})\n\n**Activities:** {'; '.join(g['activities'])}.\n\n**Acceptance criteria:** {'; '.join(g['criteria'])}.\n\n"
        + (f"**Standards applied conceptually:** {'; '.join(g['standards'])}.\n\n" if g["standards"] else "") + f"**Stop / go:** {g['stop']}\n" for g in roadmap["gates"])
    ctx["family_table"] = table(["Vehicle", "Purpose", "Contingent on"], [[f["name"], f["summary"], "; ".join(f["contingent"])] for f in roadmap["family"]])
    mb = vehicle["massBudgetKg"]
    sr = sum(x["kg"] for x in mb)
    lr = sr + sum((x.get("lrKg", x["kg"]) - x["kg"]) for x in mb)
    ctx["mass_table"] = table(["System", "kg (Standard Range)", "kg (Long Range)"], [[x["item"], x["kg"], x.get("lrKg", x["kg"])] for x in mb] + [["**Curb mass (estimate)**", f"**{sr:,}**", f"**{lr:,}**"]])
    g = vehicle["gvwr"]
    ctx["mass_sr"], ctx["mass_lr"] = f"{sr:,}", f"{lr:,}"
    ctx["gvwr_sr"] = f"{round(sr * 2.20462 + g['perSeatLb'] * g['seats'] + g['cargoLb']):,}"
    ctx["gvwr_lr"] = f"{round(lr * 2.20462 + g['perSeatLb'] * g['seats'] + g['cargoLb']):,}"
    s = {x["id"]: x["value"] for x in inputs["scalars"]}
    reg = {r["id"]: r for r in inputs["regScenarios"]}
    rng = lambda kwh: round(kwh * s["usable_fraction"] * 1000 / s["consumption_wh_mi"])  # noqa: E731
    ctx["range_sr"], ctx["range_lr"] = str(rng(reg["A"]["kwhStd"])), str(rng(reg["A"]["kwhLr"]))
    ctx["manifest_table"] = table(["File", "Brief reference", "Subject", "Intended use", "Crop box (px)", "Modifications"],
                                  [[f"`{d['file']}`", d["briefReference"], d["subject"], d["intendedUse"], ", ".join(map(str, d["cropBox"])), d["modifications"]] for d in manifest["derived"]])
    ctx["manifest_supplied"] = table(["Supplied file", "SHA-256", "Pixels", "Covers", "Note"],
                                     [[f"`{x['file']}`", f"`{x['sha256'][:16]}…`", "×".join(map(str, x["size"])), "; ".join(x["covers"]), x["note"]] for x in manifest["supplied"]])
    ctx["manifest_missing"] = table(["Reference", "Handling"], [[x["briefReference"], x["handling"]] for x in manifest["notSupplied"]])
    ctx["manifest_vectors"] = table(["File", "Origin", "Status"], [[f"`{x['file']}`", x["origin"], x["status"]] for x in manifest["generatedVectors"]])
    return ctx


TEMPLATE = """<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} — Simple Car</title>
<meta name="description" content="{description}">
<meta name="author" content="{author}">
<meta name="color-scheme" content="light">
<link rel="canonical" href="{canonical}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Simple Car">
<meta property="og:title" content="{title} — Simple Car">
<meta property="og:description" content="{description}">
<meta property="og:url" content="{canonical}">
<meta property="og:image" content="{site}/img/og/report.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{title} — Simple Car">
<meta name="twitter:description" content="{description}">
<meta name="twitter:image" content="{site}/img/og/report.png">
<meta name="theme-color" content="#0E0F11">
<link rel="icon" href="../favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="../css/site.css">
<script type="application/ld+json">{{"@context":"https://schema.org","@type":"Report","@id":"{canonical}","url":"{canonical}","name":"{json_title} — Simple Car","headline":"{json_title}","description":"{json_description}","datePublished":"{asof_iso}","version":"1.0.0","inLanguage":"en","license":"https://creativecommons.org/licenses/by/4.0/","author":{{"@type":"Person","name":"{author}","jobTitle":"{role}"}},"publisher":{{"@type":"Organization","name":"Corgi-Verse"}},"isPartOf":{{"@id":"{site}/#study"}}}}</script>
<style>.doc{{max-width:880px;padding:40px 0 80px}} .doc h1{{font-size:var(--step-3)}} .doc h2{{font-size:var(--step-2);margin-top:2em}} .doc h3{{margin-top:1.6em}}
.doc table{{margin:12px 0 24px}} .doc .table-wrap{{margin-bottom:8px}} .doc code{{font-family:var(--mono);font-size:.85em}} .doc blockquote{{border-left:4px solid var(--ink);margin:16px 0;padding:4px 0 4px 18px}}
.doc li{{margin:4px 0}} .doc p, .doc li{{max-width:76ch}}</style></head>
<body><a class="skip" href="#main">Skip to content</a>
<div class="notice" role="note"><div class="wrap">Independent speculative study. Not a company, product, offer or investment solicitation. Generated from the project data on build.</div></div>
<header class="site-header"><div class="wrap"><a class="brand" href="../" aria-label="Simple Car home"><img src="../brand/simple-car-wordmark.svg" alt="Simple Car" width="140" height="22"></a>
<nav class="site-nav" id="site-nav" aria-label="Primary" style="display:flex"><a href="../">Story</a><a href="../workshop.html">Workshop</a><a href="../data/">Data</a><a href="../study/">Study</a><a href="../licensing/">Licensing</a></nav></div></header>
<main id="main" class="wrap doc">{body}</main>
<footer class="page-footer" style="max-width:880px;margin:0 auto"><p>Study and analysis: Hayden Lindley, independent market researcher — US urban mobility. Version 1.0.0, {asof}. Licensed CC BY 4.0; code MIT. <a href="../study/">All reports</a> · <a href="../data/">Data and model</a> · <a href="../licensing/">Licensing</a></p></footer>
</body></html>"""


def render(md_text, ctx):
    def sub(m):
        k = m.group(1)
        if k not in ctx:
            raise KeyError(f"Unknown placeholder {{{{{k}}}}}")
        return ctx[k]
    filled = re.sub(r"(?<!\\)\{\{(\w+)\}\}", sub, md_text).replace("\\{{", "{{")
    body = markdown.markdown(filled, extensions=["tables", "toc", "sane_lists"])
    body = body.replace("<table>", '<div class="table-wrap"><table>').replace("</table>", "</table></div>")
    body = re.sub(r'<a href="(https?://[^"]+)"', r'<a href="\1" target="_blank" rel="noopener noreferrer"', body)
    return body, filled


def first_paragraph(md_text):
    lines = [l.strip() for l in md_text.splitlines()]
    for i, l in enumerate(lines):
        if l.startswith("#") or l.startswith("*") or l.startswith(">") or not l:
            continue
        if l.startswith("|") or l.startswith("-"):
            continue
        return re.sub(r"[*_`\[\]]", "", l)[:300]
    return "Simple Car study report."


def demote(md_text):
    lines = []
    for line in md_text.splitlines():
        m = re.match(r"^(#{1,5})\s+(.*)$", line)
        if m:
            lines.append("#" + line)
        else:
            lines.append(line)
    return "\n".join(lines)


def write_study(ctx, docs):
    parts = [
        "# Simple Car: an independent speculative automotive venture study", "",
        f"**Hayden Lindley** — {AUTHOR_ROLE}", "",
        "Version 1.0.0 · model inputs dated 2026-12-02 · published 2026-12-02", "",
        f"Canonical URL: {SITE}/ · Data: {SITE}/data/ · Licensing: {SITE}/licensing/", "",
        "Licensed CC BY 4.0 (text, data, original imagery). Code MIT. Reference imagery excluded — see the licensing page. AI-assisted research and build.", "",
        "> Simple Car is not a company, a product, an offer or an investment solicitation. Figures are modelled assumptions and scenario outputs, not quotations, measurements or forecasts.", "",
        "## Contents", "",
    ]
    for md in docs:
        title = md.read_text().splitlines()[0].lstrip("# ").strip()
        parts.append(f"- {title}")
    parts += ["", "---", ""]
    for md in docs:
        text = md.read_text()
        lines = text.splitlines()
        if lines and lines[0].startswith("# "):
            title = lines[0][2:].strip()
            text = "\n".join(lines[1:]).lstrip()
        else:
            title = md.stem
        _, filled = render(text, ctx)
        parts += [f"## {title}", "", demote(filled).strip(), "", "---", ""]
    parts += [
        "## Reuse and limitations", "",
        "The JSON inputs, CSV exports, workbook and JavaScript engine are published so the argument can be checked and reused. They are modelled assumptions and scenario outputs: no supplier quotation exists; demand and share are desk-research hypotheses; mass, range and crash performance are targets; scenario B is a hypothetical vehicle class that does not exist in US law.", "",
        f"Text, data and original imagery are licensed CC BY 4.0. Attribution: Lindley, Hayden (2026). *Simple Car: an independent speculative automotive venture study* (Version 1.0.0). Corgi-Verse. {SITE}/. Reference imagery supplied by third parties is excluded from that licence. The code in `site/js/` and `tools/` is MIT licensed. See {SITE}/licensing/ for the full provenance record.", "",
    ]
    out = ROOT / "site" / "downloads" / "simple-car-study.md"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text("\n".join(parts))
    return out


def main():
    ctx = build_context()
    OUT.mkdir(parents=True, exist_ok=True)
    built = 0
    docs = sorted(DOCS.glob("*.md"))
    asof_iso = "2026-12-02"
    for md in docs:
        text = md.read_text()
        title = text.splitlines()[0].lstrip("# ").strip()
        body, filled = render(text, ctx)
        desc = first_paragraph(filled)
        (OUT / (md.stem + ".html")).write_text(TEMPLATE.format(
            title=html.escape(title), body=body, description=html.escape(desc, quote=True),
            author=AUTHOR, role=AUTHOR_ROLE, canonical=f"{SITE}/reports/{md.stem}.html",
            site=SITE, asof=ctx["asof"], asof_iso=asof_iso,
            json_title=html.escape(title, quote=True), json_description=html.escape(desc, quote=True)))
        built += 1
    study = write_study(ctx, docs)
    print(f"rendered {built} reports to {OUT.relative_to(ROOT)}; wrote {study.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
