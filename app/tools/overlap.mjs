// Tower footprint overlap check (2026-12-02): minimum gap between any two towers at horizons 12–60 must stay > 0.
// Usage (dev server running): node tools/overlap.mjs
import { chromium } from '@playwright/test';
const browser = await chromium.launch({ channel: 'msedge', headless: true, args: ['--enable-gpu','--ignore-gpu-blocklist','--use-angle=d3d11'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.goto('http://127.0.0.1:5173/' + (process.env.QUERY || '') + '#/atelier'); const v = page.getByTestId('scene-viewport'); await v.scrollIntoViewIfNeeded();
const idle = () => page.waitForFunction(() => document.querySelector('[data-testid=scene-viewport]')?.dataset.renderState === 'idle', null, { timeout: 30000 }).then(() => page.waitForTimeout(1200));
let fail = false;
for (const h of [12, 24, 36, 48, 60]) {
  await page.getByTestId('visual-input-horizon').fill(String(h)); await idle();
  console.log('horizon', h, await page.evaluate(() => { const s = document.querySelector('[data-testid=scene-viewport]').__scene, t = [...s.objects.values()];
    let worst = Infinity, pair = '';
    for (let i = 0; i < t.length; i++) for (let j = i + 1; j < t.length; j++) { const a = t[i], b = t[j];
      const gx = Math.abs(a.position.x - b.position.x) - (a.width + b.width) / 2, gz = Math.abs(a.position.z - b.position.z) - (a.depth + b.depth) / 2;
      const gap = Math.max(gx, gz); if (gap < worst) { worst = gap; pair = a.data.id + '/' + b.data.id; } }
    return { worst, text: `min gap ${worst.toFixed(3)} u (${pair})` }; }).then(r => { if (r.worst <= 0) fail = true; return r.text; }));
}
await browser.close();
process.exit(fail ? 1 : 0);
