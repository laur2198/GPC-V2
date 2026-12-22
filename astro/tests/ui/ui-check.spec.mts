/**
 * UI check — the checks (Biela, AI-2498). Managed by Biela: this file is rewritten when Biela ships a newer version,
 * unless it was edited here (then it is left alone). Pages, languages and widths: ui-check.config.json.
 *
 * One test per page × width ("Home · ro · 375 (/ro)"). Each one opens the page at that width and reports what a
 * person would see as broken: content wider than the screen, header items sticking out or overlapping, labels marked
 * `data-ui="one-line"` that wrapped, text cut off, small tap targets on narrow screens, the page language, hidden
 * section links without a working menu (opened with Enter, closed with Escape, focus back on the button), and — at
 * the accessibility widths — axe-core's serious and critical findings. Then every text is made longer and the header
 * and one-line checks run again: what breaks there is reported as "would break with longer text", never as a failure.
 *
 * A problem fails its test, so the run's output and exit code say so; Biela treats a failed UI check as a warning.
 */
import { test, expect, type Page, type TestInfo } from '@playwright/test';
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import {
  AUTH_STATE, RESULTS_DIR, UI_DIR, baseURL, isIgnored, loadConfig, plannedChecks, rtlFor, saveResult, screenshotPath, shotName,
  visualFor, type CheckResult, type Problem, type VisualChange,
} from './ui-check.lib.mjs';
import { hasHandler, inflateText, inspectLayout, markProblems, menuState, visibleHrefCounts } from './ui-check.page.mjs';

const config = loadConfig();
const base = baseURL(config);

async function settle(page: Page): Promise<void> {
  await page.waitForLoadState('load', { timeout: 20_000 }).catch(() => undefined);
  await page.evaluate(() => (document as Document & { fonts?: FontFaceSet }).fonts?.ready).catch(() => undefined);
  await page.waitForTimeout(400);
}

async function checkMenu(page: Page): Promise<Problem[]> {
  const out: Problem[] = [];
  const m = await page.evaluate(menuState);
  if (!m.hidden.length) return out;
  const n = m.hidden.length;
  if (!m.button) {
    return [{ check: 'menu', message: `${n} section link${n === 1 ? ' is' : 's are'} hidden at this width and no menu button shows ${n === 1 ? 'it' : 'them'} (${m.hidden.slice(0, 4).join(', ')})` }];
  }
  // The same href can also be on the page elsewhere (a footer, a hero button): what counts is what the menu adds.
  const baseline = await page.evaluate(visibleHrefCounts, m.hidden);
  const revealed = async () => {
    const now = await page.evaluate(visibleHrefCounts, m.hidden);
    return m.hidden.filter((h) => (now[h] ?? 0) > (baseline[h] ?? 0)).length;
  };
  const btn = page.locator(m.button).first();
  const pressEnter = async () => {
    await btn.focus().catch(() => undefined);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(400);
    return revealed();
  };
  let shown = await pressEnter();
  // A server-rendered page shows its button before its scripts take it over (hydration): if nothing happened and no
  // script handles the button yet, wait for one (briefly) and try again.
  if (shown === 0 && !(await page.evaluate(hasHandler, m.button).catch(() => false))) {
    const deadline = Date.now() + 10_000;
    while (Date.now() < deadline && !(await page.evaluate(hasHandler, m.button).catch(() => false))) await page.waitForTimeout(250);
    shown = await pressEnter();
  }
  if (shown < n) {
    await btn.click({ timeout: 5_000 }).catch(() => undefined);
    await page.waitForTimeout(400);
    const byClick = await revealed();
    if (byClick > shown) out.push({ check: 'menu', message: `“${m.buttonName}” opens with a click but not with the keyboard (Enter)`, selector: m.button });
    shown = byClick;
  }
  if (shown === 0) {
    const scripts = await page.evaluate(hasHandler, m.button).catch(() => false);
    out.push({
      check: 'menu',
      message: scripts
        ? `“${m.buttonName}” does not show the ${n} hidden section link${n === 1 ? '' : 's'}`
        : `“${m.buttonName}” does not respond, so the ${n} hidden section link${n === 1 ? '' : 's'} cannot be reached; if it works in the browser, the page's scripts may not run at ${new URL(page.url()).origin} (a dev server that only allows localhost)`,
      selector: m.button,
    });
    return out;
  }
  if (shown < n) out.push({ check: 'menu', message: `“${m.buttonName}” shows only ${shown} of the ${n} hidden section links`, selector: m.button });
  if ((await btn.getAttribute('aria-expanded')) === null) {
    out.push({ check: 'menu', message: `“${m.buttonName}” does not say whether it is open (no aria-expanded)`, selector: m.button });
  }
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  if ((await revealed()) > 0) {
    out.push({ check: 'menu', message: `Escape does not close the menu opened by “${m.buttonName}”`, selector: m.button });
    await btn.click({ timeout: 5_000 }).catch(() => undefined);
    await page.waitForTimeout(300);
  } else if (!(await btn.evaluate((el) => el === document.activeElement).catch(() => false))) {
    out.push({ check: 'menu', message: `after Escape closes the menu, focus does not return to “${m.buttonName}”`, selector: m.button });
  }
  return out;
}

