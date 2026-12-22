/**
 * UI check — configuration, results and the fix prompt (Biela, AI-2498). Managed by Biela: this file is rewritten when
 * Biela ships a newer version, unless it was edited here (then it is left alone). The project's own settings live in
 * ui-check.config.json, next to it.
 *
 * Environment:
 *   UI_CHECK_BASE_URL   where the app runs (else `baseURL` in the config, else http://localhost:5173)
 *   UI_CHECK_QUICK=1    the quick run: `quickWidths` only (and UI_CHECK_PAGES, when given)
 *   UI_CHECK_PAGES      comma-separated paths to check (the pages a change touched); all pages when empty
 *   UI_CHECK_WIDTHS     comma-separated widths, overriding the config's
 *   UI_CHECK_USERNAME / UI_CHECK_PASSWORD   (or the env names in `signIn`) — the account for signed-in pages
 *   UI_CHECK_VISUAL=0   no visual comparison (the CI workflow: its Playwright image renders fonts differently)
 *   UI_CHECK_UPDATE=1   accept the new look: replace the references that differ ("Accept new look")
 *   UI_CHECK_HOST_MAP   `preview.example.com=host.docker.internal`: open the app under that hostname while connecting
 *                       to the other one. A dev server that only runs its scripts for its own preview hostname (Next.js
 *                       `allowedDevOrigins`) then works from a container that reaches it by another address.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const UI_DIR = dirname(fileURLToPath(import.meta.url));
/** UI_CHECK_RESULTS: another folder for a run that must not replace the last results ("Accept new look"). */
export const RESULTS_DIR = process.env.UI_CHECK_RESULTS ? join(UI_DIR, process.env.UI_CHECK_RESULTS.replace(/[^a-zA-Z0-9._-]/g, '')) : join(UI_DIR, '.results');
export const PROBLEMS_DIR = join(RESULTS_DIR, 'problems');
export const AUTH_STATE = join(RESULTS_DIR, 'auth-state.json');

export interface UiCheckPage {
  path: string;
  name?: string;
  /** The page's language (`<html lang>` must start with it); unset = only "has a language". */
  lang?: string;
  /** Needs the signed-in account (`signIn`). */
  signedIn?: boolean;
  /** Widths for this page only. */
  widths?: number[];
}

export interface UiCheckConfig {
  version: 1;
  baseURL?: string;
  widths: number[];
  quickWidths: number[];
  /** Widths the accessibility scan (axe) runs at. */
  a11yWidths: number[];
  signedInWidths: number[];
  height: number;
  minTapTarget: number;
  /** Below this width buttons and links are checked for size. */
  tapCheckBelow: number;
  /** How much longer the longer-text pass makes every text (0.35 = 35%); 0 turns it off. */
  textStress: number;
  pages: UiCheckPage[];
  signIn?: {
    path: string;
    username: string;
    password: string;
    submit: string;
    usernameEnv?: string;
    passwordEnv?: string;
  } | null;
  /**
   * Visual references (AI-2500): the first screen of each public page at these widths is compared with its reference
   * in __screenshots__/. `visual: false` turns it off; `visualTolerance` is the share of pixels that may differ.
   */
  visual: boolean;
  visualWidths: number[];
  visualTolerance: number;
  /** Problems to stop reporting: `{ "check": "tap-target", "path": "/", "contains": "Cookie" }` (every field optional). */
  ignore?: Array<{ check?: string; path?: string; contains?: string }>;
}

export const DEFAULTS: Omit<UiCheckConfig, 'pages'> = {
  version: 1,
  widths: [320, 375, 768, 1024, 1280, 1440, 1920, 2560],
  quickWidths: [375, 1440, 1920],
  a11yWidths: [375, 1440],
  signedInWidths: [375, 768, 1440, 1920],
  height: 900,
  minTapTarget: 44,
  tapCheckBelow: 768,
  textStress: 0.35,
  visual: true,
  visualWidths: [375, 1440, 1920],
  visualTolerance: 0.002,
  signIn: null,
  ignore: [],
};

export function loadConfig(): UiCheckConfig {
  const file = join(UI_DIR, 'ui-check.config.json');
  const raw = existsSync(file) ? (JSON.parse(readFileSync(file, 'utf8')) as Partial<UiCheckConfig>) : {};
  return { ...DEFAULTS, ...raw, pages: Array.isArray(raw.pages) ? raw.pages : [{ path: '/' }] } as UiCheckConfig;
}

/**
 * Where Biela last saw the preview (`.biela/ui-check-target.json`, written by the platform when the preview comes
 * up; never committed): lets `npm run test:ui:quick` run inside Biela's containers with no variables set.
 */
