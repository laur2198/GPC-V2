// The blog's RSS feed in one language (/rss.xml, /en/rss.xml, /it/rss.xml): the same entries as the blog index
// (data/blogEntries.ts: Ribalta articles + the live Markdown ones), published only.
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { blogEntries } from '../data/blogEntries';
import { messagesFor } from '../i18n/translate';
import type { Lang } from '../i18n/types';
import { localize } from '../paths';

const FEED: Record<Lang, { description: string; language: string }> = {
  ro: { description: 'Rapoarte și articole despre site‑uri, reclame Meta și Google și marketing local, scrise de Ribalta Studio din Brașov.', language: 'ro-RO' },
  en: { description: 'Reports and articles on websites, Meta and Google ads and local marketing, by Ribalta Studio in Brasov, Romania.', language: 'en' },
  it: { description: 'Report e articoli su siti web, annunci Meta e Google e marketing locale, di Ribalta Studio a Brasov, Romania.', language: 'it-IT' },
};

export async function feed(context: APIContext, lang: Lang) {
  const m = messagesFor(lang);
  const entries = blogEntries(m, await getCollection('blog'), lang).filter((e) => e.status === 'publicat');
  return rss({
    title: `Ribalta Studio — ${m.nav.blog}`,
    description: FEED[lang].description,
    site: context.site!,
    items: entries.map((e) => ({ title: e.title, description: e.excerpt, pubDate: new Date(`${e.date}T00:00:00Z`), link: localize(lang, e.href) })),
    customData: `<language>${FEED[lang].language}</language>`,
  });
}
