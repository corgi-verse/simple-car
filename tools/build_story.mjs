// Generate the scroll story and the study/data/licensing pages from the model.
// Every figure on these pages comes from site/js/model.js or from a JSON data
// file; this build fails if a placeholder is unresolved or the arithmetic drifts.
// Usage: node tools/build_story.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runModel, compareStructures, costBridge } from '../site/js/model.js';
import { EXTERIOR, INTERIOR, LAYOUTS, sideElevation, seatPlan } from '../site/js/van-svg.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(here, '..');
const SITE = path.join(ROOT, 'site');
const TEMPLATES = path.join(ROOT, 'templates');
const read = (f) => JSON.parse(fs.readFileSync(path.join(SITE, 'data', f), 'utf8'));
const readText = (p) => fs.readFileSync(p, 'utf8');
const write = (p, s) => {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, s.replace(/[ \t]+$/gm, '').replace(/\n{3,}/g, '\n\n'));
};

const inputs = read('model-inputs.json');
const sources = read('sources.json');
const roadmap = read('roadmap.json');
const manifest = read('asset-manifest.json');
const SITE_URL = 'https://corgi-verse.github.io/simple-car/';
const VERSION = inputs.meta.version;
const ASOF = inputs.meta.asOf;
const ASOF_LONG = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(ASOF + 'T00:00:00Z'));

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const usd = (v) => (Number.isFinite(v) ? (v < 0 ? '−$' : '$') + Math.round(Math.abs(v)).toLocaleString('en-US') : 'n/a');
const usd2 = (v) => (Number.isFinite(v) ? (v < 0 ? '−$' : '$') + Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : 'n/a');
const usdM = (v) => (Number.isFinite(v) ? (v < 0 ? '−$' : '$') + (Math.abs(v) / 1e6).toFixed(0) + 'M' : 'n/a');
const num = (v) => (Number.isFinite(v) ? Math.round(v).toLocaleString('en-US') : 'not reachable');
const pct = (v, d = 1) => (Number.isFinite(v) ? (v * 100).toFixed(d) + '%' : 'n/a');
const raw = (v) => (Number.isFinite(v) ? String(Math.round(v)) : '0');

const srcById = Object.fromEntries(sources.sources.map((s) => [s.id, s]));
const srcLinks = (ids) => ids.map((id) => `<a class="src" href="workshop.html#src-${esc(id)}">${esc(id)}</a>`).join(' ');
const sourceNames = (ids) => [...new Set(ids.map((id) => srcById[id]?.publisher).filter(Boolean))].join(' · ');

const base = runModel(inputs, {});
const baseM = base.metrics;
const S = base.r.S;
const C = compareStructures(inputs, {}).find((s) => s.id === 'C');
const bridge = costBridge(inputs, { structure: 'D', case: 'base', reg: 'A', channel: 'direct', tariff: 'base' });

// 90/90: at the top of the aspirational range, every combination loses money.
let combos = 0, minFloor = Infinity;
for (const st of inputs.structures) for (const c of inputs.cases) for (const t of ['low', 'base', 'high']) for (const ch of ['direct', 'dealer']) {
  const m = runModel(inputs, { structure: st.id, case: c.id, reg: 'A', tariff: t, channel: ch });
  combos += 1;
  minFloor = Math.min(minFloor, m.metrics.steady.floorMsrpStd);
}
if (combos !== 90) throw new Error(`expected 90 combinations, got ${combos}`);
if (!(minFloor > S.aspirational_high)) throw new Error('aspiration is above the variable-cost floor in some combination');
if (Math.abs(bridge.req - baseM.steady.requiredMsrpStd) > 1e-6) throw new Error('cost bridge required price drifted');

