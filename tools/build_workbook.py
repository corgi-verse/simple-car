"""Build the formula-driven Excel workbook from site/data/*.json.

Every calculated cell is an Excel formula; inputs are blue on pale yellow and
can be edited. The structure mirrors site/js/model.js so the two can be
cross-checked (tools/verify_workbook.py).

Run:  python3 tools/build_workbook.py [--out path] [--set name=value ...]
"""
import argparse
import json
import os
import zipfile
from datetime import datetime
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.workbook.defined_name import DefinedName

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "site" / "data"
INP = json.loads((DATA / "model-inputs.json").read_text())
TCO = json.loads((DATA / "tco-inputs.json").read_text())
SRC = json.loads((DATA / "sources.json").read_text())

BLUE = Font(color="1F4E9E", bold=False)
BOLD = Font(bold=True)
H1 = Font(bold=True, size=16)
H2 = Font(bold=True, size=12)
GREY = Font(color="666666", italic=True)
INPUT_FILL = PatternFill("solid", fgColor="FFF7D6")
HEAD_FILL = PatternFill("solid", fgColor="EDE8DC")
CHECK_FILL = PatternFill("solid", fgColor="E3EFE0")
THIN = Side(style="thin", color="BBBBBB")
USD = '#,##0;[Red]-#,##0'
USDM = '#,##0.0,,"M";[Red]-#,##0.0,,"M"'
PCT = '0.0%'

N = INP["meta"]["quarters"]
Y0 = INP["meta"]["startYear"]
FIRST_COL = 4  # column D holds quarter 0


def name(wb, nm, sheet, cell):
    col = "".join(ch for ch in cell if ch.isalpha())
    row = "".join(ch for ch in cell if ch.isdigit())
    dn = DefinedName(nm, attr_text=f"'{sheet}'!${col}${row}")
    wb.defined_names[nm] = dn


def head(ws, row, values, fill=HEAD_FILL):
    for i, v in enumerate(values, start=1):
        c = ws.cell(row=row, column=i, value=v)
        c.font = BOLD
        c.fill = fill
        c.border = Border(bottom=THIN)


def as_input(cell, fmt=None):
    cell.font = BLUE
    cell.fill = INPUT_FILL
    if fmt:
        cell.number_format = fmt


def fmt_for(unit):
    if unit in ("share", "share/yr"):
        return PCT
    if unit.startswith("$"):
        return USD
    return '#,##0.###'


