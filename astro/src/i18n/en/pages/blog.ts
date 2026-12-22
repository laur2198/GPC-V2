import type { blog as Ro } from '../../ro/pages/blog';

// EN: the Blog index texts (also read by the article page for its related posts). Archive titles follow the
// H1s of the English Markdown articles.
export const blog: typeof Ro = {
  meta: {
    title: 'Brasov marketing blog: websites, ads & social | Ribalta',
    description: 'What I’ve learned working on websites, content and ads for small businesses: ROAS, Facebook Ads budgets, local SEO, landing pages. No jargon.',
  },
  title: 'Blog',
  hero: {
    eyebrow: 'Columns · Blog',
    title: 'Notes from backstage.',
    folio: 'Columns',
    lead: 'What I’ve learned working on websites, content and ads for small businesses. Written in plain words, no jargon.',
    searchLabel: 'Search by title',
    searchPlaceholder: 'For example: budget, website',
    searchSubmit: 'Search',
    clearSearch: 'Clear the search',
  },
  list: {
    title: 'All articles',
    folio: 'Articles',
    latestTitle: 'Latest',
    moreTitle: 'More notes',
    filterLabel: 'Filter by category',
    all: 'All',
    featuredLabel: 'Featured article',
    resultsOne: '1 article',
    resultsMany: '{count} articles',
    resultsFor: 'for “{query}”',
    emptyTitle: 'No article matches.',
    emptyText: 'Try another word or pick another category.',
    reset: 'Clear the search',
    comingSoon: 'The full article is on its way',
    seeCase: 'Until then, see the case study',
    readArticle: 'Read the article',
    comingLabel: 'coming soon',
  },
  categories: {
    caseStudy: 'Case studies',
    performance: 'Performance marketing',
    strategy: 'Strategy',
    webUx: 'Web and UX',
  },
  categoryLabel: {
    caseStudy: 'Case study',
    performance: 'Performance marketing',
    strategy: 'Strategy',
    webUx: 'Web and UX',
  },
  archive: {
    localPages: {
      title: 'Service-area pages: how to do local SEO when you work across several regions',
      excerpt: 'What I learned from Ioana Bălan’s website, with 20 county pages: what an area page needs to get indexed and how to tie it to real enquiries.',
    },
    adsReport: {
      title: 'Your monthly ad report has five rows. That’s a receipt, not a report.',
      excerpt: 'A report that stops at impressions, clicks, CPC and budget spent doesn’t tell you what to do next. What’s missing and which decision each figure helps you make.',
    },
    chooseAgency: {
      title: 'How to choose a marketing agency (and how to avoid a bad one)',
      excerpt: 'Which questions to ask, which warning signs to watch for and how to spot a serious agency before you sign.',
    },
    adsNoClients: {
      title: 'Why your ads don’t bring clients: is it the campaign or the landing page?',
      excerpt: 'When your ads don’t bring in clients, look for where the chain breaks: at the campaign, at the offer or at the page people land on.',
    },
    googleOrMeta: {
      title: 'Facebook Ads or Google Ads for your small business: how to choose right',
      excerpt: 'When each platform works better, depending on your field and your budget, with examples from Romania.',
    },
    roas: {
      title: 'How to calculate ROAS correctly (and why platforms lie to you)',
      excerpt: 'A practical method for your real ROAS: the big picture, server-side measurement and comparing the data from GA4, Meta and Google.',
    },
  },
};
