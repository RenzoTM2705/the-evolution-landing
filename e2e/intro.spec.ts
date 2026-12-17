import { expect, test } from '@playwright/test'
import { openFirstVisit, openMain, scrollBy } from './helpers.ts'

test.describe('intro', () => {
  test('plays on the first visit and Escape skips it to the hero', async ({ page }) => {
    await openFirstVisit(page)
    const dialog = page.getByRole('dialog', { name: 'Introducción' })
    await expect(dialog).toBeVisible()
    await expect(page.getByRole('button', { name: 'Saltar intro' })).toBeFocused()
    await expect(page.locator('html')).toHaveCSS('overflow', 'hidden')

    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(page.locator('#top')).toBeFocused()
    expect(await page.evaluate(() => sessionStorage.getItem('evolution:intro-played'))).toBe('1')

    // Scroll is unlocked.
    await scrollBy(page, 1200)
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(300)
  })

  test('is not repeated on reload in the same session', async ({ page }) => {
    await openFirstVisit(page)
    await page.getByRole('button', { name: 'Saltar intro' }).click()
    await expect(page.getByRole('dialog')).toBeHidden()
    await page.reload()
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.getByRole('dialog')).toHaveCount(0)
  })

  test('Replay from the middle of the page restarts it at the top', async ({ page, isMobile }) => {
    await openMain(page)
    await page.locator('#digital').scrollIntoViewIfNeeded()
    if (isMobile) await page.getByRole('button', { name: 'Menú' }).click()
    await page.getByRole('button', { name: 'Repetir intro' }).filter({ visible: true }).first().click()
    await expect(page.getByRole('dialog', { name: 'Introducción' })).toBeVisible()
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog')).toBeHidden()
  })
})
