import { runModel, tornado, compareStructures, bomTotal } from './model.js';
import { runTCO, commonMap } from './tco.js';
import { barChart, lineChart, tornadoChart, stackedBars, legend } from './charts.js';
import { initNav, loadJSON, fmtUSD, fmtN, fmtM, fmtB, fmtPct, esc, chip, srcLinks } from './common.js';

initNav();
const $ = (id) => document.getElementById(id);
const D = {};
const DEFAULT_SENS = { volume: 1, price: 1, battery: 1, bom: 1, devOverrun: 0, delayQ: 0, warranty: null };
const state = { structure: 'D', case: 'base', reg: 'A', tariff: 'case', channel: 'direct', terminalValue: false, sens: { ...DEFAULT_SENS }, scalars: {} };
const tcoState = { overrides: {}, charger: true };
const opts = () => ({ ...state, sens: { ...state.sens }, scalars: { ...state.scalars } });
const C = { ink: '#141414', grey: '#8C8A84', accent: '#DD5A2B', neg: '#A3261A', sage: '#A7B596', blue: '#7F9AAE', graph: '#4B4E51', sand: '#C9B08A' };

// ---------------------------------------------------------------- URL state
function readURL() {
  const p = new URLSearchParams(location.search);
  if (p.get('s')) state.structure = p.get('s');
  if (p.get('c')) state.case = p.get('c');
  if (p.get('r')) state.reg = p.get('r');
  if (p.get('t')) state.tariff = p.get('t');
  if (p.get('ch')) state.channel = p.get('ch');
  if (p.get('tv')) state.terminalValue = p.get('tv') === '1';
  if (p.get('msrp')) state.scalars.msrp_std = Number(p.get('msrp'));
}
function writeURL() {
  const p = new URLSearchParams();
  if (state.structure !== 'D') p.set('s', state.structure);
  if (state.case !== 'base') p.set('c', state.case);
  if (state.reg !== 'A') p.set('r', state.reg);
  if (state.tariff !== 'case') p.set('t', state.tariff);
  if (state.channel !== 'direct') p.set('ch', state.channel);
  if (state.terminalValue) p.set('tv', '1');
  if (state.scalars.msrp_std) p.set('msrp', state.scalars.msrp_std);
  const q = p.toString();
  history.replaceState(null, '', location.pathname + (q ? '?' + q : '') + location.hash);
}

// ---------------------------------------------------------------- helpers
const fig = (v, l, cls = '') => `<div class="figure"><div class="v ${cls}">${v}</div><div class="l">${l}</div></div>`;
const structName = (id) => D.inputs.structures.find((s) => s.id === id).name;
const caseName = (id) => D.inputs.cases.find((c) => c.id === id).label;
function scenarioText() {
  const t = state.tariff === 'case' ? 'tariffs per case' : `tariffs: ${state.tariff}`;
  const sensOn = Object.entries(state.sens).some(([k, v]) => v !== DEFAULT_SENS[k]);
  const scal = Object.keys(state.scalars).length;
  return `<span>Active scenario:</span> <b>${state.structure} · ${esc(structName(state.structure))}</b> <b>${esc(caseName(state.case))} case</b> <b>Regulatory ${state.reg}</b> <b>${esc(t)}</b> <b>${state.channel}</b>${sensOn ? ' <b>sensitivities on</b>' : ''}${scal ? ` <b>${scal} edited input${scal > 1 ? 's' : ''}</b>` : ''} <a href="#financial">change</a>`;
}

// ---------------------------------------------------------------- nav
function buildNav() {
  const secs = [...document.querySelectorAll('.ws-main section[id]')];
  $('ws-nav-list').innerHTML = secs.map((s) => `<li><a href="#${s.id}" data-id="${s.id}">${esc(s.dataset.title)}</a></li>`).join('');
  $('ws-jump').innerHTML = secs.map((s, i) => `<option value="${s.id}">${String(i + 1).padStart(2, '0')} ${esc(s.dataset.title)}</option>`).join('');
  $('ws-jump').addEventListener('change', (e) => { location.hash = e.target.value; });
  const links = [...document.querySelectorAll('.ws-nav a')];
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        links.forEach((a) => a.classList.toggle('active', a.dataset.id === en.target.id));
        $('ws-jump').value = en.target.id;
      }
    });
  }, { rootMargin: '-30% 0px -65% 0px' });
  secs.forEach((s) => io.observe(s));
}

// ---------------------------------------------------------------- overview (fixed base case)
function renderOverview() {
  const m = runModel(D.inputs, {});
  const s = m.metrics.steady;
  const S = m.r.S;
  const cmp = compareStructures(D.inputs, {});
  const C_ = cmp.find((x) => x.id === 'C');
  document.querySelectorAll('[data-k="req"]').forEach((e) => { e.textContent = fmtUSD(s.requiredMsrpStd); });
  document.querySelectorAll('[data-k="equity"]').forEach((e) => { e.textContent = fmtB(m.metrics.totalEquity); });
  document.querySelectorAll('[data-k="c_be"]').forEach((e) => { e.textContent = fmtN(C_.steady.breakEvenVolume); });
  document.querySelectorAll('[data-k="nsrc"]').forEach((e) => { e.textContent = D.sources.sources.length; });
  $('ov-figures').innerHTML =
    fig(fmtUSD(s.requiredMsrpStd), `Break-even MSRP (Standard Range) vs ${fmtUSD(S.aspirational_high)} aspiration`, 'neg') +
    fig(fmtUSD(s.floorMsrpStd), 'Variable-cost floor: price below which every unit loses money') +
    fig(fmtN(s.breakEvenVolume), `Break-even units/yr at ${fmtUSD(m.r.pStd)} vs market estimate ${fmtN(m.r.som)}`) +
    fig(fmtB(m.metrics.totalEquity), 'Equity required, 2027–2036') +
    fig(fmtM(m.metrics.npv), `NPV at ${fmtPct(S.discount_rate, 0)}, no terminal value`, 'neg') +
    fig(m.metrics.firstEbitYear ?? 'None', 'First year with positive EBIT');
}