function biela(): { baseURL?: string; hostMap?: string } {
  try {
    return JSON.parse(readFileSync(join(UI_DIR, '..', '..', '.biela', 'ui-check-target.json'), 'utf8')) as { baseURL?: string; hostMap?: string };
  } catch {
    return {};
  }
}

export function baseURL(config: UiCheckConfig): string {
  return (process.env.UI_CHECK_BASE_URL || config.baseURL || biela().baseURL || 'http://localhost:5173').replace(/\/+$/, '');
}

const list = (v: string | undefined) => (v ?? '').split(',').map((s) => s.trim()).filter(Boolean);
export const isQuick = () => process.env.UI_CHECK_QUICK === '1' || process.env.UI_CHECK_QUICK === 'true';

export function signInCredentials(config: UiCheckConfig): { username: string; password: string } | null {
  if (!config.signIn) return null;
  const username = process.env[config.signIn.usernameEnv || 'UI_CHECK_USERNAME'];
  const password = process.env[config.signIn.passwordEnv || 'UI_CHECK_PASSWORD'];
  return username && password ? { username, password } : null;
}

/** Languages written right to left: their pages must be laid out right to left (dir="rtl"). */
export const RTL_LANGS = new Set(['ar', 'he', 'fa', 'ur', 'ps', 'yi', 'dv', 'ug', 'sd', 'ckb']);

/** true / false for a page whose language is known (its direction), null otherwise. */
export function rtlFor(lang: string | null | undefined): boolean | null {
  if (!lang) return null;
  return RTL_LANGS.has(lang.toLowerCase().split('-')[0]);
}

export interface PlannedCheck { page: UiCheckPage; width: number; title: string }

/** Every page × width this run checks, with its test title ("Home · ro · 375"). */
export function plannedChecks(config: UiCheckConfig): PlannedCheck[] {
  const only = new Set(list(process.env.UI_CHECK_PAGES).map((p) => p.replace(/\/+$/, '') || '/'));
  const forced = list(process.env.UI_CHECK_WIDTHS).map(Number).filter((n) => n >= 200 && n <= 4000);
  const out: PlannedCheck[] = [];
  for (const page of config.pages) {
    const norm = page.path.replace(/\/+$/, '') || '/';
    if (only.size && !only.has(norm)) continue;
    const widths = forced.length ? forced
      : isQuick() ? config.quickWidths
      : page.widths?.length ? page.widths
      : page.signedIn ? config.signedInWidths : config.widths;
    for (const width of widths) {
      const name = page.name || norm;
      out.push({ page, width, title: `${name} · ${page.lang ?? '-'} · ${width}${page.signedIn ? ' · signed in' : ''} (${norm})` });
    }
  }
  return out;
}

export function isIgnored(config: UiCheckConfig, path: string, check: string, message: string): boolean {
  return (config.ignore ?? []).some((r) =>
    (!r.check || r.check === check) && (!r.path || r.path === path) && (!r.contains || message.includes(r.contains)));
}

// ── Results ───────────────────────────────────────────────────────────────────

export interface Problem { check: string; message: string; selector?: string }
/** Whether this page × width is compared with its reference: public pages, at the visual widths. */
export function visualFor(config: UiCheckConfig, page: UiCheckPage, width: number): boolean {
  return process.env.UI_CHECK_VISUAL !== '0' && config.visual !== false && !page.signedIn && config.visualWidths.includes(width);
}

/**
 * The reference's file name: `ro-metodologie--ro--375.png` (stable, readable, one per page × language × width). `/` is
 * `_root--…`: no other path gives an underscore, so it is never another page's (it used to be `home`, as `/home` is).
 */
export function shotName(path: string, lang: string | null, width: number): string {
  return `${referenceSlug(path)}--${lang ?? 'x'}--${width}.png`;
}

/**
 * The page's part of a reference's name. Only Latin letters and digits survive in a file name, so a path in another
 * script (`/ar/الأسعار`, `/zh/价格`) also gets a short fingerprint of the whole path — otherwise every Arabic page
 * would be `ar-` and share one reference. Must equal apps/api/src/ui-checks/run.ts referencePrefix (a test checks it).
 */
