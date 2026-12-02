// Compute the result tables that the written reports embed, so prose and model never drift.
// Usage: node tools/snapshot.mjs > snapshot.json
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runModel, compareStructures, tornado } from '../site/js/model.js';
import { runTCO } from '../site/js/tco.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const read = (f) => JSON.parse(fs.readFileSync(path.join(here, '..', 'site', 'data', f), 'utf8'));
const inputs = read('model-inputs.json');
const tcoIn = read('tco-inputs.json');

const pick = (m) => ({
  totalEquity: m.metrics.totalEquity, npv: m.metrics.npv, irr: m.metrics.irrAnnual, req: m.metrics.steady.requiredMsrpStd,
  target: m.metrics.steady.targetMsrpStd, floor: m.metrics.steady.floorMsrpStd, beVolume: m.metrics.steady.breakEvenVolume,
  steadyUnits: m.r.steadyUnits, som: m.r.som, sam: m.r.sam, tam: m.r.tamConsumer, sop: m.metrics.sopLabel, firstEbitYear: m.metrics.firstEbitYear,
  unitVar: m.r.unitVarMfg, allInVar: m.metrics.steady.varCostUnit, fixed: m.metrics.steady.fixed, ebitMargin: m.metrics.steady.ebitMargin,
  founders: m.metrics.foundersAfter, pStd: m.r.pStd, pAvg: m.r.pAvg, netPrice: m.r.netPriceUnit, bomNB: m.r.bomNB, battery: m.r.batteryAvg,
  duties: m.r.dutyComponents + m.r.vehicleDuty, maxCheck: m.metrics.maxCheck,
});

const base = runModel(inputs, {});
const out = {
  base: pick(base),
  baseAnnual: base.annual.map((y) => ({ year: y.year, units: y.units, revenue: y.revenue, gross: y.gross, ebit: y.ebit, fcf: y.fcf, equity: y.equity, cash: y.cash })),
  structures: compareStructures(inputs, {}).map((s) => ({ id: s.id, name: s.name, devTotal: s.devTotal, capex: s.capex, sop: s.sop, unitVar: s.unitVarMfg, req: s.steady.requiredMsrpStd, be: s.steady.breakEvenVolume, equity: s.totalEquity, npv: s.npv })),
  cases: [],
  tornadoEquity: tornado(inputs, {}, (m) => m.metrics.totalEquity),
  tornadoReq: tornado(inputs, {}, (m) => m.metrics.steady.requiredMsrpStd),
  best: null,
  tco: null,
};
for (const c of ['downside', 'base', 'upside']) for (const reg of ['A', 'B']) for (const st of ['C', 'D']) {
  out.cases.push({ case: c, reg, structure: st, ...pick(runModel(inputs, { case: c, reg, structure: st })) });
}
// Most favourable combination tested
let best = null;
for (const st of inputs.structures) for (const c of inputs.cases) for (const reg of inputs.regScenarios) for (const tv of [false, true]) {
  const m = runModel(inputs, { structure: st.id, case: c.id, reg: reg.id, tariff: 'low', terminalValue: tv });
  if (!best || m.metrics.npv > best.npv) best = { structure: st.id, case: c.id, reg: reg.id, tariff: 'low', terminalValue: tv, npv: m.metrics.npv, req: m.metrics.steady.requiredMsrpStd, irr: m.metrics.irrAnnual, equity: m.metrics.totalEquity };
}
out.best = best;
// Price needed for aspiration: what would have to be true at $18,995?
const asp = runModel(inputs, { structure: 'C', case: 'upside', scalars: { msrp_std: 18995 } });
out.aspirationAtC = { beVolume: asp.metrics.steady.beVolume ?? asp.metrics.steady.breakEvenVolume, unitMargin: asp.metrics.steady.unitMargin, floor: asp.metrics.steady.floorMsrpStd };
out.tco = runTCO(tcoIn, { 'model:msrp': base.r.pStd, 'model:required': base.metrics.steady.requiredMsrpStd }).map((t) => ({ label: t.label, price: t.price, total: t.total, perMile: t.perMile, monthly: t.monthlyPayment, ...t.parts }));
process.stdout.write(JSON.stringify(out, null, 1));