// ---------------------------------------------------------------- market
const MARKET_KEYS = ['under30k_share', 'metro_share', 'body_acceptance', 'bev_acceptance', 'fleet_tam', 'fleet_bev_fit', 'entrant_share'];
function scalarDef(id) { return D.inputs.scalars.find((s) => s.id === id); }
function scalarVal(id) { return state.scalars[id] ?? scalarDef(id).value; }
function renderMarketInputs() {
  $('market-inputs').innerHTML = MARKET_KEYS.map((k) => {
    const s = scalarDef(k);
    const isShare = s.unit === 'share';
    const v = scalarVal(k);
    return `<div class="slider-row"><label for="mi-${k}">${esc(s.label)} ${chip(s.class)}</label>
      <input type="${isShare ? 'range' : 'number'}" id="mi-${k}" data-k="${k}" ${isShare ? 'min="0.01" max="1" step="0.01"' : 'min="0" step="1000"'} value="${v}">
      <output for="mi-${k}" id="mo-${k}">${isShare ? fmtPct(v, 0) : fmtN(v)}</output></div>`;
  }).join('');
  $('market-inputs').addEventListener('input', (e) => {
    const k = e.target.dataset.k;
    if (!k) return;
    const v = Number(e.target.value);
    if (!Number.isFinite(v)) return;
    state.scalars[k] = v;
    $('mo-' + k).textContent = scalarDef(k).unit === 'share' ? fmtPct(v, 0) : fmtN(v);
    schedule();
  });
  $('market-reset').addEventListener('click', () => {
    MARKET_KEYS.forEach((k) => delete state.scalars[k]);
    renderMarketInputs();
    schedule();
  });
}
function renderFunnel(m) {
  const r = m.r;
  const rows = [
    ['TAM: US new sales under $30k', r.tamConsumer],
    ['× metro, body, BEV filters', r.samConsumer],
    ['+ fleet SAM', r.samFleet],
    ['SAM total', r.sam],
    [`SOM at ${fmtPct(r.S.entrant_share, 0)} share`, r.som],
    ['Modeled steady-state volume', r.steadyUnits],
  ];
  const max = rows[0][1];
  $('funnel').innerHTML = rows.map(([l, v]) => `<div class="row"><span>${esc(l)}</span><span><span class="bar" style="display:block;width:${Math.max(0.4, (v / max) * 100).toFixed(2)}%"></span></span><span class="v">${fmtN(v)}</span></div>`).join('') +
    `<p class="small muted" style="margin-top:8px">Regulatory scenario ${state.reg} applies a market factor of ${r.rg.samFactor}. Volume is capped by structure capacity (${fmtN(r.st.capacity)}/yr)${r.capacityCapped ? ' — <b>cap binding</b>' : ''}. The ${esc(caseName(state.case))} case multiplies demand by ${r.cs.volume}.</p>`;
}

// ---------------------------------------------------------------- benchmarks
function renderBenchmarks() {
  const b = D.bench;
  const withDims = b.vehicles.filter((v) => v.lengthMm);
  const dimChart = (key, label, range) => {
    const Wd = 720, rowH = 26, padL = 190, padR = 60;
    const all = withDims.map((v) => v[key]).concat(range);
    const max = Math.ceil(Math.max(...all) / 500) * 500;
    const x = (v) => padL + (v / max) * (Wd - padL - padR);
    const h = 30 + (withDims.length + 1) * rowH;
    let s = `<svg class="chart" viewBox="0 0 ${Wd} ${h}" role="img" aria-label="${esc(label)} comparison in millimetres"><text x="${padL}" y="14" style="font-weight:700;fill:var(--ink)">${esc(label)} (mm)</text>`;
    s += `<rect x="${x(range[0])}" y="20" width="${x(range[1]) - x(range[0])}" height="${h - 24}" fill="${C.accent}" opacity="0.16"/>`;
    s += `<text x="${x(range[1]) + 4}" y="34" style="fill:#B5401B">target ${range[0]}–${range[1]}</text>`;
    withDims.forEach((v, i) => {
      const y = 26 + (i + 1) * rowH;
      s += `<text x="${padL - 8}" y="${y + 13}" text-anchor="end" style="fill:var(--ink)">${esc(v.label)}</text><rect x="${padL}" y="${y + 3}" width="${x(v[key]) - padL}" height="14" fill="${C.graph}"/><text x="${x(v[key]) + 4}" y="${y + 14}">${v[key]}</text>`;
    });
    return s + '</svg>';
  };
  $('bm-chart').innerHTML = dimChart('lengthMm', 'Length', b.target.lengthMm) + dimChart('widthMm', 'Width', b.target.widthMm);
  $('bm-table').innerHTML = `<caption>Benchmarks as of ${esc(b.asOf)}. Exchange-rate conversions are approximate.</caption>
    <thead><tr><th>Vehicle</th><th>Category</th><th class="n">L × W × H (mm)</th><th>Battery (kWh)</th><th>Range</th><th>Price</th><th>US status</th><th>What it tells us</th><th>Source</th></tr></thead><tbody>
    <tr aria-selected="true"><td><b>${esc(b.target.label)}</b></td><td>target</td><td class="n">${b.target.lengthMm.join('–')} × ${b.target.widthMm.join('–')} × ${b.target.heightMm.join('–')}</td><td>${esc(b.target.kwh)}</td><td>see PRD</td><td>${esc(b.target.price)}</td><td>${esc(b.target.us)}</td><td>—</td><td>${chip('creative')}</td></tr>` +
    b.vehicles.map((v) => `<tr><td><b>${esc(v.label)}</b><br><span class="small muted">${esc(v.maker)}</span></td><td>${esc(v.category)}</td><td class="n">${v.lengthMm ? `${v.lengthMm} × ${v.widthMm} × ${v.heightMm}` : '—'}</td><td>${esc(v.kwh)}</td><td>${esc(v.range)}</td><td>${esc(v.price)}</td><td>${esc(v.us)}</td><td>${esc(v.takeaway)}</td><td>${srcLinks(v.sources)}</td></tr>`).join('') + '</tbody>';
}