export function referenceSlug(path: string): string {
  const p = path.replace(/^\/+|\/+$/g, '');
  const ascii = p.replace(/[^a-zA-Z0-9]+/g, '-') || '_root';
  if (!/[^\x00-\x7F]/.test(p)) return ascii;
  let h = 0x811c9dc5;
  for (const ch of p) { h ^= ch.codePointAt(0)!; h = Math.imul(h, 0x01000193) >>> 0; }
  // `_h` + fingerprint after the Latin part, trimmed of its dashes: `/ar/الأسعار` → `ar_h…`, which no Latin path's prefix
  // (`ar--`, for `/ar`) can start (review of #2841: Accept new look on /ar also took every /ar/<Arabic> reference).
  return `${ascii.replace(/^-+|-+$/g, '') || 'p'}_h${h.toString(16).padStart(8, '0')}`;
}

export interface VisualChange {
  message: string;
  /** Relative to tests/ui: the reference, this run's screenshot, and their difference. */
  expected?: string;
  actual?: string;
  diff?: string;
}

export interface CheckResult {
  title: string;
  path: string;
  name: string;
  lang: string | null;
  width: number;
  signedIn: boolean;
  /** What a person would see as broken. */
  problems: Problem[];
  /** What would break with longer text (the longer-text pass); never counts as a failure. */
  stress: Problem[];
  /** The first screen looks different from its reference (AI-2500); never counts as a failure. */
  visual?: VisualChange;
  /** Why the page was not checked (redirected, not found, no account). */
  skipped?: string;
  screenshot?: string;
}

export function resetResults(): void {
  rmSync(RESULTS_DIR, { recursive: true, force: true });
  mkdirSync(PROBLEMS_DIR, { recursive: true });
}

export function saveResult(r: CheckResult): void {
  mkdirSync(PROBLEMS_DIR, { recursive: true });
  const slug = `${r.path}-${r.lang ?? 'x'}-${r.width}${r.signedIn ? '-in' : ''}`.replace(/[^a-zA-Z0-9-]+/g, '_').slice(0, 120);
  writeFileSync(join(PROBLEMS_DIR, `${slug}.json`), JSON.stringify(r, null, 2));
}

export function screenshotPath(r: Pick<CheckResult, 'path' | 'lang' | 'width' | 'signedIn'>): string {
  const slug = `${r.path}-${r.lang ?? 'x'}-${r.width}${r.signedIn ? '-in' : ''}`.replace(/[^a-zA-Z0-9-]+/g, '_').slice(0, 120);
  return join(RESULTS_DIR, 'screenshots', `${slug}.png`);
}

export interface Summary {
  version: 1;
  finishedAt: string;
  baseURL: string;
  quick: boolean;
  checked: number;
  withProblems: number;
  problems: number;
  stressProblems: number;
  /** Page × widths that look different from their reference (AI-2500). */
  visualChanges: number;
  skipped: number;
  results: CheckResult[];
  fixPrompt: string | null;
}

const CHECK_LABEL: Record<string, string> = {
  overflow: 'wider than the screen',
  'header-overflow': 'header item sticks out',
  'header-overlap': 'header items overlap',
  'one-line': 'should stay on one line',
  clipped: 'text cut off',
  truncated: 'label cut short',
  'tap-target': 'too small to tap',
  lang: 'page language',
  direction: 'text direction',
  a11y: 'accessibility',
  menu: 'menu',
  load: 'page did not load',
};

/** Merges every check's result into summary.json and summary.md, with the fix prompt. */
export function writeSummary(config: UiCheckConfig): Summary {
  const results: CheckResult[] = existsSync(PROBLEMS_DIR)
    ? readdirSync(PROBLEMS_DIR).filter((f) => f.endsWith('.json')).map((f) => JSON.parse(readFileSync(join(PROBLEMS_DIR, f), 'utf8')) as CheckResult)
    : [];
  results.sort((a, b) => a.path.localeCompare(b.path) || (a.lang ?? '').localeCompare(b.lang ?? '') || a.width - b.width);
  const failing = results.filter((r) => r.problems.length);
  const stress = results.filter((r) => r.stress.length);
  const summary: Summary = {
    version: 1,
    finishedAt: new Date().toISOString(),
    baseURL: baseURL(config),
    quick: isQuick(),
    checked: results.filter((r) => !r.skipped).length,
    withProblems: failing.length,
    problems: failing.reduce((n, r) => n + r.problems.length, 0),
    stressProblems: stress.reduce((n, r) => n + r.stress.length, 0),
    visualChanges: results.filter((r) => r.visual).length,
    skipped: results.filter((r) => r.skipped).length,
    results,
    fixPrompt: failing.length ? fixPrompt(failing) : null,
  };
  writeFileSync(join(RESULTS_DIR, 'summary.json'), JSON.stringify(summary, null, 2));
  writeFileSync(join(RESULTS_DIR, 'summary.md'), summaryMarkdown(summary));
  return summary;
}

