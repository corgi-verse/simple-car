import { EXTERIOR, INTERIOR, LAYOUTS, sideElevation, seatPlan } from './van-svg.js';
import { runModel } from './model.js';
import { initNav, fmtUSD, loadJSON } from './common.js';

initNav();

const state = { color: 'porcelain', interior: 'lightgray', battery: 'sr', seating: 'four' };
let model = null;
let inputs = null;

function swatches(el, list, name, current) {
  el.innerHTML = list.map((c) => `
    <div class="swatch">
      <input type="radio" name="${name}" id="${name}-${c.id}" value="${c.id}" ${c.id === current ? 'checked' : ''}>
      <label for="${name}-${c.id}"><span class="chip" style="background:${c.hex}" aria-hidden="true"></span><span class="small">${c.name}</span></label>
    </div>`).join('');
}

function rangeMiles(kwh) {
  if (!inputs) return null;
  const s = Object.fromEntries(inputs.scalars.map((x) => [x.id, x.value]));
  return Math.round((kwh * s.usable_fraction * 1000) / s.consumption_wh_mi);
}

function renderConfig() {
  const ext = EXTERIOR.find((c) => c.id === state.color);
  const int = INTERIOR.find((c) => c.id === state.interior);
  document.getElementById('van-stage').innerHTML =
    sideElevation({ color: state.color, battery: state.battery, title: `Simple Car Van in ${ext.name}` }) +
    `<div style="max-width:420px;margin:8px auto 0">${seatPlan(state.seating, int.hex)}</div>`;
  const reg = inputs ? inputs.regScenarios.find((r) => r.id === 'A') : null;
  const kwh = reg ? (state.battery === 'lr' ? reg.kwhLr : reg.kwhStd) : null;
  const range = kwh ? rangeMiles(kwh) : null;
  const kv = [
    ['Exterior', `${ext.name}${ext.note ? ' (' + ext.note.toLowerCase() + ')' : ''}, no charge`],
    ['Interior', `${int.name}, ${int.note.toLowerCase()}, no charge`],
    ['Battery', kwh ? `${state.battery === 'lr' ? 'Long Range' : 'Standard Range'}, ${kwh} kWh LFP (assumed)` : '—'],
    ['Estimated range', range ? `≈ ${range} miles (engineering estimate, not EPA-tested)` : '—'],
    ['Seating', LAYOUTS[state.seating].label],
  ];
  document.getElementById('config-kv').innerHTML = kv.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
  if (model) {
    const S = model.r.S;
    const price = model.r.pStd + (state.battery === 'lr' ? S.lr_premium : 0);
    const req = model.metrics.steady.requiredMsrpStd + (state.battery === 'lr' ? S.lr_premium : 0);
    document.getElementById('config-price').textContent = fmtUSD(price);
    document.getElementById('config-price-note').innerHTML =
      `Modeled input price in the base case. At this price the venture loses money. The model's steady-state break-even price is <b>${fmtUSD(req)}</b>, and the aspiration of ${fmtUSD(S.aspirational_low)}–${fmtUSD(S.aspirational_high)} is not reachable. <a href="workshop.html#overview">Why</a>.`;
  }
}

function renderPlan(mode) {
  document.getElementById('plan-svg').innerHTML = seatPlan(mode);
  document.getElementById('plan-note').textContent = `${LAYOUTS[mode].label}: ${LAYOUTS[mode].cargo}.`;
}

swatches(document.getElementById('sw-ext'), EXTERIOR, 'ext', state.color);
swatches(document.getElementById('sw-int'), INTERIOR, 'int', state.interior);
document.getElementById('config-form').addEventListener('change', (e) => {
  const t = e.target;
  if (t.name === 'ext') state.color = t.value;
  if (t.name === 'int') state.interior = t.value;
  if (t.name === 'battery') state.battery = t.value;
  if (t.name === 'seating') state.seating = t.value;
  renderConfig();
});
document.getElementById('plan-modes').addEventListener('change', (e) => renderPlan(e.target.value));
renderPlan('four');
renderConfig();

(async () => {
  try {
    inputs = await loadJSON('data/model-inputs.json');
    model = runModel(inputs, {});
    const reg = inputs.regScenarios.find((r) => r.id === 'A');
    document.getElementById('range-targets').textContent = `≈ ${rangeMiles(reg.kwhStd)} mi (37 kWh) / ≈ ${rangeMiles(reg.kwhLr)} mi (52 kWh), estimates`;
    const rm = await loadJSON('data/roadmap.json');
    const famNames = { small: 'Compact', pickup: 'Pickup', wagon: 'Wagon' };
    document.getElementById('family-list').innerHTML =
      `<div><h3>Van</h3><p class="small muted">The everyday original. The only vehicle in the financial model.</p></div>` +
      rm.family.map((f) => `<div><h3>${famNames[f.id]}</h3><p class="small muted">${f.summary}. Only if:</p><ul class="small" style="padding-left:18px;margin:0">${f.contingent.map((c) => `<li>${c}</li>`).join('')}</ul></div>`).join('');
    renderConfig();
  } catch (err) {
    document.getElementById('config-price').textContent = 'n/a';
    document.getElementById('config-price-note').textContent = 'Model data could not be loaded. Open this page through a web server.';
    console.error(err);
  }
})();
