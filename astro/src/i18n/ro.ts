// Romanian is the source language. Every user-facing string lives under src/i18n/ro/:
//   common.ts  — header, footer, booking band, cookie banner, shared UI labels
//   content.ts — services, price plans, case studies, blog posts, process steps (shared across pages)
//   pages/*.ts — one file per page, owned by whoever designs that page
// en.ts and it.ts mirror this shape; a missing key falls back to Romanian.
import { common } from './ro/common';
import { content } from './ro/content';
import { articles } from './ro/articles';
import { about } from './ro/pages/about';
import { blog } from './ro/pages/blog';
import { blogPost } from './ro/pages/blogPost';
import { caseStudy } from './ro/pages/caseStudy';
import { contact } from './ro/pages/contact';
import { home } from './ro/pages/home';
import { metaAds } from './ro/pages/metaAds';
import { notFound } from './ro/pages/notFound';
import { portfolio } from './ro/pages/portfolio';
import { pricing } from './ro/pages/pricing';
import { privacy } from './ro/pages/privacy';
import { process } from './ro/pages/process';
import { services } from './ro/pages/services';

export const ro = {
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
    privacy,
    notFound,
  },
};

export type Messages = typeof ro;