const where = (r: CheckResult) => `${r.name} (${r.path})${r.lang ? ` in ${r.lang}` : ''}${r.signedIn ? ', signed in' : ''}`;

/** A ready-to-paste instruction naming exactly what failed, grouped by page. */
export function fixPrompt(failing: CheckResult[]): string {
  const byPage = new Map<string, CheckResult[]>();
  for (const r of failing) {
    const k = where(r);
    byPage.set(k, [...(byPage.get(k) ?? []), r]);
  }
  const lines = ['Fix these UI problems found by the UI check (tests/ui). Change only what is needed for them:'];
  for (const [page, rs] of byPage) {
    lines.push('', `${page}:`);
    // The same problem at several widths is one line with the widths listed.
    const seen = new Map<string, number[]>();
    for (const r of rs) for (const p of r.problems) seen.set(p.message, [...(seen.get(p.message) ?? []), r.width]);
    for (const [msg, widths] of seen) lines.push(`- at ${[...new Set(widths)].sort((a, b) => a - b).join(', ')} px: ${msg}`);
  }
  lines.push('', 'Then run `npm run test:ui:quick` and confirm these pages are clean. Tell me anything you chose not to fix.');
  return lines.join('\n');
}

function summaryMarkdown(s: Summary): string {
  const out = [`# UI check — ${s.withProblems ? `${s.problems} problem${s.problems === 1 ? '' : 's'}` : 'clean'}`, ''];
  out.push(`${s.checked} page × width checks${s.quick ? ' (quick run)' : ''} against ${s.baseURL}, ${s.finishedAt}.`);
  if (s.skipped) out.push(`${s.skipped} skipped.`);
  if (s.withProblems) {
    out.push('', '## Problems', '', '| Page | Language | Width | What | Problem |', '| --- | --- | --- | --- | --- |');
    for (const r of s.results) for (const p of r.problems) {
      out.push(`| ${r.name} \`${r.path}\` | ${r.lang ?? '–'} | ${r.width} | ${CHECK_LABEL[p.check] ?? p.check} | ${p.message.replace(/\|/g, '\\|')} |`);
    }
  }
  if (s.stressProblems) {
    out.push('', '## Would break with longer text', '', 'Every text made longer; not a problem today, but the next longer label or translation will hit it.', '');
    for (const r of s.results) for (const p of r.stress) out.push(`- ${where(r)} at ${r.width} px: ${p.message}`);
  }
  const changed = s.results.filter((r) => r.visual);
  if (changed.length) {
    out.push('', '## Looks different from its reference', '', 'The first screen compared with tests/ui/__screenshots__. Intended? Accept the new look; otherwise it is a change nobody meant.', '');
    for (const r of changed) {
      const files = [r.visual!.diff && `difference: ${r.visual!.diff}`, r.visual!.actual && `now: ${r.visual!.actual}`].filter(Boolean).join(', ');
      out.push(`- ${where(r)} at ${r.width} px: ${r.visual!.message}${files ? ` (${files})` : ''}`);
    }
  }
  const skipped = s.results.filter((r) => r.skipped);
  if (skipped.length) {
    out.push('', '## Not checked', '');
    for (const r of skipped) out.push(`- ${where(r)} at ${r.width} px: ${r.skipped}`);
  }
  if (s.fixPrompt) out.push('', '## Fix prompt', '', '```text', s.fixPrompt, '```');
  return `${out.join('\n')}\n`;
}

/** UI_CHECK_HOST_MAP as pairs: hostname the page uses → where it really connects. */
export function hostMap(): Array<{ from: string; to: string }> {
  const raw = process.env.UI_CHECK_HOST_MAP ?? (process.env.UI_CHECK_BASE_URL ? '' : biela().hostMap);
  return list(raw)
    .map((pair) => pair.split('='))
    .filter((p): p is [string, string] => p.length === 2 && /^[a-z0-9.-]+$/i.test(p[0]) && /^[a-z0-9.-]+$/i.test(p[1]))
    .map(([from, to]) => ({ from: from.toLowerCase(), to }));
}

/** Chromium's flag for the host map (none when there is no map). */
export function hostMapArgs(): string[] {
  const map = hostMap();
  return map.length ? [`--host-resolver-rules=${map.map((m) => `MAP ${m.from} ${m.to}`).join(', ')}`] : [];
}

/** A URL with a mapped hostname rewritten to where it really connects, for Node's fetch (which has no host map). */
export function connectURL(url: string): string {
  const u = new URL(url);
  const m = hostMap().find((x) => x.from === u.hostname.toLowerCase());
  if (m) u.hostname = m.to;
  return u.toString();
}
