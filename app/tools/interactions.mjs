// Criteria interactions (ChatGPT q14-B3 → artifacts/atelier-3d/chatgpt/a14/, user request 2026-12-02), in the real page.
// 28 pairs × {min, default, max}² = 252 configurations, each reached A→B and B→A (reset in between): same scale, same tower
// values and heights, equal to formulas written here (not the engine); both control sets synchronised; no NaN / Infinity / « -0 ».
// Plus 10 limit cases, 6 all-criteria extremes and 6 seeded rapid sequences (no settling between steps).
// Usage (dev server running): node tools/interactions.mjs → artifacts/atelier-3d/interactions.json
import { chromium } from '@playwright/test';
import fs from 'node:fs';
import { INITIAL_PARAMS as D, PARAM_LIMITS as L } from '../src/lib/simulationEngine.js';
import { RISE } from '../src/lib/visualModel.js';

const keys = Object.keys(D), near = (a, b, t = 1e-6) => Math.abs(a - b) <= t * Math.max(1, Math.abs(a), Math.abs(b));
const browser = await chromium.launch({ channel: 'msedge', headless: true, args: ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=d3d11'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' }); // same final state, shorter settling
const runtime = []; page.on('pageerror', e => runtime.push(e.message));
await page.goto('http://127.0.0.1:5173/' + (process.env.QUERY || '') + '#/atelier');
const view = page.getByTestId('scene-viewport'); await view.scrollIntoViewIfNeeded();
// Settled = idle and the scene holds the towers of the requested horizon with heights at target.
const settle = p => page.waitForFunction(n => { const e = document.querySelector('[data-testid=scene-viewport]'), s = e?.__scene;
  return s && e.dataset.renderState === 'idle' && e.dataset.materials === 'ready' && s.objects.size === n && [...s.objects.values()].every(o => Math.abs(o.current - o.target) < 1e-4); }, 2 * (p.horizon + 1), { timeout: 30000 }).then(() => page.waitForTimeout(60));
const near3d = new Set(['volume', 'tempsCible', 'tauxRealisation', 'horizon']);
let flip = 0;
const set = async (k, v) => { const el = page.getByTestId(near3d.has(k) && flip++ % 2 ? `visual-input-${k}` : `sim-input-${k}`); // alternate both interfaces
  if (await el.evaluate((e, x) => e.value === String(x), v)) return; await el.evaluate((e, x) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(e, String(x)); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }, v); };
const reset = async () => { await page.getByTestId('visual-reset').evaluate(e => e.click()); await settle(D); };
const read = () => page.evaluate(() => { const s = document.querySelector('[data-testid=scene-viewport]').__scene, t = {}; for (const [id, o] of s.objects) t[id] = [o.data.value, o.current];
  const val = id => document.querySelector(`[data-testid="${id}"]`)?.value, ui = {};
  for (const e of document.querySelectorAll('[data-testid^="sim-input-"],[data-testid^="visual-input-"]')) ui[e.dataset.testid] = Number(e.value);
  return { scale: Number(document.querySelector('[data-testid=scene-scale]').dataset.scale), towers: t, ui,
    text: document.querySelector('[data-testid=atelier-3d]').innerText + ' ' + document.querySelector('[data-testid=shared-simulation-container]').innerText }; });
