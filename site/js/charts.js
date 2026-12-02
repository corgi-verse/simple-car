// Minimal, accessible SVG charts. No gradients, no animation.
import { esc } from './common.js';

const W = 720;

function niceMax(v) {
  if (v <= 0) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p;
}

/** Grouped vertical bars with negative support. series: [{name, color, values[]}] */
export function barChart({ labels, series, height = 260, fmt = (v) => v, title }) {
  const pad = { l: 64, r: 8, t: 12, b: 28 };
  const all = series.flatMap((s) => s.values);
  const max = niceMax(Math.max(0, ...all));
  const min = -niceMax(Math.max(0, ...all.map((v) => -v)));
  const span = max - min || 1;
  const ih = height - pad.t - pad.b;
  const y = (v) => pad.t + ((max - v) / span) * ih;
  const gw = (W - pad.l - pad.r) / labels.length;
  const bw = Math.max(4, (gw * 0.72) / series.length);
  const ticks = [min, min / 2, 0, max / 2, max].filter((v, i, a) => a.indexOf(v) === i);
  let out = `<svg class="chart" viewBox="0 0 ${W} ${height}" role="img" aria-label="${esc(title)}">`;
  out += ticks.map((t) => `<g class="axis"><line x1="${pad.l}" x2="${W - pad.r}" y1="${y(t)}" y2="${y(t)}"/><text x="${pad.l - 6}" y="${y(t) + 4}" text-anchor="end">${esc(fmt(t))}</text></g>`).join('');
  labels.forEach((lab, i) => {
    series.forEach((s, j) => {
      const v = s.values[i];
      const x = pad.l + i * gw + (gw - bw * series.length) / 2 + j * bw;
      const y0 = y(Math.max(0, v)), h = Math.abs(y(v) - y(0));
      out += `<rect x="${x.toFixed(1)}" y="${y0.toFixed(1)}" width="${(bw - 1).toFixed(1)}" height="${Math.max(0.5, h).toFixed(1)}" fill="${s.color}"><title>${esc(s.name)} ${esc(lab)}: ${esc(fmt(v))}</title></rect>`;
    });
    out += `<text x="${pad.l + i * gw + gw / 2}" y="${height - 8}" text-anchor="middle">${esc(lab)}</text>`;
  });
  out += `<line class="zero" x1="${pad.l}" x2="${W - pad.r}" y1="${y(0)}" y2="${y(0)}"/></svg>`;
  return out;
}

/** Line chart; series: [{name, color, values[], dash}] */
export function lineChart({ labels, series, height = 240, fmt = (v) => v, title, every = 4 }) {
  const pad = { l: 64, r: 8, t: 12, b: 28 };
  const all = series.flatMap((s) => s.values);
  const max = niceMax(Math.max(0, ...all));
  const min = -niceMax(Math.max(0, ...all.map((v) => -v)));
  const span = max - min || 1;
  const ih = height - pad.t - pad.b;
  const y = (v) => pad.t + ((max - v) / span) * ih;
  const x = (i) => pad.l + (i / Math.max(1, labels.length - 1)) * (W - pad.l - pad.r);
  const ticks = [min, min / 2, 0, max / 2, max].filter((v, i, a) => a.indexOf(v) === i);
  let out = `<svg class="chart" viewBox="0 0 ${W} ${height}" role="img" aria-label="${esc(title)}">`;
  out += ticks.map((t) => `<g class="axis"><line x1="${pad.l}" x2="${W - pad.r}" y1="${y(t)}" y2="${y(t)}"/><text x="${pad.l - 6}" y="${y(t) + 4}" text-anchor="end">${esc(fmt(t))}</text></g>`).join('');
  labels.forEach((l, i) => { if (i % every === 0) out += `<text x="${x(i)}" y="${height - 8}" text-anchor="middle">${esc(l)}</text>`; });
  out += `<line class="zero" x1="${pad.l}" x2="${W - pad.r}" y1="${y(0)}" y2="${y(0)}"/>`;
  for (const s of series) {
    const d = s.values.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ');
    out += `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2.5" ${s.dash ? 'stroke-dasharray="6 4"' : ''}/>`;
  }
  return out + '</svg>';
}

