// Scroll story behaviour. All numbers are generated at build time from
// site/js/model.js; this module only redraws the configurator, the cost bridge
// and the 3D viewer. It never invents a figure.
import { EXTERIOR, INTERIOR, LAYOUTS, sideElevation, seatPlan } from './van-svg.js';
import { costBridge } from './model.js';
import { fmtUSD, loadJSON, esc } from './common.js';

const $ = (s, el = document) => el.querySelector(s);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
document.documentElement.classList.add('js');

// ---------- Header ----------
const header = $('#story-header');
const wedge = $('#wedge');
const mobileMQ = window.matchMedia('(max-width: 760px)');
function updateSnap() {
  const rootEl = document.documentElement;
  if (!wedge || !mobileMQ.matches || reduceMotion.matches) {
    rootEl.classList.remove('snap-wedge');
    return;
  }
  const r = wedge.getBoundingClientRect();
  rootEl.classList.toggle('snap-wedge', r.top <= 1 && r.bottom >= window.innerHeight * 0.9);
}
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    header?.classList.toggle('scrolled', window.scrollY > 24);
    updateSnap();
    ticking = false;
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', updateSnap);
onScroll();

// ---------- Reveal ----------
const revealEls = [...document.querySelectorAll('.beat-head, .stat, .step, .ask-card, .gate, .cta-row, .close-grid')];
if (!reduceMotion.matches && 'IntersectionObserver' in window) {
  revealEls.forEach((el) => el.classList.add('reveal'));
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  revealEls.forEach((el) => io.observe(el));
  reduceMotion.addEventListener?.('change', (e) => {
    if (e.matches) revealEls.forEach((el) => { el.classList.add('in'); el.classList.remove('reveal'); });
  });
}

// ---------- 3D van, after the poster has painted ----------
const van3d = $('#van-3d');
let modelLoaded = false;
function createModelViewer() {
  if (!van3d || modelLoaded) return;
  modelLoaded = true;
  const mv = document.createElement('model-viewer');
  mv.setAttribute('src', 'models/silver-kei-van.glb');
  mv.setAttribute('alt', '');
  mv.setAttribute('camera-controls', '');
  mv.setAttribute('camera-orbit', '35deg 72deg 8.5m');
  mv.setAttribute('interaction-prompt', 'none');
  mv.setAttribute('environment-image', 'neutral');
  mv.setAttribute('exposure', '1.02');
  mv.setAttribute('shadow-intensity', '0.6');
  mv.setAttribute('disable-zoom', '');
  mv.setAttribute('touch-action', 'pan-y');
  mv.setAttribute('loading', 'eager');
  if (!reduceMotion.matches) {
    mv.setAttribute('auto-rotate', '');
    mv.setAttribute('auto-rotate-delay', '5000');
    mv.setAttribute('rotation-per-second', '6deg');
  }
  mv.addEventListener('load', () => van3d.classList.add('ready'), { once: true });
  mv.addEventListener('error', () => {
    van3d.replaceChildren();
    console.warn('3D model unavailable; poster remains.');
  }, { once: true });
  van3d.append(mv);
}
function load3D() {
  if (!van3d || navigator.connection?.saveData) return;
  if (window.customElements.get('model-viewer')) { createModelViewer(); return; }
  const s = document.createElement('script');
  s.src = 'vendor/model-viewer.min.js';
  s.async = true;
  s.onload = createModelViewer;
  s.onerror = () => console.warn('3D viewer script unavailable; poster remains.');
  document.head.append(s);
}
let loadRequested = false;
function request3D() {
  if (loadRequested) return;
  loadRequested = true;
  load3D();
}
['pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll'].forEach((ev) =>
  window.addEventListener(ev, request3D, { once: true, passive: true }));
window.addEventListener('load', () => {
  setTimeout(() => {
    if ('requestIdleCallback' in window) requestIdleCallback(request3D, { timeout: 4000 });
    else setTimeout(request3D, 4000);
  }, 5000);
}, { once: true });

// ---------- Configurator ----------
const priceOut = $('#story-price');
const priceLabel = $('#price-label');
const priceNote = $('#story-price-note');
const priceToggle = $('#price-toggle');
const state = { color: 'porcelain', interior: 'lightgray', battery: 'sr', layout: 'four', wrap: 'none', breakEven: false };