const statData = [
  { n: '$20,000', t: 'No new car in the US is sold below this. The cheapest new vehicles now start above $22,000.', s: ['S21'] },
  { n: '15%', t: 'of new US vehicle sales were under $30,000 in 2025, down from 40% in 2019.', s: ['S22'] },
  { n: '34,596', t: 'compact cargo vans sold in 2020 — the Transit Connect alone. The segment has had no US product since 2023.', s: ['S39'] },
  { n: '$51,109', t: 'average new-vehicle transaction price in October 2026, a record.', s: ['S10'] },
  { n: '$28,995', t: 'the 2027 Chevrolet Bolt, including destination. It sets the realistic price ceiling.', s: ['S20'] },
  { n: '≈ $7,000', t: 'the Wuling Zhiguang EV in China — before 100% Section 301 duty, Section 232 tariffs and the BIS connected-vehicle rule.', s: ['S14', 'S05', 'S07'] },
];
if (statData.length !== 6) throw new Error('the wedge must carry six sourced numbers');
const stats = statData.map((x) => `<li class="stat"><p class="stat-num num">${x.n}</p><p class="stat-label">${x.t}</p><p class="stat-src">${esc(sourceNames(x.s))} · ${srcLinks(x.s)}</p></li>`).join('\n');

const extSwatches = EXTERIOR.map((c) => `<span class="swatch"><input type="radio" name="ext" id="ext-${c.id}" value="${c.id}"${c.id === 'porcelain' ? ' checked' : ''}><label for="ext-${c.id}" style="--sw:${c.hex}">${esc(c.name)}</label></span>`).join('\n');
const intSwatches = INTERIOR.map((c) => `<span class="swatch"><input type="radio" name="int" id="int-${c.id}" value="${c.id}"${c.id === 'lightgray' ? ' checked' : ''}><label for="int-${c.id}" style="--sw:${c.hex}">${esc(c.name)}</label></span>`).join('\n');

const reg = inputs.regScenarios.find((r) => r.id === 'A');
const rangeMi = (kwh) => Math.round((kwh * S.usable_fraction * 1000) / S.consumption_wh_mi);
const g0 = roadmap.gates.find((g) => g.id === 'G0');
if (!g0) throw new Error('roadmap is missing Gate 0');
if (roadmap.gates.length !== 8) throw new Error('the story says eight gates');
const LR_PREMIUM = S.lr_premium;
const srPrice = base.r.pStd;
const lrPrice = srPrice + LR_PREMIUM;
const srReq = baseM.steady.requiredMsrpStd;
const lrReq = srReq + LR_PREMIUM;
const priceNote = `At <b>${usd(srPrice)}</b> the venture loses money. Break-even is <b>${usd(srReq)}</b> — <b>${usd(srReq - S.aspirational_high)}</b> above the top of the aspirational range.`;

function fmtK(v) {
  return Math.abs(v) >= 1000 ? `${v < 0 ? '−' : ''}$${(Math.abs(v) / 1000).toFixed(1)}k` : usd(v);
}
function bridgeHtml(b) {
  const seq = [{ label: 'Aspiration', value: b.aspiration, kind: 'base', display: usd(b.aspiration) }];
  for (const c of b.components) seq.push({ label: c.label, value: c.alloc, kind: 'pos', display: fmtK(c.alloc) });
  seq.push({ label: 'LR mix', value: -b.lrCredit, kind: 'credit', display: `−${fmtK(b.lrCredit)}` });
  seq.push({ label: 'Required', value: b.req, kind: 'end', display: usd(b.req) });
  let scale = Math.max(b.req, b.aspiration), run = 0;
  for (const s of seq) {
    if (s.kind === 'base' || s.kind === 'end') scale = Math.max(scale, s.value);
    else { run += s.value; scale = Math.max(scale, run); }
  }
  let cur = 0;
  const bars = seq.map((s) => {
    let bottom = 0, height = s.value, cls = s.kind === 'pos' ? '' : `is-${s.kind}`;
    if (s.kind === 'base' || s.kind === 'end') { bottom = 0; cur = s.kind === 'base' ? s.value : cur; }
    else if (s.value >= 0) { bottom = cur; cur += s.value; }
    else { cur += s.value; bottom = cur; height = -s.value; }
    return `<div class="wf-bar ${cls}" style="--b:${((bottom / scale) * 100).toFixed(3)}%;--h:${((height / scale) * 100).toFixed(3)}%"><span class="bar-fill"></span><span class="bar-val">${s.display}</span><span class="bar-label">${esc(s.label)}</span></div>`;
  }).join('');
  return bars;
}
function bridgeRows(b) {
  return b.components.map((c) => `<tr><th scope="row">${esc(c.label)}</th><td>${usd(c.value)}</td><td class="num">${usd(c.alloc)}</td></tr>`).join('') +
    `<tr><th scope="row">Long Range mix</th><td>−${usd(b.lrCredit)}</td><td class="num">−${usd(b.lrCredit)}</td></tr>`;
}
function bridgeAria(b) {
  const adds = b.components.map((c) => `${c.label} adds ${usd(c.alloc)}`).join('; ');
  return `Cost bridge from ${usd(b.aspiration)} aspiration to ${usd(b.req)} break-even: ${adds}; long-range mix reduces ${usd(b.lrCredit)}; required ${usd(b.req)}.`;
}

