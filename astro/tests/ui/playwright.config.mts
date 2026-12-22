/**
 * UI check — Playwright settings (Biela, AI-2498). Managed by Biela: this file is rewritten when Biela ships a newer
 * version, unless it was edited here (then it is left alone). The project's own settings: ui-check.config.json.
 *
 *   npm run test:ui          every page at every width
 *   npm run test:ui:quick    the quick widths (UI_CHECK_PAGES=/,/about to limit the pages)
 *
 * Results: tests/ui/.results/summary.md (what is wrong, and a fix prompt), summary.json, screenshots/, report/ — or the
 * folder UI_CHECK_RESULTS names (Biela's own runs), so two runs never clear each other's output.
 * Warn-only by design: a problem is a failed check, never a reason to stop a build or a deploy.
 */
import { join } from 'node:path';
import { defineConfig } from '@playwright/test';
import { RESULTS_DIR, hostMapArgs } from './ui-check.lib.mjs';

export default defineConfig({
  testDir: '.',
  testMatch: 'ui-check.spec.mts',
  outputDir: join(RESULTS_DIR, 'playwright'),
  fullyParallel: true,
  workers: Number(process.env.UI_CHECK_WORKERS) || 2,
  retries: 0,
  timeout: 90_000,
  reporter: [['list'], ['html', { outputFolder: join(RESULTS_DIR, 'report'), open: 'never' }]],
  globalSetup: './ui-check.setup.mts',
  globalTeardown: './ui-check.teardown.mts',
  // Visual references (AI-2500): one file per page × language × width, the same name on every machine. Missing ones
  // are written (the first run makes them); "Accept new look" (UI_CHECK_UPDATE=1) replaces the ones that differ.
  snapshotPathTemplate: '{testDir}/__screenshots__/{arg}{ext}',
  updateSnapshots: process.env.UI_CHECK_UPDATE === '1' ? 'changed' : 'missing',
  expect: { toHaveScreenshot: { animations: 'disabled', caret: 'hide', scale: 'css' } },
  use: {
    browserName: 'chromium',
    headless: true,
    ignoreHTTPSErrors: true,
    reducedMotion: 'reduce',
    actionTimeout: 15_000,
    navigationTimeout: 60_000,
    launchOptions: { args: hostMapArgs() },
  },
});
