// Grid search of the default camera against contract V5/V6 (dev hook). Prints the best candidates.
import { chromium } from '@playwright/test';
const browser = await chromium.launch({ channel: 'msedge', headless: true, args: ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=d3d11'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.goto('http://127.0.0.1:5173/#/atelier');
await page.getByTestId('scene-viewport').scrollIntoViewIfNeeded();
await page.getByTestId('visual-input-tauxRealisation').fill('100');
await page.waitForFunction(() => { const e = document.querySelector('[data-testid=scene-viewport]'); return e.__scene && e.dataset.renderState === 'idle'; }, null, { timeout: 30000 });
const res = await page.evaluate(() => {
  const s = document.querySelector('[data-testid=scene-viewport]').__scene, cam = s.camera, rows = [];
  let globe; s.scene.traverse(o => { if (!globe && o.isMesh && o.geometry.type === 'SphereGeometry' && o.geometry.parameters.radius > 2 && o.material.map) globe = o; });
  const wp = globe.getWorldPosition(globe.position.clone()), r = globe.geometry.parameters.radius, ys = globe.scale.y;
  const G = [160, 96];
  function score() {
    cam.updateMatrixWorld(); const pr = (x, y, z) => { const v = cam.position.clone().set(x, y, z).project(cam); return [(v.x + 1) / 2, (1 - v.y) / 2]; };
    const area = sets => { const g = new Uint8Array(G[0] * G[1]); for (const pts of sets) { const xs = pts.map(p => p[0]), yy = pts.map(p => p[1]);
      for (let gx = Math.max(0, Math.floor(Math.min(...xs) * G[0])); gx < Math.min(G[0], Math.ceil(Math.max(...xs) * G[0])); gx++) for (let gy = Math.max(0, Math.floor(Math.min(...yy) * G[1])); gy < Math.min(G[1], Math.ceil(Math.max(...yy) * G[1])); gy++) g[gy * G[0] + gx] = 1; }
      return g.reduce((a, b) => a + b, 0) / g.length; };
    const towers = [], all = [];
    for (const o of s.objects.values()) { const w = o.width / 2, d = o.width * o.depthF / 2, p = o.position, pts = [];
      for (const dx of [-w, w]) for (const dz of [-d, d]) for (const y of [0, o.current + .6]) pts.push(pr(p.x + dx, y, p.z + dz)); towers.push(pts); all.push(...pts); }
    const gp = []; for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2; for (const k of [0, .5, 1]) gp.push(pr(wp.x + Math.cos(a) * r * Math.sqrt(1 - k * k), wp.y + k * r * ys, wp.z + Math.sin(a) * r * Math.sqrt(1 - k * k))); }
    const inside = p => p[0] >= .01 && p[0] <= .99 && p[1] >= .02 && p[1] <= .98;
    return { sky: area(towers), globe: area([gp]), globeIn: gp.every(inside), towersIn: all.every(inside) };
  }
  const T = new cam.position.constructor();
  for (const tx of [.5, 1, 1.5]) for (const tz of [1.5, 2, 2.5, 3]) for (const ty of [2, 2.4, 2.8]) for (const az of [-.3, -.22, -.14]) for (const el of [.52, .56, .6, .64]) for (const dist of [17.5, 18.5, 19.5]) {
    T.set(tx, ty, tz); cam.position.set(T.x + dist * Math.cos(el) * Math.sin(az), T.y + dist * Math.sin(el), T.z + dist * Math.cos(el) * Math.cos(az)); cam.lookAt(T);
    const sc = score(); rows.push({ tx, ty, tz, az, el, dist, ...sc, pos: cam.position.toArray().map(v => +v.toFixed(2)) });
  }
  const val = a => Math.min(a.sky, .34) + Math.min(a.globe, .14) - (a.globeIn ? 0 : .3) - (a.towersIn ? 0 : .3);
  rows.sort((a, b) => val(b) - val(a));
  const ok = rows.filter(r => r.globeIn); return { total: rows.length, ok: ok.length, best: (ok.length ? ok : rows).slice(0, 5) };
});
console.log(JSON.stringify(res, null, 1));
await browser.close();