// ---------------------------------------------------------------- manufacturing
function renderStructures() {
  const rows = compareStructures(D.inputs, { ...opts(), structure: undefined });
  $('struct-table').innerHTML = `<caption>Selected case: ${esc(caseName(state.case))}; regulatory ${state.reg}. Select a row to make it active.</caption>
  <thead><tr><th>Structure</th><th class="n">Dev + cert ($M)</th><th class="n">Tooling + facility ($M)</th><th class="n">SOP</th><th class="n">Variable cost/unit</th><th class="n">Break-even MSRP</th><th class="n">Break-even units/yr</th><th class="n">Equity 10 yr</th><th class="n">NPV</th></tr></thead><tbody>` +
    rows.map((r) => `<tr tabindex="0" data-st="${r.id}" aria-selected="${r.id === state.structure}" style="cursor:pointer"><td><b>${r.id}</b> ${esc(r.name)}</td><td class="n">${fmtM(r.devTotal)}</td><td class="n">${fmtM(r.capex)}</td><td class="n">${esc(r.sop)}</td><td class="n">${fmtUSD(r.unitVarMfg)}</td><td class="n">${fmtUSD(r.steady.requiredMsrpStd)}</td><td class="n">${fmtN(r.steady.breakEvenVolume)}</td><td class="n">${fmtB(r.totalEquity)}</td><td class="n">${fmtM(r.npv)}</td></tr>`).join('') + '</tbody>';
  const st = D.inputs.structures.find((s) => s.id === state.structure);
  $('struct-detail').innerHTML = `<div><h3>${st.id} · ${esc(st.name)}</h3><p class="small">${esc(st.short)}</p><p class="small muted">${esc(st.notes)}</p></div>
    <dl class="kv"><dt>IP ownership</dt><dd>${esc(st.ip)}</dd><dt>Engineering responsibility</dt><dd>${esc(st.engineering)}</dd><dt>Partner</dt><dd>${esc(st.partner)}</dd>
    <dt>Capacity</dt><dd>${fmtN(st.capacity)} units/yr</dd><dt>Imported content / duty</dt><dd>${fmtPct(st.importShare, 0)} at ${fmtPct(st.dutyRate, 0)}${st.vehicleDuty ? ` + ${fmtPct(st.vehicleDuty, 0)} finished-vehicle duty` : ''}</dd>
    <dt>Licence / royalty</dt><dd>${st.royalty ? fmtUSD(st.royalty) + ' per unit' : 'none'}</dd><dt>Evidence class</dt><dd>${chip('engineering')} all values</dd></dl>`;
}
function bindStructureTable() {
  const pick = (tr) => { if (!tr) return; state.structure = tr.dataset.st; syncControls(); schedule(); };
  $('struct-table').addEventListener('click', (e) => pick(e.target.closest('tr[data-st]')));
  $('struct-table').addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(e.target.closest('tr[data-st]')); } });
}
function renderBOM() {
  const tot = bomTotal(D.inputs);
  $('bom-table').innerHTML = `<thead><tr><th>Category</th><th class="n">$/vehicle</th><th class="n">Share</th><th>Supplier category</th><th>BIS</th><th>Basis</th></tr></thead><tbody>` +
    D.inputs.bom.map((b) => `<tr><td>${esc(b.category)}</td><td class="n">${fmtUSD(b.cost)}</td><td class="n">${fmtPct(b.cost / tot, 0)}</td><td>${esc(b.supplier)}</td><td>${b.connected ? 'yes' : '—'}</td><td>${chip(b.basis)}</td></tr>`).join('') +
    `<tr class="total"><td>Non-battery BOM</td><td class="n">${fmtUSD(tot)}</td><td class="n">100%</td><td colspan="3">Battery added separately: ${fmtUSD(D.inputs.scalars.find((s) => s.id === 'battery_cost_kwh').value)}/kWh landed <a class="src" href="#src-S09">S09</a></td></tr></tbody>`;
}

// ---------------------------------------------------------------- regulatory
function renderLSV() {
  const v = D.vehicle;
  const curbSR = v.massBudgetKg.reduce((a, b) => a + b.kg, 0);
  const curbLR = curbSR + v.massBudgetKg.reduce((a, b) => a + (b.lrKg ? b.lrKg - b.kg : 0), 0);
  const g = v.gvwr;
  const row = (label, curb) => {
    const curbLb = curb * 2.20462;
    const gvwr = curbLb + g.perSeatLb * g.seats + g.cargoLb;
    return `<tr><td>${label}</td><td class="n">${fmtN(curb)} kg / ${fmtN(curbLb)} lb</td><td class="n">${fmtN(g.perSeatLb * g.seats + g.cargoLb)} lb</td><td class="n">${fmtN(gvwr)} lb</td><td class="n">${fmtN(g.lsvLimitLb)} lb</td><td class="bad">Exceeds by ${fmtN(gvwr - g.lsvLimitLb)} lb</td></tr>`;
  };
  $('lsv-table').innerHTML = `<thead><tr><th>Configuration</th><th class="n">Curb mass (estimate)</th><th class="n">4 × 150 lb + cargo</th><th class="n">Minimum GVWR</th><th class="n">LSV limit</th><th>Result</th></tr></thead><tbody>${row('Standard Range, 37 kWh', curbSR)}${row('Long Range, 52 kWh', curbLR)}</tbody>
  <caption>Mass budget: ${chip('engineering')} estimates, no CAD. For reference, the 1,530 mm wide Zhiguang EV weighs 892 kg with 17.6 kWh <a class="src" href="#src-S14">S14</a>. Even it would need ${fmtN(892 * 2.20462 + 750)} lb GVWR with four occupants and cargo.</caption>`;
}
function bindReg() {
  $('reg-switch').addEventListener('change', (e) => { state.reg = e.target.value; syncControls(); schedule(); });
}
function syncReg() {
  $('reg-A').checked = state.reg === 'A';
  $('reg-B').checked = state.reg === 'B';
  $('reg-panel-A').hidden = state.reg !== 'A';
  $('reg-panel-B').hidden = state.reg !== 'B';
}

