// Measures real-GPU render cost of both scenes (Edge with hardware acceleration, not SwiftShader).
// Usage (dev server running): node tools/measure-gpu.mjs [label] [horizon]
import { chromium } from '@playwright/test';
import fs from 'node:fs';

const label = process.argv[2] || 'run';
const horizon = Number(process.argv[3] || 12);
const browser = await chromium.launch({ channel: 'msedge', headless: true, args: ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=d3d11', '--force_high_performance_gpu'] });
const [vw, vh] = (process.env.VIEWPORT || '1440x1000').split('x').map(Number);
const page = await browser.newPage({ viewport: { width: vw, height: vh } });
await page.goto('http://127.0.0.1:5173/' + (process.env.QUERY || '') + '#/atelier');
const stage = page.getByTestId('atelier-3d');
await stage.scrollIntoViewIfNeeded();
if (horizon !== 12) {
  const slider = page.getByRole('slider', { name: /Horizon/ }).first();
  await slider.focus();
  for (let i = 12; i < horizon; i++) await slider.press('ArrowRight');
}
const result = { label, horizon, viewport: `${vw}x${vh}`, date: new Date().toISOString(), scenes: {} };
for (const kind of ['city', 'network']) {
  if (kind === 'network') await page.getByRole('tab', { name: /Réseau/ }).click();
  const viewport = page.locator(`.scene-viewport.${kind}`);
  await viewport.locator('canvas').waitFor();
  await page.waitForFunction(k => document.querySelector(`.scene-viewport.${k}`)?.dataset.materials !== 'loading', kind);
  await page.waitForTimeout(1500);
  result.scenes[kind] = await page.evaluate(async k => {
    const canvas = document.querySelector(`.scene-viewport.${k} canvas`);
    const gl = canvas.getContext('webgl2');
    const info = gl?.getExtension('WEBGL_debug_renderer_info');
    const gpu = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : 'unknown';
    const frames = [];
    let last = performance.now();
    for (let i = 0; i < 150; i++) {
      canvas.dispatchEvent(new KeyboardEvent('keydown', { key: i % 60 < 30 ? 'ArrowLeft' : 'ArrowRight', bubbles: true }));
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      gl.finish();
      const now = performance.now(); frames.push(now - last); last = now;
    }
    frames.sort((a, b) => a - b);
    const avg = frames.reduce((a, b) => a + b, 0) / frames.length;
    return { gpu, frames: frames.length, avgMs: +avg.toFixed(2), p95Ms: +frames[Math.floor(frames.length * .95)].toFixed(2),
      note: 'Each sample spans two rAF ticks (vsync-capped, ~33 ms floor at 60 Hz).',
      quality: document.querySelector(`.scene-viewport.${k}`).dataset.quality, jsHeapMB: performance.memory ? +(performance.memory.usedJSHeapSize / 1048576).toFixed(1) : null };
  }, kind);
}
await browser.close();
const out = new URL('../../artifacts/atelier-3d/perf.json', import.meta.url);
const all = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, 'utf8')) : [];
all.push(result); fs.writeFileSync(out, JSON.stringify(all, null, 2));
console.log(JSON.stringify(result, null, 2));
