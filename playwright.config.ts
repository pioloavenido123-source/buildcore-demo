import { defineConfig } from '@playwright/test'

/**
 * Cold-start smoke config (T-13 — dev-setup-audit `e2e-smoke` check).
 *
 * The server lifecycle is owned by `scripts/smoke.sh` (dev.sh down → up →
 * playwright test → down) so every `pnpm test:smoke` run is genuinely cold.
 * This config only describes the specs: chromium, headless (this host has no
 * display; per browser-isolation rules the launch must be explicit headless),
 * pinned dev port from ADR-001.
 */
export default defineConfig({
  testDir: 'tests/smoke',
  timeout: 30_000,
  fullyParallel: false,
  retries: 0,
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:5190',
    headless: true,
  },
  projects: [{ name: 'chromium', use: { browserName: 'chromium' } }],
})
