import { test, expect } from '@playwright/test';
import { PILOT, generatePilotData } from '../src/data/cases/sinistresPilote.js';
import { computePilotKpis } from '../src/lib/pilotKpis.js';

// Computed in Node, like the SQL tests: the browser must display exactly these figures.
const kpis = computePilotKpis(generatePilotData(), PILOT);
const fr = v => new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 }).format(v);

test('landing + application: the home page leads to four pages, one h1 each, the active page is marked (DEC-036)', async ({ page }) => {
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto('/');
  await expect(page.getByTestId('hero-main-title')).toBeVisible();
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('[data-testid^="composition-toggle"]')).toHaveCount(0);
  await page.getByTestId('hero-cta-explore-case').click();
  await expect(page).toHaveURL(/#\/cas$/);
  const pages = [['cas', 'section-overview'], ['atelier', 'section-atelier'], ['pilotage', 'section-pilotage'], ['detail', 'section-detail']];
  for (const [route, id] of pages) {
    await page.getByTestId(`nav-${id}`).click();
    await expect(page).toHaveURL(new RegExp(`#/${route}$`));
    await expect(page.locator(`#${id}`)).toBeVisible();
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.getByTestId(`nav-${id}`)).toHaveAttribute('aria-current', 'true');
  }
  // Old single-page anchors still land on the right page.
  await page.goto('/#section-pilotage');
  await expect(page).toHaveURL(/#\/pilotage$/);
  await expect(page.locator('#section-pilotage')).toBeVisible();
  expect(errors).toEqual([]);
});

test('detail: recommendation, option scores, BPMN switch and traceability links', async ({ page }) => {
  await page.goto('/#/detail');
  await expect(page.getByTestId('detail-recommendation')).toContainText('61,1 %');
  await expect(page.getByTestId('option-score-B')).toContainText('75');
  await expect(page.getByTestId('option-score-B')).toContainText('recommandée');
  await expect(page.getByTestId('option-score-D')).toContainText('écartée (E1)');
  const img = page.getByTestId('bpmn-image');
  await expect(img).toHaveAttribute('src', /to-be/);
  expect(await img.evaluate(i => i.complete && i.naturalWidth > 1000)).toBe(true);
  await page.getByTestId('bpmn-as-is').click();
  await expect(img).toHaveAttribute('src', /as-is/);
  await expect(page.getByTestId('bpmn-as-is')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByTestId('traceability-table').locator('tbody tr')).toHaveCount(10);
  await expect(page.getByTestId('case-documents').locator('a')).toHaveCount(11);
  await page.getByTestId('trace-US-10').getByRole('button').click();
  await expect(page).toHaveURL(/#\/atelier$/);
  // Software GPU: the 3D scene waking up takes one ~10 s frame (DEC-035).
  await expect(page.locator('#section-atelier')).toBeInViewport({ timeout: 45000 });
});

test('process comparator matches the documented times (30 → 24 min)', async ({ page }) => {
  await page.goto('/#/cas');
  const comparator = page.getByTestId('process-comparator-container');
  await expect(comparator).toContainText('30');
  await expect(comparator).toContainText('24');
});

test('standalone atelier at /atelier/ uses the same component with its own state', async ({ page }) => {
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto('/atelier/?cas=inconnu');
  await expect(page.getByTestId('atelier-page')).toBeVisible();
  await expect(page.getByTestId('atelier')).toHaveAttribute('data-case', 'sinistres');
  await expect(page.locator('.scene-viewport canvas')).toBeVisible();
  await page.getByTestId('visual-input-tauxRealisation').fill('100');
  await expect(page.getByTestId('scene-detail-value')).toHaveText(/1\s?400 €/);
  await expect(page.getByTestId('sim-input-tauxRealisation')).toHaveValue('100');
  await expect(page.getByTestId('atelier-back-link')).toHaveAttribute('href', '/');
  expect(errors).toEqual([]);
});

test('accessibility basics: skip link first, images described, controls named', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.locator(':focus')).toHaveText('Aller au contenu');
  const report = await page.evaluate(() => ({
    imgNoAlt: [...document.images].filter(i => !i.hasAttribute('alt')).length,
    unnamed: [...document.querySelectorAll('button, a[href], input, select')].filter(el => {
      const name = (el.getAttribute('aria-label') || el.textContent || el.title || (el.id && document.querySelector(`label[for="${el.id}"]`)?.textContent) || el.closest('label')?.textContent || '').trim();
      return !name;
    }).map(el => el.outerHTML.slice(0, 80)),
  }));
  expect(report.imgNoAlt).toBe(0);
  expect(report.unnamed).toEqual([]);
});

