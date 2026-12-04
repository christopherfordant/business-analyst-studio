// Zero-plane protocol (ChatGPT q11 → artifacts/atelier-3d/chatgpt/a11/, user request 2026-12-02).
// Every tower is anchored at the geometric zero (y = 0); financial values need not start at zero (Net month 0 = −investment).
// 24 scenarios = 8 criteria × {min, default, max}, others reset. Per tower, from the real instance matrices:
//   1. anchor: the end nearest zero is at y = 0 (|y| ≤ 1e-4), positive towers extend up, negative down, zero values sit ON the plane;
//   2. value and sign = engine (capaciteCumulee / netCumule), height = |value| × 4 / scale × RISE (min slab .012 for 0);
//   3. zero plane: world y of the zero grid constant before / during / after the plinth sinks;
//   4. explanation note matches the engine (month-0 investment, break-even month or "stays below zero").
// Usage (dev server running): node tools/zero-anchor.mjs → artifacts/atelier-3d/zero-anchor.json (+ edge-case captures)
import { chromium } from '@playwright/test';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { INITIAL_PARAMS, PARAM_LIMITS, computeSimulation } from '../src/lib/simulationEngine.js';
import { buildVisualModel, RISE } from '../src/lib/visualModel.js';

const TOL = 1e-4;
const out = new URL('../../artifacts/atelier-3d/zero-anchor/', import.meta.url); fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: 'msedge', headless: true, args: ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=d3d11'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.goto('http://127.0.0.1:5173/' + (process.env.QUERY || '') + '#/atelier');
const view = page.getByTestId('scene-viewport');
await view.scrollIntoViewIfNeeded();
const settle = () => page.waitForFunction(() => { const e = document.querySelector('[data-testid=scene-viewport]'); return e?.__scene && e.dataset.renderState === 'idle' && e.dataset.materials === 'ready'; }, null, { timeout: 30000 }).then(() => page.waitForTimeout(250));
const zeroY = () => page.evaluate(() => { const s = document.querySelector('[data-testid=scene-viewport]').__scene; let y = null;
  s.scene.traverse(o => { if (y === null && o.type === 'GridHelper' && o.parent?.userData?.grid === o) { o.updateWorldMatrix(true, false); y = o.matrixWorld.elements[13]; } });
  return y; });
const readTowers = () => page.evaluate(() => {
  const s = document.querySelector('[data-testid=scene-viewport]').__scene, res = {};
  const meshes = []; s.scene.traverse(o => { if (o.isInstancedMesh && o.userData?.slots?.length) meshes.push(o); });
  for (const [id, o] of s.objects) {
    const parts = meshes.filter(m => m.userData.slots[o.slot] === id); if (!parts.length) { res[id] = null; continue; }
    let lo = Infinity, hi = -Infinity; // all parts of the template (body + luminous cap)
    for (const im of parts) {
      im.updateWorldMatrix(true, false); im.geometry.computeBoundingBox();
      const M = new im.matrixWorld.constructor(), I = new im.matrixWorld.constructor(); im.getMatrixAt(o.slot, I); M.multiplyMatrices(im.matrixWorld, I);
      const e = M.elements, y = py => e[5] * py + e[13]; // x = z = 0 in template space
      for (const py of [im.geometry.boundingBox.min.y, im.geometry.boundingBox.max.y]) { lo = Math.min(lo, y(py)); hi = Math.max(hi, y(py)); }
    }
    res[id] = { value: o.data.value, current: o.current, bottom: lo, top: hi };
  }
  return res;
});
const setParam = async (key, value) => {
  const near = page.getByTestId(`visual-input-${key}`), input = (await near.count()) ? near : page.getByTestId(`sim-input-${key}`);
  await input.fill(String(value)); await view.scrollIntoViewIfNeeded();
};

