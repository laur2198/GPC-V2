// The blog's one list of entries (index, related posts), built at build time from two sources:
//   - the Ribalta articles with a page (data/posts.ts, text in i18n: content.posts / pages.articles / pages.blogPost);
//   - the live site's articles (content collection `blog`, Markdown), kept at their URLs with their text. Where the
//     Ribalta blog has a teaser for one (archivePosts, posts 'website' / 'content'), its title, excerpt and category are
//     the Ribalta ones; otherwise the article's own frontmatter.
// Drafts (Ribalta 'ciorna', Markdown draft: true) are in the list only while SHOW_DRAFTS is on.
import type { CollectionEntry } from 'astro:content';
import type { Messages } from '../i18n/ro';
import type { Lang } from '../i18n/types';
import { blogPostPath, postSlugs } from '../paths';
import { ARTICLE_SLUGS } from '../utils/article-routes.mjs';
import { archivePosts, posts, type BlogCategory, type Post } from './posts';
import { isShown, type PublishStatus } from './publishing';

export interface BlogEntry {
  slug: string;
  href: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  date: string;
  status: PublishStatus;
  featured: boolean;
  /** The Ribalta post behind an entry (PostCard, screenshot); undefined for a Markdown article. */
  post?: Post;
  source: 'ribalta' | 'md';
}

const MD_CATEGORY: Record<string, BlogCategory> = {
  'Performance Marketing': 'performance',
  Strategy: 'strategy',
  'Web & UX': 'webUx',
  'Case Study': 'caseStudy',
};
// Old drafts whose category was never set ("[de setat]").
const MD_CATEGORY_BY_SLUG: Record<string, BlogCategory> = {
  '5-greseli-landing-page-conversie': 'webUx',
  'cat-costa-reclame-meta-romania-2026': 'performance',
  'pixel-meta-conversions-api-ghid': 'performance',
};

/** Slug → the Ribalta teaser that stands for a live Markdown article. */
function teaserFor(m: Messages, slug: string): { title: string; excerpt: string; category?: BlogCategory; date?: string } | undefined {
  const archive = archivePosts.find((a) => postSlugs[a.id] === slug);
  if (archive) return { ...m.pages.blog.archive[archive.id], category: archive.category, date: archive.date };
  const post = posts.find((p) => !p.slug && postSlugs[p.id as keyof typeof postSlugs] === slug);
  if (post) return { title: m.content.posts[post.id].title, excerpt: m.content.posts[post.id].excerpt, category: post.category, date: post.date };
  return undefined;
}

export function blogEntries(m: Messages, md: CollectionEntry<'blog'>[], lang: Lang = 'ro'): BlogEntry[] {
  // EN / IT: only the published Ribalta articles that have a version in that language (utils/article-routes.mjs);
  // drafts exist in Romanian only, whatever SHOW_DRAFTS says.
  const slugIn = (p: Post) => (lang === 'ro' ? p.slug : (ARTICLE_SLUGS as Record<string, Partial<Record<Lang, string>>>)[p.id]?.[lang]);
  const shownIn = (status: PublishStatus) => (lang === 'ro' ? isShown(status) : status === 'publicat');
  const ribalta: BlogEntry[] = posts
    .filter((p) => p.slug && slugIn(p) && shownIn(p.status))
    .map((p) => ({
      slug: slugIn(p)!,
      href: blogPostPath(slugIn(p)!),
      title: m.content.posts[p.id].title,
      excerpt: m.content.posts[p.id].excerpt,
      category: p.category,
      date: p.date,
      status: p.status,
      featured: Boolean(p.featured),
      post: p,
      source: 'ribalta' as const,
    }));
  const taken = new Set(ribalta.map((e) => e.slug));
  const legacy: BlogEntry[] = md
    .filter((e) => e.data.language === lang && !taken.has(e.slug) && shownIn(e.data.draft ? 'ciorna' : 'publicat'))
    .map((e) => {
      const teaser = lang === 'ro' ? teaserFor(m, e.slug) : undefined;
      return {
        slug: e.slug,
        href: blogPostPath(e.slug),
        title: teaser?.title ?? e.data.title,
        excerpt: teaser?.excerpt ?? e.data.description,
        category: teaser?.category ?? MD_CATEGORY[e.data.category] ?? MD_CATEGORY_BY_SLUG[e.slug] ?? 'performance',
        date: e.data.publishDate.toISOString().slice(0, 10),
        status: e.data.draft ? ('ciorna' as const) : ('publicat' as const),
        featured: false,
        source: 'md' as const,
      };
    });
  // Newest first; equal dates keep the Ribalta order.
  return [...ribalta, ...legacy].sort((a, b) => b.date.localeCompare(a.date));
}

export function formatPostDate(iso: string, lang: Lang): string {
  const locale = { ro: 'ro-RO', en: 'en-GB', it: 'it-IT' }[lang];
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));
}
