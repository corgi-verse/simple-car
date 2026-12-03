// Simple Car venture model — pure calculation engine.
// Shared by the browser workshop and by Node tests. No DOM access.
// The Excel workbook (tools/build_workbook.py) implements the same formulas;
// tools/verify_workbook.py recalculates it in LibreOffice and compares results.

export const DAYS_PER_QUARTER = 91.25;

export function scalarMap(inputs) {
  const m = {};
  for (const s of inputs.scalars) m[s.id] = s.value;
  return m;
}

const byId = (arr, id) => {
  const hit = arr.find((x) => x.id === id);
  if (!hit) throw new Error(`Unknown id ${id}`);
  return hit;
};

export function bomTotal(inputs) {
  return inputs.bom.reduce((a, b) => a + b.cost, 0);
}

/** Resolve the active selection and every derived driver. */
export function resolve(inputs, opts = {}) {
  const d = inputs.defaults;
  const S = { ...scalarMap(inputs), ...(opts.scalars || {}) };
  const st = byId(inputs.structures, opts.structure || d.structure);
  const cs = byId(inputs.cases, opts.case || d.case);
  const rg = byId(inputs.regScenarios, opts.reg || d.reg);
  const tariffId = !opts.tariff || opts.tariff === 'case' ? cs.tariff : opts.tariff;
  const tf = byId(inputs.tariffScenarios, tariffId);
  const channel = opts.channel || d.channel;
  const sens = { volume: 1, price: 1, battery: 1, bom: 1, devOverrun: 0, delayQ: 0, warranty: null, ...(opts.sens || {}) };

  const volM = cs.volume * sens.volume;
  const priceM = cs.price * sens.price;
  const battM = cs.battery * sens.battery * tf.batteryMult;
  const bomM = cs.bom * sens.bom;
  const warranty = sens.warranty ?? cs.warranty;
  const overrun = cs.devOverrun + sens.devOverrun;
  const delayQ = cs.delayQ + rg.delayQ + sens.delayQ;

  // Market sizing (TAM -> SAM -> SOM)
  const tamConsumer = S.us_lv_sales * S.under30k_share;
  const samConsumer = tamConsumer * S.metro_share * S.body_acceptance * S.bev_acceptance * rg.samFactor;
  const samFleet = S.fleet_tam * S.fleet_bev_fit * rg.samFactor;
  const sam = samConsumer + samFleet;
  const som = sam * S.entrant_share;
  const fleetShare = samFleet / sam;
  const demandUnits = som * volM;
  const steadyUnits = Math.min(demandUnits, st.capacity);

  const sop = Math.round(st.monthsToSop / 3) + delayQ;

  // Unit economics
  const bomBase = bomTotal(inputs);
  const bomNB = (bomBase + rg.bomDelta) * st.bomFactor * bomM;
  const battCostKwh = S.battery_cost_kwh * battM;
  const kwhAvg = rg.kwhStd * (1 - S.lr_mix) + rg.kwhLr * S.lr_mix;
  const batteryAvg = battCostKwh * kwhAvg;
  const materials = bomNB + batteryAvg;
  const dutyComponents = bomNB * st.importShare * st.dutyRate * tf.dutyMult;
  const vehicleDuty = st.vehicleDuty * tf.dutyMult * (materials + st.conversion);
  const scrap = S.scrap_rate * materials;
  const unitVarMfg = materials + dutyComponents + vehicleDuty + S.logistics_inbound + st.conversion + st.royalty + scrap;

  const pStd = S.msrp_std * priceM;
  const pAvg = pStd + S.lr_mix * S.lr_premium;
  const netFactor = 1 - fleetShare * S.fleet_discount - (channel === 'dealer' ? (1 - fleetShare) * S.dealer_margin : 0);
  const netPriceUnit = pAvg * netFactor;
  const channelVarUnit = (1 - fleetShare) * (channel === 'direct' ? S.direct_cost_unit : S.dealer_support_unit) + S.outbound_unit;
  const otherVarUnit = S.marketing_unit + S.insurance_unit;
  const wRate = warranty + S.recall_rate;
  const devTotal = (st.dev + st.proto + st.cert * rg.certFactor) * (1 + overrun);
  const delayTotal = delayQ * S.delay_cost_q;

  return {
    S, st, cs, rg, tf, channel, sens, volM, priceM, battM, bomM, warranty, overrun, delayQ,
    tamConsumer, samConsumer, samFleet, sam, som, fleetShare, demandUnits, steadyUnits, capacityCapped: demandUnits > st.capacity,
    sop, bomBase, bomNB, battCostKwh, kwhAvg, batteryAvg, materials, dutyComponents, vehicleDuty, scrap, unitVarMfg,
    pStd, pAvg, netFactor, netPriceUnit, channelVarUnit, otherVarUnit, wRate, devTotal, delayTotal,
  };
}