const readNum = (attr) => Number(priceOut?.dataset[attr] || 0);
const SR_PRICE = readNum('srPrice'), LR_PRICE = readNum('lrPrice');
const SR_REQ = readNum('srReq'), LR_REQ = readNum('lrReq'), ASP = readNum('asp');

function noteFor(price, req) {
  const gap = req - ASP;
  if (state.breakEven) {
    return `The price each van must carry at steady state to break even. <b>${fmtUSD(gap)}</b> above the top of the aspirational range.`;
  }
  return `At <b>${fmtUSD(price)}</b> the venture loses money. Break-even is <b>${fmtUSD(req)}</b> — <b>${fmtUSD(gap)}</b> above the top of the aspirational range.`;
}

function renderPrice() {
  if (!priceOut) return;
  const price = state.battery === 'lr' ? LR_PRICE : SR_PRICE;
  const req = state.battery === 'lr' ? LR_REQ : SR_REQ;
  priceOut.textContent = fmtUSD(state.breakEven ? req : price);
  priceLabel.textContent = state.breakEven ? 'Break-even price' : 'Modeled price';
  priceNote.innerHTML = noteFor(price, req);
  priceOut.classList.remove('pulse');
  void priceOut.offsetWidth;
  priceOut.classList.add('pulse');
}

function renderVan() {
  const ext = EXTERIOR.find((c) => c.id === state.color) || EXTERIOR[0];
  const int = INTERIOR.find((c) => c.id === state.interior) || INTERIOR[0];
  const stage = $('#story-van');
  const plan = $('#story-plan');
  if (stage) stage.innerHTML = sideElevation({ color: state.color, battery: state.battery, title: `Simple Car Van side elevation in ${ext.name}` });
  if (plan) plan.innerHTML = seatPlan(state.layout, int.hex);
  const note = $('#layout-note');
  if (note) note.textContent = `${LAYOUTS[state.layout].label}: ${LAYOUTS[state.layout].cargo}.`;
  const wrap = $('#wrap-preview');
  if (wrap) wrap.className = `wrap-preview${state.wrap === 'none' ? '' : ' ' + state.wrap}`;
}

const build = $('#build');
build?.addEventListener('change', (e) => {
  const t = e.target;
  if (t.name === 'ext') state.color = t.value;
  else if (t.name === 'int') state.interior = t.value;
  else if (t.name === 'battery') state.battery = t.value;
  else if (t.name === 'layout') state.layout = t.value;
  else if (t.name === 'wrap') state.wrap = t.value;
  else return;
  renderVan();
  if (t.name === 'battery') renderPrice();
});
priceToggle?.addEventListener('click', () => {
  state.breakEven = !state.breakEven;
  priceToggle.setAttribute('aria-pressed', String(state.breakEven));
  priceToggle.textContent = state.breakEven ? 'Show modeled price' : 'Show break-even';
  renderPrice();
});
renderPrice();
renderVan();

// ---------- Cost bridge ----------
const plot = $('#wf-plot');
const reqOut = $('#wf-req');
const gapOut = $('#wf-gap');
const wfBody = $('#wf-table tbody');
const batteryLever = $('#lever-battery');
const batteryOut = $('#lever-battery-out');
const tariffLever = $('#lever-tariff');
const resetLever = $('#lever-reset');

const nf1 = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1, minimumFractionDigits: 1 });
const fmtK = (v) => (Math.abs(v) >= 1000 ? `${v < 0 ? '−' : ''}$${nf1.format(Math.abs(v) / 1000)}k` : fmtUSD(v));

function bar(label, bottom, height, scale, cls, display) {
  const b = (bottom / scale) * 100, h = (height / scale) * 100;
  return `<div class="wf-bar ${cls}" style="--b:${b.toFixed(3)}%;--h:${h.toFixed(3)}%">` +
    `<span class="bar-fill"></span><span class="bar-val">${display}</span><span class="bar-label">${esc(label)}</span></div>`;
}

