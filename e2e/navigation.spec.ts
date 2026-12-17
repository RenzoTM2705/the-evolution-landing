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

test('the rail fill reaches each chapter dot exactly when that chapter becomes active', async ({ page, isMobile }) => {
  test.skip(isMobile, 'The rail is a desktop control.')
  await openMain(page)
  const ids = ['origin', 'machines', 'digital', 'connected', 'intelligence', 'next']
  // Jumps in both directions, including long ones across several pins.
  for (const i of [5, 0, 3, 1, 4, 2]) {
    await page.evaluate((id) => {
      const el = document.getElementById(id)!
      window.scrollTo(0, el.getBoundingClientRect().top + scrollY - innerHeight / 2 + 20)
    }, ids[i]!)
    await expect
      .poll(() =>
        page.evaluate((index) => {
          const rail = document.querySelector('[data-dot]')!.closest('nav')!
          const fill = rail.querySelectorAll('span[aria-hidden]')[1]!.getBoundingClientRect()
          const dot = rail.querySelectorAll('[data-dot]')[index]!.getBoundingClientRect()
          const active = rail.querySelector('[aria-current="location"]')?.getAttribute('aria-label') ?? ''
          // 20 px into a chapter thousands of pixels long: the fill sits on the dot (±2 px).
          return { onDot: Math.abs(fill.bottom - (dot.top + dot.height / 2)) <= 2, active: active.includes(String(index + 1)) }
        }, i),
      )
      .toEqual({ onDot: true, active: true })
  }
})

test('scroll reveals are complete once their element is centred', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Checked on desktop, where every reveal is scrubbed.')
  await openMain(page)
  const centre = (selector: string, index: number) =>
    page.evaluate(
      ({ selector, index }) => {
        const el = document.querySelectorAll<HTMLElement>(selector)[index]!
        const r = el.getBoundingClientRect()
        window.scrollTo(0, r.top + scrollY + r.height / 2 - innerHeight / 2)
      },
      { selector, index },
    )
  const widths = ['55', '75', '100', '115', '130', '150']
  for (let i = 0; i < widths.length; i++) {
    await centre('section[data-chapter] h2', i)
    await expect
      .poll(() => page.locator('section[data-chapter] h2').nth(i).evaluate((h) => getComputedStyle(h).getPropertyValue('--display-wdth').trim()))
      .toBe(widths[i])
  }
  const pictures = await page.locator('[data-exhibit] picture').count()
  for (let i = 0; i < pictures; i++) {
    await centre('[data-exhibit] picture', i)
    await expect.poll(() => page.locator('[data-exhibit] picture').nth(i).evaluate((p) => p.style.clipPath)).toMatch(/inset\(0px 0px 0%\)|^$/)
  }
})

test('the production Content Security Policy blocks nothing (intro 3D, page, 404)', async ({ page }) => {
  await page.addInitScript(() => {
    ;(window as unknown as { __csp: string[] }).__csp = []
    document.addEventListener('securitypolicyviolation', (e) =>
      (window as unknown as { __csp: string[] }).__csp.push(`${e.violatedDirective} ${e.blockedURI}`),
    )
    sessionStorage.setItem('evolution:locale', 'es')
  })
  const response = await page.goto('/')
  expect(response?.headers()['content-security-policy']).toContain("default-src 'self'")
  // Let the intro load its 3D room (model, textures, shader) before skipping it.
  await expect(page.getByRole('dialog')).toBeVisible({ timeout: 15_000 })
  await page.waitForTimeout(4000)
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toBeHidden()
  const height = await page.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y < height; y += 1500) {
    await scrollBy(page, 1500)
    await page.waitForTimeout(40)
  }
  expect(await page.evaluate(() => (window as unknown as { __csp: string[] }).__csp)).toEqual([])

  const missing = await page.goto('/esta-pagina-no-existe')
  expect(missing?.status()).toBe(404)
  await expect(page.getByRole('heading', { level: 1, name: 'Página no encontrada' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Volver a La evolución' })).toHaveAttribute('href', '/')
})