/** Full quarterly model. */
export function runModel(inputs, opts = {}) {
  const r = resolve(inputs, opts);
  const { S, st, sop } = r;
  const N = inputs.meta.quarters;
  const y0 = inputs.meta.startYear;
  const Q = [];
  let vip = 0, nol = 0, cash = 0, ppe = 0, cumEquity = 0, cumNI = 0, cumFCF = 0;
  let prev = { ar: 0, inv: 0, ap: 0, wrLiab: 0 };
  const accruals = [];

  for (let q = 0; q < N; q++) {
    const prod = q >= sop;
    const yi = Math.floor((q - sop) / 4);
    const ramp = !prod ? 0 : yi === 0 ? S.ramp_y1 : yi === 1 ? S.ramp_y2 : 1;
    const units = (r.steadyUnits / 4) * ramp;
    const vipOpen = vip;
    vip += units;

    const vehRevMsrp = units * r.pAvg;
    const vehRev = units * r.netPriceUnit;
    const partsRev = (vipOpen * S.parts_rev_vip_y) / 4;
    const revenue = vehRev + partsRev;
    const varCogs = units * r.unitVarMfg;
    const partsCogs = partsRev * (1 - S.parts_margin);
    const wrAccrual = vehRev * r.wRate;
    accruals.push(wrAccrual);
    const fixedMfg = prod ? st.fixedMfgY / 4 : 0;
    const depTool = q >= sop && q < sop + S.tooling_life_q ? st.tooling / S.tooling_life_q : 0;
    const depFac = q >= sop && q < sop + S.facility_life_q ? st.facility / S.facility_life_q : 0;
    const dep = depTool + depFac;
    const cogs = varCogs + partsCogs + wrAccrual + fixedMfg + dep;
    const gross = revenue - cogs;

    const rd = (q < sop ? (r.devTotal + r.delayTotal) / sop : 0) + (prod ? S.sustaining_eng_y / 4 : 0);
    const launch = q >= sop - 4 && q < sop ? S.marketing_launch / 4 : 0;
    const sd = units * (r.channelVarUnit + r.otherVarUnit) + launch +
      (prod ? (S.marketing_fixed_y + S.insurance_y + S.service_network_y) / 4 : 0);
    const ga = (q < sop ? S.ga_pre_q : S.ga_post_q) + (prod ? S.software_y / 4 : 0);
    const opex = rd + sd + ga;
    const ebit = gross - opex;
    const contribution = revenue - varCogs - partsCogs - wrAccrual - units * (r.channelVarUnit + r.otherVarUnit);

    let tax = 0;
    if (ebit > 0) {
      const use = Math.min(nol, S.nol_limit * ebit);
      tax = S.tax_rate * (ebit - use);
      nol -= use;
    } else {
      nol -= ebit;
    }
    const ni = ebit - tax;

    const toolCapex = q >= sop - S.tooling_lead_q && q < sop ? st.tooling / S.tooling_lead_q : 0;
    const facCapex = q >= sop - S.facility_lead_q && q < sop ? st.facility / S.facility_lead_q : 0;
    const capex = toolCapex + facCapex;

    const inv = ((varCogs + partsCogs) * S.inventory_days) / DAYS_PER_QUARTER;
    const ar = (vehRev * r.fleetShare * S.fleet_ar_days) / DAYS_PER_QUARTER;
    const ap = (units * r.materials * S.ap_days) / DAYS_PER_QUARTER;
    let claims = 0;
    for (let k = Math.max(0, q - S.claims_quarters); k < q; k++) claims += accruals[k] / S.claims_quarters;
    const wrLiab = prev.wrLiab + wrAccrual - claims;

    const cfo = ni + dep - (ar - prev.ar) - (inv - prev.inv) + (ap - prev.ap) + (wrLiab - prev.wrLiab);
    const fcf = cfo - capex;
    const cashOpen = cash;
    const equity = Math.max(0, S.min_cash - (cashOpen + fcf));
    cash = cashOpen + fcf + equity;
    ppe = ppe + capex - dep;
    cumEquity += equity;
    cumNI += ni;
    cumFCF += fcf;
    const assets = cash + ar + inv + ppe;
    const liabilities = ap + wrLiab;
    const bookEquity = cumEquity + cumNI;

    Q.push({
      q, year: y0 + Math.floor(q / 4), label: `${y0 + Math.floor(q / 4)} Q${(q % 4) + 1}`, prod, units, vipOpen,
      vehRevMsrp, vehRev, partsRev, revenue, varCogs, partsCogs, wrAccrual, fixedMfg, dep, cogs, gross,
      rd, sd, ga, opex, ebit, ebitda: ebit + dep, contribution, tax, ni, capex, inv, ar, ap, claims, wrLiab,
      cfo, fcf, equity, cash, ppe, assets, liabilities, bookEquity, check: assets - liabilities - bookEquity, nol, cumFCF,
    });
    prev = { ar, inv, ap, wrLiab };
  }

  return { r, quarters: Q, annual: annualize(Q), metrics: metrics(inputs, r, Q, opts) };
}