// ---------------------------------------------------------------- financial
function buildControls() {
  $('c-structure').innerHTML = D.inputs.structures.map((s) => `<option value="${s.id}">${s.id} · ${esc(s.name)}</option>`).join('');
  $('c-case').innerHTML = D.inputs.cases.map((c) => `<option value="${c.id}">${esc(c.label)}</option>`).join('');
  const on = (id, fn) => $(id).addEventListener('change', (e) => { fn(e.target); schedule(); });
  on('c-structure', (t) => { state.structure = t.value; });
  on('c-case', (t) => { state.case = t.value; });
  on('c-reg', (t) => { state.reg = t.value; syncReg(); });
  on('c-tariff', (t) => { state.tariff = t.value; });
  on('c-channel', (t) => { state.channel = t.value; });
  on('c-tv', (t) => { state.terminalValue = t.checked; });
  $('c-msrp').addEventListener('input', (e) => {
    const v = Number(e.target.value);
    if (v >= 10000 && v <= 80000) { state.scalars.msrp_std = v; schedule(); }
  });
  $('c-reset').addEventListener('click', () => {
    Object.assign(state, { structure: 'D', case: 'base', reg: 'A', tariff: 'case', channel: 'direct', terminalValue: false, sens: { ...DEFAULT_SENS }, scalars: {} });
    syncControls(); renderMarketInputs(); renderSliders(); schedule();
  });
}
function syncControls() {
  $('c-structure').value = state.structure;
  $('c-case').value = state.case;
  $('c-reg').value = state.reg;
  $('c-tariff').value = state.tariff;
  $('c-channel').value = state.channel;
  $('c-tv').checked = state.terminalValue;
  $('c-msrp').value = scalarVal('msrp_std');
  syncReg();
}
function renderFinancial(m) {
  const k = m.metrics, s = k.steady, r = m.r;
  $('fin-figures').innerHTML =
    fig(fmtB(k.totalEquity), 'Equity required, 10 years') +
    fig(fmtM(k.npv), `NPV at ${fmtPct(r.S.discount_rate, 0)}${k.useTV ? ' incl. terminal value' : ''}`, k.npv < 0 ? 'neg' : '') +
    fig(k.irrAnnual === null ? 'n/m' : fmtPct(k.irrAnnual), k.irrAnnual === null ? 'IRR not meaningful (no sign change)' : 'IRR, annualised') +
    fig(fmtUSD(s.requiredMsrpStd), 'Break-even MSRP, Standard Range', s.requiredMsrpStd > r.pStd ? 'neg' : '') +
    fig(fmtUSD(s.targetMsrpStd), `MSRP for ${fmtPct(r.S.target_ebit_margin, 0)} EBIT margin`) +
    fig(fmtN(s.breakEvenVolume), `Break-even units/yr at ${fmtUSD(r.pStd)}`) +
    fig(fmtN(r.steadyUnits), 'Modeled steady-state units/yr') +
    fig(esc(k.sopLabel), 'Start of production') +
    fig(k.firstEbitYear ?? 'None', 'First year EBIT > 0') +
    fig(fmtPct(k.foundersAfter, 1), 'Founders after all rounds (illustrative)');

  const years = m.annual.map((y) => String(y.year));
  $('ch-annual').innerHTML = legend([{ name: 'Revenue', color: C.graph }, { name: 'EBIT', color: C.accent }]) +
    barChart({ labels: years, series: [{ name: 'Revenue', color: C.graph, values: m.annual.map((y) => y.revenue) }, { name: 'EBIT', color: C.accent, values: m.annual.map((y) => y.ebit) }], fmt: (v) => fmtM(v), title: 'Annual revenue and EBIT' });
  let cumEq = 0;
  const eqSeries = m.quarters.map((q) => (cumEq += q.equity));
  $('ch-cash').innerHTML = legend([{ name: 'Cumulative FCF', color: C.neg }, { name: 'Cumulative equity raised', color: C.ink }]) +
    lineChart({ labels: m.quarters.map((q) => q.label.slice(0, 4)), series: [{ name: 'Cumulative FCF', color: C.neg, values: m.quarters.map((q) => q.cumFCF) }, { name: 'Equity', color: C.ink, values: eqSeries, dash: true }], fmt: (v) => fmtM(v), title: 'Cumulative free cash flow and equity raised by quarter' });

  const fixedPU = s.units ? (s.fixed - s.partsProfit) / s.units : 0;
  const keys = [
    { k: 'bom', name: 'Non-battery BOM', color: C.graph }, { k: 'batt', name: 'Battery', color: C.blue }, { k: 'duty', name: 'Duties', color: C.neg },
    { k: 'conv', name: 'Assembly, logistics, royalty, scrap', color: C.grey }, { k: 'chan', name: 'Channel, marketing, liability', color: C.sand },
    { k: 'war', name: 'Warranty + recall', color: C.sage }, { k: 'fixed', name: 'Fixed cost per unit', color: C.ink },
    { k: 'rev', name: 'Net revenue', color: C.accent },
  ];
  const costParts = {
    bom: r.bomNB, batt: r.batteryAvg, duty: r.dutyComponents + r.vehicleDuty, conv: r.S.logistics_inbound + r.st.conversion + r.st.royalty + r.scrap,
    chan: r.channelVarUnit + r.otherVarUnit, war: r.netPriceUnit * r.wRate, fixed: fixedPU, rev: 0,
  };
  $('ch-unit').innerHTML = legend(keys) + stackedBars({
    rows: [{ label: 'Cost per vehicle', parts: costParts }, { label: 'Net revenue per vehicle', parts: { bom: 0, batt: 0, duty: 0, conv: 0, chan: 0, war: 0, fixed: 0, rev: r.netPriceUnit } }],
    keys, fmt: fmtUSD, title: 'Steady-state cost per vehicle versus net revenue per vehicle',
  });
  $('unit-kv').innerHTML = [
    ['Steady-state window', s.window], ['Blended MSRP (40% Long Range)', fmtUSD(r.pAvg)], ['Net revenue per unit', fmtUSD(r.netPriceUnit)],
    ['Variable cost per unit (all-in)', fmtUSD(s.varCostUnit)], ['Unit contribution', fmtUSD(s.unitMargin)], ['Fixed costs per year', fmtM(s.fixed)],
    ['Fixed cost per unit', fmtUSD(fixedPU)], ['Steady-state EBIT margin', fmtPct(s.ebitMargin)], ['Variable-cost floor MSRP', fmtUSD(s.floorMsrpStd)],
    ['Battery', `${r.kwhAvg.toFixed(1)} kWh avg × ${fmtUSD(r.battCostKwh)}/kWh`],
  ].map(([a, b]) => `<dt>${a}</dt><dd class="num">${esc(b)}</dd>`).join('');
  renderStatement(m);
  $('integrity').innerHTML = `Integrity: max |assets − liabilities − equity| over 40 quarters = ${fmtUSD(k.maxCheck)}; minimum cash ${fmtM(Math.min(...m.quarters.map((q) => q.cash)))} (floor ${fmtM(r.S.min_cash)}). ${k.maxCheck < 1 ? '<span class="ok">Balanced</span>' : '<span class="bad">Imbalance</span>'}`;
}
function renderStatement(m) {
  const which = document.querySelector('input[name="stmt"]:checked').value;
  const A = m.annual;
  const head = `<thead><tr><th>${which === 'fund' ? 'Round' : '$ millions'}</th>${which === 'fund' ? '<th>Years</th><th class="n">Pre-money</th><th class="n">Amount</th><th class="n">Post-money</th><th class="n">Investor share</th><th class="n">Founders after</th>' : A.map((y) => `<th class="n">${y.year}</th>`).join('') + (which !== 'bs' ? '<th class="n">Total</th>' : '')}</tr></thead>`;
  const line = (label, f, opt = {}) => {
    const vals = A.map(f);
    const tot = vals.reduce((a, b) => a + b, 0);
    const fm = opt.pct ? (v) => fmtPct(v) : opt.units ? (v) => fmtN(v) : (v) => (Math.abs(v) < 5e3 ? '0' : (v / 1e6).toLocaleString('en-US', { maximumFractionDigits: 1, minimumFractionDigits: 1 }));
    return `<tr class="${opt.total ? 'total' : ''}"><td>${label}</td>${vals.map((v) => `<td class="n">${fm(v)}</td>`).join('')}${opt.noTotal ? '' : `<td class="n">${opt.pct ? '' : fm(tot)}</td>`}</tr>`;
  };
  let body = '';
  if (which === 'pl') {
    body = line('Units', (y) => y.units, { units: true }) + line('Revenue', (y) => y.revenue) + line('Cost of sales', (y) => -y.cogs) + line('Gross profit', (y) => y.gross, { total: true }) +
      line('Gross margin', (y) => (y.revenue ? y.gross / y.revenue : 0), { pct: true }) + line('R&amp;D', (y) => -y.rd) + line('Selling, distribution, service', (y) => -y.sd) + line('G&amp;A', (y) => -y.ga) +
      line('EBIT', (y) => y.ebit, { total: true }) + line('Tax', (y) => -y.tax) + line('Net income', (y) => y.ni, { total: true }) + line('EBITDA', (y) => y.ebitda);
  } else if (which === 'cf') {
    body = line('Net income', (y) => y.ni) + line('Depreciation', (y) => y.dep) + line('Working capital and reserves', (y) => y.cfo - y.ni - y.dep) + line('Cash flow from operations', (y) => y.cfo, { total: true }) +
      line('Capital expenditure', (y) => -y.capex) + line('Free cash flow', (y) => y.fcf, { total: true }) + line('Equity raised', (y) => y.equity) + line('Year-end cash', (y) => y.cash, { noTotal: true });
  } else if (which === 'bs') {
    const l = (a, f, o = {}) => line(a, f, { ...o, noTotal: true });
    body = l('Cash', (y) => y.cash) + l('Receivables', (y) => y.ar) + l('Inventory', (y) => y.inv) + l('Net PP&amp;E', (y) => y.ppe) + l('Total assets', (y) => y.assets, { total: true }) +
      l('Payables', (y) => y.ap) + l('Warranty / recall reserve', (y) => y.wrLiab) + l('Book equity', (y) => y.bookEquity) + l('Liabilities + equity', (y) => y.liabilities + y.bookEquity, { total: true }) + l('Check', (y) => y.check);
  } else {
    body = m.metrics.rounds.map((r) => `<tr><td>${esc(r.label)}</td><td>${r.fromYear}–${r.toYear}</td><td class="n">${fmtM(r.preMoney)}</td><td class="n">${fmtM(r.amount)}</td><td class="n">${fmtM(r.postMoney)}</td><td class="n">${fmtPct(r.investorShare)}</td><td class="n">${fmtPct(r.foundersAfter)}</td></tr>`).join('') +
      `<tr><td colspan="7" class="small muted">Pre-money valuations are hypothetical placeholders, editable in the workbook. Equity is raised just in time to hold ${fmtM(m.r.S.min_cash)} of minimum cash. No debt, grants or customer deposits are assumed.</td></tr>`;
  }
  $('stmt-table').innerHTML = head + `<tbody>${body}</tbody>`;
}

