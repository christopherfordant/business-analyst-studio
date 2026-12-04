// Captures pleine page pour la passerelle (tools/gate.mjs shots). Mouvement réduit, animations et caret coupés,
// canevas 3D masqué : la capture ne garde que ce qui est déterministe, pour comparer deux versions au pixel.
// Usage : node tools/qa-shots.mjs <dossier> [route...]   routes par défaut : home cas atelier pilotage detail
import { chromium } from '@playwright/test';
const [out, ...args] = process.argv.slice(2);
const routes = args.length ? args : ['home', 'cas', 'atelier', 'pilotage', 'detail'];
const base = process.env.QA_URL || 'http://127.0.0.1:5173/';
const b = await chromium.launch({ channel: 'msedge' });
for (const w of [1440, 390]) {
  const p = await b.newPage({ viewport: { width: w, height: 1000 }, reducedMotion: 'reduce' });
  for (const r of routes) {
    await p.goto(`${base}#/${r === 'home' ? '' : r}`); await p.waitForLoadState('networkidle'); await p.waitForTimeout(r === 'atelier' ? 3000 : 1200);
    await p.addStyleTag({ content: 'canvas{visibility:hidden!important}*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}' });
    await p.waitForTimeout(300);
    await p.screenshot({ path: `${out}/${r}-${w}.png`, fullPage: true });
    console.log(`${r}-${w}.png`);
  }
  await p.close();
}
await b.close();
