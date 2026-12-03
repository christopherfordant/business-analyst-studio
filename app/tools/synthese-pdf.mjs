// Prints docs/cas-sinistres/synthese-ba.html to synthese-ba.pdf with Edge (lot 5). Usage: node tools/synthese-pdf.mjs
import { chromium } from '@playwright/test';
import { fileURLToPath, pathToFileURL } from 'node:url';
const src = fileURLToPath(new URL('../../docs/cas-sinistres/synthese-ba.html', import.meta.url));
const browser = await chromium.launch({ channel: 'msedge' });
const page = await browser.newPage();
await page.goto(pathToFileURL(src).href, { waitUntil: 'load' });
if (!(await page.evaluate(() => [...document.images].every(i => i.complete && i.naturalWidth > 0)))) throw new Error('image manquante');
await page.pdf({ path: src.replace(/\.html$/, '.pdf'), format: 'A4', preferCSSPageSize: true, printBackground: true });
await browser.close();
console.log('synthese-ba.pdf écrit');
