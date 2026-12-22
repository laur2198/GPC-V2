import { blogPostPath, paths, postSlugs } from '../paths';
import type { CaseId } from './cases';
import { isShown, type PublishStatus } from './publishing';
import type { WorkShotId } from './work';

export type PostId =
  | 'metaAdsBudget'
  | 'ioanaSpeed'
  | 'pilotMeta'
  | 'stoneCalculator'
  | 'duplicateProfiles'
  | 'pageSpeed100'
  | 'website'
  | 'content';

/** Blog categories (the old blog's four). Labels live in i18n: pages.blog.categories[id]. */
export type BlogCategory = 'caseStudy' | 'performance' | 'strategy' | 'webUx';
export const blogCategories: BlogCategory[] = ['caseStudy', 'performance', 'strategy', 'webUx'];
/** URL value of each category filter (?categorie=…). */
export const blogCategorySlug: Record<BlogCategory, string> = {
  caseStudy: 'studii-de-caz',
  performance: 'performance-marketing',
  strategy: 'strategie',
  webUx: 'web-ux',
};

export interface Post {
  id: PostId;
  /** URL segment of the article page (paths.ts → postSlugs). Posts without one have no page yet. */
  slug?: string;
  /** Article page, or the blog index while the article has no page of its own. */
  to: string;
  /** 'ciorna' = visible only while SHOW_DRAFTS is on (data/publishing.ts), with a "Ciornă" badge. */
  status: PublishStatus;
  featured?: boolean;
  category: BlogCategory;
  /** Publication date, ISO (YYYY-MM-DD). */
  date: string;
  /** A REAL screenshot of the client's published work (data/work.ts) shown with the article card, if there is one. */
  shot?: WorkShotId;
}

// Blog entries with their own page, newest first (equal dates keep this order), then two older ones that only exist as
// teasers. Titles, excerpts and categories are real: the article pages are written from the studio's own documents,
// the older teasers are real articles of the client's current blog (greenpheonixconcept.com/blog). Never add
// invented articles or dates. Text (title, category, excerpt) lives in i18n: content.posts[id]; the article
// body in pages.articles[id] (metaAdsBudget: pages.blogPost).
export const posts: Post[] = [
  { id: 'ioanaSpeed', slug: postSlugs.ioanaSpeed, to: blogPostPath(postSlugs.ioanaSpeed), status: 'publicat', category: 'caseStudy', date: '2026-12-18', shot: 'ioanaDesktop' },
  { id: 'pilotMeta', slug: postSlugs.pilotMeta, to: blogPostPath(postSlugs.pilotMeta), status: 'publicat', category: 'performance', date: '2026-12-18' },
  { id: 'stoneCalculator', slug: postSlugs.stoneCalculator, to: blogPostPath(postSlugs.stoneCalculator), status: 'publicat', category: 'webUx', date: '2026-12-18' },
  { id: 'duplicateProfiles', slug: postSlugs.duplicateProfiles, to: blogPostPath(postSlugs.duplicateProfiles), status: 'publicat', category: 'strategy', date: '2026-12-18' },
  { id: 'pageSpeed100', slug: postSlugs.pageSpeed100, to: blogPostPath(postSlugs.pageSpeed100), status: 'ciorna', category: 'webUx', date: '2026-12-18' },
  { id: 'metaAdsBudget', slug: postSlugs.metaAdsBudget, to: blogPostPath(postSlugs.metaAdsBudget), status: 'publicat', featured: true, category: 'performance', date: '2026-02-08' },
  { id: 'website', to: blogPostPath(postSlugs.website), status: 'publicat', category: 'webUx', date: '2026-06-17' },
  { id: 'content', to: blogPostPath(postSlugs.content), status: 'publicat', category: 'performance', date: '2026-06-17' },
];

/** The posts that may be shown now (published, plus drafts while SHOW_DRAFTS is on). */
export const visiblePosts: Post[] = posts.filter((p) => isShown(p.status));

/** Visible posts that have an article page, in order: the homepage shows the first three. */
export const articles: Post[] = visiblePosts.filter((p) => p.slug);

/** The article behind a /blog/<slug> URL, or undefined for an unknown or hidden slug (the page then shows the 404). */
export function findPostBySlug(slug: string | undefined): Post | undefined {
  return articles.find((p) => p.slug === slug);
}

export function getPost(id: PostId): Post {
  const found = posts.find((p) => p.id === id);
  if (!found) throw new Error(`Unknown post: ${id}`);
  return found;
}

export type ArchivePostId =
  | 'localPages'
  | 'adsReport'
  | 'chooseAgency'
  | 'adsNoClients'
  | 'googleOrMeta'
  | 'roas';

export interface ArchivePost {
  id: ArchivePostId;
  category: BlogCategory;
  date: string;
  /** The case study the article tells; its card links there until the article has its own page. */
  caseId?: CaseId;
}

// More articles, shown on the blog index only (merged with `posts` and sorted by date there). They have no page
// in this preview. Text lives in i18n: pages.blog.archive[id].
export const archivePosts: ArchivePost[] = [
  { id: 'localPages', category: 'webUx', date: '2026-10-20', caseId: 'ioanaBalan' },
  { id: 'adsReport', category: 'performance', date: '2026-10-05' },
  { id: 'chooseAgency', category: 'strategy', date: '2026-06-17' },
  { id: 'adsNoClients', category: 'performance', date: '2026-06-17' },
  { id: 'googleOrMeta', category: 'performance', date: '2026-06-17' },
  { id: 'roas', category: 'performance', date: '2026-04-22' },
];
