import type { Lang } from '../i18n/types';

// Every real figure used by a Comparator or the cover number lives HERE, once (language-neutral numbers); texts read
// them through formatNumber. Sources and periods are in i18n (pages.home.*.source). Never type these numbers in a
// string again: a figure that appears twice will drift.

/** Ioana Bălan: PageSpeed Insights, mobile, 14.09 and 18.12.2026. LCP in seconds, score out of 100. */
export const speedFigure = {
  lcpBefore: 7.9,
  lcpAfter: 3.2,
  lcpScale: 8,
  scoreBefore: 61,
  scoreAfter: 90,
  scoreScale: 100,
} as const;

/** The anonymous Meta Ads pilot of a natural-stone firm, May 2026. NOT a before/after: two different costs of one campaign. */
export const pilotFigure = {
  costPerClick: 0.68,
  costPerVisit: 0.88,
  scale: 1,
} as const;

const LOCALES: Record<Lang, string> = { ro: 'ro-RO', en: 'en-GB', it: 'it-IT' };

/** 3.2 → "3,2" (ro), "3.2" (en). Always the digits given, never more (1 decimal → "7,9"; integers stay integers). */
export function formatNumber(value: number, lang: Lang = 'ro', decimals?: number): string {
  const d = decimals ?? (Number.isInteger(value) ? 0 : 1);
  return new Intl.NumberFormat(LOCALES[lang], { minimumFractionDigits: d, maximumFractionDigits: d }).format(value);
}

/** "{after}" and "{before}" style placeholders in a copy string. */
export function fill(text: string, values: Record<string, string>): string {
  return text.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}
