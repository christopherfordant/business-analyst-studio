// Captures the landing page, each application page and the standalone atelier for visual review (DEC-036). Usage: node tools/journey-shots.mjs <outDir> [baseUrl]
import { chromium } from '@playwright/test';
const [out, base = 'http://127.0.0.1:5173/'] = process.argv.slice(2);
const browser = await chromium.launch({ channel: 'msedge', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const pages = [['home', '#/'], ['cas', '#/cas'], ['atelier', '#/atelier'], ['pilotage', '#/pilotage'], ['detail', '#/detail'], ['standalone', 'atelier/']];
for (const [device, width, height] of [['desktop', 1440, 1000], ['mobile', 390, 844]]) {
  for (const [name, path] of pages) {
    const page = await browser.newPage({ viewport: { width, height } });
    const bad = []; page.on('requestfailed', r => bad.push(r.url())); page.on('pageerror', e => bad.push(e.message));
    await page.goto(base + path); await page.waitForTimeout(name.includes('atelier') || name === 'standalone' ? 6000 : 2000);
    await page.screenshot({ path: `${out}/${device}-${name}.png`, timeout: 90000 });
    console.log(device, name, 'errors:', bad.length ? bad : 'none');
    await page.close();
  }
}
await browser.close();
