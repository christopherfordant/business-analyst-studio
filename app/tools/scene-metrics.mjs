// Contract metrics V5/V6 (screen footprint of data skyline and globe) + pixelmatch diff vs previous iteration.
// Usage (dev server running): node tools/scene-metrics.mjs [previous.png current.png]
import { chromium } from '@playwright/test';
import fs from 'node:fs';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';
const out = {};
const browser = await chromium.launch({ channel: 'msedge', headless: true, args: ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=d3d11'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.goto('http://127.0.0.1:5173/' + (process.env.QUERY || '') + '#/atelier');
const view = page.getByTestId('scene-viewport'); await view.scrollIntoViewIfNeeded();
const measure = async () => { await page.waitForTimeout(300);
await page.waitForFunction(() => { const e = document.querySelector('[data-testid=scene-viewport]'); return e.__scene && e.dataset.renderState === 'idle' && e.dataset.materials === 'ready'; }, null, { timeout: 30000 });
return page.evaluate(() => {
  const host = document.querySelector('[data-testid=scene-viewport]'), s = host.__scene, cam = s.camera;
  const V = window.__THREE_V || (p => p); // projection helper below
  const project = (x, y, z) => { const v = cam.position.clone().set(x, y, z).project(cam); return [(v.x + 1) / 2, (1 - v.y) / 2]; };
  // Rasterise projected boxes on a 200x120 grid to estimate the union area.
  const G = [200, 120], grid = new Uint8Array(G[0] * G[1]);
  const fill = pts => { const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    for (let gx = Math.max(0, Math.floor(Math.min(...xs) * G[0])); gx < Math.min(G[0], Math.ceil(Math.max(...xs) * G[0])); gx++)
      for (let gy = Math.max(0, Math.floor(Math.min(...ys) * G[1])); gy < Math.min(G[1], Math.ceil(Math.max(...ys) * G[1])); gy++) grid[gy * G[0] + gx] = 1; };
  const all = [];
  for (const o of s.objects.values()) {
    const w = o.width / 2, d = (o.depth ?? o.width * o.depthF) / 2, h = o.current, p = o.position, pts = [];
    for (const dx of [-w, w]) for (const dz of [-d, d]) for (const y of [0, h]) pts.push(project(p.x + dx, y, p.z + dz));
    fill(pts); all.push(...pts);
  }
  const clamp = v => Math.min(1, Math.max(0, v)), bx = all.map(q => clamp(q[0])), by = all.map(q => clamp(q[1]));
  // F-SKY contract metric since 2026-12-02 (single box clipped to the viewport, user delegation, ChatGPT q16-D2).
  const bboxFootprint = (Math.max(...bx) - Math.min(...bx)) * (Math.max(...by) - Math.min(...by));
  const skyline = grid.reduce((a, b) => a + b, 0) / grid.length;
  let globe = null, inFrame = false;
  s.scene.traverse(o => { if (!globe && o.isMesh && o.geometry.type === 'SphereGeometry' && o.geometry.parameters.radius > 2 && o.material.map) globe = o; });
  grid.fill(0); const gp = [];
  if (globe) { const wp = globe.getWorldPosition(globe.position.clone()), r = globe.geometry.parameters.radius, ys = globe.scale.y;
    for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2; for (const k of [0, .5, 1]) gp.push(project(wp.x + Math.cos(a) * r * Math.sqrt(1 - k * k), wp.y + k * r * ys, wp.z + Math.sin(a) * r * Math.sqrt(1 - k * k))); }
    fill(gp); inFrame = gp.every(([x, y]) => x >= 0 && x <= 1 && y >= 0 && y <= 1); }
  const towersCut = [...s.objects.values()].filter(o => { const w = o.width / 2, d = o.depth / 2, p = o.position; return o.current > 0 && [-w, w].some(a => [-d, d].some(c => { const q = project(p.x + a, o.current, p.z + c); return q[0] < 0 || q[0] > 1 || q[1] < 0; })); }).length;
  const dir = cam.getWorldDirection(cam.position.clone());
  return { F_SKY_box: +bboxFootprint.toFixed(3), F_SKY_box_rect: [Math.min(...bx), Math.min(...by), Math.max(...bx), Math.max(...by)].map(v => +v.toFixed(3)), towers_cut: towersCut, top_margin: +Math.min(...all.map(q => q[1])).toFixed(3), camera_elevation: +(Math.asin(-dir.y) * 180 / Math.PI).toFixed(1),
    info_skyline_union: +skyline.toFixed(3), V6_globe_footprint: +(grid.reduce((a, b) => a + b, 0) / grid.length).toFixed(3), V6_globe_fully_in_frame: inFrame,
    quality: host.dataset.quality };
}); };
out.start = await measure(); // start scenario (rate 0 %, negative Net)
await page.getByTestId('visual-input-tauxRealisation').fill('100'); out.positive = await measure(); // contract scenario
await browser.close();
const [prev, cur] = process.argv.slice(2);
if (prev && cur) {
  const a = PNG.sync.read(fs.readFileSync(prev)), b = PNG.sync.read(fs.readFileSync(cur));
  if (a.width === b.width && a.height === b.height) out.pixel_diff_ratio = +(pixelmatch(a.data, b.data, null, a.width, a.height, { threshold: .1 }) / (a.width * a.height)).toFixed(3);
}
console.log(JSON.stringify(out, null, 2));
