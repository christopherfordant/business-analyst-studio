// Checks the published demo: page loads, 3D scene ready, no failed resource, a slider changes the projected values.
// Usage: node tools/check-online.mjs <url> <screenshot.png>
import { chromium } from '@playwright/test';
const [url, shot] = process.argv.slice(2);
const b = await chromium.launch({ channel: 'msedge', headless: true, args: ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=d3d11'] });
const page = await b.newPage({ viewport: { width: 1440, height: 1000 } }); const bad = [];
page.on('response', r => { if (r.status() >= 400) bad.push(`${r.status()} ${r.url()}`); });
page.on('requestfailed', r => bad.push(`failed ${r.url()}`)); page.on('pageerror', e => bad.push(`error ${e.message}`));
const res = await page.goto(url, { waitUntil: 'load' });
const view = page.getByTestId('scene-viewport'); await view.scrollIntoViewIfNeeded();
await page.waitForFunction(() => { const v = document.querySelector('[data-testid=scene-viewport]'); return v?.dataset.materials === 'ready' && v?.dataset.renderState === 'idle'; }, null, { timeout: 60000 });
const note = () => page.locator('.scene-note.left').innerText();
const before = await note();
await page.getByTestId('visual-input-tauxRealisation').fill('100');
await page.waitForFunction(() => document.querySelector('[data-testid=scene-viewport]')?.dataset.renderState === 'idle', null, { timeout: 30000 }); await page.waitForTimeout(1200);
const after = await note(); await view.screenshot({ path: shot });
console.log(JSON.stringify({ status: res.status(), quality: await view.getAttribute('data-quality'), sliderChangesValues: before !== after, before: before.replace(/\s+/g, ' '), after: after.replace(/\s+/g, ' '), bad }, null, 1));
await b.close();
