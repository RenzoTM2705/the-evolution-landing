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
