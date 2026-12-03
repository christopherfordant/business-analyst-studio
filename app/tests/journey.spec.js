import { test, expect } from '@playwright/test';

test('single journey: le cas, l’atelier, le détail in order, no A/B switch, one h1', async ({ page }) => {
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto('/');
  const ids = await page.locator('main > [id^="section-"], main > div[id^="section-"], main [id="section-overview"]').evaluateAll(els => els.map(e => e.id));
  expect(ids.filter(id => ['section-overview', 'section-atelier', 'section-detail'].includes(id))).toEqual(['section-overview', 'section-atelier', 'section-detail']);
  await expect(page.locator('[data-testid^="composition-toggle"]')).toHaveCount(0);
  await expect(page.locator('h1')).toHaveCount(1);
  await page.getByTestId('nav-section-detail').click();
  await expect(page.getByTestId('nav-section-detail')).toHaveAttribute('aria-current', 'true');
  expect(errors).toEqual([]);
});

test('detail: recommendation, option scores, BPMN switch and traceability links', async ({ page }) => {
  await page.goto('/');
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
  await page.getByTestId('trace-US-10').getByRole('button').click();
  await expect(page.locator('#section-atelier')).toBeInViewport();
  await expect(page.getByTestId('case-documents').locator('a')).toHaveCount(6);
});

test('process comparator matches the documented times (30 → 24 min)', async ({ page }) => {
  await page.goto('/');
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
  await page.goto('/');
  await expect(page.getByTestId('mobile-nav-section-atelier')).toBeVisible();
  await page.getByTestId('traceability-table').scrollIntoViewIfNeeded();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  const wrap = page.getByTestId('traceability-table').locator('xpath=..');
  expect(await wrap.evaluate(w => w.scrollWidth > w.clientWidth)).toBe(true);
});

test('reduced motion: no smooth scrolling and the 3D scene is reduced', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto');
  await expect(page.getByTestId('atelier-3d')).toHaveAttribute('data-motion', 'reduced');
});