function drawBridge(b) {
  if (!plot) return;
  const seq = [{ label: 'Aspiration', value: b.aspiration, kind: 'base', display: fmtUSD(b.aspiration) }];
  for (const c of b.components) seq.push({ label: c.label, value: c.alloc, kind: 'pos', display: fmtK(c.alloc) });
  seq.push({ label: 'LR mix', value: -b.lrCredit, kind: 'credit', display: `−${fmtK(b.lrCredit)}` });
  seq.push({ label: 'Required', value: b.req, kind: 'end', display: fmtUSD(b.req) });

  let scale = Math.max(b.req, b.aspiration);
  let run = 0;
  for (const s of seq) {
    if (s.kind === 'base' || s.kind === 'end') scale = Math.max(scale, s.value);
    else { run += s.value; scale = Math.max(scale, run); }
  }
  let cur = 0;
  const bars = seq.map((s) => {
    if (s.kind === 'base' || s.kind === 'end') return bar(s.label, 0, s.value, scale, s.kind === 'end' ? 'is-end' : 'is-base', s.display);
    if (s.value >= 0) {
      const out = bar(s.label, cur, s.value, scale, '', s.display);
      cur += s.value;
      return out;
    }
    cur += s.value;
    return bar(s.label, cur, -s.value, scale, 'is-credit', s.display);
  });
  plot.innerHTML = bars.join('');

  reqOut.textContent = fmtUSD(b.req);
  gapOut.textContent = fmtUSD(b.gap);
  document.querySelectorAll('[data-wf="req"]').forEach((el) => { el.textContent = fmtUSD(b.req); });

  const adds = b.components.map((c) => `${c.label} adds ${fmtUSD(c.alloc)}`).join('; ');
  plot.setAttribute('aria-label', `Cost bridge from ${fmtUSD(b.aspiration)} aspiration to ${fmtUSD(b.req)} break-even: ${adds}; long-range mix reduces ${fmtUSD(b.lrCredit)}; required ${fmtUSD(b.req)}.`);

  if (wfBody) {
    wfBody.innerHTML = b.components.map((c) =>
      `<tr><th scope="row">${esc(c.label)}</th><td>${fmtUSD(c.value)}</td><td class="num">${fmtUSD(c.alloc)}</td></tr>`
    ).join('') +
      `<tr><th scope="row">Long Range mix</th><td>−${fmtUSD(b.lrCredit)}</td><td class="num">−${fmtUSD(b.lrCredit)}</td></tr>`;
  }
}

let inputs = null;
let pending = false;
async function recompute() {
  if (pending) return;
  pending = true;
  try {
    if (!inputs) inputs = await loadJSON('data/model-inputs.json');
    const b = costBridge(inputs, {
      structure: 'D', case: 'base', reg: 'A', channel: 'direct',
      tariff: tariffLever?.value || 'base',
      sens: { battery: Number(batteryLever?.value || 100) / 100 },
    });
    drawBridge(b);
  } catch (err) {
    console.warn('Cost bridge could not be recalculated; static figures remain.', err);
  } finally {
    pending = false;
  }
}
let raf = 0;
batteryLever?.addEventListener('input', () => {
  if (batteryOut) batteryOut.textContent = `${batteryLever.value}%`;
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(recompute);
});
tariffLever?.addEventListener('change', recompute);
resetLever?.addEventListener('click', () => {
  if (batteryLever) batteryLever.value = '100';
  if (batteryOut) batteryOut.textContent = '100%';
  if (tariffLever) tariffLever.value = 'base';
  recompute();
});

// ---------- Gates ----------
const gatesScroll = $('#gates-scroll');
const gateStep = () => {
  const card = gatesScroll?.querySelector('.gate');
  return (card?.getBoundingClientRect().width || 280) + 14;
};
$('#gates-prev')?.addEventListener('click', () => gatesScroll?.scrollBy({ left: -gateStep(), behavior: reduceMotion.matches ? 'auto' : 'smooth' }));
$('#gates-next')?.addEventListener('click', () => gatesScroll?.scrollBy({ left: gateStep(), behavior: reduceMotion.matches ? 'auto' : 'smooth' }));

// ---------- One easter egg ----------
const toast = $('#toast');
let toastTimer = 0;
function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}
document.addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || '')) return;
  if (e.key.toLowerCase() === 'v') showToast('The van is the easy part. The maths is the work.');
});