const SUM_FIELDS = ['units', 'vehRevMsrp', 'vehRev', 'partsRev', 'revenue', 'varCogs', 'partsCogs', 'wrAccrual', 'fixedMfg', 'dep', 'cogs', 'gross', 'rd', 'sd', 'ga', 'opex', 'ebit', 'ebitda', 'contribution', 'tax', 'ni', 'capex', 'cfo', 'fcf', 'equity', 'claims'];
const END_FIELDS = ['cash', 'ar', 'inv', 'ppe', 'ap', 'wrLiab', 'assets', 'liabilities', 'bookEquity', 'check', 'cumFCF'];

export function annualize(Q) {
  const years = [];
  for (let i = 0; i < Q.length; i += 4) {
    const slice = Q.slice(i, i + 4);
    const y = { year: slice[0].year };
    for (const f of SUM_FIELDS) y[f] = slice.reduce((a, b) => a + b[f], 0);
    for (const f of END_FIELDS) y[f] = slice[slice.length - 1][f];
    years.push(y);
  }
  return years;
}

export function irr(flows, lo = -0.99, hi = 1.0) {
  const npv = (rate) => flows.reduce((a, cf, i) => a + cf / Math.pow(1 + rate, i), 0);
  let fLo = npv(lo), fHi = npv(hi);
  if (!Number.isFinite(fLo) || !Number.isFinite(fHi) || fLo * fHi > 0) return null;
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    const fMid = npv(mid);
    if (Math.abs(fMid) < 1e-6) return mid;
    if (fLo * fMid < 0) { hi = mid; fHi = fMid; } else { lo = mid; fLo = fMid; }
  }
  return (lo + hi) / 2;
}

