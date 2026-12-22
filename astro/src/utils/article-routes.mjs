/**
 * Article routes per language — the one map of which URL holds which Ribalta article in which language (slugs differ
 * per language). Plain JS like legal-routes.mjs: paths.ts reads it for links, astro.config.mjs for the sitemap's
 * xhtml:link pairs. A language missing from an entry has no version of that article (drafts stay Romanian only).
 * The live site's Markdown articles pair through `translationKey` instead (blog-clusters.mjs).
 */
export const ARTICLE_SLUGS = {
  ioanaSpeed: {
    ro: 'de-la-7-9-la-3-2-secunde-site-solista',
    en: 'from-7-9-to-3-2-seconds-singer-website',
    it: 'da-7-9-a-3-2-secondi-sito-cantante',
  },
  pilotMeta: {
    ro: '855-vizite-din-750-lei-pilot-meta-ads',
    en: '855-visits-from-750-lei-meta-ads-pilot',
    it: '855-visite-con-750-lei-pilota-meta-ads',
  },
  stoneCalculator: {
    ro: 'calculator-pret-piatra-naturala',
    en: 'natural-stone-price-calculator',
    it: 'calcolatore-prezzo-pietra-naturale',
  },
  duplicateProfiles: {
    ro: 'doua-profiluri-google-aceeasi-afacere',
    en: 'two-google-profiles-same-business',
    it: 'due-profili-google-stessa-attivita',
  },
  pageSpeed100: { ro: 'scor-100-pagespeed-site-de-servicii' },
  metaAdsBudget: { ro: 'buget-facebook-ads-2026' },
};

/** Root-relative URL of an article in a language, or undefined when it has no version there. */
export function articlePath(id, lang) {
  const slug = ARTICLE_SLUGS[id]?.[lang];
  if (!slug) return undefined;
  return lang === 'ro' ? `/blog/${slug}/` : `/${lang}/blog/${slug}/`;
}

/** The hreflang cluster ({ lang: path }) of an article. */
export function articleCluster(id) {
  return Object.fromEntries(Object.keys(ARTICLE_SLUGS[id] ?? {}).map((lang) => [lang, articlePath(id, lang)]));
}