// ---------------------------------------------------------------- sensitivity
const SLIDERS = [
  { k: 'volume', label: 'Sales volume', min: 0.4, max: 1.6, step: 0.05, f: (v) => `${Math.round(v * 100)}%` },
  { k: 'price', label: 'Retail price', min: 0.8, max: 1.3, step: 0.01, f: (v) => `${Math.round(v * 100)}%` },
  { k: 'battery', label: 'Battery $/kWh', min: 0.5, max: 1.6, step: 0.05, f: (v) => `${Math.round(v * 100)}%` },
  { k: 'bom', label: 'Non-battery BOM', min: 0.7, max: 1.3, step: 0.01, f: (v) => `${Math.round(v * 100)}%` },
  { k: 'warranty', label: 'Warranty (% revenue)', min: 0.01, max: 0.07, step: 0.005, f: (v) => fmtPct(v, 1) },
  { k: 'devOverrun', label: 'Engineering overrun', min: 0, max: 1, step: 0.05, f: (v) => `+${Math.round(v * 100)}%` },
  { k: 'delayQ', label: 'Regulatory delay', min: 0, max: 12, step: 1, f: (v) => `${v} qtr` },
];
function renderSliders() {
  const caseW = D.inputs.cases.find((c) => c.id === state.case).warranty;
  $('sliders').innerHTML = SLIDERS.map((s) => {
    const v = s.k === 'warranty' ? (state.sens.warranty ?? caseW) : state.sens[s.k];
    return `<div class="slider-row"><label for="sl-${s.k}">${s.label}</label><input type="range" id="sl-${s.k}" data-k="${s.k}" min="${s.min}" max="${s.max}" step="${s.step}" value="${v}"><output id="so-${s.k}">${s.f(v)}</output></div>`;
  }).join('');
}
function bindSliders() {
  $('sliders').addEventListener('input', (e) => {
    const k = e.target.dataset.k;
    if (!k) return;
    const v = Number(e.target.value);
    state.sens[k] = v;
    $('so-' + k).textContent = SLIDERS.find((s) => s.k === k).f(v);
    schedule();
  });
  $('sens-reset').addEventListener('click', () => { state.sens = { ...DEFAULT_SENS }; renderSliders(); schedule(); });
  $('tor-metric').addEventListener('change', () => renderTornado());
}
function renderSensitivity(m) {
  const base = runModel(D.inputs, { ...opts(), sens: { ...DEFAULT_SENS } });
  $('sens-figures').innerHTML =
    fig(fmtB(m.metrics.totalEquity), `Equity required · without sliders ${fmtB(base.metrics.totalEquity)}`) +
    fig(fmtM(m.metrics.npv), `NPV · without sliders ${fmtM(base.metrics.npv)}`) +
    fig(fmtUSD(m.metrics.steady.requiredMsrpStd), `Break-even MSRP · without sliders ${fmtUSD(base.metrics.steady.requiredMsrpStd)}`) +
    fig(fmtN(m.metrics.steady.breakEvenVolume), `Break-even units/yr · without sliders ${fmtN(base.metrics.steady.breakEvenVolume)}`);
  renderTornado();
}
function renderTornado() {
  const metric = $('tor-metric').value;
  const fns = {
    equity: { f: (x) => x.metrics.totalEquity, fmt: fmtM, lo: 'More equity', hi: 'Less equity' },
    req: { f: (x) => x.metrics.steady.requiredMsrpStd, fmt: fmtUSD, lo: 'Higher price needed', hi: 'Lower price needed' },
    npv: { f: (x) => x.metrics.npv, fmt: fmtM, lo: 'Adverse', hi: 'Favourable' },
  }[metric];
  const t = tornado(D.inputs, opts(), fns.f);
  $('ch-tornado').innerHTML = legend([{ name: 'Adverse setting', color: '#A3261A' }, { name: 'Favourable setting', color: C.graph }]) +
    tornadoChart({ rows: t.rows, base: t.base, fmt: fns.fmt, title: `Tornado chart of ${metric}`, loName: 'Adverse', hiName: 'Favourable' });
  $('tor-note').textContent = metric === 'npv'
    ? 'Note: when steady-state operations lose money, a regulatory delay can look favourable for NPV because fewer loss-making years fall inside the horizon. That confirms the problem is structural, not timing.'
    : 'Each bar moves one driver at a time from the active scenario (including slider settings).';
}

