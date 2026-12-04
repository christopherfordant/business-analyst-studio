import {test,expect} from '@playwright/test';
async function open(page){await page.goto('/#/atelier');await page.getByTestId('scene-viewport').scrollIntoViewIfNeeded();await expect(page.locator('.scene-viewport canvas')).toBeVisible();}
test('canvas survives loading and both scenes render without runtime errors',async({page})=>{
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await open(page);await expect(page.getByTestId('scene-viewport')).toHaveAttribute('data-render-state','idle');
  await page.getByTestId('scene-network-tab').click();await expect(page.locator('.scene-viewport canvas')).toBeVisible();
  await expect(page.getByTestId('scene-viewport')).toHaveAttribute('data-scene','network');
  expect(errors).toEqual([]);
});
test('sliders update buildings, formula nodes and original controls; reset restores all',async({page})=>{
  await open(page);await expect(page.getByTestId('scene-detail-value')).toContainText('-2');
  await page.getByTestId('visual-input-tauxRealisation').fill('100');
  await expect(page.getByTestId('scene-detail-value')).toHaveText(/1\s?400 €/);
  await expect(page.getByTestId('sim-input-tauxRealisation')).toHaveValue('100');
  await page.getByTestId('scene-network-tab').click();
  await expect(page.getByTestId('scene-detail-value')).toHaveText('200 €/mois');
  await page.getByTestId('scene-object-select').selectOption('roi');await expect(page.getByTestId('scene-detail-value')).toHaveText('140 %');
  await page.getByTestId('visual-reset').click();await expect(page.getByTestId('scene-detail-value')).toHaveText('-220 %');
  await expect(page.getByTestId('sim-input-tauxRealisation')).toHaveValue('0');
});
test('negative capacity, short horizon, and undefined ROI are explicit',async({page})=>{
  await open(page);await page.getByTestId('visual-input-tempsCible').fill('60');
  await page.getByTestId('scene-object-select').selectOption('capacity-12');await expect(page.getByTestId('scene-detail-value')).toHaveText(/-18\s?000 €/);
  await page.getByTestId('visual-input-horizon').fill('1');await expect(page.getByTestId('scene-object-select').locator('option')).toHaveCount(4);
  await page.getByTestId('sim-input-investissement').fill('0');
  await page.getByTestId('scene-network-tab').click();await page.getByTestId('scene-object-select').selectOption('roi');
  await expect(page.getByTestId('scene-detail-value')).toHaveText('Non défini');
});
test('keyboard selection, reduced motion and lightweight fallback retain values',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});await open(page);
  await expect(page.getByTestId('atelier-3d')).toHaveAttribute('data-motion','reduced');
  const select=page.getByTestId('scene-object-select');await select.focus();await select.press('Home');await select.press('ArrowDown');
  await expect(page.getByTestId('scene-detail')).toHaveAttribute('data-object-id','net-0');
  await page.getByTestId('scene-lite-toggle').check();await expect(page.getByTestId('scene-lite-chart')).toBeVisible();
  await expect(page.locator('.scene-viewport canvas')).toHaveCount(0);
  await page.getByTestId('visual-input-tauxRealisation').fill('100');
  await expect(page.getByTestId('scene-lite-chart')).toContainText(/1\s?400 €/);
});
test('mobile has no horizontal page overflow and both scenes remain operable',async({page})=>{
  await page.setViewportSize({width:390,height:844});await open(page);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
  await page.getByTestId('scene-network-tab').click();await expect(page.locator('.scene-viewport canvas')).toBeVisible();
  await page.getByTestId('scene-object-select').selectOption('payback');await expect(page.getByTestId('scene-detail-value')).toHaveText('Non défini');
  await page.getByTestId('visual-input-tauxRealisation').fill('100');await expect(page.getByTestId('scene-detail-value')).toHaveText('5 mois');
});
test('capture signed baseline, positive city and network after real slider interactions',async({page})=>{
  await open(page);await expect(page.getByTestId('scene-viewport')).toHaveAttribute('data-render-state','idle',{timeout:15000});
  await page.getByTestId('atelier-3d').screenshot({path:'../artifacts/atelier-3d/city-baseline.png'});
  const before=await page.locator('.scene-viewport canvas').screenshot();
  await page.getByTestId('visual-input-tauxRealisation').fill('100');
  await expect(page.getByTestId('scene-viewport')).toHaveAttribute('data-render-state','idle',{timeout:15000});
  const after=await page.locator('.scene-viewport canvas').screenshot();expect(before.equals(after)).toBe(false);expect(after.length).toBeGreaterThan(10000);
  await page.getByTestId('atelier-3d').screenshot({path:'../artifacts/atelier-3d/city-positive.png'});
  await page.getByTestId('scene-network-tab').click();await expect(page.getByTestId('scene-viewport')).toHaveAttribute('data-render-state','idle',{timeout:15000});
  await page.getByTestId('atelier-3d').screenshot({path:'../artifacts/atelier-3d/network-positive.png'});
});
test('canvas loss falls back to usable data; 3D and formula sliders share one parameter state',async({page})=>{
  await open(page);await page.locator('.scene-viewport canvas').dispatchEvent('webglcontextlost');
  await expect(page.getByTestId('scene-lite-chart')).toBeVisible();await expect(page.getByText('Le contexte graphique a été perdu.',{exact:false})).toBeVisible();
  await page.getByTestId('visual-input-volume').fill('200');await expect(page.getByTestId('sim-input-volume')).toHaveValue('200');
  await page.getByTestId('sim-input-volume').fill('300');await expect(page.getByTestId('visual-input-volume')).toHaveValue('300');
});
test('rapid slider changes settle consistently; annotations match inspector and horizon slots',async({page})=>{
  await open(page);
  const rate=page.getByTestId('visual-input-tauxRealisation');
  for(const v of ['30','60','90','100'])await rate.fill(v);
  await expect(page.getByTestId('scene-viewport')).toHaveAttribute('data-render-state','idle',{timeout:15000});
  await expect(page.getByTestId('scene-detail-value')).toHaveText(/1\s?400 €/);
  const left=page.locator('.scene-note.left');await expect(left).toContainText('M12');await expect(left).toContainText(/1\s?400 €/);
  await expect(page.locator('.scene-note.right')).toContainText('140 %');
  const horizon=page.getByTestId('visual-input-horizon');await horizon.fill('60');await horizon.fill('1');
  await expect(page.getByTestId('scene-object-select').locator('option')).toHaveCount(4);
  await expect(left).toContainText('M1');
  await expect(page.getByTestId('scene-viewport')).toHaveAttribute('data-render-state','idle',{timeout:15000});
});
test('scale rung change is announced, then the message clears; same rung stays silent',async({page})=>{
  await open(page);const notice=page.getByTestId('scene-scale-notice'),volume=page.getByTestId('visual-input-volume');
  await page.getByTestId('visual-input-tauxRealisation').fill('50');await page.waitForTimeout(500);await expect(notice).toHaveText(''); // max stays 3 600 €: same 3 900 € rung
  await volume.fill('400');await expect(notice).toContainText(/3.900 €.*15.000 €.*×3,85/);
  await expect(notice).toHaveText('',{timeout:15000});
});
test('legend names series, negatives and zero; axis marks follow scale and horizon; no overlap at 4 widths',async({page})=>{
  test.setTimeout(120000); // 4 viewport widths rendered by the software GPU: ~40 s alone, over 60 s under full-suite load (lot 3)
  await open(page);const legend=page.getByTestId('scene-legend');
  for(const t of ['Capacité valorisée cumulée','Cumul net','Valeur négative','Plan zéro : 0 €'])await expect(legend).toContainText(t);
  const ready=()=>expect(page.getByTestId('scene-viewport')).toHaveAttribute('data-render-state','idle',{timeout:15000});
  const texts=k=>page.locator(`.scene-tick.${k}`).allTextContents();
  await ready();expect((await texts('month'))).toEqual(['M0','M3','M6','M9','M12']);
  expect((await texts('euro')).map(t=>t.replace(/\s/g,''))).toEqual(['0€','1000€','2000€','3000€','-1000€']);
  await page.getByTestId('visual-input-horizon').fill('60');await ready();expect(await texts('month')).toEqual(['M0','M13','M26','M39','M52']);
  expect((await texts('euro')).map(t=>t.replace(/\s/g,''))).toContain('15000€');
  await page.getByTestId('visual-reset').click();
  for(const width of [390,768,1024,1440]){
    await page.setViewportSize({width,height:1000});await page.getByTestId('scene-viewport').scrollIntoViewIfNeeded();await ready();await page.waitForTimeout(800);
    const r=await page.evaluate(()=>{const R=s=>[...document.querySelectorAll(s)].filter(e=>!e.hidden&&getComputedStyle(e).display!=='none').map(e=>({t:e.textContent,...e.getBoundingClientRect().toJSON()}));
      const all=[...R('.scene-legend'),...R('.scene-label'),...R('.scene-tick'),...R('.scene-note')],hits=[];
      for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){const a=all[i],b=all[j];if(a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top)hits.push(a.t+' / '+b.t);}
      return {hits,overflow:document.documentElement.scrollWidth>innerWidth+1,ticks:R('.scene-tick').length};});
    expect(r.hits,`overlap at ${width}`).toEqual([]);expect(r.overflow).toBe(false);
  }
});
