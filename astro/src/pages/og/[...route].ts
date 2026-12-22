// Programmatic Open Graph images (1200×630) — astro-og-canvas, Ribalta "Revista" look: cream ground, the title in
// Bodoni Moda, the kicker in Inter, a terracotta rule at the bottom, the monogram top-left. Two layouts: STANDARD
// (title + kicker) and METRIC (case studies: the sourced key figure, big, in terracotta).
//
// Fonts: static TTF instances cut from the google/fonts variable files (OFL, licences next to them in
// src/assets/fonts/): canvas rendering needs TTF, never woff2.
//
// Localized: RO masters at /og/<route>.png; EN/IT at /og/<locale>/<route>.png (BaseLayout maps each page to its key).
// RO copy comes from the Ribalta page texts (src/i18n/ro/pages); EN/IT keep the earlier card copy until phase 4.
import { getCollection } from 'astro:content';
import { OGImageRoute } from 'astro-og-canvas';
import { messagesFor } from '../../i18n/translate';
import { fill } from '../../data/figures';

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
const ro = messagesFor('ro');
const p = ro.pages;
const kicker = (text: string) => text.toUpperCase();

type Locale = 'ro' | 'en' | 'it';
const LOCALES: Locale[] = ['ro', 'en', 'it'];

interface OGPage {
  title: string;
  description?: string;
  metric?: boolean;
}

// --- Standard pages, per locale ---------------------------------------------
// RO is the master; EN/IT are tone-matched marketing copy (not word-for-word).
const standardPages: Record<string, Record<Locale, OGPage>> = {
  // The brand card: default og:image of every page without its own.
  default: {
    ro: { title: 'Ribalta Studio', description: kicker(p.home.hero.eyebrow) },
    en: { title: 'Ribalta Studio', description: 'MARKETING & WEB STUDIO · BRAȘOV' },
    it: { title: 'Ribalta Studio', description: 'STUDIO DI MARKETING E WEB · BRAȘOV' },
  },
  index: {
    ro: { title: p.home.title, description: kicker(p.home.hero.eyebrow) },
    en: { title: 'Performance marketing. No empty promises.', description: 'MARKETING AGENCY' },
    it: { title: 'Performance marketing. Niente promesse a vuoto.', description: 'AGENZIA DI MARKETING' },
  },
  servicii: {
    ro: { title: p.services.title, description: kicker(p.services.hero.eyebrow) },
    en: { title: 'Services that deliver measurable results', description: 'WHAT WE DO' },
    it: { title: 'Servizi che producono risultati misurabili', description: 'COSA FACCIAMO' },
  },
  'servicii/meta-ads': {
    ro: { title: p.serviceMetaAds.title, description: kicker(p.serviceMetaAds.hero.eyebrow) },
    en: { title: 'Meta Ads. Tuned for Andromeda', description: 'SERVICE 01' },
    it: { title: 'Meta Ads. Ottimizzati per Andromeda', description: 'SERVIZIO 01' },
  },
  'servicii/google-ads': {
    ro: { title: 'Google Ads. Intent peste interest', description: 'SERVICIU 02' },
    en: { title: 'Google Ads. Intent over interest', description: 'SERVICE 02' },
    it: { title: 'Google Ads. Intent, non interesse', description: 'SERVIZIO 02' },
  },
  'servicii/social-media': {
    ro: { title: 'Social Media. Prezență organică care vinde', description: 'SERVICIU 03' },
    en: { title: 'Social Media. Organic presence that sells', description: 'SERVICE 03' },
    it: { title: 'Social Media. Presenza organica che vende', description: 'SERVIZIO 03' },
  },
  'servicii/web-development': {
    ro: { title: 'Web Development. Site-uri care vând', description: 'SERVICIU 04' },
    en: { title: 'Web Development. Websites that sell', description: 'SERVICE 04' },
    it: { title: 'Web Development. Siti che vendono', description: 'SERVIZIO 04' },
  },
  'servicii/strategie-audit': {
    ro: { title: 'Strategie & Audit. Înainte de execuție', description: 'SERVICIU 05' },
    en: { title: 'Strategy & Audit. Before the spend', description: 'SERVICE 05' },
    it: { title: 'Strategia & Audit. Prima di spendere', description: 'SERVIZIO 05' },
  },
  'servicii/content-production': {
    ro: { title: 'Content Production. Conținut care performează', description: 'SERVICIU 06' },
    en: { title: 'Content Production. Content that performs', description: 'SERVICE 06' },
    it: { title: 'Content Production. Contenuti che performano', description: 'SERVIZIO 06' },
  },
  despre: {
    ro: { title: p.about.title, description: kicker(p.about.hero.eyebrow) },
    en: { title: 'Performance marketing. No empty promises.', description: 'ABOUT' },
    it: { title: 'Performance marketing. Niente promesse a vuoto.', description: 'CHI SIAMO' },
  },
  procesul: {
    ro: { title: p.process.title, description: kicker(p.process.hero.eyebrow) },
    en: { title: 'How we work. 5 steps, zero surprises', description: 'THE PROCESS' },
    it: { title: 'Come lavoriamo. 5 passi, zero sorprese', description: 'IL PROCESSO' },
  },
  contact: {
    ro: { title: p.contact.title, description: kicker(p.contact.hero.eyebrow) },
    en: { title: "Let's talk", description: 'CONTACT' },
    it: { title: 'Parliamone', description: 'CONTATTI' },
  },
  portofoliu: {
    ro: { title: p.portfolio.hero.title, description: kicker(p.portfolio.hero.eyebrow) },
    en: { title: 'Real projects, quantified results', description: 'PORTFOLIO' },
    it: { title: 'Progetti reali, risultati quantificati', description: 'PORTFOLIO' },
  },
  preturi: {
    ro: { title: fill(p.pricing.title, { amount: ro.content.plans.social.amount }), description: kicker(p.pricing.hero.eyebrow) },
    en: { title: 'Clear pricing. No surprises at the end', description: 'INVESTMENT' },
    it: { title: 'Prezzi chiari. Nessuna sorpresa alla fine', description: 'INVESTIMENTO' },
  },
};

