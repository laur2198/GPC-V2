import type { PartialMessages } from './types';
import { common } from './it/common';
import { content } from './it/content';
import { articles } from './it/articles';
import { about } from './it/pages/about';
import { blog } from './it/pages/blog';
import { blogPost } from './it/pages/blogPost';
import { caseStudy } from './it/pages/caseStudy';
import { contact } from './it/pages/contact';
import { home } from './it/pages/home';
import { metaAds } from './it/pages/metaAds';
import { notFound } from './it/pages/notFound';
import { portfolio } from './it/pages/portfolio';
import { pricing } from './it/pages/pricing';
import { process } from './it/pages/process';
import { services } from './it/pages/services';

// IT, laid over Romanian (i18n/translate.ts): a key missing here falls back to RO. Drafts (BLAZ, Soul Reset, the
// "Scor 100" article) and the Romanian Facebook Ads article body stay Romanian only and are never shown in IT.
export const it: PartialMessages = {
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
