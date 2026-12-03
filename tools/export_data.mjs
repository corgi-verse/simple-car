// Deterministic CSV exports generated from the model. Run after the engine tests:
// every value is recalculated; nothing is copied from a previous run.
// Usage: node tools/export_data.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runModel, tornado, costBridge } from '../site/js/model.js';
import { runTCO } from '../site/js/tco.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(here, '..');
const OUT = path.join(ROOT, 'site', 'downloads', 'data');
const read = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, 'site', 'data', f), 'utf8'));

const inputs = read('model-inputs.json');
const sources = read('sources.json');
const roadmap = read('roadmap.json');
const tcoInputs = read('tco-inputs.json');
const base = runModel(inputs, {});
const bridge = costBridge(inputs, { structure: 'D', case: 'base', reg: 'A', channel: 'direct', tariff: 'base' });
const lrMix = inputs.scalars.find((s) => s.id === 'lr_mix').value;

const n = (v, d = 2) => (Number.isFinite(v) ? v.toFixed(d) : '');
const cell = (v) => {
  if (typeof v === 'number') return Number.isInteger(v) ? String(v) : n(v);
  const s = String(v ?? '');
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const csv = (head, rows) => [head, ...rows].map((r) => r.map(cell).join(',')).join('\n') + '\n';
const write = (name, text) => {
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, name), text);
};

write('assumptions.csv', csv(
  ['group', 'id', 'label', 'value', 'unit', 'class', 'confidence', 'sources', 'note'],
  inputs.scalars.map((s) => [s.group, s.id, s.label, s.value, s.unit, s.class, s.confidence, (s.sources || []).join('; '), s.note || '']),
));

write('sources.csv', csv(
  ['id', 'title', 'publisher', 'published', 'url', 'type', 'confidence', 'claims'],
  sources.sources.map((s) => [s.id, s.title, s.publisher, s.published, s.url, s.type, s.confidence, s.claims.join('; ')]),
));

write('bom.csv', csv(
  ['id', 'category', 'cost_usd', 'supplier', 'basis', 'connected_vehicle_scope'],
  inputs.bom.map((b) => [b.id, b.category, b.cost, b.supplier, b.basis, b.connected ? 'yes' : 'no']),
));

write('model-outputs.csv', csv(
  ['year', 'units', 'revenue_usd', 'gross_profit_usd', 'ebit_usd', 'free_cash_flow_usd', 'equity_raised_usd', 'cash_usd'],
  base.annual.map((y) => [y.year, y.units, y.revenue, y.gross, y.ebit, y.fcf, y.equity, y.cash]),
));

const scenarioRows = [];
const push = (id, structure, cs, tariff) => {
  const m = runModel(inputs, { structure, case: cs, reg: 'A', channel: 'direct', tariff });
  scenarioRows.push([id, structure, inputs.structures.find((s) => s.id === structure).name, cs, tariff, 'A', 'direct',
    m.metrics.steady.requiredMsrpStd, m.metrics.steady.targetMsrpStd, m.metrics.steady.floorMsrpStd,
    m.metrics.steady.breakEvenVolume, m.r.steadyUnits, m.metrics.totalEquity, m.metrics.npv, m.metrics.irrAnnual ?? '']);
};
for (const st of inputs.structures) push(`structure-${st.id}`, st.id, 'base', 'base');
for (const c of inputs.cases) push(`case-${c.id}`, 'D', c.id, 'base');
for (const t of ['low', 'base', 'high']) push(`tariff-${t}`, 'D', 'base', t);
write('scenarios.csv', csv(
  ['scenario_id', 'structure', 'structure_name', 'case', 'tariff', 'regulatory', 'channel', 'required_msrp_usd', 'target_msrp_usd', 'floor_msrp_usd', 'breakeven_units_per_year', 'steady_units_per_year', 'total_equity_usd', 'npv_usd', 'irr_annual'],
  scenarioRows,
));

const tor = tornado(inputs, {}, (m) => m.metrics.steady.requiredMsrpStd);
write('sensitivity.csv', csv(
  ['driver_id', 'label', 'adverse_required_msrp_usd', 'favourable_required_msrp_usd', 'span_usd'],
  tor.rows.map((r) => [r.id, r.label, r.lo, r.hi, r.span]),
));

const bridgeRows = bridge.components.map((c) => [c.label, c.detail, 'component', c.value, c.grossed, c.alloc]);
bridgeRows.push(['Long Range mix', `Price premium credited on the modelled ${(lrMix * 100).toFixed(0)}% mix`, 'credit', '', '', -bridge.lrCredit]);
bridgeRows.push(['Aspiration', 'Top of the stated aspirational range', 'anchor', '', '', bridge.aspiration]);
bridgeRows.push(['Required MSRP', 'Standard Range break-even price', 'anchor', '', '', bridge.req]);
bridgeRows.push(['Gap', 'Required MSRP minus aspiration', 'total', '', '', bridge.gap]);
write('cost-bridge.csv', csv(
  ['item', 'detail', 'kind', 'per_unit_usd', 'grossed_usd', 'allocated_gap_usd'],
  bridgeRows,
));

write('roadmap.csv', csv(
  ['id', 'name', 'window', 'spend', 'activities', 'standards', 'criteria', 'stop_rule'],
  roadmap.gates.map((g) => [g.id, g.name, g.window, g.spend, g.activities.join('; '), g.standards.join('; '), g.criteria.join('; '), g.stop]),
));

const tco = runTCO(tcoInputs, { 'model:msrp': base.r.pStd, 'model:required': base.metrics.steady.requiredMsrpStd });
write('tco.csv', csv(
  ['vehicle', 'price_usd', 'five_year_total_usd', 'per_mile_usd', 'monthly_payment_usd', 'depreciation_usd', 'interest_usd', 'energy_usd', 'insurance_usd', 'maintenance_usd', 'charger_usd'],
  tco.map((t) => [t.label, t.price, t.total, t.perMile, t.monthlyPayment, t.parts.depreciation, t.parts.interest, t.parts.energy, t.parts.insurance, t.parts.maintenance, t.parts.charger]),
));

// Integrity: the bridge must sum, and no export may contain a personal address.
if (Math.abs(bridge.allocated - bridge.gap) > 1e-9) throw new Error('cost bridge does not sum');
for (const f of fs.readdirSync(OUT)) {
  const text = fs.readFileSync(path.join(OUT, f), 'utf8');
  if (text.includes('@outlook.com') || /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text)) throw new Error(`email-like string in ${f}`);
}
console.log(`wrote ${fs.readdirSync(OUT).length} CSV files to site/downloads/data (${scenarioRows.length} scenarios)`);
