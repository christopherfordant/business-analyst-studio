// Criterion → bar-chart coherence (user request 2026-12-02): for each of the 8 parameters, change it from the reset
// state and check that the 3D towers, the data table and the engine (simulationEngine.js, read-only) agree:
//   - one tower per series and month (2 × (horizon + 1));
//   - tower value = engine projection (capaciteCumulee / netCumule);
//   - settled height = value × 4 / scale × RISE (same € scale for both series, sign kept: negatives below zero);
//   - at least one tower changed versus the reset state (the criterion really drives the chart).
// Usage (dev server running): node tools/coherence.mjs   → artifacts/atelier-3d/coherence.json
import { chromium } from '@playwright/test';
import fs from 'node:fs';
import { INITIAL_PARAMS, computeSimulation } from '../src/lib/simulationEngine.js';
import { buildVisualModel, RISE, sceneScale } from '../src/lib/visualModel.js';

// One increase and one decrease per criterion (from the reset state).
const CASES = [['volume', 400], ['volume', 50], ['tempsInitial', 45], ['tempsInitial', 27], ['tempsCible', 12], ['tempsCible', 28], ['coutHoraire', 60], ['coutHoraire', 15],
  ['coutRecurrent', 500], ['coutRecurrent', 0], ['investissement', 6000], ['investissement', 250], ['tauxRealisation', 60], ['tauxRealisation', 100], ['horizon', 24], ['horizon', 6]];
const browser = await chromium.launch({ channel: 'msedge', headless: true, args: ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=d3d11'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.goto('http://127.0.0.1:5173/' + (process.env.QUERY || '') + '#/atelier');
await page.getByTestId('scene-viewport').scrollIntoViewIfNeeded();
const settle = () => page.waitForFunction(() => { const e = document.querySelector('[data-testid=scene-viewport]'); return e?.__scene && e.dataset.renderState === 'idle' && e.dataset.materials === 'ready'; }, null, { timeout: 30000 }).then(() => page.waitForTimeout(300));
const read = () => page.evaluate(() => {
  const s = document.querySelector('[data-testid=scene-viewport]').__scene, out = {};
  for (const [id, o] of s.objects) out[id] = { value: o.data.value, target: o.target, current: o.current, x: o.position.x, z: o.position.z };
  const table = {}; document.querySelectorAll('[data-testid^="data-capacity-"], [data-testid^="data-net-"]').forEach(r => { table[r.dataset.testid.slice(5)] = r.querySelector('td')?.textContent; });
  return { towers: out, table };
});
const fr = v => new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 }).format(v + 0);

await page.getByTestId('visual-reset').click(); await settle();
const base = await read();
const report = { date: new Date().toISOString(), geometry: await page.getByTestId('scene-viewport').getAttribute('data-geometry'), cases: [] };
const resetScale = sceneScale(computeSimulation(INITIAL_PARAMS));
for (const [key, value] of CASES) {
  await page.getByTestId('visual-reset').click(); await settle();
  // 3D panel sliders exist for 4 criteria; the 8 parameters are shared with the main simulator (same state).
  const near = page.getByTestId(`visual-input-${key}`), input = (await near.count()) ? near : page.getByTestId(`sim-input-${key}`);
  await input.fill(String(value)); await page.getByTestId('scene-viewport').scrollIntoViewIfNeeded(); await settle();
  const params = { ...INITIAL_PARAMS, [key]: value }, sim = computeSimulation(params), model = buildVisualModel(params, sim);
  const shownScale = Number(await page.getByTestId('scene-scale').getAttribute('data-scale'));
  const { towers, table } = await read(), errors = [];
  if (shownScale !== model.scale) errors.push(`scale shown ${shownScale} ≠ expected ${model.scale}`);
  const expectedIds = model.buildings.map(b => b.id);
  if (Object.keys(towers).length !== expectedIds.length) errors.push(`tower count ${Object.keys(towers).length} ≠ ${expectedIds.length}`);
  let changed = 0; const unchanged = [];
  for (const b of model.buildings) {
    const t = towers[b.id]; if (!t) { errors.push(`missing ${b.id}`); continue; }
    if (Math.abs(t.value - b.value) > 1e-6) errors.push(`${b.id} value ${t.value} ≠ engine ${b.value}`);
    const h = b.value * 4 / model.scale * RISE;
    if (Math.abs(t.target - h) > 1e-6) errors.push(`${b.id} target ${t.target.toFixed(4)} ≠ ${h.toFixed(4)}`);
    if (Math.abs(t.current - t.target) > 1e-3) errors.push(`${b.id} not settled ${t.current.toFixed(4)} → ${t.target.toFixed(4)}`);
    if (Math.sign(t.current) !== Math.sign(b.value) && Math.abs(b.value) > 1e-9) errors.push(`${b.id} sign mismatch`);
    if (table[b.id] !== undefined && table[b.id] !== fr(b.value)) errors.push(`${b.id} table "${table[b.id]}" ≠ "${fr(b.value)}"`);
    if (!base.towers[b.id] || Math.abs(base.towers[b.id].current - t.current) > 1e-6) changed++; else unchanged.push(`${b.id}=${b.value}`);
    if (base.towers[b.id] && (Math.abs(base.towers[b.id].x - t.x) > 1e-6 || Math.abs(base.towers[b.id].z - t.z) > 1e-6) && key !== 'horizon') errors.push(`${b.id} moved`);
  }
  const removed = Object.keys(base.towers).filter(id => !towers[id]).length; changed += removed; // a shorter horizon removes months
  if (!changed) errors.push('no tower changed: criterion does not drive the chart');
  const tallest = model.buildings.reduce((a, b) => Math.abs(b.value) > Math.abs(a.value) ? b : a);
  report.cases.push({ key, from: INITIAL_PARAMS[key], to: value, towers: expectedIds.length, changed, scale: model.scale,
    netMensuel: sim.netMensuel, capaciteValorisee: sim.capaciteValorisee, tallest: `${tallest.id} ${tallest.value}`, unchanged, ok: !errors.length, errors: errors.slice(0, 8) });
  const top = model.buildings.reduce((a, b) => Math.max(a, Math.abs(b.value)), 0) / model.scale;
  console.log(`${errors.length ? 'FAIL' : 'ok  '} ${key} ${INITIAL_PARAMS[key]} → ${value}: ${changed}/${expectedIds.length} tours modifiées, échelle ±${model.scale} €${model.scale === resetScale ? ' (stable)' : ' (agrandie)'}, plus haute tour ${(top * 100).toFixed(0)} % du cadre${errors.length ? ' · ' + errors.slice(0, 3).join(' | ') : ''}`);
}
await browser.close();
fs.writeFileSync(new URL('../../artifacts/atelier-3d/coherence.json', import.meta.url), JSON.stringify(report, null, 2));
process.exit(report.cases.every(c => c.ok) ? 0 : 1);