const gates = roadmap.gates.map((g) => `<article class="gate"><p class="gate-id">${esc(g.id)}</p><h3>${esc(g.name)}</h3><p class="gate-when">${esc(g.window)}</p><p class="gate-spend num">${esc(g.spend)}</p><details><summary>Criteria &amp; stop</summary><p><b>Pass:</b> ${esc(g.criteria.join('; '))}</p><p><b>Stop:</b> ${esc(g.stop)}</p></details></article>`).join('\n');

const jsonld = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Report',
  name: 'Simple Car: an independent speculative automotive venture study',
  headline: 'Simple Car — an independent study of a $19,000 electric microvan',
  description: 'A speculative four-seat electric microvan for US cities, with an open financial model. The demand case is credible; at current costs the van cannot be built for $19,000.',
  version: VERSION,
  datePublished: ASOF,
  dateModified: ASOF,
  inLanguage: 'en',
  url: SITE_URL,
  license: 'https://creativecommons.org/licenses/by/4.0/',
  isAccessibleForFree: true,
  author: { '@type': 'Person', name: 'Hayden Lindley', jobTitle: 'Independent market researcher — US urban mobility' },
  publisher: { '@type': 'Organization', name: 'Corgi-Verse', url: 'https://github.com/corgi-verse' },
  about: ['Electric microvan', 'US urban mobility', 'Automotive venture analysis'],
  keywords: 'electric van, microvan, US market, venture study, product design',
}, null, 2).replace(/</g, '\\u003c');

const storyCtx = {
  meta_title: 'Simple Car — an independent study of a $19,000 electric microvan',
  meta_description: 'A speculative four-seat electric microvan for US cities, with an open financial model. The demand case is credible; at current costs the van cannot be built for $19,000.',
  canonical: SITE_URL,
  og_image_abs: SITE_URL + 'img/og/story.png',
  jsonld,
  stats,
  exterior_swatches: extSwatches,
  interior_swatches: intSwatches,
  van_svg: sideElevation({ color: 'porcelain', battery: 'sr', title: 'Simple Car Van side elevation in Porcelain' }),
  seat_svg: seatPlan('four', '#B9B7B1'),
  layout_note: `${LAYOUTS.four.label}: ${LAYOUTS.four.cargo}.`,
  battery_note: `Standard Range ${reg.kwhStd} kWh, about ${rangeMi(reg.kwhStd)} miles; Long Range ${reg.kwhLr} kWh, about ${rangeMi(reg.kwhLr)} miles. Both are engineering estimates, not EPA-tested.`,
  kwh_std: String(reg.kwhStd), kwh_lr: String(reg.kwhLr),
  n_ext: String(EXTERIOR.length), n_int: String(INTERIOR.length),
  asp_range: `${usd(S.aspirational_low)}–${usd(S.aspirational_high)}`,
  combos: String(combos), min_floor: usd(minFloor),
  combo_note: `Computed over ${inputs.structures.length} structures × ${inputs.cases.length} cases × ${inputs.tariffScenarios.length} tariff scenarios × ${inputs.channels.length} channels`,
  g0_spend: esc(g0.spend), g0_window: esc(g0.window),
  modeled_price: usd(srPrice),
  price_note: priceNote,
  sr_price_raw: raw(srPrice), lr_price_raw: raw(lrPrice), sr_req_raw: raw(srReq), lr_req_raw: raw(lrReq), asp_raw: raw(S.aspirational_high),
  req: usd(srReq),
  gap: usd(bridge.gap),
  wf_bars: bridgeHtml(bridge),
  wf_rows: bridgeRows(bridge),
  wf_aria: bridgeAria(bridge),
  asp_top: usd(S.aspirational_high),
  gates,
  sop: baseM.sopLabel,
  c_req: usd(C.steady.requiredMsrpStd),
  c_be: num(C.steady.breakEvenVolume),
  c_equity: usdM(C.totalEquity),
  version: VERSION,
  site_url: SITE_URL,
  asof: ASOF,
  asof_long: ASOF_LONG,
  sources_count: String(sources.sources.length),
};