const pages: Record<string, OGPage> = {};
// Standard pages: RO at <route>, en/it at <locale>/<route>.
for (const [route, byLocale] of Object.entries(standardPages)) {
  for (const locale of LOCALES) {
    const key = locale === 'ro' ? route : `${locale}/${route}`;
    pages[key] = byLocale[locale];
  }
}

// --- Case studies → metric layout, every locale -----------------------------
// Slugs carry a -en/-it suffix; the public route strips it, so OG keys use the
// clean slug to match the page URL. Copy (heroMetric value + label, client)
// comes from each locale variant's already-translated frontmatter — no manual
// translation here. The value is taken verbatim, so number formatting (EN dot
// / IT comma) follows whatever the content file already uses.
const caseStudies = await getCollection('caseStudies');
for (const cs of caseStudies) {
  // Lemet Stone pages answer a 301 (docs/url-map.csv): no card for them.
  if (cs.slug.startsWith('lemet-stone')) continue;
  const locale = (cs.data.language ?? 'ro') as Locale;
  const cleanSlug = cs.slug.replace(/-(en|it)$/, '');
  const route = `portofoliu/${cleanSlug}`;
  const key = locale === 'ro' ? route : `${locale}/${route}`;
  const m = cs.data.heroMetric;
  if (m) {
    pages[key] = { title: m.value, description: `${m.label} · ${cs.data.client}`, metric: true };
  } else {
    pages[key] = { title: cs.data.title, description: cs.data.client.toUpperCase() };
  }
}

// --- Blog posts → standard layout, every locale ----------------------------
// Branded cover images for blog cards (heroImage) and social shares. Title
// comes from each post's already-translated frontmatter; eyebrow is the post
// category. Blog slugs are globally unique (the -en/-it suffix is baked into
// the filename), so a flat blog/<slug> key needs no locale prefixing and can't
// collide. Drafts are skipped — they're excluded from the build anyway.
const blogPosts = await getCollection('blog', ({ data }) => !data.draft);
for (const post of blogPosts) {
  pages[`blog/${post.slug}`] = {
    title: post.data.title,
    description: post.data.category.toUpperCase(),
  };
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
    font: page.metric
      ? {
          title: { color: TERRACOTTA, size: 160, weight: 'Medium', families: ['Bodoni Moda'], lineHeight: 1 },
          description: { color: INK, size: 38, weight: 'Medium', families: ['Inter'], lineHeight: 1.3 },
        }
      : {
          title: { color: INK, size: 76, weight: 'Medium', families: ['Bodoni Moda Text'], lineHeight: 1.05 },
          description: { color: MUTED, size: 28, weight: 'Medium', families: ['Inter'], lineHeight: 1.4 },
        },
  }),
});