// ---------------------------------------------------------------- TCO
const TCO_FIELDS = [
  ['years', 'Ownership (years)', 1, 10, 1], ['miles_yr', 'Miles per year', 2000, 30000, 500], ['elec_home', 'Home electricity ($/kWh)', 0.05, 0.6, 0.005],
  ['public_share', 'Public charging share', 0, 1, 0.05], ['gas', 'Gasoline ($/gal)', 2, 7, 0.05], ['apr_new', 'New-car APR', 0, 0.2, 0.0025], ['insurance_base', 'Insurance base ($/yr)', 800, 6000, 50],
];
function buildTCOControls() {
  const C0 = commonMap(D.tco);
  $('tco-controls').innerHTML = TCO_FIELDS.map(([k, l, min, max, step]) => `<div class="field"><label for="t-${k}">${l}</label><input type="number" id="t-${k}" data-k="${k}" min="${min}" max="${max}" step="${step}" value="${C0[k]}"></div>`).join('') +
    `<div class="field"><label><input type="checkbox" id="t-charger" checked> Include home charger for BEVs</label></div>`;
  $('tco-controls').addEventListener('input', (e) => {
    if (e.target.id === 't-charger') { tcoState.charger = e.target.checked; renderTCO(); return; }
    const k = e.target.dataset.k;
    const v = Number(e.target.value);
    const def = TCO_FIELDS.find((f) => f[0] === k);
    if (k && Number.isFinite(v) && v >= def[2] && v <= def[3]) { tcoState.overrides[k] = v; renderTCO(); }
  });
}
let lastModel = null;
function renderTCO() {
  const m = lastModel;
  const prices = { 'model:msrp': m.r.pStd, 'model:required': m.metrics.steady.requiredMsrpStd };
  const res = runTCO(D.tco, prices, tcoState.overrides, tcoState.charger);
  const keys = [{ k: 'depreciation', name: 'Depreciation incl. tax/fees', color: C.graph }, { k: 'interest', name: 'Interest', color: C.grey }, { k: 'energy', name: 'Energy', color: C.blue },
    { k: 'insurance', name: 'Insurance', color: C.sand }, { k: 'maintenance', name: 'Maintenance', color: C.sage }, { k: 'charger', name: 'Home charger', color: C.accent }];
  $('ch-tco').innerHTML = legend(keys) + stackedBars({ rows: res.map((x) => ({ label: x.label, parts: x.parts })), keys, fmt: fmtUSD, title: 'Total cost of ownership by vehicle' });
  const yrs = commonMap(D.tco, tcoState.overrides).years;
  $('tco-table').innerHTML = `<caption>${yrs}-year totals. Prices for the alternatives are as reported; efficiency, residual and maintenance values are estimates.</caption><thead><tr><th>Vehicle</th><th class="n">Price</th><th class="n">Monthly payment</th><th class="n">Depreciation</th><th class="n">Interest</th><th class="n">Energy</th><th class="n">Insurance</th><th class="n">Maint.</th><th class="n">Total</th><th class="n">$/mile</th><th>Class</th></tr></thead><tbody>` +
    res.map((x) => `<tr><td>${esc(x.label)}<br><span class="small muted">${esc(x.note)}</span></td><td class="n">${fmtUSD(x.price)}</td><td class="n">${fmtUSD(x.monthlyPayment)}</td><td class="n">${fmtUSD(x.parts.depreciation)}</td><td class="n">${fmtUSD(x.parts.interest)}</td><td class="n">${fmtUSD(x.parts.energy)}</td><td class="n">${fmtUSD(x.parts.insurance)}</td><td class="n">${fmtUSD(x.parts.maintenance)}</td><td class="n"><b>${fmtUSD(x.total)}</b></td><td class="n">$${x.perMile.toFixed(2)}</td><td>${chip(x.class)}</td></tr>`).join('') + '</tbody>';
}