// ---------- Generic page shell ----------
function metaFor(title, desc, urlPath, og) {
  return {
    meta_title: title,
    meta_description: desc,
    canonical: SITE_URL + urlPath,
    og_image_abs: SITE_URL + 'img/og/' + og,
    author: 'Hayden Lindley',
  };
}
function pageJsonLd(title, desc, urlPath, type = 'WebPage') {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': type,
    name: title,
    description: desc,
    url: SITE_URL + urlPath,
    isPartOf: { '@type': 'WebSite', name: 'Simple Car', url: SITE_URL },
    author: { '@type': 'Person', name: 'Hayden Lindley' },
    license: 'https://creativecommons.org/licenses/by/4.0/',
  }, null, 2).replace(/</g, '\\u003c');
}
function fill(template, ctx, label) {
  const out = template.replace(/\{\{(\w+)\}\}/g, (_, k) => {
    if (!(k in ctx)) throw new Error(`${label}: unresolved {{${k}}}`);
    return ctx[k];
  });
  if (out.includes('{{')) throw new Error(`${label}: unresolved placeholder remains`);
  return out;
}

// ---------- Study page ----------
const reportMeta = [
  ['01-executive-assessment', 'Executive venture assessment', 'The verdict, the evidence behind it and what would have to change.'],
  ['02-product-requirements', 'Product requirements', 'Targets, included content and the validation still owed.'],
  ['03-brand-identity-guide', 'Brand identity guide', 'Wordmark, typography, colour and written voice.'],
  ['04-market-and-competition', 'Market and competition', 'TAM → SAM → SOM, benchmarks and customer hypotheses.'],
  ['05-regulatory-feasibility', 'Regulatory feasibility', 'FMVSS, the BIS connected-vehicle rule, tariffs and open questions.'],
  ['06-manufacturing-strategy', 'Manufacturing strategy', 'Five venture structures, partner questions and cost shape.'],
  ['07-financial-model', 'Financial model', 'Method, assumptions, statements and sensitivity.'],
  ['08-retail-and-ownership', 'Retail and ownership', 'Channel, service, parts and total cost of ownership.'],
  ['09-roadmap', 'Roadmap', 'Eight stage gates with acceptance criteria and stop rules.'],
  ['10-risk-register', 'Risk register', 'Scored risks and the written case for abandoning the project.'],
  ['11-source-registry', 'Source registry', 'Every dated source, its class and the claims it supports.'],
  ['12-technical-documentation', 'Technical documentation', 'Build, tests, deployment and acceptance checks.'],
  ['asset-manifest', 'Asset manifest', 'Reference imagery, provenance and modifications.'],
];
const reportList = reportMeta.map(([slug, title, desc]) => `<li class="report-row"><a href="../reports/${slug}.html"><span class="report-title">${esc(title)}</span></a><span class="report-desc">${esc(desc)}</span></li>`).join('\n');

const studyTitle = 'Study — Simple Car';
const studyDesc = 'The full Simple Car study: twelve reports and an asset manifest, with the financial model, data and citation.';
const studyCtx = {
  ...metaFor(studyTitle, studyDesc, 'study/', 'study.png'),
  jsonld: pageJsonLd(studyTitle, studyDesc, 'study/', 'CollectionPage'),
  report_list: reportList,
  report_count: String(reportMeta.length),
  version: VERSION,
  asof: ASOF,
  asof_long: ASOF_LONG,
  site_url: SITE_URL,
};