const report = { date: new Date().toISOString(), scenarios: [], zeroPlane: [], failures: 0 };
for (const key of Object.keys(INITIAL_PARAMS)) for (const which of ['min', 'default', 'max']) {
  const value = which === 'default' ? INITIAL_PARAMS[key] : PARAM_LIMITS[key][which];
  await page.getByTestId('visual-reset').click(); await settle();
  // Zero plane sampled before, during and after the change (the plinth may sink when losses exceed the well depth).
  const z0 = await zeroY(); await setParam(key, value); await page.waitForTimeout(250); const z1 = await zeroY(); await settle(); const z2 = await zeroY();
  report.zeroPlane.push([z0, z1, z2]);
  const params = { ...INITIAL_PARAMS, [key]: value }, sim = computeSimulation(params), model = buildVisualModel(params, sim);
  const shown = Number(await page.getByTestId('scene-scale').getAttribute('data-scale'));
  const towers = await readTowers(), errors = [];
  if ([z0, z1, z2].some(z => z === null || Math.abs(z - z0) > TOL)) errors.push(`zero plane moved ${[z0, z1, z2].map(z => z?.toFixed(4)).join(' → ')}`);
  if (shown !== model.scale) errors.push(`scale ${shown} ≠ ${model.scale}`);
  if (Object.keys(towers).length !== model.buildings.length) errors.push(`count ${Object.keys(towers).length} ≠ ${model.buildings.length}`);
  let neg = 0, pos = 0, zero = 0;
  for (const b of model.buildings) {
    const t = towers[b.id]; if (!t) { errors.push(`${b.id} missing`); continue; }
    if (Math.abs(t.value - b.value) > 1e-6) errors.push(`${b.id} value ${t.value} ≠ engine ${b.value}`);
    const h = Math.max(.012, Math.abs(b.value) * 4 / model.scale * RISE), len = t.top - t.bottom;
    if (Math.abs(len - h) > 1e-3) errors.push(`${b.id} height ${len.toFixed(4)} ≠ ${h.toFixed(4)}`);
    if (b.value > 0 || Math.abs(b.value) < 1e-9) { if (Math.abs(t.bottom) > TOL) errors.push(`${b.id} (${b.value} €) base at y=${t.bottom.toFixed(5)}, not on the zero plane`); b.value > 0 ? pos++ : zero++; }
    else { if (Math.abs(t.top) > TOL) errors.push(`${b.id} (${b.value} €) top at y=${t.top.toFixed(5)}, not hanging from the zero plane`); neg++; }
  }
  // Explanation note vs engine.
  const note = await page.getByTestId('scene-net-note').textContent();
  const be = sim.netMensuel > 0 ? Math.ceil(params.investissement / sim.netMensuel) : null;
  if (params.investissement > 0 && !note.includes('investissement initial')) errors.push('note: month-0 investment missing');
  if (be !== null && !note.includes(`au mois ${be}`)) errors.push(`note: break-even month ${be} missing`);
  if (be === null && !note.includes('reste sous le zéro')) errors.push('note: "stays below zero" missing');
  if (sim.capaciteValorisee < 0 && !note.includes('capacité valorisée est aussi négative')) errors.push('note: negative capacity not explained');
  if (sim.capaciteValorisee < 0 && note.includes('reste au-dessus')) errors.push('note: claims capacity stays above zero');
  const name = `${key}-${which}`;
  if (which !== 'default' && (neg || errors.length)) await view.screenshot({ path: fileURLToPath(new URL(`${name}.png`, out)) });
  report.scenarios.push({ name, key, value, scale: model.scale, positive: pos, negative: neg, zero, netMensuel: sim.netMensuel,
    netMonth0: sim.projection[0].netCumule, formula: 'capacité(m) = heures × coûtHoraire × m ; net(m) = (capacité × taux/100 − coûtRécurrent) × m − investissement',
    note, ok: !errors.length, errors: errors.slice(0, 6) });
  if (errors.length) report.failures++;
  console.log(`${errors.length ? 'FAIL' : 'ok  '} ${name.padEnd(24)} = ${String(value).padStart(5)} · ${pos} positives, ${neg} négatives, ${zero} nulles · net mois 0 ${sim.projection[0].netCumule} €${errors.length ? ' · ' + errors.slice(0, 2).join(' | ') : ''}`);
}
await browser.close();
fs.writeFileSync(new URL('../zero-anchor.json', out), JSON.stringify(report, null, 2));
console.log(`${report.scenarios.length - report.failures}/${report.scenarios.length} scénarios conformes`);
process.exit(report.failures ? 1 : 0);
