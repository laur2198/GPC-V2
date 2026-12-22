import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import { loadBlogPosts, buildClusters, hreflangPathsFor, blogPostPath } from './src/utils/blog-clusters.mjs';
import { legalClusterFor } from './src/utils/legal-routes.mjs';
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Every page that says `noindex` (drafts while SHOW_DRAFTS is on, thank-you pages) leaves the sitemap: after the sitemap
// is written, its <url> entries are checked against the built HTML. One rule, whatever made the page noindex.
function sitemapWithoutNoindex() {
  return {
    name: 'sitemap-without-noindex',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const files = readdirSync(root).filter((f) => /^sitemap-\d+\.xml$/.test(f));
        let removed = 0;
        for (const file of files) {
          const xml = readFileSync(root + file, 'utf8');
          const out = xml.replace(/<url>[\s\S]*?<\/url>/g, (block) => {
            const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1];
            if (!loc) return block;
            const path = new URL(loc).pathname;
            const html = root + path.replace(/^\//, '') + 'index.html';
            if (existsSync(html) && /<meta name="robots" content="noindex/.test(readFileSync(html, 'utf8'))) {
              removed++;
              return '';
            }
            return block;
          });
          writeFileSync(root + file, out);
        }
        logger.info(`removed ${removed} noindex page(s) from the sitemap`);
      },
    },
  };
}

import { ARTICLE_SLUGS, articleCluster } from './src/utils/article-routes.mjs';

const SITE = 'https://greenpheonixconcept.com';

// The sitemap's i18n pairing matches URLs by locale prefix, which can't see
// that /blog/cum-calculezi-roas/ and /en/blog/calculate-roas-correctly/ are one
// article. Blog alternates come from the same clusters the pages use instead.
const blogPosts = loadBlogPosts().filter((post) => !post.draft);
const blogClusters = buildClusters(blogPosts);
const blogAlternates = new Map(
  blogPosts.map((post) => [
    SITE + blogPostPath(post.language, post.slug),
    Object.entries(hreflangPathsFor(post, blogClusters)).map(([lang, path]) => ({ lang, url: SITE + path })),
  ])
);
// The Ribalta articles pair through their own route map (one slug per language). Drafts have one language only and
// never reach the sitemap; the Facebook Ads budget article (RO only) pairs through the Markdown cluster above.
for (const id of Object.keys(ARTICLE_SLUGS)) {
  const cluster = Object.entries(articleCluster(id));
  if (cluster.length < 2) continue;
  for (const [, path] of cluster) blogAlternates.set(SITE + path, cluster.map(([lang, p]) => ({ lang, url: SITE + p })));
}

// Legal pages have per-locale slugs too; their clusters come from the same
// route map LegalDoc uses for the page head.
function legalAlternates(url) {
  const cluster = legalClusterFor(new URL(url).pathname);
  return cluster && Object.entries(cluster).map(([lang, path]) => ({ lang, url: SITE + path }));
}

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'ro',
    locales: ['ro', 'en', 'it'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    tailwind(),
    sitemap({
      i18n: {
        defaultLocale: 'ro',
        locales: { ro: 'ro', en: 'en', it: 'it' },
      },
      filter: (page) =>
        !page.includes('/multumim') &&
        !page.includes('/thank-you') &&
        !page.includes('/grazie') &&
        !page.endsWith('/404') &&
        !page.endsWith('/404/'),
      serialize(item) {
        // A Romanian page without translations (the new Ribalta articles) is a cluster of one: it lists itself, as its head does.
        const alone = !item.links?.length && !/\/(en|it)\//.test(new URL(item.url).pathname) ? [{ lang: 'ro', url: item.url }] : undefined;
        const links = blogAlternates.get(item.url) ?? legalAlternates(item.url) ?? alone ?? item.links;
        // x-default follows the page head: it points at the RO version, and a
        // cluster without RO gets none.
        const ro = links?.find((link) => link.lang === 'ro');
        if (links) item.links = ro ? [...links, { lang: 'x-default', url: ro.url }] : links;
        return item;
      },
    }),
    sitemapWithoutNoindex(),
  ],
  compressHTML: true,
  // The site's CSS is small: inline it, so no stylesheet blocks the first paint.
  build: { inlineStylesheets: 'always' },
});