// ---------- Data page ----------
const csvFiles = [
  ['assumptions.csv', 'Every model input: id, group, label, value, unit, evidence class, confidence and sources.'],
  ['sources.csv', 'Dated source registry with publisher, URL, class and claims supported.'],
  ['bom.csv', 'Non-battery bill of materials, cost and connected-vehicle scope.'],
  ['model-outputs.csv', 'Annual base-case output: units, revenue, gross profit, EBIT, free cash flow, equity and cash.'],
  ['scenarios.csv', 'Eleven scenarios: five structures, three cases and three tariff paths.'],
  ['sensitivity.csv', 'One-at-a-time sensitivity of the required MSRP.'],
  ['cost-bridge.csv', 'The story’s cost bridge: per-unit component, grossed contribution and allocated gap.'],
  ['roadmap.csv', 'Stage gates, windows, spend and stop rules.'],
  ['tco.csv', 'Five-year total cost of ownership against the study’s comparators.'],
];
const csvList = csvFiles.map(([f, d]) => `<li><a href="../downloads/data/${f}" download>${f}</a><span>${esc(d)}</span></li>`).join('\n');
const jsonFiles = [
  ['model-inputs.json', 'Engine inputs', 'Assumptions, BOM, structures, cases, tariff and regulatory scenarios.'],
  ['benchmarks.json', 'Comparator vehicles', 'Dimensions, energy, price and US status, with source IDs.'],
  ['roadmap.json', 'Gates and family', 'Acceptance criteria, stop rules and contingent derivatives.'],
  ['risks.json', 'Risk register', 'Likelihood, impact, evidence and mitigation.'],
  ['sources.json', 'Source registry', 'Dated sources and evidence classes.'],
  ['vehicle.json', 'Mass and energy', 'Mass budget, GVWR inputs and energy targets.'],
  ['tco-inputs.json', 'Ownership inputs', 'Depreciation, energy, insurance and finance assumptions.'],
  ['asset-manifest.json', 'Provenance', 'Reference imagery, hashes and modifications.'],
];
const jsonList = jsonFiles.map(([f, group, d]) => `<tr><th scope="row"><a href="${f}" download>${f}</a></th><td>${esc(group)}</td><td>${esc(d)}</td></tr>`).join('\n');

const scenarioRows = [];
const pushScenario = (id, st, cs, tf) => {
  const m = runModel(inputs, { structure: st, case: cs, reg: 'A', channel: 'direct', tariff: tf });
  scenarioRows.push({ id, structure: st, caseName: cs, tariff: tf, req: m.metrics.steady.requiredMsrpStd, floor: m.metrics.steady.floorMsrpStd, equity: m.metrics.totalEquity, npv: m.metrics.npv });
};
for (const st of inputs.structures) pushScenario(`structure-${st.id}`, st.id, 'base', 'base');
for (const c of inputs.cases) pushScenario(`case-${c.id}`, 'D', c.id, 'base');
for (const t of ['low', 'base', 'high']) pushScenario(`tariff-${t}`, 'D', 'base', t);
const scenarioTable = scenarioRows.map((r) => `<tr><th scope="row">${esc(r.id)}</th><td>${esc(r.structure)}</td><td>${esc(r.caseName)}</td><td>${esc(r.tariff)}</td><td class="num">${usd(r.req)}</td><td class="num">${usd(r.floor)}</td><td class="num">${usdM(r.equity)}</td><td class="num">${usdM(r.npv)}</td></tr>`).join('\n');

const bridgeTable = bridge.components.map((c) => `<tr><th scope="row">${esc(c.label)}</th><td>${esc(c.detail)}</td><td class="num">${usd2(c.value)}</td><td class="num">${usd2(c.grossed)}</td><td class="num">${usd2(c.alloc)}</td></tr>`).join('') +
  `<tr><th scope="row">Long Range mix</th><td>Price premium on 40% of production</td><td class="num">−${usd2(bridge.lrCredit)}</td><td class="num">—</td><td class="num">−${usd2(bridge.lrCredit)}</td></tr>`;

const dataTitle = 'Data — Simple Car model and downloads';
const dataDesc = 'The Simple Car model inputs, scenario outputs, sensitivity, cost bridge and source registry, as JSON and deterministic CSV, with units and limitations.';
const dataCtx = {
  ...metaFor(dataTitle, dataDesc, 'data/', 'data.png'),
  jsonld: JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: 'Simple Car venture model data and outputs',
    description: dataDesc,
    url: SITE_URL + 'data/',
    version: VERSION,
    dateModified: ASOF,
    license: 'https://creativecommons.org/licenses/by/4.0/',
    creator: { '@type': 'Person', name: 'Hayden Lindley' },
    isAccessibleForFree: true,
    distribution: csvFiles.map(([f]) => ({ '@type': 'DataDownload', name: f, contentUrl: SITE_URL + 'downloads/data/' + f, encodingFormat: 'text/csv' })),
  }, null, 2).replace(/</g, '\\u003c'),
  csv_list: csvList,
  json_list: jsonList,
  scenario_table: scenarioTable,
  bridge_table: bridgeTable,
  scenario_count: String(scenarioRows.length),
  csv_count: String(csvFiles.length), n_struct: String(inputs.structures.length), n_cases: String(inputs.cases.length), n_tariffs: String(inputs.tariffScenarios.length),
  quarters: String(inputs.meta.quarters), discount: pct(S.discount_rate, 0),
  asp: usd(bridge.aspiration),
  req: usd(bridge.req),
  floor: usd(bridge.floor),
  gap: usd(bridge.gap),
  version: VERSION,
  asof: ASOF,
  asof_long: ASOF_LONG,
  site_url: SITE_URL,
};

