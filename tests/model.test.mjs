import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runModel, irr, tornado, compareStructures, bomTotal, resolve } from '../site/js/model.js';
import { runTCO, loan, commonMap } from '../site/js/tco.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const read = (f) => JSON.parse(fs.readFileSync(path.join(here, '..', 'site', 'data', f), 'utf8'));
const inputs = read('model-inputs.json');
const tcoIn = read('tco-inputs.json');
const sources = read('sources.json');
const close = (a, b, tol = 1e-6) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(a), Math.abs(b));

const ALL = [];
for (const s of inputs.structures) for (const c of inputs.cases) for (const r of inputs.regScenarios) for (const ch of ['direct', 'dealer']) ALL.push({ structure: s.id, case: c.id, reg: r.id, channel: ch });

test('balance sheet balances, cash floor holds and capacity is respected in every scenario', () => {
  for (const o of ALL) {
    const m = runModel(inputs, o);
    assert.ok(m.metrics.maxCheck < 1e-3, `imbalance ${m.metrics.maxCheck} in ${JSON.stringify(o)}`);
    for (const q of m.quarters) {
      assert.ok(q.cash >= m.r.S.min_cash - 1e-6, 'cash below minimum');
      assert.ok(q.units * 4 <= m.r.st.capacity + 1e-6, 'capacity exceeded');
    }
  }
});

test('annual roll-up equals quarterly sums; cumulative FCF + equity = cash', () => {
  const m = runModel(inputs, {});
  for (const k of ['revenue', 'ebit', 'fcf', 'equity', 'units']) {
    const q = m.quarters.reduce((a, b) => a + b[k], 0);
    const y = m.annual.reduce((a, b) => a + b[k], 0);
    assert.ok(close(q, y), k);
  }
  const last = m.quarters.at(-1);
  assert.ok(close(last.cumFCF + m.metrics.totalEquity, last.cash));
});

test('market sizing follows the documented formula', () => {
  const S = Object.fromEntries(inputs.scalars.map((s) => [s.id, s.value]));
  const r = resolve(inputs, {});
  const sam = S.us_lv_sales * S.under30k_share * S.metro_share * S.body_acceptance * S.bev_acceptance + S.fleet_tam * S.fleet_bev_fit;
  assert.ok(close(r.sam, sam));
  assert.ok(close(r.som, sam * S.entrant_share));
  assert.equal(r.bomBase, bomTotal(inputs));
});

test('pricing at the required MSRP gives zero steady-state EBIT; at the target MSRP the target margin', () => {
  for (const st of ['A', 'C', 'D']) {
    const m = runModel(inputs, { structure: st });
    const req = m.metrics.steady.requiredMsrpStd;
    const atReq = runModel(inputs, { structure: st, scalars: { msrp_std: req } });
    assert.ok(Math.abs(atReq.metrics.steady.ebit) < 1, `EBIT at required price ${atReq.metrics.steady.ebit}`);
    const tgt = m.metrics.steady.targetMsrpStd;
    const atTgt = runModel(inputs, { structure: st, scalars: { msrp_std: tgt } });
    const vehRev = atTgt.metrics.steady.units * atTgt.r.netPriceUnit;
    assert.ok(close(atTgt.metrics.steady.ebit / vehRev, inputs.scalars.find((s) => s.id === 'target_ebit_margin').value, 1e-9));
  }
});

test('break-even volume reproduces zero EBIT at the modeled price', () => {
  const m = runModel(inputs, { structure: 'C' });
  const s = m.metrics.steady;
  const ebit = s.breakEvenVolume * s.unitMargin - (s.fixed - s.partsProfit);
  assert.ok(Math.abs(ebit) < 1);
});

test('responses move in the expected direction', () => {
  const base = runModel(inputs, {}).metrics;
  const more = runModel(inputs, { sens: { volume: 1.2 } }).metrics;
  const dearBatt = runModel(inputs, { sens: { battery: 1.3 } }).metrics;
  const higherPrice = runModel(inputs, { sens: { price: 1.1 } }).metrics;
  const overrun = runModel(inputs, { sens: { devOverrun: 0.5 } }).metrics;
  assert.ok(more.steady.requiredMsrpStd < base.steady.requiredMsrpStd);
  assert.ok(dearBatt.steady.requiredMsrpStd > base.steady.requiredMsrpStd);
  assert.ok(higherPrice.totalEquity < base.totalEquity);
  assert.ok(overrun.totalEquity > base.totalEquity);
});

test('under existing law (Scenario A) the aspirational price is below the variable-cost floor in every combination', () => {
  const asp = inputs.scalars.find((s) => s.id === 'aspirational_high').value;
  let n = 0;
  for (const st of inputs.structures) for (const c of inputs.cases) for (const t of ['low', 'base', 'high']) for (const ch of ['direct', 'dealer']) {
    const m = runModel(inputs, { structure: st.id, case: c.id, reg: 'A', tariff: t, channel: ch });
    assert.ok(m.metrics.steady.floorMsrpStd > asp, `${st.id}/${c.id}/${t}/${ch}`);
    n++;
  }
  assert.equal(n, 90);
});

test('no combination tested has a positive NPV (documented verdict)', () => {
  for (const st of inputs.structures) for (const c of inputs.cases) for (const r of inputs.regScenarios) for (const tv of [false, true]) {
    const m = runModel(inputs, { structure: st.id, case: c.id, reg: r.id, tariff: 'low', terminalValue: tv });
    assert.ok(m.metrics.npv < 0, `${st.id}/${c.id}/${r.id}/tv=${tv}`);
  }
});

test('IRR returns null without a sign change and solves NPV = 0 otherwise', () => {
  assert.equal(irr([-1, -2, -3]), null);
  const r = irr([-100, 60, 60]);
  assert.ok(Math.abs(-100 + 60 / (1 + r) + 60 / (1 + r) ** 2) < 1e-4);
});

test('structure comparison and tornado are complete', () => {
  assert.equal(compareStructures(inputs, {}).length, inputs.structures.length);
  const t = tornado(inputs, {}, (m) => m.metrics.totalEquity);
  assert.equal(t.rows.length, 8);
  for (let i = 1; i < t.rows.length; i++) assert.ok(t.rows[i - 1].span >= t.rows[i].span);
});

test('TCO: zero-APR loans have no interest and parts sum to the total', () => {
  const L = loan(12000, 0, 60, 60);
  assert.ok(Math.abs(L.interest) < 1e-9 && Math.abs(L.balance) < 1e-9);
  const res = runTCO(tcoIn, { 'model:msrp': 27995, 'model:required': 35000 });
  const C = commonMap(tcoIn);
  for (const t of res) {
    const sum = Object.values(t.parts).reduce((a, b) => a + b, 0);
    assert.ok(close(sum, t.total));
    assert.ok(close(t.perMile, t.total / (C.miles_yr * C.years)));
  }
});

test('every source cited by an input exists in the registry', () => {
  const ids = new Set(sources.sources.map((s) => s.id));
  for (const s of inputs.scalars) for (const id of s.sources || []) assert.ok(ids.has(id), `${s.id} cites missing ${id}`);
  for (const f of ['benchmarks.json']) for (const v of read(f).vehicles) for (const id of v.sources) assert.ok(ids.has(id), `${v.id} cites ${id}`);
  for (const s of sources.sources) assert.match(s.url, /^https:\/\//);
});

test('every input carries a known evidence class', () => {
  const classes = Object.keys(inputs.classes);
  for (const s of inputs.scalars) assert.ok(classes.includes(s.class), `${s.id}: ${s.class}`);
});