/** Tornado: rows [{label, lo, hi}], base value. */
export function tornadoChart({ rows, base, fmt, title, loName = 'Adverse', hiName = 'Favourable' }) {
  const rowH = 30, pad = { l: 230, r: 70, t: 24, b: 10 };
  const height = pad.t + rows.length * rowH + pad.b;
  const vals = rows.flatMap((r) => [r.lo, r.hi]).concat(base);
  let min = Math.min(...vals), max = Math.max(...vals);
  const span = max - min || 1;
  min -= span * 0.05; max += span * 0.05;
  const x = (v) => pad.l + ((v - min) / (max - min)) * (W - pad.l - pad.r);
  let out = `<svg class="chart" viewBox="0 0 ${W} ${height}" role="img" aria-label="${esc(title)}">`;
  out += `<text x="${x(base)}" y="14" text-anchor="middle">Base ${esc(fmt(base))}</text>`;
  rows.forEach((r, i) => {
    const yy = pad.t + i * rowH;
    out += `<text x="${pad.l - 8}" y="${yy + 18}" text-anchor="end" style="fill:var(--ink)">${esc(r.label)}</text>`;
    const seg = (v, color, name) => {
      const a = Math.min(x(v), x(base)), b = Math.max(x(v), x(base));
      return `<rect x="${a.toFixed(1)}" y="${yy + 5}" width="${Math.max(1, b - a).toFixed(1)}" height="${rowH - 10}" fill="${color}"><title>${esc(r.label)} — ${name}: ${esc(fmt(v))}</title></rect>`;
    };
    out += seg(r.lo, '#A3261A', loName) + seg(r.hi, '#4B4E51', hiName);
    out += `<text x="${Math.max(x(r.lo), x(r.hi)) + 4}" y="${yy + 18}">${esc(fmt(r.lo > r.hi ? r.lo : r.hi))}</text>`;
  });
  out += `<line class="zero" x1="${x(base)}" x2="${x(base)}" y1="${pad.t - 4}" y2="${height - pad.b}"/></svg>`;
  return out;
}

/** Horizontal stacked bars: rows [{label, parts:{k:v}}], keys [{k, name, color}] */
export function stackedBars({ rows, keys, fmt, title }) {
  const rowH = 34, pad = { l: 250, r: 80, t: 8, b: 8 };
  const height = pad.t + rows.length * rowH + pad.b;
  const max = niceMax(Math.max(...rows.map((r) => keys.reduce((a, k) => a + Math.max(0, r.parts[k.k]), 0))));
  const sx = (v) => (v / max) * (W - pad.l - pad.r);
  let out = `<svg class="chart" viewBox="0 0 ${W} ${height}" role="img" aria-label="${esc(title)}">`;
  rows.forEach((r, i) => {
    const yy = pad.t + i * rowH;
    out += `<text x="${pad.l - 8}" y="${yy + 21}" text-anchor="end" style="fill:var(--ink)">${esc(r.label)}</text>`;
    let acc = 0;
    for (const k of keys) {
      const v = Math.max(0, r.parts[k.k]);
      out += `<rect x="${(pad.l + sx(acc)).toFixed(1)}" y="${yy + 6}" width="${sx(v).toFixed(1)}" height="${rowH - 12}" fill="${k.color}"><title>${esc(r.label)} — ${esc(k.name)}: ${esc(fmt(v))}</title></rect>`;
      acc += v;
    }
    out += `<text x="${pad.l + sx(acc) + 6}" y="${yy + 21}" style="font-weight:700;fill:var(--ink)">${esc(fmt(acc))}</text>`;
  });
  return out + '</svg>';
}

export function legend(keys) {
  return `<div class="legend" aria-hidden="true">${keys.map((k) => `<span><i style="background:${k.color}"></i>${esc(k.name)}</span>`).join('')}</div>`;
}