def build(out: Path, overrides: dict):
    wb = Workbook()

    # ------------------------------------------------------------------ README
    ws = wb.active
    ws.title = "README"
    ws["A1"] = "Simple Car — venture financial model"
    ws["A1"].font = H1
    lines = [
        f"As of {INP['meta']['asOf']}. Currency: {INP['meta']['currency']}. Horizon: {N} quarters from {Y0} Q1.",
        "Independent speculative study. Not an offer of securities, not a business plan of an existing company, not investment advice.",
        "No value in this workbook is a supplier quotation, signed agreement, investment commitment or measured cost.",
        "",
        "How to use",
        "1. Change selections on the 'Inputs' sheet (structure, case, regulatory scenario, tariff, channel).",
        "2. Edit any blue-on-yellow input. All other cells are formulas and recalculate.",
        "3. Sensitivity multipliers on 'Inputs' flex a driver on top of the selected case.",
        "4. 'Checks' must show TRUE: balance sheet balances every quarter; cash never below the minimum.",
        "",
        "Sheets",
        "Inputs – selections, sensitivity multipliers and the classified assumption ledger",
        "Structures / Cases / Scenarios – venture-structure, case, tariff and regulatory tables",
        "BOM – preliminary bill-of-materials structure and supplier-category map (engineering estimates)",
        "Drivers – market sizing (TAM/SAM/SOM), unit economics and active parameters",
        "Quarterly – 40-quarter P&L, cash flow, balance sheet and funding",
        "Annual – ten-year summary by calendar year",
        "Metrics – NPV, IRR (only if meaningful), funding, steady-state required price and break-even volume, dilution",
        "TCO – consumer total cost of ownership comparison",
        "Sources – dated source registry",
        "Checks – integrity checks and the web-engine cross-check values",
        "",
        "Classification of inputs: verified, corporate, source-estimate, engineering, creative, hypothetical, unresolved.",
        "Formulas mirror site/js/model.js; tools/verify_workbook.py recalculates this file in LibreOffice and compares results.",
    ]
    for i, t in enumerate(lines, start=3):
        ws.cell(row=i, column=1, value=t).font = H2 if t in ("How to use", "Sheets") else Font()
    ws.column_dimensions["A"].width = 120

    # ------------------------------------------------------------------ Inputs
    ws = wb.create_sheet("Inputs")
    ws["A1"] = "Selections and sensitivity"
    ws["A1"].font = H1
    d = INP["defaults"]
    sel = [
        ("sel_structure", "Venture structure (A–E)", overrides.get("structure", d["structure"]), "A B C D E"),
        ("sel_case", "Case", overrides.get("case", d["case"]), "downside base upside"),
        ("sel_reg", "Regulatory scenario", overrides.get("reg", d["reg"]), "A = existing law; B = hypothetical metropolitan class"),
        ("sel_tariff", "Tariff scenario", overrides.get("tariff", d["tariff"]), "case (follow case) | low | base | high"),
        ("sel_channel", "Retail channel", overrides.get("channel", d["channel"]), "direct | dealer"),
        ("sel_tv", "Include terminal value (TRUE/FALSE)", str(overrides.get("terminalValue", d["terminalValue"])).lower() == "true", "Off by default; see Metrics"),
        ("sens_volume", "Sensitivity: volume multiplier", float(overrides.get("sens_volume", 1)), "1 = case value"),
        ("sens_price", "Sensitivity: price multiplier", float(overrides.get("sens_price", 1)), ""),
        ("sens_battery", "Sensitivity: battery $/kWh multiplier", float(overrides.get("sens_battery", 1)), ""),
        ("sens_bom", "Sensitivity: non-battery BOM multiplier", float(overrides.get("sens_bom", 1)), ""),
        ("sens_devOverrun", "Sensitivity: additional engineering overrun", float(overrides.get("sens_devOverrun", 0)), "0.5 = +50%"),
        ("sens_delayQ", "Sensitivity: additional regulatory delay (quarters)", int(overrides.get("sens_delayQ", 0)), ""),
        ("sens_warranty", "Sensitivity: warranty rate override (blank = case)", overrides.get("sens_warranty", None), ""),
    ]
    head(ws, 3, ["Name", "Selection / input", "Value", "Notes"])
    r = 4
    for nm, label, val, note in sel:
        ws.cell(row=r, column=1, value=nm).font = GREY
        ws.cell(row=r, column=2, value=label)
        c = ws.cell(row=r, column=3, value=val)
        as_input(c)
        ws.cell(row=r, column=4, value=note).font = GREY
        name(wb, nm, "Inputs", f"C{r}")
        r += 1
    r += 1
    ws.cell(row=r, column=1, value="Assumption ledger").font = H1
    r += 1
    head(ws, r, ["Name", "Assumption", "Value", "Unit", "Group", "Class", "Confidence", "Sources", "Note"])
    r += 1
    for s in INP["scalars"]:
        val = overrides.get(s["id"], s["value"])
        ws.cell(row=r, column=1, value=s["id"]).font = GREY
        ws.cell(row=r, column=2, value=s["label"])
        c = ws.cell(row=r, column=3, value=val)
        as_input(c, fmt_for(s["unit"]))
        ws.cell(row=r, column=4, value=s["unit"])
        ws.cell(row=r, column=5, value=s["group"])
        ws.cell(row=r, column=6, value=s["class"])
        ws.cell(row=r, column=7, value=s["confidence"])
        ws.cell(row=r, column=8, value=", ".join(s.get("sources", [])))
        ws.cell(row=r, column=9, value=s.get("note", "")).font = GREY
        name(wb, s["id"], "Inputs", f"C{r}")
        r += 1
    for col, w in zip("ABCDEFGHI", (22, 52, 16, 14, 16, 16, 12, 14, 70)):
        ws.column_dimensions[col].width = w
    ws.freeze_panes = "A4"

    # ------------------------------------------------------------------ Structures
    ws = wb.create_sheet("Structures")
    ws["A1"] = "Venture structures (engineering estimates; no partner engaged)"
    ws["A1"].font = H1
    sts = INP["structures"]
    head(ws, 3, ["Parameter", "Unit"] + [s["id"] for s in sts])
    params = [("name", "", None), ("dev", "$", USD), ("proto", "$", USD), ("cert", "$", USD), ("tooling", "$", USD), ("facility", "$", USD),
              ("monthsToSop", "months", "0"), ("conversion", "$/unit", USD), ("fixedMfgY", "$/yr", USD), ("bomFactor", "x", "0.00"),
              ("importShare", "share", PCT), ("dutyRate", "share", PCT), ("vehicleDuty", "share", PCT), ("royalty", "$/unit", USD), ("capacity", "units/yr", "#,##0")]
    for i, (p, unit, f) in enumerate(params, start=4):
        ws.cell(row=i, column=1, value=p)
        ws.cell(row=i, column=2, value=unit)
        for j, s in enumerate(sts, start=3):
            c = ws.cell(row=i, column=j, value=s[p])
            if p != "name":
                as_input(c, f)
    STRUCT_ROWS = {p: i for i, (p, _, _) in enumerate(params, start=4)}
    i = 4 + len(params) + 1
    for k in ("short", "ip", "engineering", "partner", "notes"):
        ws.cell(row=i, column=1, value=k)
        for j, s in enumerate(sts, start=3):
            c = ws.cell(row=i, column=j, value=s[k])
            c.alignment = Alignment(wrap_text=True, vertical="top")
        i += 1
    ws.column_dimensions["A"].width = 16
    for j in range(3, 8):
        ws.column_dimensions[get_column_letter(j)].width = 30

    # ------------------------------------------------------------------ Scenarios
    ws = wb.create_sheet("Scenarios")
    ws["A1"] = "Cases, tariff and regulatory scenarios"
    ws["A1"].font = H1
    cases = INP["cases"]
    head(ws, 3, ["Case parameter"] + [c["id"] for c in cases])
    CASE_ROWS = {}
    for i, p in enumerate(["volume", "price", "battery", "bom", "warranty", "devOverrun", "delayQ", "tariff"], start=4):
        ws.cell(row=i, column=1, value=p)
        for j, c in enumerate(cases, start=2):
            as_input(ws.cell(row=i, column=j, value=c[p]))
        CASE_ROWS[p] = i
    tfs = INP["tariffScenarios"]
    head(ws, 14, ["Tariff parameter"] + [t["id"] for t in tfs])
    TF_ROWS = {}
    for i, p in enumerate(["dutyMult", "batteryMult"], start=15):
        ws.cell(row=i, column=1, value=p)
        for j, t in enumerate(tfs, start=2):
            as_input(ws.cell(row=i, column=j, value=t[p]))
        TF_ROWS[p] = i
    regs = INP["regScenarios"]
    head(ws, 19, ["Regulatory parameter"] + [g["id"] for g in regs])
    RG_ROWS = {}
    for i, p in enumerate(["bomDelta", "kwhStd", "kwhLr", "certFactor", "samFactor", "delayQ"], start=20):
        ws.cell(row=i, column=1, value=p)
        for j, g in enumerate(regs, start=2):
            as_input(ws.cell(row=i, column=j, value=g[p]))
        RG_ROWS[p] = i
    ws.cell(row=27, column=1, value="Scenario B is HYPOTHETICAL: no metropolitan vehicle class exists in US law.").font = GREY
    ws.column_dimensions["A"].width = 22

    # ------------------------------------------------------------------ BOM
    ws = wb.create_sheet("BOM")
    ws["A1"] = "Preliminary BOM structure and supplier-category map (non-battery, per vehicle)"
    ws["A1"].font = H1
    ws["A2"] = "Engineering estimates for planning only. No supplier quotations have been requested or received."
    ws["A2"].font = GREY
    head(ws, 4, ["ID", "Category", "Estimated cost ($)", "Supplier category", "Basis", "Connected-vehicle relevant (BIS)"])
    for i, b in enumerate(INP["bom"], start=5):
        ws.cell(row=i, column=1, value=b["id"])
        ws.cell(row=i, column=2, value=b["category"])
        as_input(ws.cell(row=i, column=3, value=b["cost"]), USD)
        ws.cell(row=i, column=4, value=b["supplier"])
        ws.cell(row=i, column=5, value=b["basis"])
        ws.cell(row=i, column=6, value="yes" if b["connected"] else "no")
    last = 4 + len(INP["bom"])
    ws.cell(row=last + 1, column=2, value="Total non-battery BOM").font = BOLD
    c = ws.cell(row=last + 1, column=3, value=f"=SUM(C5:C{last})")
    c.number_format = USD
    c.font = BOLD
    name(wb, "bom_base", "BOM", f"C{last + 1}")
    for col, w in zip("ABCDEF", (14, 56, 18, 48, 14, 26)):
        ws.column_dimensions[col].width = w

    # ------------------------------------------------------------------ Drivers
    ws = wb.create_sheet("Drivers")
    ws["A1"] = "Active parameters, market sizing and unit economics"
    ws["A1"].font = H1
    head(ws, 3, ["Name", "Value", "Formula meaning"])
    rows = []

    def idx(sheet, row, ncols, selname, header_row):
        last_col = get_column_letter(2 + ncols - 1) if sheet != "Structures" else get_column_letter(3 + ncols - 1)
        first_col = "C" if sheet == "Structures" else "B"
        return f"=INDEX('{sheet}'!${first_col}${row}:${last_col}${row},MATCH({selname},'{sheet}'!${first_col}${header_row}:${last_col}${header_row},0))"

    for p, _, _ in params[1:]:
        rows.append((f"st_{p}", idx("Structures", STRUCT_ROWS[p], len(sts), "sel_structure", 3), f"Selected structure: {p}", None))
    for p in ["volume", "price", "battery", "bom", "warranty", "devOverrun", "delayQ", "tariff"]:
        rows.append((f"cs_{p}", idx("Scenarios", CASE_ROWS[p], len(cases), "sel_case", 3), f"Selected case: {p}", None))
    rows.append(("tariff_id", '=IF(sel_tariff="case",cs_tariff,sel_tariff)', "Active tariff scenario", None))
    for p in ["dutyMult", "batteryMult"]:
        rows.append((f"tf_{p}", idx("Scenarios", TF_ROWS[p], len(tfs), "tariff_id", 14), f"Tariff: {p}", None))
    for p in ["bomDelta", "kwhStd", "kwhLr", "certFactor", "samFactor", "delayQ"]:
        rows.append((f"rg_{p}", idx("Scenarios", RG_ROWS[p], len(regs), "sel_reg", 19), f"Regulatory: {p}", None))
    rows += [
        ("volM", "=cs_volume*sens_volume", "Volume multiplier", "0.00"),
        ("priceM", "=cs_price*sens_price", "Price multiplier", "0.00"),
        ("battM", "=cs_battery*sens_battery*tf_batteryMult", "Battery cost multiplier", "0.00"),
        ("bomM", "=cs_bom*sens_bom", "BOM multiplier", "0.00"),
        ("warranty_eff", '=IF(sens_warranty="",cs_warranty,sens_warranty)', "Warranty rate", PCT),
        ("overrun", "=cs_devOverrun+sens_devOverrun", "Engineering overrun", PCT),
        ("delay_q", "=cs_delayQ+rg_delayQ+sens_delayQ", "Total regulatory delay (quarters)", "0"),
        ("tam_consumer", "=us_lv_sales*under30k_share", "TAM: new sales under $30k", "#,##0"),
        ("sam_consumer", "=tam_consumer*metro_share*body_acceptance*bev_acceptance*rg_samFactor", "SAM: consumer", "#,##0"),
        ("sam_fleet", "=fleet_tam*fleet_bev_fit*rg_samFactor", "SAM: fleet", "#,##0"),
        ("sam", "=sam_consumer+sam_fleet", "SAM total", "#,##0"),
        ("som", "=sam*entrant_share", "SOM (steady-state demand)", "#,##0"),
        ("fleet_share", "=sam_fleet/sam", "Fleet share of volume", PCT),
        ("demand_units", "=som*volM", "Demand after case multiplier", "#,##0"),
        ("steady_units", "=MIN(demand_units,st_capacity)", "Steady-state units (capacity-capped)", "#,##0"),
        ("sop", "=ROUND(st_monthsToSop/3,0)+delay_q", "Start-of-production quarter index (0 = 2027 Q1)", "0"),
        ("bom_nb", "=(bom_base+rg_bomDelta)*st_bomFactor*bomM", "Non-battery BOM per unit", USD),
        ("batt_cost_kwh", "=battery_cost_kwh*battM", "Battery $/kWh", USD),
        ("kwh_avg", "=rg_kwhStd*(1-lr_mix)+rg_kwhLr*lr_mix", "Average pack kWh", "0.0"),
        ("battery_avg", "=batt_cost_kwh*kwh_avg", "Battery cost per unit", USD),
        ("materials", "=bom_nb+battery_avg", "Material per unit", USD),
        ("duty_components", "=bom_nb*st_importShare*st_dutyRate*tf_dutyMult", "Component duties per unit", USD),
        ("vehicle_duty", "=st_vehicleDuty*tf_dutyMult*(materials+st_conversion)", "Finished-vehicle duty per unit", USD),
        ("scrap_unit", "=scrap_rate*materials", "Scrap per unit", USD),
        ("unit_var_mfg", "=materials+duty_components+vehicle_duty+logistics_inbound+st_conversion+st_royalty+scrap_unit", "Variable manufacturing cost per unit", USD),
        ("p_std", "=msrp_std*priceM", "MSRP Standard Range", USD),
        ("p_avg", "=p_std+lr_mix*lr_premium", "Blended MSRP", USD),
        ("net_factor", '=1-fleet_share*fleet_discount-IF(sel_channel="dealer",(1-fleet_share)*dealer_margin,0)', "Net revenue factor", "0.0000"),
        ("net_price_unit", "=p_avg*net_factor", "Net revenue per unit", USD),
        ("channel_var_unit", '=(1-fleet_share)*IF(sel_channel="direct",direct_cost_unit,dealer_support_unit)+outbound_unit', "Channel variable cost per unit", USD),
        ("other_var_unit", "=marketing_unit+insurance_unit", "Other variable cost per unit", USD),
        ("w_rate", "=warranty_eff+recall_rate", "Warranty + recall rate", PCT),
        ("dev_total", "=(st_dev+st_proto+st_cert*rg_certFactor)*(1+overrun)", "Development, prototypes and certification", USD),
        ("delay_total", "=delay_q*delay_cost_q", "Regulatory delay cost", USD),
    ]
    for i, (nm, f, desc, nf) in enumerate(rows, start=4):
        ws.cell(row=i, column=1, value=nm).font = GREY
        c = ws.cell(row=i, column=2, value=f)
        if nf:
            c.number_format = nf
        ws.cell(row=i, column=3, value=desc)
        name(wb, nm, "Drivers", f"B{i}")
    ws.column_dimensions["A"].width = 20
    ws.column_dimensions["B"].width = 18
    ws.column_dimensions["C"].width = 60

    # ------------------------------------------------------------------ Quarterly
    ws = wb.create_sheet("Quarterly")
    ws["A1"] = "Quarterly model (all values $ unless noted)"
    ws["A1"].font = H1
    cols = [get_column_letter(FIRST_COL + q) for q in range(N)]
    FC, LC = cols[0], cols[-1]
    ws["A3"], ws["A4"], ws["A5"] = "Quarter index", "Year", "Period"
    for q, col in enumerate(cols):
        ws[f"{col}3"] = q
        ws[f"{col}4"] = Y0 + q // 4
        ws[f"{col}5"] = f"{Y0 + q // 4} Q{q % 4 + 1}"
        ws[f"{col}5"].font = BOLD
        ws.column_dimensions[col].width = 13
    ws.column_dimensions["A"].width = 34
    ws.column_dimensions["B"].width = 4
    ws.column_dimensions["C"].width = 4

    R = {}
    spec = [
        ("Volume", None),
        ("prod", "=IF({c}$3>=sop,1,0)"),
        ("ramp", "=IF({c}{prod}=0,0,IF(INT(({c}$3-sop)/4)=0,ramp_y1,IF(INT(({c}$3-sop)/4)=1,ramp_y2,1)))"),
        ("units", "=steady_units/4*{c}{ramp}"),
        ("vip_open", "first:0|=({p}{vip_open}+{p}{units})"),
        ("Income statement", None),
        ("veh_rev_msrp", "={c}{units}*p_avg"),
        ("veh_rev", "={c}{units}*net_price_unit"),
        ("parts_rev", "={c}{vip_open}*parts_rev_vip_y/4"),
        ("revenue", "={c}{veh_rev}+{c}{parts_rev}"),
        ("var_cogs", "={c}{units}*unit_var_mfg"),
        ("parts_cogs", "={c}{parts_rev}*(1-parts_margin)"),
        ("wr_accrual", "={c}{veh_rev}*w_rate"),
        ("fixed_mfg", "={c}{prod}*st_fixedMfgY/4"),
        ("dep", "=IF(AND({c}$3>=sop,{c}$3<sop+tooling_life_q),st_tooling/tooling_life_q,0)+IF(AND({c}$3>=sop,{c}$3<sop+facility_life_q),st_facility/facility_life_q,0)"),
        ("cogs", "={c}{var_cogs}+{c}{parts_cogs}+{c}{wr_accrual}+{c}{fixed_mfg}+{c}{dep}"),
        ("gross", "={c}{revenue}-{c}{cogs}"),
        ("rd", "=IF({c}$3<sop,(dev_total+delay_total)/sop,0)+{c}{prod}*sustaining_eng_y/4"),
        ("sd", "={c}{units}*(channel_var_unit+other_var_unit)+IF(AND({c}$3>=sop-4,{c}$3<sop),marketing_launch/4,0)+{c}{prod}*(marketing_fixed_y+insurance_y+service_network_y)/4"),
        ("ga", "=IF({c}$3<sop,ga_pre_q,ga_post_q)+{c}{prod}*software_y/4"),
        ("opex", "={c}{rd}+{c}{sd}+{c}{ga}"),
        ("ebit", "={c}{gross}-{c}{opex}"),
        ("ebitda", "={c}{ebit}+{c}{dep}"),
        ("contribution", "={c}{revenue}-{c}{var_cogs}-{c}{parts_cogs}-{c}{wr_accrual}-{c}{units}*(channel_var_unit+other_var_unit)"),
        ("nol_open", "first:0|={p}{nol_close}"),
        ("nol_use", "=IF({c}{ebit}>0,MIN({c}{nol_open},nol_limit*{c}{ebit}),0)"),
        ("tax", "=IF({c}{ebit}>0,tax_rate*({c}{ebit}-{c}{nol_use}),0)"),
        ("nol_close", "=IF({c}{ebit}>0,{c}{nol_open}-{c}{nol_use},{c}{nol_open}-{c}{ebit})"),
        ("ni", "={c}{ebit}-{c}{tax}"),
        ("Cash flow and funding", None),
        ("capex", "=IF(AND({c}$3>=sop-tooling_lead_q,{c}$3<sop),st_tooling/tooling_lead_q,0)+IF(AND({c}$3>=sop-facility_lead_q,{c}$3<sop),st_facility/facility_lead_q,0)"),
        ("inv", "=({c}{var_cogs}+{c}{parts_cogs})*inventory_days/91.25"),
        ("ar", "={c}{veh_rev}*fleet_share*fleet_ar_days/91.25"),
        ("ap", "={c}{units}*materials*ap_days/91.25"),
        ("claims", "=IF({c}$3=0,0,SUM(OFFSET(${FC}${wr_accrual},0,MAX(0,{c}$3-claims_quarters),1,{c}$3-MAX(0,{c}$3-claims_quarters)))/claims_quarters)"),
        ("wr_liab", "first:={c}{wr_accrual}-{c}{claims}|={p}{wr_liab}+{c}{wr_accrual}-{c}{claims}"),
        ("cfo", "first:={c}{ni}+{c}{dep}-{c}{ar}-{c}{inv}+{c}{ap}+{c}{wr_liab}|={c}{ni}+{c}{dep}-({c}{ar}-{p}{ar})-({c}{inv}-{p}{inv})+({c}{ap}-{p}{ap})+({c}{wr_liab}-{p}{wr_liab})"),
        ("fcf", "={c}{cfo}-{c}{capex}"),
        ("cash_open", "first:0|={p}{cash}"),
        ("equity", "=MAX(0,min_cash-({c}{cash_open}+{c}{fcf}))"),
        ("cash", "={c}{cash_open}+{c}{fcf}+{c}{equity}"),
        ("cum_fcf", "first:={c}{fcf}|={p}{cum_fcf}+{c}{fcf}"),
        ("fcf_irr", "={c}{fcf}+IF(AND({c}$3=" + str(N - 1) + ",sel_tv),tv,0)"),
        ("Balance sheet", None),
        ("ppe", "first:={c}{capex}-{c}{dep}|={p}{ppe}+{c}{capex}-{c}{dep}"),
        ("assets", "={c}{cash}+{c}{ar}+{c}{inv}+{c}{ppe}"),
        ("liabilities", "={c}{ap}+{c}{wr_liab}"),
        ("paid_in", "first:={c}{equity}|={p}{paid_in}+{c}{equity}"),
        ("retained", "first:={c}{ni}|={p}{retained}+{c}{ni}"),
        ("book_equity", "={c}{paid_in}+{c}{retained}"),
        ("bs_check", "=ROUND({c}{assets}-{c}{liabilities}-{c}{book_equity},2)"),
    ]
    labels = {
        "prod": "In production (1/0)", "ramp": "Ramp factor", "units": "Units built and sold", "vip_open": "Vehicles in operation (opening)",
        "veh_rev_msrp": "Vehicle revenue at MSRP", "veh_rev": "Net vehicle revenue", "parts_rev": "Parts revenue", "revenue": "Total revenue",
        "var_cogs": "Variable manufacturing cost", "parts_cogs": "Parts cost", "wr_accrual": "Warranty + recall accrual", "fixed_mfg": "Fixed manufacturing overhead",
        "dep": "Depreciation", "cogs": "Cost of sales", "gross": "Gross profit", "rd": "R&D (development, certification, sustaining, delay)",
        "sd": "Selling, distribution, service, liability insurance", "ga": "G&A incl. software operations", "opex": "Operating expenses", "ebit": "EBIT",
        "ebitda": "EBITDA", "contribution": "Contribution margin", "nol_open": "NOL opening", "nol_use": "NOL used", "tax": "Income tax", "nol_close": "NOL closing",
        "ni": "Net income", "capex": "Capital expenditure", "inv": "Inventory", "ar": "Receivables", "ap": "Payables", "claims": "Warranty/recall claims paid",
        "wr_liab": "Warranty/recall reserve", "cfo": "Cash flow from operations", "fcf": "Free cash flow (pre-financing)", "cash_open": "Cash opening",
        "equity": "Equity required (just-in-time)", "cash": "Cash closing", "cum_fcf": "Cumulative free cash flow", "fcf_irr": "Cash flow for IRR (incl. terminal value if selected)", "ppe": "Net PP&E (tooling, facility)",
        "assets": "Total assets", "liabilities": "Total liabilities", "paid_in": "Paid-in capital", "retained": "Retained earnings", "book_equity": "Book equity",
        "bs_check": "Balance check (should be 0)",
    }
    row = 7
    for key, _ in spec:
        R[key] = row
        row += 1
    for key, f in spec:
        rr = R[key]
        if f is None:
            ws.cell(row=rr, column=1, value=key).font = H2
            continue
        ws.cell(row=rr, column=1, value=labels.get(key, key))
        first_f, rest_f = (f[len("first:"):].split("|", 1) if f.startswith("first:") else (f, f))
        for q, col in enumerate(cols):
            tmpl = first_f if q == 0 else rest_f
            p = cols[q - 1] if q > 0 else None
            expr = tmpl.format(c=col, p=p, FC=FC, **{k: v for k, v in R.items()})
            if not expr.startswith("="):
                expr = float(expr) if expr.replace(".", "").isdigit() else expr
            c = ws.cell(row=rr, column=FIRST_COL + q, value=expr)
            c.number_format = "0.00" if key in ("ramp", "prod") else ('#,##0' if key in ("units", "vip_open") else USD)
    ws.freeze_panes = "D6"

    # ------------------------------------------------------------------ Annual
    wa = wb.create_sheet("Annual")
    wa["A1"] = "Annual summary"
    wa["A1"].font = H1
    years = [Y0 + i for i in range(N // 4)]
    head(wa, 3, ["Line"] + [str(y) for y in years] + ["Total"])
    flow_keys = ["units", "revenue", "veh_rev", "parts_rev", "cogs", "gross", "contribution", "rd", "sd", "ga", "opex", "ebit", "ebitda", "tax", "ni", "capex", "cfo", "fcf", "equity"]
    stock_keys = ["cash", "inv", "ar", "ppe", "ap", "wr_liab", "assets", "liabilities", "book_equity", "bs_check", "cum_fcf"]
    ANN = {}
    rr = 4
    for k in flow_keys + stock_keys:
        wa.cell(row=rr, column=1, value=labels.get(k, k) + (" (year end)" if k in stock_keys else ""))
        for j, y in enumerate(years):
            colA = get_column_letter(2 + j)
            if k in flow_keys:
                f = f"=SUMIF(Quarterly!${FC}$4:${LC}$4,{y},Quarterly!${FC}${R[k]}:${LC}${R[k]})"
            else:
                qcol = cols[j * 4 + 3]
                f = f"=Quarterly!{qcol}{R[k]}"
            c = wa.cell(row=rr, column=2 + j, value=f)
            c.number_format = '#,##0' if k == "units" else USDM
        if k in flow_keys:
            tc = wa.cell(row=rr, column=2 + len(years), value=f"=SUM(B{rr}:{get_column_letter(1 + len(years))}{rr})")
            tc.number_format = '#,##0' if k == "units" else USDM
        ANN[k] = rr
        rr += 1
    wa.column_dimensions["A"].width = 44
    for j in range(len(years) + 1):
        wa.column_dimensions[get_column_letter(2 + j)].width = 12

    # ------------------------------------------------------------------ Metrics
    wm = wb.create_sheet("Metrics")
    wm["A1"] = "Results"
    wm["A1"].font = H1
    F = lambda k: f"Quarterly!${FC}${R[k]}:${LC}${R[k]}"  # noqa: E731
    win = f"IF(sop+11>{N - 1},{N - 4},sop+8)"
    off = lambda k: f"SUM(OFFSET(Quarterly!${FC}${R[k]},0,win_start,1,4))"  # noqa: E731
    met = [
        ("rq", "=(1+discount_rate)^(1/4)-1", "Quarterly discount rate", PCT),
        ("total_equity", f"=SUM({F('equity')})", "Total equity required (10 years)", USDM),
        ("peak_burn", f"=-MIN(0,MIN({F('cum_fcf')}))", "Peak cumulative cash burn", USDM),
        ("npv_ex_tv", f"=NPV(rq,{F('fcf')})", "NPV of free cash flow, excl. terminal value", USDM),
        ("last_year_fcf", f"=SUM(Quarterly!{cols[-4]}{R['fcf']}:{LC}{R['fcf']})", "Final-year free cash flow", USDM),
        ("tv", "=IF(discount_rate>terminal_growth,last_year_fcf*(1+terminal_growth)/(discount_rate-terminal_growth),0)", "Terminal value at horizon", USDM),
        ("tv_pv", f"=tv/(1+rq)^{N}", "Present value of terminal value", USDM),
        ("npv", "=npv_ex_tv+IF(sel_tv,tv_pv,0)", "NPV (selected)", USDM),
        ("irr_note", f'=IF(AND(MIN({F("fcf_irr")})<0,MAX({F("fcf_irr")})>0),"computable","not meaningful: no sign change")', "IRR status", None),
        ("irr_annual", f'=IF(irr_note="computable",IFERROR((1+IRR({F("fcf_irr")},-0.1))^4-1,IFERROR((1+IRR({F("fcf_irr")},0.02))^4-1,IFERROR((1+IRR({F("fcf_irr")},-0.3))^4-1,"n/a"))),"n/a")', "IRR, annualised (incl. TV only if selected)", PCT),
        ("win_start", f"={win}", "Steady-state window start (quarter index)", "0"),
        ("ss_units", f"={off('units')}", "Steady-state units (4 quarters)", "#,##0"),
        ("ss_fixed", f"={off('fixed_mfg')}+{off('dep')}+{off('rd')}+{off('ga')}+SUM(OFFSET(Quarterly!${FC}${R['prod']},0,win_start,1,4))*(marketing_fixed_y+insurance_y+service_network_y)/4", "Steady-state fixed costs", USDM),
        ("ss_parts_profit", f"={off('parts_rev')}-{off('parts_cogs')}", "Steady-state parts profit", USDM),
        ("ss_v", "=unit_var_mfg+channel_var_unit+other_var_unit", "Variable cost per unit (all-in)", USD),
        ("ss_unit_margin", "=net_factor*p_avg*(1-w_rate)-ss_v", "Unit contribution at modeled price", USD),
        ("req_msrp_std", "=((ss_fixed-ss_parts_profit)/ss_units+ss_v)/(net_factor*(1-w_rate))-lr_mix*lr_premium", "Required MSRP (Standard Range) for steady-state EBIT break-even", USD),
        ("target_msrp_std", "=((ss_fixed-ss_parts_profit)/ss_units+ss_v)/(net_factor*(1-w_rate-target_ebit_margin))-lr_mix*lr_premium", "MSRP for target EBIT margin", USD),
        ("floor_msrp_std", "=ss_v/(net_factor*(1-w_rate))-lr_mix*lr_premium", "Variable-cost floor MSRP", USD),
        ("be_volume", '=IF(ss_unit_margin>0,(ss_fixed-ss_parts_profit)/ss_unit_margin,"not reachable")', "Break-even annual volume at modeled price", "#,##0"),
        ("ss_ebit_margin", f"=IF({off('revenue')}=0,0,{off('ebit')}/{off('revenue')})", "Steady-state EBIT margin", PCT),
        ("aspiration_gap", "=req_msrp_std-aspirational_high", "Gap between required MSRP and $18,995 aspiration", USD),
        ("end_cash", f"=Quarterly!{LC}{R['cash']}", "Cash at horizon", USDM),
        ("cum_fcf_end", f"=Quarterly!{LC}{R['cum_fcf']}", "Cumulative free cash flow at horizon", USDM),
    ]
    head(wm, 3, ["Name", "Value", "Meaning"])
    for i, (nm, f, desc, nf) in enumerate(met, start=4):
        wm.cell(row=i, column=1, value=nm).font = GREY
        c = wm.cell(row=i, column=2, value=f)
        if nf:
            c.number_format = nf
        wm.cell(row=i, column=3, value=desc)
        name(wb, nm, "Metrics", f"B{i}")
    rr = 4 + len(met) + 2
    wm.cell(row=rr, column=1, value="Illustrative dilution (HYPOTHETICAL pre-money values; not offers)").font = H2
    rr += 1
    head(wm, rr, ["Round", "Years", "Pre-money", "Amount", "Post-money", "Investor share", "Founders after"])
    rr += 1
    prev_f = None
    for rd in INP["rounds"]:
        wm.cell(row=rr, column=1, value=rd["label"])
        wm.cell(row=rr, column=2, value=f"{rd['fromYear']}–{rd['toYear']}")
        as_input(wm.cell(row=rr, column=3, value=rd["preMoney"]), USDM)
        cols_in = [get_column_letter(2 + (y - Y0)) for y in range(rd["fromYear"], rd["toYear"] + 1)]
        amt = "=" + "+".join(f"Annual!{c}{ANN['equity']}" for c in cols_in)
        wm.cell(row=rr, column=4, value=amt).number_format = USDM
        wm.cell(row=rr, column=5, value=f"=C{rr}+D{rr}").number_format = USDM
        wm.cell(row=rr, column=6, value=f"=IF(D{rr}>0,D{rr}/E{rr},0)").number_format = PCT
        base = "1" if prev_f is None else f"G{prev_f}"
        wm.cell(row=rr, column=7, value=f"={base}*IF(D{rr}>0,C{rr}/E{rr},1)").number_format = PCT
        prev_f = rr
        rr += 1
    name(wb, "founders_after", "Metrics", f"G{prev_f}")
    wm.column_dimensions["A"].width = 30
    wm.column_dimensions["B"].width = 18
    wm.column_dimensions["C"].width = 64
    for col in "DEFG":
        wm.column_dimensions[col].width = 16

    # ------------------------------------------------------------------ TCO
    wt = wb.create_sheet("TCO")
    wt["A1"] = "Consumer total cost of ownership"
    wt["A1"].font = H1
    wt["A2"] = "Estimates for comparison only. Prices for Simple Car are model outputs, not offers."
    wt["A2"].font = GREY
    head(wt, 4, ["Common input", "Value", "Unit", "Class", "Sources"])
    for i, c in enumerate(TCO["common"], start=5):
        wt.cell(row=i, column=1, value=c["label"])
        as_input(wt.cell(row=i, column=2, value=c["value"]), fmt_for(c["unit"]))
        wt.cell(row=i, column=3, value=c["unit"])
        wt.cell(row=i, column=4, value=c["class"])
        wt.cell(row=i, column=5, value=", ".join(c.get("sources", [])))
        name(wb, "tco_" + c["id"], "TCO", f"B{i}")
    r0 = 5 + len(TCO["common"]) + 1
    wt.cell(row=r0, column=1, value="Include home charger for BEVs (TRUE/FALSE)")
    as_input(wt.cell(row=r0, column=2, value=True))
    name(wb, "tco_charger_on", "TCO", f"B{r0}")
    r0 += 2
    vrows = ["Vehicle", "Price ($)", "Kind", "Wh/mi", "mpg", "Insurance factor", "Maintenance $/mi", "Residual share after 5 yrs", "Used (TRUE/FALSE)",
             "Upfront incl. tax and fees", "Principal", "APR", "Monthly payment", "Months held", "Loan balance at sale", "Interest paid", "Residual value",
             "Depreciation incl. tax/fees", "Energy", "Insurance", "Maintenance", "Home charger", "TOTAL COST OF OWNERSHIP", "Per mile", "Per month"]
    for i, t in enumerate(vrows):
        wt.cell(row=r0 + i, column=1, value=t).font = BOLD if t in ("Vehicle", "TOTAL COST OF OWNERSHIP") else Font()
    V = {t: r0 + i for i, t in enumerate(vrows)}
    for j, v in enumerate(TCO["vehicles"]):
        col = get_column_letter(2 + j)
        wt.cell(row=V["Vehicle"], column=2 + j, value=v["label"]).alignment = Alignment(wrap_text=True)
        price = v["price"]
        if price == "model:msrp":
            pc = wt.cell(row=V["Price ($)"], column=2 + j, value="=p_std")
        elif price == "model:required":
            pc = wt.cell(row=V["Price ($)"], column=2 + j, value="=req_msrp_std")
        else:
            pc = wt.cell(row=V["Price ($)"], column=2 + j, value=price)
            as_input(pc)
        pc.number_format = USD
        wt.cell(row=V["Kind"], column=2 + j, value=v["kind"])
        as_input(wt.cell(row=V["Wh/mi"], column=2 + j, value=v.get("whMi", 0)))
        as_input(wt.cell(row=V["mpg"], column=2 + j, value=v.get("mpg", 0)))
        as_input(wt.cell(row=V["Insurance factor"], column=2 + j, value=v["insFactor"]))
        as_input(wt.cell(row=V["Maintenance $/mi"], column=2 + j, value=v["maintMi"]))
        as_input(wt.cell(row=V["Residual share after 5 yrs"], column=2 + j, value=v["residual5"]), PCT)
        as_input(wt.cell(row=V["Used (TRUE/FALSE)"], column=2 + j, value=bool(v["used"])))
        c = lambda k: f"{col}{V[k]}"  # noqa: E731
        f = {
            "Upfront incl. tax and fees": f"={c('Price ($)')}*(1+tco_sales_tax)+tco_fees",
            "Principal": f"={c('Upfront incl. tax and fees')}*(1-tco_down_share)",
            "APR": f"=IF({c('Used (TRUE/FALSE)')},tco_apr_used,tco_apr_new)",
            "Monthly payment": f"={c('Principal')}*({c('APR')}/12)/(1-(1+{c('APR')}/12)^(-tco_term_months))",
            "Months held": "=MIN(tco_years*12,tco_term_months)",
            "Loan balance at sale": f"={c('Principal')}*(1+{c('APR')}/12)^{c('Months held')}-{c('Monthly payment')}*((1+{c('APR')}/12)^{c('Months held')}-1)/({c('APR')}/12)",
            "Interest paid": f"={c('Monthly payment')}*{c('Months held')}-({c('Principal')}-{c('Loan balance at sale')})",
            "Residual value": f"={c('Price ($)')}*(1-(1-{c('Residual share after 5 yrs')}^(1/5)))^tco_years",
            "Depreciation incl. tax/fees": f"={c('Upfront incl. tax and fees')}-{c('Residual value')}",
            "Energy": f'=IF({c("Kind")}="bev",tco_miles_yr*tco_years*{c("Wh/mi")}/1000/tco_charge_eff*((1-tco_public_share)*tco_elec_home+tco_public_share*tco_elec_public),tco_miles_yr*tco_years/{c("mpg")}*tco_gas)',
            "Insurance": f"=tco_insurance_base*{c('Insurance factor')}*tco_years",
            "Maintenance": f"=tco_miles_yr*tco_years*{c('Maintenance $/mi')}",
            "Home charger": f'=IF(AND({c("Kind")}="bev",tco_charger_on),tco_home_charger,0)',
            "TOTAL COST OF OWNERSHIP": f"={c('Depreciation incl. tax/fees')}+{c('Interest paid')}+{c('Energy')}+{c('Insurance')}+{c('Maintenance')}+{c('Home charger')}",
            "Per mile": f"={c('TOTAL COST OF OWNERSHIP')}/(tco_miles_yr*tco_years)",
            "Per month": f"={c('TOTAL COST OF OWNERSHIP')}/(tco_years*12)",
        }
        for k, expr in f.items():
            cell = wt.cell(row=V[k], column=2 + j, value=expr)
            cell.number_format = PCT if k == "APR" else ("0.000" if k == "Per mile" else ("0" if k == "Months held" else USD))
        wt.column_dimensions[col].width = 24
    wt.column_dimensions["A"].width = 40
    TCO_TOTAL_ROW = V["TOTAL COST OF OWNERSHIP"]

    # ------------------------------------------------------------------ Sources
    wsrc = wb.create_sheet("Sources")
    wsrc["A1"] = f"Source registry (accessed {SRC['accessed']})"
    wsrc["A1"].font = H1
    head(wsrc, 3, ["ID", "Title", "Publisher", "Published", "Type", "Confidence", "Claims supported", "URL"])
    for i, s in enumerate(SRC["sources"], start=4):
        vals = [s["id"], s["title"], s["publisher"], s["published"], s["type"], s["confidence"], "; ".join(s["claims"]), s["url"]]
        for j, v in enumerate(vals, start=1):
            cell = wsrc.cell(row=i, column=j, value=v)
            cell.alignment = Alignment(wrap_text=True, vertical="top")
        wsrc.cell(row=i, column=8).hyperlink = s["url"]
    for col, w in zip("ABCDEFGH", (6, 48, 28, 14, 12, 11, 70, 50)):
        wsrc.column_dimensions[col].width = w

    # ------------------------------------------------------------------ Checks
    wc = wb.create_sheet("Checks")
    wc["A1"] = "Integrity checks"
    wc["A1"].font = H1
    checks = [
        ("Balance sheet balances every quarter", f"=SUMPRODUCT(ABS({F('bs_check')}))<1"),
        ("Cash never below minimum", f"=MIN({F('cash')})>=min_cash-1"),
        ("Units never exceed capacity", f"=MAX({F('units')})*4<=st_capacity+0.001"),
        ("Cumulative FCF + equity = closing cash", f"=ABS(Quarterly!{LC}{R['cum_fcf']}+SUM({F('equity')})-Quarterly!{LC}{R['cash']})<1"),
        ("Annual revenue total = quarterly total", f"=ABS(SUM(Annual!B{ANN['revenue']}:{get_column_letter(1 + len(years))}{ANN['revenue']})-SUM({F('revenue')}))<1"),
    ]
    head(wc, 3, ["Check", "Result"])
    for i, (t, f) in enumerate(checks, start=4):
        wc.cell(row=i, column=1, value=t)
        cell = wc.cell(row=i, column=2, value=f)
        cell.fill = CHECK_FILL
    wc.column_dimensions["A"].width = 52
    wc.column_dimensions["B"].width = 14

    wb.move_sheet("Checks", offset=-(len(wb.sheetnames) - 2))
    out.parent.mkdir(parents=True, exist_ok=True)
    wb.properties.created = datetime(2026, 12, 2, 0, 0, 0)
    wb.properties.modified = datetime(2026, 12, 2, 0, 0, 0)
    wb.properties.creator = "Simple Car study"
    wb.properties.lastModifiedBy = "Simple Car study"
    wb.save(out)
    _normalize_zip(out)
    return {"quarterly_rows": R, "annual_rows": ANN, "tco_total_row": TCO_TOTAL_ROW, "tco_cols": len(TCO["vehicles"])}


def _normalize_zip(path):
    """Rewrite the XLSX archive with fixed timestamps so builds are reproducible."""
    tmp = path.with_name(path.name + ".tmp")
    with zipfile.ZipFile(path) as zin, zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as zout:
        for item in zin.infolist():
            info = zipfile.ZipInfo(item.filename, (2026, 12, 2, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = item.external_attr
            data = zin.read(item.filename)
            if item.filename == "docProps/core.xml":
                data = data.replace(b"<dcterms:modified", b"<dcterms:modified", 1)
                text = data.decode("utf-8")
                text = text.replace("2026-12-02T00:00:00Z</dcterms:modified>", "2026-12-02T00:00:00Z</dcterms:modified>")
                import re
                text = re.sub(r"(<dcterms:modified[^>]*>)[^<]*(</dcterms:modified>)", r"\g<1>2026-12-02T00:00:00Z\g<2>", text)
                data = text.encode("utf-8")
            zout.writestr(info, data)
    os.replace(tmp, path)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default=str(ROOT / "site" / "downloads" / "simple-car-financial-model.xlsx"))
    ap.add_argument("--set", action="append", default=[], help="override, e.g. structure=C or case=downside")
    a = ap.parse_args()
    ov = {}
    for kv in a.set:
        k, v = kv.split("=", 1)
        ov[k] = v
    info = build(Path(a.out), ov)
    print("wrote", a.out)
