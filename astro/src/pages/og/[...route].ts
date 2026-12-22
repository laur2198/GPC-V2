// Programmatic Open Graph images (1200×630) — astro-og-canvas, Ribalta "Revista" look: cream ground, the title in
// Bodoni Moda, the kicker in Inter, a terracotta rule at the bottom, the monogram top-left. Two layouts: STANDARD
// (title + kicker) and METRIC (case studies: the sourced key figure, big, in terracotta).
//
// Fonts: static TTF instances cut from the google/fonts variable files (OFL, licences next to them in
// src/assets/fonts/): canvas rendering needs TTF, never woff2.
//
// Localized: RO masters at /og/<route>.png; EN/IT at /og/<locale>/<route>.png (BaseLayout maps each page to its key).
// Copy comes from the page texts of each language (src/i18n/<lang>).
import { getCollection } from 'astro:content';
import { OGImageRoute } from 'astro-og-canvas';
import { messagesFor } from '../../i18n/translate';
import { fill } from '../../data/figures';
import { blogEntries } from '../../data/blogEntries';
import { casesIn } from '../../data/cases';
import { caseText } from '../../data/caseView';
import { serviceDetailsFor } from '../../i18n/byLang';
import type { ServiceDetailKey } from '../../i18n/ro/serviceDetails';

const TERRACOTTA: [number, number, number] = [184, 64, 31]; // #B8401F
const PAPER: [number, number, number] = [247, 244, 238]; // #F7F4EE
const INK: [number, number, number] = [22, 19, 15]; // #16130F
const MUTED: [number, number, number] = [92, 85, 76]; // #5C554C

// Display cut (opsz 96) for the 160px metric; text cut (opsz 28) for titles, whose hairlines must survive the thumbnail.
const FONTS = [
  './src/assets/fonts/BodoniModa-Medium-Display.ttf',
  './src/assets/fonts/BodoniModa-Medium-Text.ttf',
  './src/assets/fonts/Inter-Medium.ttf',
];
const LOGO = { path: './src/assets/ribalta-mark.png', size: [84] as [number] };
const kicker = (text: string) => text.toUpperCase();

type Locale = 'ro' | 'en' | 'it';
const LOCALES: Locale[] = ['ro', 'en', 'it'];

interface OGPage {
  title: string;
  description?: string;
}

// Every card comes from the page texts of its own language (src/i18n/<lang>), so EN / IT say what their page says.
const pages: Record<string, OGPage> = {};
const key = (lang: Locale, route: string) => (lang === 'ro' ? route : `${lang}/${route}`);
const SERVICE_ROUTES: Record<string, ServiceDetailKey> = {
  'servicii/google-ads': 'googleAds',
  'servicii/social-media': 'socialMedia',
  'servicii/web-development': 'webDev',
  'servicii/strategie-audit': 'strategyAudit',
  'servicii/content-production': 'contentProduction',
};
const mdCollection = await getCollection('blog');
for (const lang of LOCALES) {
  const m = messagesFor(lang);
  const p = m.pages;
  // The brand card: default og:image of every page without its own.
  pages[key(lang, 'default')] = { title: 'Ribalta Studio', description: kicker(p.home.hero.eyebrow) };
  pages[key(lang, 'index')] = { title: p.home.title, description: kicker(p.home.hero.eyebrow) };
  pages[key(lang, 'servicii')] = { title: p.services.title, description: kicker(p.services.hero.eyebrow) };
  pages[key(lang, 'servicii/meta-ads')] = { title: p.serviceMetaAds.title, description: kicker(p.serviceMetaAds.hero.eyebrow) };
  for (const [route, id] of Object.entries(SERVICE_ROUTES)) {
    const d = serviceDetailsFor(lang)[id];
    pages[key(lang, route)] = { title: d.h1, description: kicker(d.eyebrow) };
  }
  pages[key(lang, 'despre')] = { title: p.about.title, description: kicker(p.about.hero.eyebrow) };
  pages[key(lang, 'procesul')] = { title: p.process.title, description: kicker(p.process.hero.eyebrow) };
  pages[key(lang, 'contact')] = { title: p.contact.title, description: kicker(p.contact.hero.eyebrow) };
  pages[key(lang, 'portofoliu')] = { title: p.portfolio.hero.title, description: kicker(p.portfolio.hero.eyebrow) };
  pages[key(lang, 'preturi')] = { title: fill(p.pricing.title, { amount: m.content.plans.social.amount }), description: kicker(p.pricing.hero.eyebrow) };
  // Case studies (published ones; drafts have no card): the client, then the kind of work. No figure on the card.
  for (const study of casesIn(lang).filter((c) => c.status === 'publicat')) {
    const text = caseText(m, study, lang);
    pages[key(lang, `portofoliu/${study.slug}`)] = { title: text.client, description: kicker([text.sector, text.location].filter(Boolean).join(' · ')) };
  }
  // Articles (published): flat blog/<slug> keys, slugs are unique across languages.
  for (const entry of blogEntries(m, mdCollection, lang).filter((e) => e.status === 'publicat')) {
    pages[`blog/${entry.slug}`] = { title: entry.title, description: kicker(p.blog.categoryLabel[entry.category]) };
  }
}

export const { getStaticPaths, GET } = await OGImageRoute({
  param: 'route',
  pages,
  getImageOptions: (_path, page) => ({
    title: page.title,
    description: page.description ?? '',
    logo: LOGO,
    bgGradient: [PAPER],
    border: { color: TERRACOTTA, width: 14, side: 'block-end' },
    padding: 80,
    fonts: FONTS,
    format: 'PNG',
    font: {
      title: { color: INK, size: 76, weight: 'Medium', families: ['Bodoni Moda Text'], lineHeight: 1.05 },
      description: { color: MUTED, size: 28, weight: 'Medium', families: ['Inter'], lineHeight: 1.4 },
    },
  }),
});
