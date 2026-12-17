import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { openMain, type Locale } from './helpers.ts'

const WCAG = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']

for (const locale of ['es', 'en'] as Locale[]) {
  test(`axe finds no WCAG A/AA violations (${locale}, reduced motion)`, async ({ page }) => {
    // Reduced motion shows the final, static state of every element (no scroll-dimmed text).
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await openMain(page, locale)
    const { violations } = await new AxeBuilder({ page }).withTags(WCAG).analyze()
    expect(violations.map((v) => `${v.id}: ${v.nodes.length} × ${v.nodes[0]?.target.join(' ')}`)).toEqual([])
  })
}

test('axe on the intro dialog', async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem('evolution:locale', 'es'))
  await page.goto('/')
  await expect(page.getByRole('dialog')).toBeVisible()
  const { violations } = await new AxeBuilder({ page }).withTags(WCAG).include('[role="dialog"]').analyze()
  expect(violations.map((v) => `${v.id}: ${v.nodes.length} × ${v.nodes[0]?.target.join(' ')}`)).toEqual([])
})

test('reduced motion: no intro autoplay, no pins, static versions of every moment', async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.addInitScript(() => sessionStorage.setItem('evolution:locale', 'es'))
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(page.locator('.pin-spacer')).toHaveCount(0)
  await expect(page.locator('.crt-sequence')).toBeHidden()
  await expect(page.locator('#intelligence canvas')).toHaveCount(0)
  await expect(page.locator('#intelligence svg')).toHaveCount(1)
  expect(await page.locator('.horizontal-chronology ol').evaluate((el) => getComputedStyle(el).display)).not.toBe('flex')
  if (!isMobile) {
    // Replay is still available on request.
    await page.getByRole('navigation').getByRole('button', { name: 'Repetir intro' }).click()
    await expect(page.getByRole('dialog')).toBeVisible()
  }
})

test('keyboard: skip link first, visible focus, every control reachable', async ({ page, isMobile, browserName }) => {
  test.skip(isMobile, 'Keyboard navigation is checked on desktop.')
  // Safari only tabs to form controls unless the user enables "Press Tab to highlight each item".
  test.skip(browserName === 'webkit', 'WebKit Tab order depends on a user preference.')
  await openMain(page)
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
  await page.keyboard.press('Tab')
  const first = page.locator(':focus')
  await expect(first).toHaveText('Saltar al contenido')

  // Every focused element shows an outline or a ring.
  for (let i = 0; i < 25; i++) {
    await page.keyboard.press('Tab')
    const visible = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement
      const s = getComputedStyle(el)
      return s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0 ? true : s.boxShadow !== 'none'
    })
    const name = await page.evaluate(() => (document.activeElement as HTMLElement).outerHTML.slice(0, 80))
    expect(visible, `focus not visible on ${name}`).toBe(true)
  }
})
