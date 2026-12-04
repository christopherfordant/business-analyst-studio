// Share of the Net (loss) pixels hidden by the decorative carpet, start scenario. Usage: node tools/net-occlusion.mjs <outPrefix>
// Two canvas captures (carpet shown / hidden); compared by the caller on the Net colour mask of the carpet-less image.
import { chromium } from '@playwright/test';
const b = await chromium.launch({ channel: 'msedge', headless: true, args: ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=d3d11'] });
const page = await b.newPage({ viewport: { width: 1440, height: 1000 } }); await page.goto('http://127.0.0.1:5173/#/atelier');
const view = page.getByTestId('scene-viewport'); await view.scrollIntoViewIfNeeded();
await page.waitForFunction(() => { const e = document.querySelector('[data-testid=scene-viewport]'); return e?.__scene && e.dataset.renderState === 'idle' && e.dataset.materials === 'ready'; }, null, { timeout: 60000 }); await page.waitForTimeout(1500);
await page.addStyleTag({ content: '.scene-labels,.scene-legend,.scene-labels *{visibility:hidden!important}' });
await view.screenshot({ path: process.argv[2] + '-shown.png' });
const n = await page.evaluate(() => { const s = document.querySelector('[data-testid=scene-viewport]').__scene; let n = 0; s.terrain.traverse(o => { if (o.name === 'carpet') { o.visible = false; n++; } }); s.request(); return n; });
await page.waitForTimeout(1500); await view.screenshot({ path: process.argv[2] + '-hidden.png' }); await b.close(); console.log('meshes hidden', n);
