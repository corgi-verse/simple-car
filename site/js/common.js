// Shared helpers for both pages.

export function initNav() {
  const btn = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
  });
}

export async function loadJSON(path) {
  const res = await fetch(path, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`${path}: ${res.status}`);
  return res.json();
}

const nf0 = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
export const fmtUSD = (v) => (Number.isFinite(v) ? (v < 0 ? '−$' : '$') + nf0.format(Math.abs(Math.round(v))) : 'n/a');
export const fmtN = (v) => (Number.isFinite(v) ? nf0.format(Math.round(v)) : 'not reachable');
export const fmtM = (v, d = 0) => (Number.isFinite(v) ? (v < 0 ? '−$' : '$') + (Math.abs(v) / 1e6).toLocaleString('en-US', { maximumFractionDigits: d, minimumFractionDigits: d }) + 'M' : 'n/a');
export const fmtB = (v) => (Number.isFinite(v) ? (v < 0 ? '−$' : '$') + (Math.abs(v) / 1e9).toFixed(2) + 'B' : 'n/a');
export const fmtPct = (v, d = 1) => (v === null || !Number.isFinite(v) ? 'n/a' : (v * 100).toFixed(d) + '%');
export const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const CLASS_LABEL = {
  verified: 'Verified', corporate: 'Corporate', secondary: 'Secondary', estimate: 'Estimate', 'source-estimate': 'Source estimate',
  engineering: 'Engineering assumption', creative: 'Creative', hypothetical: 'Hypothetical', unresolved: 'Unresolved',
};
export const chip = (cls) => `<span class="chip-ev ev-${esc(cls)}">${esc(CLASS_LABEL[cls] || cls)}</span>`;
export const srcLinks = (ids = []) => ids.map((id) => `<a class="src" href="#src-${esc(id)}">${esc(id)}</a>`).join(' ');