function metrics(inputs, r, Q, opts) {
  const { S } = r;
  const N = Q.length;
  const fcf = Q.map((x) => x.fcf);
  const rq = Math.pow(1 + S.discount_rate, 0.25) - 1;
  const npvExTV = fcf.reduce((a, cf, i) => a + cf / Math.pow(1 + rq, i + 1), 0);
  const lastYearFCF = fcf.slice(N - 4).reduce((a, b) => a + b, 0);
  const tv = S.discount_rate > S.terminal_growth ? (lastYearFCF * (1 + S.terminal_growth)) / (S.discount_rate - S.terminal_growth) : 0;
  const tvPV = tv / Math.pow(1 + rq, N);
  const useTV = !!(opts.terminalValue ?? inputs.defaults.terminalValue);
  const irrQ = irr(useTV ? fcf.map((v, i) => (i === N - 1 ? v + tv : v)) : fcf);

  // Steady-state window: third production year, or the last four quarters.
  let w0 = r.sop + 8;
  if (w0 + 3 > N - 1) w0 = N - 4;
  const win = Q.slice(w0, w0 + 4);
  const U = win.reduce((a, b) => a + b.units, 0);
  const fixed = win.reduce((a, b) => a + b.fixedMfg + b.dep + b.rd + b.ga, 0) +
    win.reduce((a, b) => a + (b.prod ? (S.marketing_fixed_y + S.insurance_y + S.service_network_y) / 4 : 0), 0);
  const partsProfit = win.reduce((a, b) => a + b.partsRev - b.partsCogs, 0);
  const v = r.unitVarMfg + r.channelVarUnit + r.otherVarUnit;
  const nf = r.netFactor;
  const lrAdj = S.lr_mix * S.lr_premium;
  const reqBlendBE = U > 0 ? ((fixed - partsProfit) / U + v) / (nf * (1 - r.wRate)) : Infinity;
  const reqBlendTarget = U > 0 ? ((fixed - partsProfit) / U + v) / (nf * (1 - r.wRate - S.target_ebit_margin)) : Infinity;
  const floorBlend = v / (nf * (1 - r.wRate));
  const unitMargin = nf * r.pAvg * (1 - r.wRate) - v;
  const beVolume = unitMargin > 0 ? (fixed - partsProfit) / unitMargin : Infinity;
  const winRev = win.reduce((a, b) => a + b.revenue, 0);
  const winEbit = win.reduce((a, b) => a + b.ebit, 0);

  const firstEbitQ = Q.find((x) => x.prod && x.ebit > 0);
  const annual = annualize(Q);
  const firstEbitYear = annual.find((y) => y.ebit > 0);

  // Illustrative dilution by financing round
  let founders = 1;
  const rounds = inputs.rounds.map((rd) => {
    const amount = annual.filter((y) => y.year >= rd.fromYear && y.year <= rd.toYear).reduce((a, b) => a + b.equity, 0);
    const post = rd.preMoney + amount;
    if (amount > 0) founders *= rd.preMoney / post;
    return { ...rd, amount, postMoney: post, investorShare: amount > 0 ? amount / post : 0, foundersAfter: founders };
  });

  return {
    totalEquity: Q.reduce((a, b) => a + b.equity, 0),
    peakBurn: -Math.min(0, ...Q.map((x) => x.cumFCF)),
    endCash: Q[N - 1].cash,
    cumFCF: Q[N - 1].cumFCF,
    npv: npvExTV + (useTV ? tvPV : 0), npvExTV, tvPV, useTV,
    irrAnnual: irrQ === null ? null : Math.pow(1 + irrQ, 4) - 1,
    sopLabel: r.sop < N ? Q[r.sop].label : 'beyond horizon',
    firstEbitQuarter: firstEbitQ ? firstEbitQ.label : null,
    firstEbitYear: firstEbitYear ? firstEbitYear.year : null,
    steady: {
      window: win.length ? `${win[0].label} – ${win[win.length - 1].label}` : '', units: U, fixed, partsProfit,
      varCostUnit: v, unitMargin, ebitMargin: winRev ? winEbit / winRev : 0, revenue: winRev, ebit: winEbit,
      requiredMsrpStd: reqBlendBE - lrAdj, targetMsrpStd: reqBlendTarget - lrAdj, floorMsrpStd: floorBlend - lrAdj, breakEvenVolume: beVolume,
    },
    rounds, foundersAfter: founders,
    maxCheck: Math.max(...Q.map((x) => Math.abs(x.check))),
  };
}