// ---------- Licensing page ----------
const refRows = manifest.derived.map((d) => `<tr><th scope="row"><code>${esc(d.file)}</code></th><td>${esc(d.subject)}</td><td>Excluded from CC BY — reference only</td></tr>`).join('\n');
const suppliedRows = manifest.supplied.map((d) => `<tr><th scope="row"><code>${esc(d.file)}</code></th><td>${esc(d.covers.join('; '))}</td><td>Excluded — rights retained by the supplier/commissioner</td></tr>`).join('\n');
const vectorRows = manifest.generatedVectors.map((d) => `<tr><th scope="row"><code>${esc(d.file)}</code></th><td>${esc(d.origin)}</td><td>${esc(d.status)}</td></tr>`).join('\n');

const licTitle = 'Licensing and provenance — Simple Car';
const licDesc = 'What you may reuse from the Simple Car study: MIT for code, CC BY 4.0 for docs, reports, data and original imagery, and explicit exclusions for reference imagery and design rights.';
const licCtx = {
  ...metaFor(licTitle, licDesc, 'licensing/', 'licensing.png'),
  jsonld: pageJsonLd(licTitle, licDesc, 'licensing/', 'WebPage'),
  ref_rows: refRows,
  supplied_rows: suppliedRows,
  vector_rows: vectorRows,
  version: VERSION,
  asof: ASOF,
  asof_long: ASOF_LONG,
  site_url: SITE_URL,
  repo_url: 'https://github.com/corgi-verse/simple-car',
};

// ---------- Write pages ----------
write(path.join(SITE, 'index.html'), fill(readText(path.join(TEMPLATES, 'story.html')), storyCtx, 'story'));
write(path.join(SITE, 'study', 'index.html'), fill(readText(path.join(TEMPLATES, 'study.html')), studyCtx, 'study'));
write(path.join(SITE, 'data', 'index.html'), fill(readText(path.join(TEMPLATES, 'data.html')), dataCtx, 'data'));
write(path.join(SITE, 'licensing', 'index.html'), fill(readText(path.join(TEMPLATES, 'licensing.html')), licCtx, 'licensing'));

// ---------- Sitemap and robots ----------
const routes = [
  '', 'presentation.html', 'workshop.html', 'study/', 'data/', 'licensing/',
  ...reportMeta.map(([slug]) => `reports/${slug}.html`),
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  routes.map((r) => `  <url><loc>${SITE_URL}${r}</loc><lastmod>${ASOF}</lastmod></url>`).join('\n') +
  `\n</urlset>\n`;
write(path.join(SITE, 'sitemap.xml'), sitemap);
write(path.join(SITE, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}sitemap.xml\n`);

// ---------- Integrity checks ----------
const email = [104,108,105,110,100,108,101,121,64,111,117,116,108,111,111,107,46,99,111,109].map((c) => String.fromCharCode(c)).join('');
for (const f of fs.readdirSync(path.join(SITE, 'data'))) {
  if (f.endsWith('.json') && fs.readFileSync(path.join(SITE, 'data', f), 'utf8').includes(email)) throw new Error(`email found in site/data/${f}`);
}
if (Math.abs(bridge.allocated - bridge.gap) > 1e-9) throw new Error('cost bridge does not sum to the gap');
console.log(`story: ${usd(srPrice)} modeled, ${usd(srReq)} break-even, ${usd(bridge.gap)} gap; ${combos}/${combos} lose at ${usd(S.aspirational_high)}; floor ${usd(minFloor)}`);
console.log(`wrote index.html, study/, data/, licensing/, sitemap.xml, robots.txt (${reportMeta.length} reports listed)`);
