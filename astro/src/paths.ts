// Single source for every route path in the site (Romanian, the default locale, unprefixed).
// Canonical form is directory-style with a trailing slash (astro.config: trailingSlash 'always').
// Slugs follow docs/url-map.csv: the live, indexed URLs are kept even where the Ribalta preview used other names.
import type { Lang } from './i18n/types';

export const paths = {
  home: '/',
  services: '/servicii/',
  serviceMetaAds: '/servicii/meta-ads/',
  serviceGoogleAds: '/servicii/google-ads/',
  serviceSocialMedia: '/servicii/social-media/',
  serviceContent: '/servicii/content-production/',
  serviceWeb: '/servicii/web-development/',
  serviceStrategy: '/servicii/strategie-audit/',
  pricing: '/preturi/',
  portfolio: '/portofoliu/',
  blog: '/blog/',
  about: '/despre/',
  process: '/procesul/',
  contact: '/contact/',
  thanks: '/multumim/',
} as const;

import { articlePath } from './utils/article-routes.mjs';

/** Legal pages have their own slug in each language (see utils/legal-routes.mjs, which the sitemap also reads). */
export { LEGAL_PATHS } from './utils/legal-routes.mjs';

/** Where the "Programează un apel" buttons go. */
// TODO: Cal.com — replace with the booking link once it exists.
export const bookingHref = '/contact/#programare';

/** URL segment of each case study (docs/url-map.csv: the live slugs stay). */
export const caseSlugs = {
  blazConcept: 'blaz-concept',
  soulReset: 'soul-reset',
  kokoro: 'academia-kokoro-rebrand',
  ioanaBalan: 'ioana-balan-seo-local',
  bygTractari: 'byg-tractari-sibiu',
} as const;

/** Link to one case-study page, e.g. casePath('byg-tractari-sibiu') → "/portofoliu/byg-tractari-sibiu/". */
export function casePath(slug: string): string {
  return `${paths.portfolio}${slug}/`;
}

/** URL segment of every article that has a page (data/posts.ts). Older articles keep their live slugs. */
export const postSlugs = {
  metaAdsBudget: 'buget-facebook-ads-2026',
  ioanaSpeed: 'de-la-7-9-la-3-2-secunde-site-solista',
  pilotMeta: '855-vizite-din-750-lei-pilot-meta-ads',
  stoneCalculator: 'calculator-pret-piatra-naturala',
  duplicateProfiles: 'doua-profiluri-google-aceeasi-afacere',
  pageSpeed100: 'scor-100-pagespeed-site-de-servicii',
  website: 'site-de-prezentare-vs-landing-page',
  content: 'promovare-online-cluburi-sportive',
  localPages: 'pagini-de-zona-seo-local',
  adsReport: 'raport-ads-ce-sa-ceri-agentiei',
  chooseAgency: 'cum-alegi-agentie-marketing',
  adsNoClients: 'de-ce-reclamele-nu-aduc-clienti',
  googleOrMeta: 'facebook-ads-sau-google-ads',
  roas: 'cum-calculezi-roas',
} as const;

/** Link to one article page, e.g. blogPostPath('cum-calculezi-roas') → "/blog/cum-calculezi-roas/". */
export function blogPostPath(slug: string): string {
  return `${paths.blog}${slug}/`;
}

/** The same path in another language: RO unprefixed, EN/IT under /en/ and /it/. Only for same-slug pages. */
export function localize(lang: Lang, path: string): string {
  if (lang === 'ro') return path;
  return path === '/' ? `/${lang}/` : `/${lang}${path}`;
}

/** The thank-you page after the contact form, per language (each has its own slug). */
export const thanksPath: Record<Lang, string> = { ro: '/multumim/', en: '/en/thank-you/', it: '/it/grazie/' };

type ArticleId = 'ioanaSpeed' | 'pilotMeta' | 'stoneCalculator' | 'duplicateProfiles' | 'pageSpeed100' | 'metaAdsBudget';
// The live site's own translations of the Facebook Ads budget article (Markdown, `translationKey` cluster).
const MD_TWINS: Partial<Record<ArticleId, Partial<Record<Lang, string>>>> = {
  metaAdsBudget: { en: '/en/blog/facebook-ads-budget-2026/', it: '/it/blog/budget-facebook-ads-2026/' },
};
/** Link to a Ribalta article in a language (utils/article-routes.mjs); falls back to the blog index if it has no version there. */
export function postHref(lang: Lang, id: ArticleId): string {
  return articlePath(id, lang) ?? MD_TWINS[id]?.[lang] ?? localize(lang, paths.blog);
}