/** One-at-a-time sensitivity (tornado) around the current selection. */
export const DRIVERS = [
  { id: 'volume', label: 'Sales volume ±25%', lo: { volume: 0.75 }, hi: { volume: 1.25 } },
  { id: 'price', label: 'Retail price ±10%', lo: { price: 0.9 }, hi: { price: 1.1 } },
  { id: 'battery', label: 'Battery $/kWh ±25%', lo: { battery: 1.25 }, hi: { battery: 0.75 } },
  { id: 'bom', label: 'Non-battery BOM ±15%', lo: { bom: 1.15 }, hi: { bom: 0.85 } },
  { id: 'tariff', label: 'Tariffs: escalation vs relief', lo: { tariff: 'high' }, hi: { tariff: 'low' } },
  { id: 'warranty', label: 'Warranty 5% vs 2% of revenue', lo: { warranty: 0.05 }, hi: { warranty: 0.02 } },
  { id: 'overrun', label: 'Engineering overrun +50% vs none', lo: { devOverrun: 0.5 }, hi: { devOverrun: 0 } },
  { id: 'delay', label: 'Regulatory delay +4 quarters vs none', lo: { delayQ: 4 }, hi: { delayQ: 0 } },
];

export function tornado(inputs, opts = {}, metric = (m) => m.metrics.npv) {
  const base = runModel(inputs, opts);
  const b = metric(base);
  const rows = DRIVERS.map((d) => {
    const run = (delta) => {
      const o = { ...opts, sens: { ...(opts.sens || {}) } };
      for (const [k, v] of Object.entries(delta)) {
        if (k === 'tariff') o.tariff = v;
        else if (k === 'warranty') o.sens.warranty = v;
        else if (k === 'devOverrun' || k === 'delayQ') o.sens[k] = v;
        else o.sens[k] = (o.sens[k] ?? 1) * v;
      }
      return metric(runModel(inputs, o));
    };
    const lo = run(d.lo), hi = run(d.hi);
    return { id: d.id, label: d.label, lo, hi, span: Math.abs(hi - lo) };
  }).sort((a, b2) => b2.span - a.span);
  return { base: b, rows };
}

/** Compare all venture structures under the current case/regulatory settings. */
export function compareStructures(inputs, opts = {}) {
  return inputs.structures.map((st) => {
    const m = runModel(inputs, { ...opts, structure: st.id });
    return { id: st.id, name: st.name, ...m.metrics, sop: m.metrics.sopLabel, steadyUnits: m.r.steadyUnits, unitVarMfg: m.r.unitVarMfg, capex: st.tooling + st.facility, devTotal: m.r.devTotal };
  });
}

/** Break the steady-state required MSRP into per-unit cost components.
 * Used by the story's cost bridge. The allocated gap sums exactly to
 * requiredMsrpStd − aspirational_high; the long-range price premium is a credit.
 */
export function costBridge(inputs, opts = {}) {
  const m = runModel(inputs, opts);
  const r = m.r, s = m.metrics.steady;
  const G = 1 / (r.netFactor * (1 - r.wRate));
  const fixedPerUnit = (s.fixed - s.partsProfit) / s.units;
  const components = [
    ['materials', 'Materials', 'Non-battery bill of materials', r.bomNB],
    ['battery', 'Battery', 'Landed pack at modelled mix', r.batteryAvg],
    ['duties', 'Duties', 'Component and finished-vehicle duties', r.dutyComponents + r.vehicleDuty],
    ['conversion', 'Conversion & logistics', 'Assembly, inbound freight, royalty, scrap', r.st.conversion + r.S.logistics_inbound + r.st.royalty + r.scrap],
    ['selling', 'Selling & service', 'Channel, outbound, marketing, insurance', r.channelVarUnit + r.otherVarUnit],
    ['fixed', 'Fixed cost share', 'Steady-state fixed cost less parts profit', fixedPerUnit],
  ].map(([id, label, detail, value]) => ({ id, label, detail, value, grossed: value * G, alloc: 0 }));
  const reqBlend = components.reduce((a, c) => a + c.grossed, 0);
  const lrCredit = r.S.lr_mix * r.S.lr_premium;
  const aspiration = r.S.aspirational_high;
  const gapPre = reqBlend - aspiration;
  for (const c of components) c.alloc = gapPre * (c.grossed / reqBlend);
  const req = s.requiredMsrpStd;
  return {
    aspiration, req, reqBlend, lrCredit, gapPre, gap: req - aspiration,
    floor: s.floorMsrpStd, units: s.units, components,
    allocated: components.reduce((a, c) => a + c.alloc, 0) - lrCredit,
  };
}