function check(p, r) {
  const errors = [], cap = p.volume * (p.tempsInitial - p.tempsCible) / 60 * p.coutHoraire, net = (cap > 0 ? cap * p.tauxRealisation / 100 : cap) - p.coutRecurrent;
  if (Object.keys(r.towers).length !== 2 * (p.horizon + 1)) errors.push(`tower count ${Object.keys(r.towers).length}`);
  for (const [id, [value, current]] of Object.entries(r.towers)) { const m = Number(id.split('-')[1]), v = id.startsWith('cap') ? cap * m : net * m - p.investissement;
    if (!near(value, v)) errors.push(`${id} ${value} ≠ ${v}`);
    if (Math.abs(current - v * 4 / r.scale * RISE) > 1e-3) errors.push(`${id} height ${current} ≠ ${v * 4 / r.scale * RISE}`); }
  for (const k of keys) for (const id of [`sim-input-${k}`, `visual-input-${k}`]) if (id in r.ui && r.ui[id] !== p[k]) errors.push(`${id} shows ${r.ui[id]} ≠ ${p[k]}`);
  const bad = r.text.match(/NaN|Infinity|∞|(?<![\d,.  ])-0(?![\d,.])/); if (bad) errors.push(`displayed ${bad[0]}`);
  return errors;
}
const same = (a, b) => a.scale === b.scale && Object.keys(a.towers).length === Object.keys(b.towers).length && Object.entries(a.towers).every(([id, [v, h]]) => b.towers[id] && near(v, b.towers[id][0]) && Math.abs(h - b.towers[id][1]) < 1e-3);
const report = { date: new Date().toISOString(), pairs: 0, order: 0, limits: 0, sequences: 0, failures: [] };
const fail = (name, errors) => { report.failures.push({ name, errors: errors.slice(0, 5) }); console.log('FAIL', name, errors.slice(0, 3).join(' | ')); };
const reach = async (p, order) => { await reset(); for (const k of order) await set(k, p[k]); await settle(p); return read(); };

for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) { const a = keys[i], b = keys[j];
  for (const x of [L[a].min, D[a], L[a].max]) for (const y of [L[b].min, D[b], L[b].max]) { const p = { ...D, [a]: x, [b]: y }, name = `${a}=${x} × ${b}=${y}`;
    const ab = await reach(p, [a, b]), ba = await reach(p, [b, a]), e = [...check(p, ab), ...check(p, ba)];
    report.pairs++; if (e.length) fail(name, e); if (same(ab, ba)) report.order++; else fail(`${name} order`, [`scale ${ab.scale} / ${ba.scale}`]); }
  console.log(`${a} × ${b}: ${report.pairs} configurations, ${report.failures.length} échecs`); }

const LIMITS = [{ volume: 0 }, { tauxRealisation: 0 }, { tempsCible: 30 }, { tempsCible: 60, tauxRealisation: 100 }, { coutHoraire: 0 }, { investissement: 0 }, { coutRecurrent: 0 },
  { investissement: 0, coutRecurrent: 0 }, { investissement: 0, tauxRealisation: 100 }, { investissement: 2500, tauxRealisation: 100, coutRecurrent: 50, horizon: 10 }];
const max = Object.fromEntries(keys.map(k => [k, L[k].max])), min = Object.fromEntries(keys.map(k => [k, L[k].min]));
LIMITS.push(max, min, { ...max, tempsCible: 0 }, { ...max, tempsInitial: 0 }, { ...max, tempsCible: 0, tauxRealisation: 0 }, { ...min, investissement: 30000, coutRecurrent: 3000, horizon: 60 });
for (const c of LIMITS) { const p = { ...D, ...c }, r = await reach(p, Object.keys(c)), e = check(p, r); report.limits++; if (e.length) fail(JSON.stringify(c), e); }

let seed = 17; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
for (let s = 0; s < 6; s++) { await reset(); const p = { ...D };
  for (let n = 0; n < 24; n++) { const k = keys[Math.floor(rnd() * 8)], l = L[k], v = l.min + l.step * Math.floor(rnd() * (Math.floor((l.max - l.min) / l.step) + 1)); await set(k, v); p[k] = v; }
  await settle(p); const walked = await read(), direct = await reach(p, keys), e = [...check(p, walked), ...check(p, direct)];
  report.sequences++; if (e.length) fail(`sequence ${s}`, e); if (!same(walked, direct)) fail(`sequence ${s} path`, [`scale ${walked.scale} / ${direct.scale}`]); }
if (runtime.length) fail('page errors', runtime);
await browser.close();
fs.writeFileSync(new URL('../../artifacts/atelier-3d/interactions.json', import.meta.url), JSON.stringify(report, null, 2));
console.log(`paires ${report.pairs}/252 · ordre identique ${report.order}/252 · limites ${report.limits} · séquences ${report.sequences} · échecs ${report.failures.length}`);
process.exit(report.failures.length ? 1 : 0);
