import { expect, test } from '@playwright/test'
import { bg, openMain, scrollBy } from './helpers.ts'

test('the chapter rail jumps to the last chapter and back with the right palettes', async ({ page, isMobile }) => {
  test.skip(isMobile, 'The rail is a desktop control; mobile uses the menu (covered below).')
  await openMain(page)
  // The rail appears once the reader is inside the history (hidden over the hero).
  await page.locator('#origin').scrollIntoViewIfNeeded()
  await page.getByRole('button', { name: /Ir al capítulo 6/ }).click()
  await expect.poll(() => bg(page), { timeout: 8000 }).toMatch(/#000000|rgb\(0, 0, 0\)/i)
  await page.getByRole('button', { name: /Ir al capítulo 1/ }).click()
  await expect.poll(() => bg(page), { timeout: 8000 }).toMatch(/#14100B|rgb\(20, 16, 11\)/i)
})

test('the mobile menu opens the index and goes to a chapter', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Mobile only.')
  await openMain(page)
  await page.getByRole('button', { name: 'Menú' }).click()
  await page.getByRole('button', { name: /La era de la inteligencia/ }).click()
  await expect.poll(() => page.evaluate(() => document.getElementById('intelligence')!.getBoundingClientRect().top), { timeout: 8000 }).toBeLessThan(200)
})

test('the language switch changes every text, the title and lang, and keeps the pins stable', async ({ page, isMobile }) => {
  await openMain(page, 'es')
  const pins = await page.locator('.pin-spacer').count()
  const language = page.getByRole('button', { name: /Ver en inglés|View in Spanish/ }).filter({ visible: true }).first()
  const toggle = async () => {
    // On mobile the switch lives in the menu panel, which stays open after switching.
    if (isMobile && !(await language.isVisible())) await page.locator('button[aria-controls]').filter({ visible: true }).first().click()
    await language.click()
  }
  await toggle()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page).toHaveTitle(/^The Evolution/)
  await expect.poll(() => page.evaluate(() => document.body.innerText)).not.toMatch(/\b(capítulo|cronología|fuente|historia|futuro|museo|el origen|las máquinas)\b/i)
  await expect(page.locator('.pin-spacer')).toHaveCount(pins)

  await toggle()
  await expect(page.locator('html')).toHaveAttribute('lang', 'es')
  await expect(page).toHaveTitle(/^La evolución/)
  await expect(page.locator('.pin-spacer')).toHaveCount(pins)
})

test('no horizontal overflow anywhere on the page', async ({ page }) => {
  await openMain(page)
  const height = await page.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y < height; y += 2000) {
    await page.evaluate((top) => window.scrollTo(0, top), y)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow, `overflow at y=${y}`).toBeLessThanOrEqual(0)
  }
})

test('no console errors while scrolling the whole page', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  await openMain(page)
  const height = await page.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y < height; y += 900) {
    await scrollBy(page, 900)
    await page.waitForTimeout(60)
  }
  expect(errors).toEqual([])
})
