import type { PartialMessages } from './types';
import { common } from './en/common';
import { content } from './en/content';
import { articles } from './en/articles';
import { about } from './en/pages/about';
import { blog } from './en/pages/blog';
import { blogPost } from './en/pages/blogPost';
import { caseStudy } from './en/pages/caseStudy';
import { contact } from './en/pages/contact';
import { home } from './en/pages/home';
import { metaAds } from './en/pages/metaAds';
import { notFound } from './en/pages/notFound';
import { portfolio } from './en/pages/portfolio';
import { pricing } from './en/pages/pricing';
import { process } from './en/pages/process';
import { services } from './en/pages/services';

// EN, laid over Romanian (i18n/translate.ts): a key missing here falls back to RO. Drafts (BLAZ, Soul Reset, the
// "Scor 100" article) and the Romanian Facebook Ads article body stay Romanian only and are never shown in EN.
export const en: PartialMessages = {
  ...common,
  content,
  pages: {
    home,
    services,
    serviceMetaAds: metaAds,
    pricing,
    portfolio,
    caseStudy,
    blog,
    blogPost,
    articles,
    about,
    process,
    contact,
    notFound,
  },
} as PartialMessages;
