// Print engine results for a list of scenarios as JSON (used by verify_workbook.py).
// Usage: node tools/engine_dump.mjs '[{"structure":"C"},{"case":"downside"}]'
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runModel } from '../site/js/model.js';
import { runTCO } from '../site/js/tco.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const read = (f) => JSON.parse(fs.readFileSync(path.join(here, '..', 'site', 'data', f), 'utf8'));
const inputs = read('model-inputs.json');
const tcoInputs = read('tco-inputs.json');
const scenarios = JSON.parse(process.argv[2] || '[{}]');

const out = scenarios.map((opts) => {
  const m = runModel(inputs, opts);
  const prices = { 'model:msrp': m.r.pStd, 'model:required': m.metrics.steady.requiredMsrpStd };
  const tco = runTCO(tcoInputs, prices);
  return {
    opts,
    total_equity: m.metrics.totalEquity,
    peak_burn: m.metrics.peakBurn,
    npv: m.metrics.npv,
    npv_ex_tv: m.metrics.npvExTV,
    irr_annual: m.metrics.irrAnnual,
    req_msrp_std: m.metrics.steady.requiredMsrpStd,
    target_msrp_std: m.metrics.steady.targetMsrpStd,
    floor_msrp_std: m.metrics.steady.floorMsrpStd,
    be_volume: Number.isFinite(m.metrics.steady.breakEvenVolume) ? m.metrics.steady.breakEvenVolume : null,
    ss_ebit_margin: m.metrics.steady.ebitMargin,
    founders_after: m.metrics.foundersAfter,
    som: m.r.som,
    unit_var_mfg: m.r.unitVarMfg,
    sop: m.r.sop,
    annual_revenue: m.annual.map((y) => y.revenue),
    annual_ebit: m.annual.map((y) => y.ebit),
    annual_equity: m.annual.map((y) => y.equity),
    tco_totals: tco.map((t) => t.total),
  };
});
process.stdout.write(JSON.stringify(out));
