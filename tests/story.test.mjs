import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { costBridge, runModel } from '../site/js/model.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');
const inputs = JSON.parse(fs.readFileSync(path.join(root, 'site', 'data', 'model-inputs.json'), 'utf8'));
const close = (a, b, tol = 1e-9) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(a), Math.abs(b));
const ADDRESS = [104,108,105,110,100,108,101,121,64,111,117,116,108,111,111,107,46,99,111,109].map((c) => String.fromCharCode(c)).join('');

test('cost bridge closes exactly on the break-even price', () => {
  const b = costBridge(inputs, { structure: 'D', case: 'base', reg: 'A', channel: 'direct' });
  const sum = b.aspiration + b.components.reduce((a, c) => a + c.alloc, 0) - b.lrCredit;
  assert.ok(close(sum, b.req), `${sum} vs ${b.req}`);
  assert.ok(close(b.req, 35378.0255, 1e-6));
  assert.ok(close(b.gap, b.req - b.aspiration));
  assert.equal(b.components.length, 6);
  for (const c of b.components) assert.ok(c.value >= 0 && c.alloc >= 0);
});

test('every unit loses money at the aspirational price in all 90 existing-law combinations', () => {
  const floor = 18995;
  let n = 0;
  let min = Infinity;
  for (const s of inputs.structures) for (const c of inputs.cases) for (const t of inputs.tariffScenarios) for (const ch of ['direct', 'dealer']) {
    const m = runModel(inputs, { structure: s.id, case: c.id, reg: 'A', channel: ch, tariff: t.id });
    assert.ok(m.metrics.steady.floorMsrpStd > floor, `${s.id}/${c.id}/${t.id}/${ch}: ${m.metrics.steady.floorMsrpStd}`);
    min = Math.min(min, m.metrics.steady.floorMsrpStd);
    n += 1;
  }
  assert.equal(n, 90);
  assert.ok(close(min, 19045.1358, 1e-5));
});

test('story page is prerendered, wired to the model and keeps the email out of markup', () => {
  const html = fs.readFileSync(path.join(root, 'site', 'index.html'), 'utf8');
  assert.doesNotMatch(html, /\{\{[a-z_0-9]+\}\}/);
  assert.equal((html.match(/<section class="beat /g) || []).length, 7);
  assert.match(html, /<link rel="canonical" href="https:\/\/corgi-verse\.github\.io\/simple-car\/">/);
  assert.match(html, /"@type": "Report"/);
  assert.match(html, /Hayden Lindley/);
  assert.match(html, /data-sr-price="\d+"/);
  assert.match(fs.readFileSync(path.join(root, 'site', 'js', 'story.js'), 'utf8'), /models\/silver-kei-van\.glb/);
  assert.match(html, /mailto:&#104;&#108;&#105;&#110;&#100;&#108;&#101;&#121;&#64;&#111;&#117;&#116;&#108;&#111;&#111;&#107;&#46;&#99;&#111;&#109;/);
  assert.ok(!html.includes(ADDRESS));
  for (const route of ['presentation.html', 'workshop.html', 'study/', 'data/', 'licensing/']) assert.match(html, new RegExp(`href="${route.replace('/', '\\/')}"`));
});

test('data exports exist, are documented and contain no contact address', () => {
  const dir = path.join(root, 'site', 'downloads', 'data');
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.csv'));
  assert.equal(files.length, 9);
  for (const f of files) {
    const text = fs.readFileSync(path.join(dir, f), 'utf8');
    assert.ok(!text.includes(ADDRESS), `${f} contains the contact address`);
    assert.ok(text.split('\n').length > 2, `${f} looks empty`);
  }
  const page = fs.readFileSync(path.join(root, 'site', 'data', 'index.html'), 'utf8');
  for (const f of files) assert.match(page, new RegExp(f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  const study = fs.readFileSync(path.join(root, 'site', 'downloads', 'simple-car-study.md'), 'utf8');
  assert.match(study, /Reuse and limitations/);
  assert.doesNotMatch(study.replace(/\{\{placeholders?\}\}/g, ''), /\{\{/);
});

test('sitemap and robots cover every public route', () => {
  const sitemap = fs.readFileSync(path.join(root, 'site', 'sitemap.xml'), 'utf8');
  const robots = fs.readFileSync(path.join(root, 'site', 'robots.txt'), 'utf8');
  for (const route of ['', 'presentation.html', 'workshop.html', 'study/', 'data/', 'licensing/']) {
    assert.ok(sitemap.includes(`<loc>https://corgi-verse.github.io/simple-car/${route}</loc>`), route);
  }
  assert.match(robots, /Sitemap: https:\/\/corgi-verse\.github\.io\/simple-car\/sitemap\.xml/);
});