test('mobile journey: no page overflow, tables scroll inside their frame, mobile steps shown', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const route of ['', 'cas', 'pilotage']) {
    await page.goto(`/#/${route}`);
    await page.waitForTimeout(300);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), route || 'home').toBe(true);
  }
  await page.goto('/#/detail');
  await expect(page.getByTestId('mobile-nav-section-atelier')).toBeVisible();
  await expect(page.getByTestId('nav-section-atelier')).toBeHidden();
  await page.getByTestId('traceability-table').scrollIntoViewIfNeeded();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  const wrap = page.getByTestId('traceability-table').locator('xpath=..');
  expect(await wrap.evaluate(w => w.scrollWidth > w.clientWidth)).toBe(true);
});

test('reduced motion: no smooth scrolling and the 3D scene is reduced', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#/atelier');
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto');
  await expect(page.getByTestId('atelier-3d')).toHaveAttribute('data-motion', 'reduced');
});

test('pilot dashboard shows the figures of the SQL queries and sends the measures to the atelier', async ({ page }) => {
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto('/#/pilotage');
  await expect(page.getByTestId('pilot-verdict-value')).toHaveText(kpis.verdictLabel);
  await expect(page.getByTestId('pilot-check-KPI-06')).toContainText(`${fr(kpis.windows.pilote.fin.kpi06)} %`);
  await expect(page.getByTestId('pilot-check-KPI-01')).toContainText(`${fr(kpis.windows.pilote.fin.kpi01)} min`);
  await expect(page.getByTestId('pilot-kpi-table').locator('tbody tr')).toHaveCount(7);
  // Raw gain on KPI-03 looks like +20 points, but the control cell rose too: judged on the attributable effect, it is missed.
  await expect(page.getByTestId('pilot-row-KPI-03')).toContainText('Non atteinte');
  await expect(page.getByTestId('pilot-row-KPI-01')).toContainText('Atteinte');
  await expect(page.getByTestId('pilot-sql-links').locator('a')).toHaveCount(4);

  await page.getByTestId('chart-kpi06').locator('rect[tabindex]').first().focus();
  await expect(page.getByTestId('chart-kpi06-readout')).toContainText(`févr. 2026 · ${fr(kpis.kpi06Monthly[0].heuresLiberees)} h`);

  await page.getByTestId('pilot-inject-button').click();
  await expect(page).toHaveURL(/#\/atelier$/);
  await expect(page.getByTestId('sim-input-tempsCible')).toHaveValue(String(kpis.injection.tempsCible));
  await expect(page.getByTestId('sim-input-tauxRealisation')).toHaveValue(String(kpis.injection.tauxRealisation));
  await expect(page.locator('#section-atelier')).toBeInViewport({ timeout: 45000 });
  expect(errors).toEqual([]);
});

test('living design: the sidebar pill follows the active page, footer complete, motion stops when reduced', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/#/cas');
  const pill = () => page.evaluate(() => {
    const nav = document.querySelector('nav.side-nav');
    const active = nav.querySelector('[aria-current="true"]');
    return { y: parseFloat(nav.style.getPropertyValue('--pill-y')), h: parseFloat(nav.style.getPropertyValue('--pill-h')), ay: active.offsetTop, ah: active.offsetHeight };
  });
  await expect.poll(async () => { const q = await pill(); return q.y === q.ay && q.h === q.ah; }).toBe(true);
  const first = await pill();
  await page.getByTestId('nav-section-pilotage').click();
  await expect(page.getByTestId('nav-section-pilotage')).toHaveAttribute('aria-current', 'true');
  await expect.poll(async () => { const q = await pill(); return q.y === q.ay && q.h === q.ah && q.y > first.y; }).toBe(true);

  // Header: the prompt names the page, the status line shows the computed decision.
  await expect(page.locator('.term-page')).toHaveText('pilotage');
  await expect(page.getByTestId('persistent-header').locator('.status-seg.is-verdict')).toContainText(kpis.verdictShort);

  await page.emulateMedia({ reducedMotion: 'reduce' });
  expect(await page.evaluate(() => getComputedStyle(document.querySelector('.pilot-verdict'), '::before').display)).toBe('none');
  expect(await page.evaluate(() => getComputedStyle(document.querySelector('.term-caret')).animationName)).toBe('none');

  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const footer = page.getByTestId('site-footer');
  await footer.scrollIntoViewIfNeeded();
  await expect(footer.getByRole('link', { name: /Synthèse BA/ })).toHaveAttribute('href', /synthese-ba\.pdf$/);
  await expect(footer.getByRole('link', { name: /Le détail/ })).toHaveAttribute('href', '#/detail');
  await footer.getByRole('button', { name: 'À propos' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  const anim = await page.evaluate(() => ({
    ticker: getComputedStyle(document.querySelector('.ticker-track')).animationName,
    caret: getComputedStyle(document.querySelector('.site-footer .caret')).animationName,
    words: getComputedStyle(document.querySelector('.split-word')).animationName,
  }));
  expect(anim).toEqual({ ticker: 'none', caret: 'none', words: 'none' });
});
