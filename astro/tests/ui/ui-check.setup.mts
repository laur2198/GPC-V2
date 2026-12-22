/**
 * UI check — before the run (Biela, AI-2498). Managed by Biela: rewritten when Biela ships a newer version, unless it
 * was edited here.
 *
 * Clears the last results, opens each page once so a dev server compiles it before the timed checks (a first visit to
 * a Next.js page can take a minute), and signs in once for the signed-in pages when `signIn` and the account are set.
 */
import { chromium } from '@playwright/test';
import { AUTH_STATE, baseURL, connectURL, hostMapArgs, loadConfig, plannedChecks, resetResults, signInCredentials } from './ui-check.lib.mjs';

export default async function setup(): Promise<void> {
  resetResults();
  const config = loadConfig();
  const base = baseURL(config);
  const paths = [...new Set(plannedChecks(config).map((c) => c.page.path))];
  await Promise.all(paths.map(async (p) => {
    try {
      const url = base + p;
      const host = new URL(url).host;
      await fetch(connectURL(url), { redirect: 'manual', headers: { host }, signal: AbortSignal.timeout(90_000) });
    } catch { /* the check itself reports a page that does not load */ }
  }));

  const creds = signInCredentials(config);
  if (!config.signIn || !creds || !config.pages.some((p) => p.signedIn)) return;
  const browser = await chromium.launch({ args: hostMapArgs() });
  try {
    const page = await browser.newPage();
    await page.goto(base + config.signIn.path, { waitUntil: 'domcontentloaded' });
    await page.locator(config.signIn.username).first().fill(creds.username);
    await page.locator(config.signIn.password).first().fill(creds.password);
    await Promise.all([
      page.waitForURL((u) => !u.pathname.startsWith(config.signIn!.path), { timeout: 30_000 }).catch(() => undefined),
      page.locator(config.signIn.submit).first().click(),
    ]);
    await page.context().storageState({ path: AUTH_STATE });
  } catch (err) {
    console.warn(`[ui-check] could not sign in for the signed-in pages: ${err instanceof Error ? err.message : String(err)}`);
  } finally {
    await browser.close();
  }
}
