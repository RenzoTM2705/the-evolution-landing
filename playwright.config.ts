import { defineConfig, devices } from '@playwright/test'

/**
 * End-to-end, accessibility and performance checks (Phase 5).
 * Runs against the production build served by `vite preview`.
 */
export default defineConfig({
  testDir: 'e2e',
  timeout: 60_000,
  fullyParallel: true,
  // Heavy pages (WebGL, 24 000 px of scroll): more workers only add CPU contention.
  workers: 3,
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:4183',
    trace: 'retain-on-failure',
  },
  projects: [
    // Web vitals and the full intro run alone, after everything else, so CPU contention does not skew them.
    {
      name: 'solo',
      testMatch: /\.solo\.spec\.ts/,
      fullyParallel: false,
      dependencies: ['chromium', 'firefox', 'webkit', 'mobile-chromium', 'mobile-webkit'],
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1440, height: 900 },
        // Hardware WebGL: the full intro crashes software rendering (SwiftShader) in headless mode.
        launchOptions: { args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] },
      },
    },
    { name: 'chromium', testIgnore: /\.solo\.spec\.ts/, use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'firefox', testIgnore: /\.solo\.spec\.ts/, use: { ...devices['Desktop Firefox'], viewport: { width: 1440, height: 900 } } },
    { name: 'webkit', testIgnore: /\.solo\.spec\.ts/, use: { ...devices['Desktop Safari'], viewport: { width: 1440, height: 900 } } },
    { name: 'mobile-chromium', testIgnore: /\.solo\.spec\.ts/, use: { ...devices['Pixel 7'] } },
    { name: 'mobile-webkit', testIgnore: /\.solo\.spec\.ts/, use: { ...devices['iPhone 15'] } },
  ],
  webServer: {
    command: 'pnpm run build && pnpm exec vite preview --port 4183 --strictPort',
    url: 'http://localhost:4183',
    // Always rebuild: a stale preview server would test an old build.
    reuseExistingServer: false,
    timeout: 180_000,
  },
})