// ---------------------------------------------------------------- roadmap, risks, evidence, reports
function renderRoadmap(m) {
  $('rm-note').textContent = `${D.roadmap.note} Current scenario SOP: ${m.metrics.sopLabel}.`;
  $('gates').innerHTML = D.roadmap.gates.map((g) => `<div class="gate"><div><div class="id">${g.id}</div><div class="when">${esc(g.window)}</div><div class="small">${esc(g.spend)}</div></div>
    <div><h3>${esc(g.name)}</h3><div class="grid-3 small"><div><h4>Activities</h4><ul style="padding-left:18px;margin:0">${g.activities.map((a) => `<li>${esc(a)}</li>`).join('')}</ul></div>
    <div><h4>Acceptance criteria</h4><ul style="padding-left:18px;margin:0">${g.criteria.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>${g.standards.length ? `<p class="muted" style="margin-top:8px">Standards applied conceptually: ${g.standards.map(esc).join('; ')}</p>` : ''}</div>
    <div><h4>Stop / go</h4><p>${esc(g.stop)}</p></div></div></div></div>`).join('');
  const nm = { small: 'Compact', pickup: 'Pickup', wagon: 'Wagon' };
  $('rm-family').innerHTML = D.roadmap.family.map((f) => `<div><h3>${nm[f.id]}</h3><p class="small muted">${esc(f.summary)}</p><ul class="small" style="padding-left:18px">${f.contingent.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></div>`).join('');
}
function renderRisks() {
  const R = D.risks;
  $('abandon').innerHTML = R.abandonCase.map((a) => `<li>${esc(a)}</li>`).join('');
  const cats = [...new Set(R.risks.map((r) => r.category))];
  $('risk-cat').innerHTML = '<option value="">All</option>' + cats.map((c) => `<option>${esc(c)}</option>`).join('');
  const draw = () => {
    const cat = $('risk-cat').value, sort = $('risk-sort').value;
    let rows = R.risks.filter((r) => !cat || r.category === cat);
    rows = rows.slice().sort((a, b) => (sort === 'score' ? b.likelihood * b.impact - a.likelihood * a.impact : a.id.localeCompare(b.id)));
    $('risk-table').innerHTML = `<caption>${esc(R.scale)}</caption><thead><tr><th>ID</th><th>Category</th><th>Risk</th><th class="n">L</th><th class="n">I</th><th class="n">Score</th><th>Evidence</th><th>Mitigation</th><th>Status</th></tr></thead><tbody>` +
      rows.map((r) => { const sc = r.likelihood * r.impact; return `<tr><td>${r.id}</td><td>${esc(r.category)}</td><td>${esc(r.risk)}</td><td class="n">${r.likelihood}</td><td class="n">${r.impact}</td><td class="n"><span class="score ${sc >= 20 ? 'hi' : ''}">${sc}</span></td><td class="small">${esc(r.evidence)}</td><td class="small">${esc(r.mitigation)}</td><td class="small">${esc(r.status)}</td></tr>`; }).join('') + '</tbody>';
  };
  $('risk-cat').addEventListener('change', draw);
  $('risk-sort').addEventListener('change', draw);
  draw();
}
function renderEvidence() {
  const S = D.sources;
  $('ev-method').textContent = `Accessed ${S.accessed}. ${S.method}`;
  const draw = () => {
    const q = $('src-q').value.trim().toLowerCase(), t = $('src-type').value;
    const rows = S.sources.filter((s) => (!t || s.type === t) && (!q || JSON.stringify(s).toLowerCase().includes(q)));
    $('src-table').innerHTML = `<caption>${rows.length} of ${S.sources.length} sources</caption><thead><tr><th>ID</th><th>Source</th><th>Published</th><th>Class</th><th>Confidence</th><th>Claims supported</th></tr></thead><tbody>` +
      rows.map((s) => `<tr id="src-${esc(s.id)}"><td><b>${esc(s.id)}</b></td><td><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)}</a><br><span class="small muted">${esc(s.publisher)}</span></td><td>${esc(s.published)}</td><td>${chip(s.type)}</td><td>${esc(s.confidence)}</td><td class="small"><ul style="padding-left:16px;margin:0">${s.claims.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></td></tr>`).join('') + '</tbody>';
  };
  $('src-q').addEventListener('input', draw);
  $('src-type').addEventListener('change', draw);
  draw();
  const sc = D.inputs.scalars;
  $('as-class').innerHTML = '<option value="">All</option>' + [...new Set(sc.map((s) => s.class))].map((c) => `<option>${esc(c)}</option>`).join('');
  $('as-group').innerHTML = '<option value="">All</option>' + [...new Set(sc.map((s) => s.group))].map((c) => `<option>${esc(c)}</option>`).join('');
  const fv = (s) => (s.unit === 'share' || s.unit === 'share/yr' ? fmtPct(s.value) : s.unit.startsWith('$') ? fmtUSD(s.value) : fmtN(s.value));
  const drawA = () => {
    const c = $('as-class').value, g = $('as-group').value;
    const rows = sc.filter((s) => (!c || s.class === c) && (!g || s.group === g));
    $('as-table').innerHTML = `<caption>${rows.length} of ${sc.length} model inputs. Structure, case, tariff, regulatory and BOM tables are shown in their own sections and in the workbook.</caption><thead><tr><th>Group</th><th>Assumption</th><th class="n">Value</th><th>Unit</th><th>Class</th><th>Confidence</th><th>Sources</th><th>Note</th></tr></thead><tbody>` +
      rows.map((s) => `<tr><td>${esc(s.group)}</td><td>${esc(s.label)}</td><td class="n">${fv(s)}</td><td>${esc(s.unit)}</td><td>${chip(s.class)}</td><td>${esc(s.confidence)}</td><td>${srcLinks(s.sources)}</td><td class="small muted">${esc(s.note || '')}</td></tr>`).join('') + '</tbody>';
  };
  $('as-class').addEventListener('change', drawA);
  $('as-group').addEventListener('change', drawA);
  drawA();
}
function renderReports() {
  const items = [
    ['reports/01-executive-assessment.html', 'Executive venture assessment'], ['reports/02-product-requirements.html', 'Product requirements (PRD)'],
    ['reports/03-brand-identity-guide.html', 'Brand identity guide'], ['reports/04-market-and-competition.html', 'Market research and competitive analysis'],
    ['reports/05-regulatory-feasibility.html', 'Regulatory feasibility report'], ['reports/06-manufacturing-strategy.html', 'Manufacturing and corporate strategy'],
    ['reports/07-financial-model.html', 'Financial model methodology'], ['reports/08-retail-and-ownership.html', 'Retail, distribution and ownership'],
    ['reports/09-roadmap.html', 'Product development roadmap'], ['reports/10-risk-register.html', 'Risk register and assumption ledger'],
    ['reports/11-source-registry.html', 'Source registry'], ['reports/12-technical-documentation.html', 'Technical documentation and acceptance checks'],
    ['reports/asset-manifest.html', 'Asset manifest'], ['downloads/simple-car-financial-model.xlsx', 'Financial workbook (.xlsx, formula-driven)'],
    ['brand/simple-car-wordmark.svg', 'Wordmark (SVG, outlined)'], ['brand/simple-car-stacked.svg', 'Stacked lockup (SVG)'],
  ];
  $('report-list').innerHTML = items.map(([h, t]) => `<li><a href="${h}">${esc(t)}</a></li>`).join('');
}

