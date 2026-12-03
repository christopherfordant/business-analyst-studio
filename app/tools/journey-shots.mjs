// Captures the single journey and the standalone atelier for visual review (lot 3). Usage: node tools/journey-shots.mjs <outDir> [baseUrl]
import { chromium } from '@playwright/test';
const [out, base = 'http://127.0.0.1:5173/'] = process.argv.slice(2);
const browser = await chromium.launch({ channel: 'msedge', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const shots = [['desktop', 1440, 1000, ''], ['mobile', 390, 844, ''], ['atelier', 1440, 1000, 'atelier/']];
for (const [name, width, height, path] of shots) {
  const page = await browser.newPage({ viewport: { width, height } });
  const bad = []; page.on('requestfailed', r => bad.push(r.url())); page.on('pageerror', e => bad.push(e.message));
  await page.goto(base + path); await page.waitForTimeout(4000);
  for (const id of ['section-overview', 'section-atelier', 'section-detail']) {
    const el = page.locator('#' + id);
    if (await el.count()) { await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(1500); await page.screenshot({ path: `${out}/${name}-${id}.png` }); }
  }
  if (path) await page.screenshot({ path: `${out}/${name}.png` });
  console.log(name, 'errors:', bad.length ? bad : 'none');
  await page.close();
}
await browser.close();
