import { defineConfig } from '@playwright/test';

// Run with: npm run test:e2e   (builds the app, serves it on :4173, drives Chromium)
// First time on a new machine: npx playwright install chromium
export default defineConfig({
  testDir: './tests/e2e',
  timeout: 30_000,
  retries: 0,
  use: { baseURL: 'http://localhost:4173', reducedMotion: 'no-preference' },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { viewport: { width: 390, height: 844 } } },
  ],
  webServer: { command: 'npm run build && npx vite preview --port 4173', url: 'http://localhost:4173', reuseExistingServer: true, timeout: 120_000 },
});
