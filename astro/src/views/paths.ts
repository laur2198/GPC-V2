// getStaticPaths of the two dynamic views (case study, article), per language: the thin route files under src/pages
// (RO) and src/pages/en, src/pages/it call these, so one view serves every language.
import { getCollection } from 'astro:content';
import { casesIn } from '../data/cases';
import { blogEntries } from '../data/blogEntries';
import { messagesFor } from '../i18n/translate';
import type { Lang } from '../i18n/types';

export function casePaths(lang: Lang) {
  return casesIn(lang).map((study) => ({ params: { slug: study.slug }, props: { study } }));
}

export async function articlePaths(lang: Lang) {
  const md = await getCollection('blog');
  return blogEntries(messagesFor(lang), md, lang).map((entry) => ({
    params: { slug: entry.slug },
    props: { entry, md: entry.source === 'md' ? md.find((e) => e.slug === entry.slug && e.data.language === lang) : undefined },
  }));
}
