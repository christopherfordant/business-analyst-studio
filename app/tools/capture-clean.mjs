// Canvas-only capture (no HTML labels, notes or legend) for palette/SSIM comparisons. Usage: node tools/capture-clean.mjs <out.png>
import { chromium } from '@playwright/test';
const b = await chromium.launch({ channel: 'msedge', headless: true, args: ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=d3d11'] });
const page = await b.newPage({ viewport: { width: 1440, height: 1000 } }); await page.goto('http://127.0.0.1:5173/#/atelier');
const view = page.getByTestId('scene-viewport'); await view.scrollIntoViewIfNeeded(); await page.getByTestId('visual-input-tauxRealisation').fill('100');
await page.waitForFunction(() => { const e = document.querySelector('[data-testid=scene-viewport]'); return e?.__scene && e.dataset.renderState === 'idle' && e.dataset.materials === 'ready'; }, null, { timeout: 60000 }); await page.waitForTimeout(1500);
await page.addStyleTag({ content: '.scene-labels,.scene-legend{visibility:hidden!important}.scene-labels *{visibility:hidden!important}' });
await view.screenshot({ path: process.argv[2] }); await b.close();
