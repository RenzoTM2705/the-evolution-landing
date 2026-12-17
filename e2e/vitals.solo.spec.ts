import { expect, test } from '@playwright/test'
import { openFirstVisit } from './helpers.ts'

/**
 * Runs alone, after every other project (CPU contention would skew it).
 * Web vitals on the production build (Chromium only: uses CDP throttling).
 * Targets (docs/IMPLEMENTATION_ROADMAP.md, Phase 5): LCP < 2.5 s with the intro
 * already seen, CLS < 0.05, initial JS < 200 kB gzip without three.js.
 */
test.describe.configure({ mode: 'serial' })

test('LCP, CLS and initial JavaScript (4× CPU, fast 4G)', async ({ page, isMobile }) => {
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
  await cdp.send('Network.enable')
  await cdp.send('Network.emulateNetworkConditions', {
    offline: false,
    latency: 60,
    downloadThroughput: (9 * 1024 * 1024) / 8,
    uploadThroughput: (1.5 * 1024 * 1024) / 8,
  })

  const jsBytes = new Map<string, number>()
  cdp.on('Network.loadingFinished', (e) => jsBytes.set(e.requestId, e.encodedDataLength))
  const jsIds = new Set<string>()
  cdp.on('Network.responseReceived', (e) => {
    if (e.type === 'Script') jsIds.add(e.requestId)
  })

  await page.addInitScript(() => {
    sessionStorage.setItem('evolution:intro-played', '1')
    sessionStorage.setItem('evolution:locale', 'es')
    ;(window as unknown as { __cls: number }).__cls = 0
    new PerformanceObserver((list) => {
      for (const e of list.getEntries() as (PerformanceEntry & { value: number; hadRecentInput: boolean })[])
        if (!e.hadRecentInput) (window as unknown as { __cls: number }).__cls += e.value
    }).observe({ type: 'layout-shift', buffered: true })
  })
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(1500)

  const lcp = await page.evaluate(
    () =>
      new Promise<number>((resolve) =>
        new PerformanceObserver((list) => resolve(list.getEntries().at(-1)!.startTime)).observe({
          type: 'largest-contentful-paint',
          buffered: true,
        }),
      ),
  )
  const cls = await page.evaluate(() => (window as unknown as { __cls: number }).__cls)
  const js = [...jsIds].reduce((sum, id) => sum + (jsBytes.get(id) ?? 0), 0)
  const threeLoaded = await page.evaluate(() => performance.getEntriesByType('resource').some((r) => r.name.includes('three.module')))

  console.log(`[vitals ${isMobile ? 'mobile' : 'desktop'}] LCP ${Math.round(lcp)} ms · CLS ${cls.toFixed(3)} · JS ${(js / 1024).toFixed(1)} kB · three.js loaded: ${threeLoaded}`)
  expect(lcp).toBeLessThan(2500)
  expect(cls).toBeLessThan(0.05)
  expect(js).toBeLessThan(200 * 1024)
  expect(threeLoaded).toBe(false)
})

test('INP: the language switch responds in under 200 ms (4× CPU)', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Measured on desktop.')
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
  await page.addInitScript(() => {
    sessionStorage.setItem('evolution:intro-played', '1')
    sessionStorage.setItem('evolution:locale', 'es')
    ;(window as unknown as { __inp: number }).__inp = 0
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) (window as unknown as { __inp: number }).__inp = Math.max((window as unknown as { __inp: number }).__inp, e.duration)
    }).observe({ type: 'event', buffered: true, durationThreshold: 16 } as PerformanceObserverInit)
  })
  await page.goto('/')
  await page.locator('#origin').waitFor()
  await page.getByRole('button', { name: 'Ver en inglés' }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await page.waitForTimeout(500)
  const inp = await page.evaluate(() => (window as unknown as { __inp: number }).__inp)
  console.log(`[vitals] language switch interaction ${Math.round(inp)} ms`)
  expect(inp).toBeLessThan(200)
})

/** Full intro playback (~16 s, longer with software WebGL). */
test('the intro plays to the end on its own', async ({ page }) => {
  test.setTimeout(90_000)
  await openFirstVisit(page)
  await expect(page.getByRole('dialog')).toBeVisible({ timeout: 15_000 })
  await expect(page.getByRole('dialog')).toBeHidden({ timeout: 60_000 })
  await expect(page.locator('#top')).toBeFocused()
})
