# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui-check.spec.mts >> /en/blog/from-7-9-to-3-2-seconds-singer-website/ · en · 375 (/en/blog/from-7-9-to-3-2-seconds-singer-website)
- Location: tests/ui/ui-check.spec.mts:145:3

# Error details

```
Error: UI problems on /en/blog/from-7-9-to-3-2-seconds-singer-website at 375 px

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "the text “After optimisation (14.09.2026)” is cut off (it runs past the edge of the box around it)",
+ ]
```

# Test source

```ts
  128 |     return [];
  129 |   }
  130 |   const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  131 |   return res.violations
  132 |     .filter((v) => v.impact === 'serious' || v.impact === 'critical')
  133 |     .map((v) => {
  134 |       const targets = v.nodes.map((nd) => nd.target.join(' '));
  135 |       const more = targets.length > 3 ? ` and ${targets.length - 3} more` : '';
  136 |       return {
  137 |         check: 'a11y',
  138 |         message: `${v.help} (${v.id}, ${v.impact}): ${targets.slice(0, 3).join('; ')}${more}`,
  139 |         selector: typeof v.nodes[0]?.target[0] === 'string' ? (v.nodes[0].target[0] as string) : undefined,
  140 |       };
  141 |     });
  142 | }
  143 | 
  144 | for (const { page: entry, width, title } of plannedChecks(config)) {
  145 |   test(title, async ({ browser }, testInfo) => {
  146 |     const path = entry.path.replace(/\/+$/, '') || '/';
  147 |     const result: CheckResult = {
  148 |       title, path, name: entry.name || path, lang: entry.lang ?? null, width, signedIn: !!entry.signedIn, problems: [], stress: [],
  149 |     };
  150 |     if (entry.signedIn && !existsSync(AUTH_STATE)) {
  151 |       result.skipped = 'needs the signed-in account: set `signIn` in ui-check.config.json and UI_CHECK_USERNAME / UI_CHECK_PASSWORD';
  152 |       saveResult(result);
  153 |       test.skip(true, result.skipped);
  154 |     }
  155 |     const context = await browser.newContext({
  156 |       viewport: { width, height: config.height },
  157 |       ...(entry.signedIn ? { storageState: AUTH_STATE } : {}),
  158 |       ...(entry.lang ? { locale: entry.lang } : {}),
  159 |     });
  160 |     const page = await context.newPage();
  161 |     try {
  162 |       let status = 0;
  163 |       try {
  164 |         let res = await page.goto(base + entry.path, { waitUntil: 'domcontentloaded' });
  165 |         status = res?.status() ?? 0;
  166 |         // 502/503/504 is usually the preview restarting (a dev server reloading after the turn's edits), not the page
  167 |         // failing: one more try after a pause before it counts as a server error (review of #2843).
  168 |         if (status >= 502 && status <= 504) {
  169 |           await page.waitForTimeout(3000);
  170 |           res = await page.goto(base + entry.path, { waitUntil: 'domcontentloaded' });
  171 |           status = res?.status() ?? 0;
  172 |         }
  173 |       } catch (err) {
  174 |         result.problems.push({ check: 'load', message: `the page did not load: ${err instanceof Error ? err.message.split('\n')[0] : String(err)}` });
  175 |       }
  176 |       if (status >= 500) {
  177 |         // A server error is the page failing, not a page that isn't there: skipping it counted a site where every
  178 |         // page answered 500 as clean (and closed the GitHub issue as "Clean").
  179 |         result.problems.push({ check: 'load', message: `the page answered ${status} (a server error)` });
  180 |       } else if (status >= 400) {
  181 |         result.skipped = `the page answered ${status}`;
  182 |       } else if (!result.problems.length) {
  183 |         await settle(page);
  184 |         const landed = new URL(page.url()).pathname.replace(/\/+$/, '') || '/';
  185 |         if (landed !== path) {
  186 |           result.skipped = `redirected to ${landed}${entry.signedIn ? ' (the sign-in did not hold)' : ' (needs sign-in? mark it "signedIn": true)'}`;
  187 |         }
  188 |       }
  189 |       if (result.skipped) {
  190 |         saveResult(result);
  191 |         test.skip(true, result.skipped);
  192 |       }
  193 | 
  194 |       if (!result.problems.length && visualFor(config, entry, width)) {
  195 |         // Before the checks: they open the menu and outline elements.
  196 |         result.visual = await compareWithReference(page, shotName(path, entry.lang ?? null, width), config.visualTolerance, testInfo);
  197 |       }
  198 | 
  199 |       if (!result.problems.length) {
  200 |         const opts = { width, tapCheckBelow: config.tapCheckBelow, minTapTarget: config.minTapTarget, lang: entry.lang ?? null, rtl: rtlFor(entry.lang) };
  201 |         result.problems.push(...await page.evaluate(inspectLayout, { ...opts, headerOnly: false }));
  202 |         if (config.a11yWidths.includes(width)) result.problems.push(...await accessibility(page));
  203 |         result.problems.push(...await checkMenu(page));
  204 |         result.problems = result.problems.filter((p) => !isIgnored(config, path, p.check, p.message));
  205 | 
  206 |         if (result.problems.length) {
  207 |           const file = screenshotPath(result);
  208 |           await page.evaluate(markProblems, result.problems.map((p) => p.selector).filter((s): s is string => !!s));
  209 |           await page.waitForTimeout(150);
  210 |           await page.screenshot({ path: file });
  211 |           result.screenshot = relative(UI_DIR, file);
  212 |           await testInfo.attach('screenshot', { path: file, contentType: 'image/png' });
  213 |         }
  214 | 
  215 |         if (config.textStress > 0) {
  216 |           const before = new Set(result.problems.map((p) => `${p.check}|${p.selector ?? p.message}`));
  217 |           await page.evaluate(inflateText, config.textStress);
  218 |           await page.waitForTimeout(100);
  219 |           result.stress = (await page.evaluate(inspectLayout, { ...opts, headerOnly: true }))
  220 |             .filter((p) => !before.has(`${p.check}|${p.selector ?? p.message}`))
  221 |             .filter((p) => !isIgnored(config, path, p.check, p.message));
  222 |         }
  223 |       }
  224 |       saveResult(result);
  225 |     } finally {
  226 |       await context.close();
  227 |     }
> 228 |     expect(result.problems.map((p) => p.message), `UI problems on ${path} at ${width} px`).toEqual([]);
      |                                                                                            ^ Error: UI problems on /en/blog/from-7-9-to-3-2-seconds-singer-website at 375 px
  229 |   });
  230 | }
  231 | 
```