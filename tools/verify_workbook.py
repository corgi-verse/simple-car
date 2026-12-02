"""Independent cross-check of the Excel workbook against the JavaScript engine.

For each scenario: build the workbook with that selection, recalculate it in
LibreOffice (headless), read the computed values, run the JS engine for the same
selection and compare. Exits non-zero on any mismatch.

Run:  python3 tools/verify_workbook.py
"""
import json
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from openpyxl import load_workbook

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build_workbook  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]
SCENARIOS = [
    {},
    {"case": "downside"},
    {"case": "upside"},
    {"structure": "A"},
    {"structure": "B"},
    {"structure": "C"},
    {"structure": "E"},
    {"reg": "B"},
    {"channel": "dealer"},
    {"tariff": "high", "structure": "B"},
    {"terminalValue": True, "case": "upside", "structure": "C"},
]
METRICS = ["total_equity", "peak_burn", "npv", "npv_ex_tv", "req_msrp_std", "target_msrp_std", "floor_msrp_std", "be_volume", "ss_ebit_margin", "founders_after"]
DRIVERS = ["som", "unit_var_mfg", "sop"]
REL_TOL = 1e-6


def close(a, b):
    if a is None or b is None or isinstance(a, str) or isinstance(b, str):
        return (a in (None, "n/a", "not reachable")) and (b in (None, "n/a", "not reachable"))
    return abs(a - b) <= REL_TOL * max(1.0, abs(a), abs(b))


def main() -> int:
    if not shutil.which("soffice"):
        print("LibreOffice (soffice) not found; cannot recalculate workbook.")
        return 2
    js = json.loads(subprocess.check_output(["node", str(ROOT / "tools" / "engine_dump.mjs"), json.dumps(SCENARIOS)]))
    failures = 0
    with tempfile.TemporaryDirectory() as td:
        td = Path(td)
        for i, (opts, ref) in enumerate(zip(SCENARIOS, js)):
            src = td / f"s{i}.xlsx"
            info = build_workbook.build(src, {k: v for k, v in opts.items()})
            subprocess.run(["soffice", "--headless", "--calc", "--convert-to", "xlsx", "--outdir", str(td / "out"), str(src)],
                           check=True, capture_output=True)
            wb = load_workbook(td / "out" / src.name, data_only=True)
            names = {}
            for nm, dn in wb.defined_names.items():
                sheet, cell = list(dn.destinations)[0]
                names[nm] = wb[sheet][cell.replace("$", "")].value
            ann = wb["Annual"]
            ar = info["annual_rows"]
            xl_rev = [ann.cell(row=ar["revenue"], column=2 + j).value for j in range(10)]
            xl_ebit = [ann.cell(row=ar["ebit"], column=2 + j).value for j in range(10)]
            xl_eq = [ann.cell(row=ar["equity"], column=2 + j).value for j in range(10)]
            tco = wb["TCO"]
            xl_tco = [tco.cell(row=info["tco_total_row"], column=2 + j).value for j in range(info["tco_cols"])]
            checks = [wb["Checks"].cell(row=r, column=2).value for r in range(4, 9)]

            problems = []
            for k in METRICS + DRIVERS:
                if not close(names.get(k), ref[k]):
                    problems.append(f"{k}: excel={names.get(k)} js={ref[k]}")
            irr_x = names.get("irr_annual")
            if not close(irr_x if isinstance(irr_x, (int, float)) else None, ref["irr_annual"]):
                # Excel IRR may converge to a different root only if multiple exist; report it.
                problems.append(f"irr_annual: excel={irr_x} js={ref['irr_annual']}")
            for label, a, b in (("annual revenue", xl_rev, ref["annual_revenue"]), ("annual ebit", xl_ebit, ref["annual_ebit"]),
                                ("annual equity", xl_eq, ref["annual_equity"]), ("tco totals", xl_tco, ref["tco_totals"])):
                for j, (x, y) in enumerate(zip(a, b)):
                    if not close(x, y):
                        problems.append(f"{label}[{j}]: excel={x} js={y}")
            if not all(c is True for c in checks):
                problems.append(f"integrity checks: {checks}")
            status = "OK " if not problems else "FAIL"
            print(f"{status} {json.dumps(opts):45s} equity={ref['total_equity'] / 1e6:8.1f}M  req MSRP={ref['req_msrp_std']:9.0f}  NPV={ref['npv'] / 1e6:8.1f}M")
            for p in problems[:8]:
                print("     ", p)
            failures += bool(problems)
    print(f"\n{len(SCENARIOS) - failures}/{len(SCENARIOS)} scenarios match within relative tolerance {REL_TOL}.")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
