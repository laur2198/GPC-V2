import { blogPostPath, casePath, caseSlugs, postSlugs } from '../paths';
import { isShown, type PublishStatus } from './publishing';
import type { Lang } from '../i18n/types';

// Lemet Stone is not a case study: the firm gave no consent to be named, so its pilot and its calculator are told
// anonymously, as two articles (data/posts.ts). No name, logo or screenshot of it anywhere on the site.
export type CaseId = 'blazConcept' | 'soulReset' | 'kokoro' | 'ioanaBalan' | 'bygTractari';
export type CaseCategory = 'site' | 'social' | 'ads';

export interface CaseStudy {
  id: CaseId;
  /** URL segment of the case page (/portofoliu/<slug>); also the name of the real logo file, public/clients/<slug>.svg. */
  slug: string;
  /** Case-study page: always casePath(slug). */
  to: string;
  /** 'ciorna' = waits for the client's written agreement: visible only while SHOW_DRAFTS is on (data/publishing.ts). */
  status: PublishStatus;
  /**
   * Live case kept at its indexed URL with the live site's text (content collection `caseStudies`, entry `entry`), cleaned
   * of every figure without a source (docs/url-map.csv decision). While set, the page, the tile and "next report" read
   * the legacy text (i18n/ro/legacyCases.ts) and the Ribalta story stays unpublished. Remove it when the Ribalta story
   * is complete and approved.
   */
  legacy?: { entry: string; categories: CaseCategory[] };
  /**
   * 'story' = the long page written from the client's document (sections, tables, funnel); text in
   * pages.caseStudy.stories[id]. 'classic' = the short template (challenge, work, results, gallery, quote).
   */
  layout: 'story' | 'classic';
  categories: CaseCategory[];
  /** A published article about this client: where the clients strip links while the case page is hidden. */
  articlePath?: string;
  /**
   * The client's real logo file in public/clients/<slug>.(svg|png), e.g. logo: '/clients/kokoro.png'. Without it the
   * clients strip shows a typographic placeholder (ClientLogo). Kokoro has its own (taken from the studio's own case
   * page); the others use the wordmark.
   */
  logo?: string;
}

// Text (client, sector, result, metrics, alt) lives in i18n: content.cases[id]; the page copy in
// pages.caseStudy.stories[id] (story layout) or pages.caseStudy.cases[id] (classic). The order here is the order of the
// portfolio and of the "next project" cycle (the last one leads back to the first).
const allCases: CaseStudy[] = [
  {
    id: 'blazConcept',
    slug: caseSlugs.blazConcept,
    to: casePath(caseSlugs.blazConcept),
    status: 'ciorna',
    layout: 'story',
    categories: ['site', 'social', 'ads'],
  },
  {
    id: 'soulReset',
    slug: caseSlugs.soulReset,
    to: casePath(caseSlugs.soulReset),
    status: 'ciorna',
    layout: 'story',
    categories: ['site', 'social', 'ads'],
  },
  {
    id: 'kokoro',
    slug: caseSlugs.kokoro,
    to: casePath(caseSlugs.kokoro),
    status: 'publicat',
    legacy: { entry: 'academia-kokoro-rebrand', categories: ['site', 'social'] },
    layout: 'story',
    categories: ['site', 'social', 'ads'],
    logo: '/clients/kokoro.png',
  },
  {
    id: 'ioanaBalan',
    slug: caseSlugs.ioanaBalan,
    to: casePath(caseSlugs.ioanaBalan),
    status: 'publicat',
    legacy: { entry: 'ioana-balan-seo-local', categories: ['site'] },
    layout: 'story',
    categories: ['site'],
    articlePath: blogPostPath(postSlugs.ioanaSpeed),
  },
  {
    id: 'bygTractari',
    slug: caseSlugs.bygTractari,
    to: casePath(caseSlugs.bygTractari),
    status: 'publicat',
    layout: 'classic',
    categories: ['site'],
  },
];

/** Every case that may be shown now: the published ones, plus the drafts while SHOW_DRAFTS is on. */
export const cases: CaseStudy[] = allCases.filter((c) => isShown(c.status));

/** Every case, hidden drafts included (for code that only needs the data of a case it already knows). */
export const everyCase: readonly CaseStudy[] = allCases;

export function getCase(id: CaseId): CaseStudy {
  const found = allCases.find((c) => c.id === id);
  if (!found) throw new Error(`Unknown case study: ${id}`);
  return found;
}

/** The case behind a /portofoliu/<slug> URL, or undefined for an unknown or hidden slug (the page then shows the 404). */
export function findCaseBySlug(slug: string | undefined): CaseStudy | undefined {
  return cases.find((c) => c.slug === slug);
}

/** The case after this one among the visible ones; after the last comes the first. Undefined when it is the only one. */
export function nextCase(id: CaseId, lang: Lang = 'ro'): CaseStudy | undefined {
  const list = casesIn(lang);
  if (list.length < 2) return undefined;
  const index = list.findIndex((c) => c.id === id);
  return list[(index + 1) % list.length];
}

/** The cases shown in a language: drafts exist in Romanian only (never in EN/IT, whatever SHOW_DRAFTS says). */
export function casesIn(lang: Lang): CaseStudy[] {
  return lang === 'ro' ? cases : cases.filter((c) => c.status === 'publicat');
}

/** Portfolio filter value: every case, or the cases that include one kind of work. */
export type CaseFilter = 'all' | CaseCategory;
export const caseFilters: CaseFilter[] = ['all', 'site', 'social', 'ads'];

export function isCaseFilter(value: string | null): value is CaseFilter {
  return value !== null && (caseFilters as string[]).includes(value);
}

export function casesFor(filter: CaseFilter): CaseStudy[] {
  return filter === 'all' ? cases : cases.filter((c) => c.categories.includes(filter));
}
