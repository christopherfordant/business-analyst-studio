// Tries lighting variants on the live scene (dev server), one variable at a time; nothing is written to the sources.
// Usage: node tools/light-lab.mjs <outDir> '<json [{"name":"a","hemi":.3,"keyAz":15,"ao":.65,"wellRough":.3}]>'
import { chromium } from '@playwright/test';
import fs from 'node:fs';
const [out, json] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ channel: 'msedge', headless: true, args: ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=d3d11'] });
const page = await b.newPage({ viewport: { width: 1440, height: 1000 } }); await page.goto('http://127.0.0.1:5173/#/atelier');
const view = page.getByTestId('scene-viewport'); await view.scrollIntoViewIfNeeded();
const idle = async () => { await page.waitForFunction(() => { const e = document.querySelector('[data-testid=scene-viewport]'); return e?.__scene && e.dataset.renderState === 'idle' && e.dataset.materials === 'ready'; }, null, { timeout: 60000 }); await page.waitForTimeout(1200); };
await idle(); await page.addStyleTag({ content: '.scene-labels,.scene-legend,.scene-labels *{visibility:hidden!important}' });
const apply = v => page.evaluate(v => {
  const s = document.querySelector('[data-testid=scene-viewport]').__scene, L = { dir: [] };
  s.scene.traverse(o => { if (o.isHemisphereLight) L.hemi = o; if (o.isDirectionalLight) L.dir.push(o); });
  const key = L.dir.find(l => l.castShadow), base = s.__base ||= { hemi: L.hemi.intensity, key: key.position.clone(), ki: key.intensity };
  L.hemi.intensity = v.hemi ?? base.hemi;
  key.position.copy(base.key); const a = (v.keyAz || 0) * Math.PI / 180, { x, z } = base.key;
  key.position.x = x * Math.cos(a) - z * Math.sin(a); key.position.z = x * Math.sin(a) + z * Math.cos(a);
  if (s.ao) s.ao.updateGtaoMaterial({ radius: v.ao ?? .55, distanceFallOff: .9, thickness: 1.2 });
  let n = 0; s.terrain.traverse(o => { const m = o.material; if (m?.transparent && m.color?.getHexString() === '0d2a33') { m.roughness = v.wellRough ?? .25; n++; } });
  s.request(); return { walls: n, key: key.position.toArray().map(q => +q.toFixed(2)) };
}, v);
for (const [tag, rate] of [['positive', '100'], ['start', '0']]) {
  await page.getByTestId('visual-input-tauxRealisation').fill(rate); await idle();
  for (const v of JSON.parse(json)) { const r = await apply(v); await page.waitForTimeout(1300); await view.screenshot({ path: `${out}/${v.name}-${tag}.png` }); if (tag === 'positive') console.log(v.name, JSON.stringify(r)); }
}
await b.close();