/** Platform overlays that are not the app (dev tools badges, error overlays): hidden for the screenshot. */
const NOT_THE_APP = 'nextjs-portal, [data-nextjs-toast], #__next-build-watcher, vite-error-overlay, astro-dev-toolbar { display: none !important; }';

/** The first screen against its reference (AI-2500). A difference is reported, never thrown. */
async function compareWithReference(page: Page, name: string, tolerance: number, testInfo: TestInfo): Promise<VisualChange | undefined> {
  await page.addStyleTag({ content: NOT_THE_APP }).catch(() => undefined);
  try {
    await expect(page).toHaveScreenshot(name, { maxDiffPixelRatio: tolerance, mask: [page.locator('[data-ui~="volatile"]')] });
    return undefined;
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    const m = /(\d[\d,]*) pixels \(ratio ([\d.]+)/.exec(msg);
    const change: VisualChange = {
      message: m ? `the first screen looks different from its reference (${m[1]} pixels, ${(Number(m[2]) * 100).toFixed(1)}%)` : 'the first screen looks different from its reference',
    };
    const base = name.replace(/\.png$/, '');
    const dir = join(RESULTS_DIR, 'visual');
    mkdirSync(dir, { recursive: true });
    for (const kind of ['expected', 'actual', 'diff'] as const) {
      const a = testInfo.attachments.find((x) => x.path && x.name === `${base}-${kind}.png`);
      if (!a?.path) continue;
      const to = join(dir, `${base}-${kind}.png`);
      try { copyFileSync(a.path, to); change[kind] = relative(UI_DIR, to); } catch { /* the file went away */ }
    }
    return change;
  }
}

async function accessibility(page: Page): Promise<Problem[]> {
  let AxeBuilder: typeof import('@axe-core/playwright').default;
  try {
    AxeBuilder = (await import('@axe-core/playwright')).default;
  } catch {
    return [];
  }
  // adapted: @axe-core/playwright types its own Page copy; same object at runtime.
  const res = await new AxeBuilder({ page: page as never }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  return res.violations
    .filter((v) => v.impact === 'serious' || v.impact === 'critical')
    .map((v) => {
      const targets = v.nodes.map((nd) => nd.target.join(' '));
      const more = targets.length > 3 ? ` and ${targets.length - 3} more` : '';
      return {
        check: 'a11y',
        message: `${v.help} (${v.id}, ${v.impact}): ${targets.slice(0, 3).join('; ')}${more}`,
        selector: typeof v.nodes[0]?.target[0] === 'string' ? (v.nodes[0].target[0] as string) : undefined,
      };
    });
}

for (const { page: entry, width, title } of plannedChecks(config)) {
  test(title, async ({ browser }, testInfo) => {
    const path = entry.path.replace(/\/+$/, '') || '/';
    const result: CheckResult = {
      title, path, name: entry.name || path, lang: entry.lang ?? null, width, signedIn: !!entry.signedIn, problems: [], stress: [],
    };
    if (entry.signedIn && !existsSync(AUTH_STATE)) {
      result.skipped = 'needs the signed-in account: set `signIn` in ui-check.config.json and UI_CHECK_USERNAME / UI_CHECK_PASSWORD';
      saveResult(result);
      test.skip(true, result.skipped);
    }
    const context = await browser.newContext({
      viewport: { width, height: config.height },
      ...(entry.signedIn ? { storageState: AUTH_STATE } : {}),
      ...(entry.lang ? { locale: entry.lang } : {}),
    });
    const page = await context.newPage();
    try {
      let status = 0;
      try {
        let res = await page.goto(base + entry.path, { waitUntil: 'domcontentloaded' });
        status = res?.status() ?? 0;
        // 502/503/504 is usually the preview restarting (a dev server reloading after the turn's edits), not the page
        // failing: one more try after a pause before it counts as a server error (review of #2843).
        if (status >= 502 && status <= 504) {
          await page.waitForTimeout(3000);
          res = await page.goto(base + entry.path, { waitUntil: 'domcontentloaded' });
          status = res?.status() ?? 0;
        }
      } catch (err) {
        result.problems.push({ check: 'load', message: `the page did not load: ${err instanceof Error ? err.message.split('\n')[0] : String(err)}` });
      }
      if (status >= 500) {
        // A server error is the page failing, not a page that isn't there: skipping it counted a site where every
        // page answered 500 as clean (and closed the GitHub issue as "Clean").
        result.problems.push({ check: 'load', message: `the page answered ${status} (a server error)` });
      } else if (status >= 400) {
        result.skipped = `the page answered ${status}`;
      } else if (!result.problems.length) {
        await settle(page);
        const landed = new URL(page.url()).pathname.replace(/\/+$/, '') || '/';
        if (landed !== path) {
          result.skipped = `redirected to ${landed}${entry.signedIn ? ' (the sign-in did not hold)' : ' (needs sign-in? mark it "signedIn": true)'}`;
        }
      }
      if (result.skipped) {
        saveResult(result);
        test.skip(true, result.skipped);
      }

      if (!result.problems.length && visualFor(config, entry, width)) {
        // Before the checks: they open the menu and outline elements.
        result.visual = await compareWithReference(page, shotName(path, entry.lang ?? null, width), config.visualTolerance, testInfo);
      }

      if (!result.problems.length) {
        const opts = { width, tapCheckBelow: config.tapCheckBelow, minTapTarget: config.minTapTarget, lang: entry.lang ?? null, rtl: rtlFor(entry.lang) };
        result.problems.push(...await page.evaluate(inspectLayout, { ...opts, headerOnly: false }));
        if (config.a11yWidths.includes(width)) result.problems.push(...await accessibility(page));
        result.problems.push(...await checkMenu(page));
        result.problems = result.problems.filter((p) => !isIgnored(config, path, p.check, p.message));

        if (result.problems.length) {
          const file = screenshotPath(result);
          await page.evaluate(markProblems, result.problems.map((p) => p.selector).filter((s): s is string => !!s));
          await page.waitForTimeout(150);
          await page.screenshot({ path: file });
          result.screenshot = relative(UI_DIR, file);
          await testInfo.attach('screenshot', { path: file, contentType: 'image/png' });
        }

        if (config.textStress > 0) {
          const before = new Set(result.problems.map((p) => `${p.check}|${p.selector ?? p.message}`));
          await page.evaluate(inflateText, config.textStress);
          await page.waitForTimeout(100);
          result.stress = (await page.evaluate(inspectLayout, { ...opts, headerOnly: true }))
            .filter((p) => !before.has(`${p.check}|${p.selector ?? p.message}`))
            .filter((p) => !isIgnored(config, path, p.check, p.message));
        }
      }
      saveResult(result);
    } finally {
      await context.close();
    }
    expect(result.problems.map((p) => p.message), `UI problems on ${path} at ${width} px`).toEqual([]);
  });
}