// ---------------------------------------------------------------- render loop
let pending = false;
function schedule() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(() => { pending = false; renderAll(); });
}
function renderAll() {
  const m = runModel(D.inputs, opts());
  lastModel = m;
  document.querySelectorAll('[data-scenario]').forEach((el) => { el.innerHTML = scenarioText(); });
  renderFunnel(m);
  renderStructures();
  renderFinancial(m);
  renderSensitivity(m);
  renderTCO();
  renderRoadmap(m);
  writeURL();
}

(async () => {
  const [inputs, sources, bench, risks, roadmap, tco, vehicle] = await Promise.all(
    ['model-inputs', 'sources', 'benchmarks', 'risks', 'roadmap', 'tco-inputs', 'vehicle'].map((f) => loadJSON(`data/${f}.json`)));
  Object.assign(D, { inputs, sources, bench, risks, roadmap, tco, vehicle });
  readURL();
  buildNav();
  buildControls();
  syncControls();
  bindReg();
  bindStructureTable();
  renderMarketInputs();
  renderSliders();
  bindSliders();
  document.querySelectorAll('input[name="stmt"]').forEach((i) => i.addEventListener('change', () => renderStatement(lastModel)));
  buildTCOControls();
  renderOverview();
  renderBenchmarks();
  renderBOM();
  renderLSV();
  renderRisks();
  renderEvidence();
  renderReports();
  renderAll();
  if (location.hash) { const t = document.querySelector(location.hash); if (t) t.scrollIntoView(); }
})().catch((err) => {
  console.error(err);
  document.getElementById('main').insertAdjacentHTML('afterbegin', '<div class="callout warn"><p>Workshop data could not be loaded. Serve the site over HTTP (see technical documentation).</p></div>');
});
