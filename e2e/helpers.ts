import type { Page } from '@playwright/test'

export type Locale = 'en' | 'es'

/** Opens the page with the intro already seen in this session (straight to the hero). */
export async function openMain(page: Page, locale: Locale = 'es') {
  await page.addInitScript((l) => {
    sessionStorage.setItem('evolution:intro-played', '1')
    sessionStorage.setItem('evolution:locale', l)
  }, locale)
  await page.goto('/')
  await page.locator('html[data-motion-ready]').waitFor({ state: 'attached' })
  await waitForStableLayout(page)
}

/** Web fonts loaded and page height unchanged for 600 ms (triggers re-measured). */
export async function waitForStableLayout(page: Page) {
  await page.evaluate(async () => {
    await document.fonts.ready
    let last = -1
    let stableSince = performance.now()
    while (performance.now() - stableSince < 600) {
      await new Promise((r) => setTimeout(r, 100))
      const h = document.documentElement.scrollHeight
      if (h !== last) {
        last = h
        stableSince = performance.now()
      }
    }
  })
}

/** Scrolls by script (mobile WebKit has no mouse wheel). */
export async function scrollBy(page: Page, dy: number) {
  await page.evaluate((d) => window.scrollBy(0, d), dy)
}

/** Opens the page as a first visit (the intro plays). */
export async function openFirstVisit(page: Page, locale: Locale = 'es') {
  await page.addInitScript((l) => {
    if (!sessionStorage.getItem('evolution:locale')) sessionStorage.setItem('evolution:locale', l)
  }, locale)
  await page.goto('/')
}

export const bg = (page: Page) =>
  page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--bg').trim())
