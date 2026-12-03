// Browser acceptance tests: rendering, interactions, responsive layout and accessibility.
// Usage: node tests/e2e.mjs [--shots]   (requires Playwright with Chromium; axe-core from npm)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..', 'site');
const axeSrc = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const SHOTS = process.argv.includes('--shots');
const shotDir = path.join(here, '..', 'artifacts');
if (SHOTS) fs.mkdirSync(shotDir, { recursive: true });

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.avif': 'image/avif', '.png': 'image/png', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary', '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', '.md': 'text/markdown', '.csv': 'text/csv', '.xml': 'application/xml', '.txt': 'text/plain' };
const server = http.createServer((req, res) => {
  const p = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  const file = fs.existsSync(p) && fs.statSync(p).isDirectory() ? path.join(p, 'index.html') : p;
  if (!file.startsWith(root) || !fs.existsSync(file)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, r));
const base = `http://localhost:${server.address().port}/`;

const ADDRESS = [104,108,105,110,100,108,101,121,64,111,117,116,108,111,111,107,46,99,111,109].map((c) => String.fromCharCode(c)).join('');
const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok, detail }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`); };

const browser = await chromium.launch();
async function open(url, viewport, opts = {}) {
  const page = await browser.newPage({ viewport, ...opts });
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('requestfailed', (r) => { if (!r.url().includes('favicon')) errors.push('request failed: ' + r.url()); });
  await page.goto(base + url, { waitUntil: 'networkidle' });
  return { page, errors };
}
async function scrollThrough(page) {
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 25)); } window.scrollTo(0, 0); });
  await page.waitForTimeout(900);
}
async function axe(page, label) {
  await page.addScriptTag({ content: axeSrc });
  const r = await page.evaluate(async () => (await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } })).violations.map((v) => ({ id: v.id, impact: v.impact, n: v.nodes.length, sample: v.nodes[0]?.target?.join(' ') })));
  const serious = r.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  check(`${label}: axe WCAG 2.1 AA — no serious/critical violations`, serious.length === 0, serious.map((v) => `${v.id}×${v.n} (${v.sample})`).join('; ') || `${r.length} minor`);
}

const ROUTES = ['', 'presentation.html', 'workshop.html', 'study/', 'data/', 'licensing/', 'reports/01-executive-assessment.html'];
const viewports = { desktop: { width: 1366, height: 900 }, mobile: { width: 390, height: 844 }, narrow: { width: 360, height: 740 } };

for (const [vpName, vp] of Object.entries(viewports)) {
  for (const route of ROUTES) {
    const label = `${vpName} ${route || '/'}`;
    const { page, errors } = await open(route, vp);
    await scrollThrough(page);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    check(`${label}: no horizontal overflow`, overflow <= 0, `${overflow}px`);
    const broken = await page.evaluate(async () => {
      await Promise.all([...document.images].map((i) => { i.loading = 'eager'; return i.complete ? null : new Promise((r) => { i.onload = r; i.onerror = r; setTimeout(r, 5000); }); }));
      return [...document.images].filter((i) => i.naturalWidth === 0).map((i) => i.src);
    });
    check(`${label}: all images load`, broken.length === 0, broken.join(', '));
    check(`${label}: no console errors or failed requests`, errors.length === 0, errors.join(' | '));
    const meta = await page.evaluate(() => {
      const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => { try { return JSON.parse(s.textContent); } catch { return null; } });
      return {
        title: document.title,
        desc: document.querySelector('meta[name="description"]')?.content || '',
        canonical: document.querySelector('link[rel="canonical"]')?.href || '',
        og: document.querySelector('meta[property="og:image"]')?.content || '',
        author: document.querySelector('meta[name="author"]')?.content || '',
        h1: document.querySelectorAll('h1').length,
        ldOk: ld.length > 0 && ld.every(Boolean),
        ldTypes: ld.map((x) => x?.['@type']).filter(Boolean),
      };
    });
    check(`${label}: title, description, canonical and social card`, meta.title.length > 8 && meta.desc.length > 40 && meta.canonical.startsWith('https://corgi-verse.github.io/simple-car/') && meta.og.startsWith('https://'), `${meta.title} | ${meta.canonical}`);
    check(`${label}: one h1 and valid JSON-LD`, meta.h1 === 1 && meta.ldOk && meta.ldTypes.length > 0, `h1=${meta.h1} types=${meta.ldTypes.join(',')}`);
    if (vpName === 'desktop') await axe(page, label);
    if (SHOTS && vpName !== 'narrow') await page.screenshot({ path: path.join(shotDir, `${vpName}-${(route || 'index').replace(/\W+/g, '_')}.png`), fullPage: true });
    await page.close();
  }
}

// --- Prerendered story: crawlable without JavaScript
{
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: viewports.desktop });
  const page = await ctx.newPage();
  await page.goto(base, { waitUntil: 'domcontentloaded' });
  const nojs = await page.evaluate(() => ({
    h1: document.querySelector('h1')?.textContent.trim(),
    beats: document.querySelectorAll('section.beat').length,
    figures: (document.body.innerText.match(/\$[\d,]+/g) || []).length,
    textLength: document.body.innerText.length,
  }));
  check('no-JS: story copy and seven beats are in the HTML', /A van for American cities/.test(nojs.h1 || '') && nojs.beats === 7 && nojs.figures > 10 && nojs.textLength > 4000, JSON.stringify(nojs));
  await ctx.close();
}

// --- Story interactions
{
  const { page } = await open('', viewports.desktop);
  await page.locator('#build').scrollIntoViewIfNeeded();
  const fill0 = await page.locator('#story-van svg path').first().getAttribute('fill');
  await page.locator('label[for="ext-terracotta"]').click();
  const fill1 = await page.locator('#story-van svg path').first().getAttribute('fill');
  check('story configurator: colour choice recolours the van', fill0 !== fill1 && fill1.toUpperCase() === '#DD5A2B', `${fill0} → ${fill1}`);
  const p0 = await page.locator('#story-price').textContent();
  await page.locator('label[for="bat-lr"]').click();
  const p1 = await page.locator('#story-price').textContent();
  check('story configurator: Long Range changes the modelled price', p0 !== p1 && /31,995/.test(p1), `${p0} → ${p1}`);
  await page.locator('#price-toggle').click();
  const be = await page.locator('#story-price').textContent();
  check('story configurator: break-even toggle shows the required price', /39,378/.test(be) && (await page.locator('#price-toggle').getAttribute('aria-pressed')) === 'true', be);
  await page.locator('#price-toggle').click();
  await page.locator('label[for="lay-two"]').click();
  check('story configurator: cargo layout updates the plan note', /2 seats/.test(await page.locator('#layout-note').textContent()), await page.locator('#layout-note').textContent());
  await page.locator('label[for="wrap-cobalt"]').click();
  check('story configurator: wrap preview updates', /cobalt/.test(await page.locator('#wrap-preview').getAttribute('class') || ''));

  // Cost bridge levers
  await page.locator('#autopsy').scrollIntoViewIfNeeded();
  const req0 = await page.locator('#wf-req').textContent();
  await page.selectOption('#lever-tariff', 'high');
  await page.waitForFunction((old) => document.querySelector('#wf-req').textContent !== old, req0, { timeout: 8000 });
  const reqHigh = await page.locator('#wf-req').textContent();
  check('cost bridge: tariff lever recalculates the required price', reqHigh !== req0 && /^\$[\d,]+$/.test(reqHigh), `${req0} → ${reqHigh}`);
  await page.locator('#lever-battery').fill('125');
  await page.waitForFunction((old) => document.querySelector('#wf-req').textContent !== old, reqHigh, { timeout: 8000 });
  check('cost bridge: battery lever recalculates the required price', (await page.locator('#wf-req').textContent()) !== reqHigh);
  await page.locator('#lever-reset').click();
  await page.waitForFunction((old) => document.querySelector('#wf-req').textContent === old, req0, { timeout: 8000 });
  check('cost bridge: reset returns to the base case', (await page.locator('#wf-req').textContent()) === req0 && (await page.locator('#lever-tariff').inputValue()) === 'base');

  // Gates
  await page.locator('#gates').scrollIntoViewIfNeeded();
  const g0 = await page.locator('#gates-scroll').evaluate((el) => el.scrollLeft);
  await page.locator('#gates-next').click();
  await page.waitForTimeout(700);
  const g1 = await page.locator('#gates-scroll').evaluate((el) => el.scrollLeft);
  check('gates: next button scrolls the timeline', g1 > g0, `${g0} → ${g1}`);

  // Easter egg
  await page.keyboard.press('v');
  check('easter egg responds to the v key', /easy part/.test(await page.locator('#toast').textContent()));

  // 3D enhancement
  const mv = page.locator('#van-3d model-viewer');
  let loaded = false;
  try { await mv.waitFor({ state: 'attached', timeout: 15000 }); await page.waitForFunction(() => document.querySelector('#van-3d')?.classList.contains('ready'), null, { timeout: 20000 }); loaded = true; } catch {}
  check('3D: model-viewer loads the GLB over the poster', loaded);
  if (loaded) {
    const src = await mv.getAttribute('src');
    check('3D: viewer points at the exported GLB', /models\/silver-kei-van\.glb/.test(src || ''), src || '');
  }
  await page.close();
}

// --- Presentation interactions
{
  const { page } = await open('presentation.html', viewports.desktop);
  const fill0 = await page.locator('#van-stage svg path').first().getAttribute('fill');
  await page.locator('label[for="ext-terracotta"]').click();
  const fill1 = await page.locator('#van-stage svg path').first().getAttribute('fill');
  check('presentation configurator: colour choice recolours the vehicle', fill0 !== fill1 && fill1.toUpperCase() === '#DD5A2B', `${fill0} → ${fill1}`);
  const p0 = await page.locator('#config-price').textContent();
  await page.locator('label[for="bat-lr"]').click();
  const p1 = await page.locator('#config-price').textContent();
  const r1 = await page.locator('#config-kv').textContent();
  check('presentation configurator: Long Range changes price and range', p0 !== p1 && /52 kWh/.test(r1), `${p0} → ${p1}`);
  await page.locator('label[for="seat-2"]').click();
  check('presentation configurator: seating choice updates plan', /2 seats \+ cargo/.test(await page.locator('#van-stage').innerHTML()));
  await page.locator('label[for="plan-flat"]').click();
  check('presentation packaging: flat-load mode updates note', /Flat load/.test(await page.locator('#plan-note').textContent()));
  await page.locator('#ext-sage').focus();
  await page.keyboard.press('ArrowRight');
  const kb = await page.locator('#van-stage svg path').first().getAttribute('fill');
  check('presentation configurator: keyboard arrow keys change colour', kb.toUpperCase() === '#7F9AAE', kb);
  await page.close();
}

// --- Workshop interactions
{
  const { page } = await open('workshop.html', viewports.desktop);
  const fig = async () => page.locator('#fin-figures').textContent();
  const f0 = await fig();
  await page.selectOption('#c-structure', 'C');
  await page.waitForTimeout(100);
  const f1 = await fig();
  check('financial: structure switch changes results', f0 !== f1);
  check('financial: structure synced to URL', page.url().includes('s=C'));
  await page.selectOption('#c-case', 'downside');
  await page.waitForTimeout(100);
  check('financial: case switch changes results', (await fig()) !== f1);
  const tag = await page.locator('[data-scenario]').first().textContent();
  check('scenario tag reflects state', /C · Joint development/.test(tag) && /Downside/.test(tag), tag.trim().slice(0, 80));
  const s0 = await page.locator('#sens-figures').textContent();
  await page.locator('#sl-volume').fill('1.5');
  await page.waitForTimeout(100);
  check('sensitivity: slider updates results', s0 !== (await page.locator('#sens-figures').textContent()));
  const t0 = await page.locator('#ch-tornado').innerHTML();
  await page.selectOption('#tor-metric', 'req');
  check('sensitivity: tornado metric switch redraws', t0 !== (await page.locator('#ch-tornado').innerHTML()));
  await page.locator('label[for="reg-B"]').click();
  await page.waitForTimeout(100);
  check('regulatory: Scenario B panel shows and model switches', (await page.locator('#reg-panel-B').isVisible()) && (await page.locator('#c-reg').inputValue()) === 'B');
  const m0 = await page.locator('#funnel').textContent();
  await page.locator('#mi-entrant_share').fill('0.2');
  await page.waitForTimeout(100);
  check('market: editing an assumption changes sizing', m0 !== (await page.locator('#funnel').textContent()));
  const tc0 = await page.locator('#tco-table').textContent();
  await page.locator('#t-miles_yr').fill('15000');
  await page.waitForTimeout(100);
  check('TCO: changing mileage recalculates', tc0 !== (await page.locator('#tco-table').textContent()));
  await page.locator('label[for="st-bs"]').click();
  check('statements: balance sheet view renders', /Total assets/.test(await page.locator('#stmt-table').textContent()));
  await page.locator('#src-q').fill('tariff');
  const rows = await page.locator('#src-table tbody tr').count();
  check('evidence: source search filters', rows > 0 && rows < 44, `${rows} rows`);
  await page.locator('#src-q').fill('');
  check('evidence: source anchors exist for chips', (await page.locator('#src-S07').count()) === 1);
  await page.locator('#c-reset').click();
  await page.waitForTimeout(100);
  check('reset returns to base case', (await page.locator('#c-structure').inputValue()) === 'D' && !page.url().includes('s='));
  const integ = await page.locator('#integrity').textContent();
  check('financial: integrity line reports balanced', /Balanced/.test(integ));
  await page.close();
}
// --- Shared scenario link
{
  const { page } = await open('workshop.html?s=C&c=upside&r=A', viewports.desktop);
  check('URL scenario is restored on load', (await page.locator('#c-structure').inputValue()) === 'C' && (await page.locator('#c-case').inputValue()) === 'upside');
  await page.close();
}

// --- Contact route and privacy
{
  const html = await (await fetch(base)).text();
  check('contact: mailto is present and entity-obfuscated', html.includes('mailto:&#104;') && html.includes('subject=simple-car'), '');
  check('contact: raw address appears nowhere in the HTML', !html.includes(ADDRESS));
  const csvs = fs.readdirSync(path.join(root, 'downloads', 'data'));
  let leak = '';
  for (const f of csvs) if (fs.readFileSync(path.join(root, 'downloads', 'data', f), 'utf8').includes(ADDRESS)) leak = f;
  for (const f of fs.readdirSync(path.join(root, 'data')).filter((x) => x.endsWith('.json'))) if (fs.readFileSync(path.join(root, 'data', f), 'utf8').includes(ADDRESS)) leak = f;
  check('contact: no address in any CSV or JSON data file', leak === '', leak);
}

// --- Reduced motion
{
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(base, { waitUntil: 'domcontentloaded' });
  const sb = await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior);
  const snap = await page.evaluate(() => getComputedStyle(document.documentElement).scrollSnapType);
  check('reduced motion disables smooth scrolling and snap', sb === 'auto' && (snap === 'none' || snap === 'normal'), `${sb} / ${snap}`);
  await ctx.close();
}

await browser.close();
server.close();
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed.`);
process.exit(failed.length ? 1 : 0);
