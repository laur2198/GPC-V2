import type { portfolio as Ro } from '../../ro/pages/portfolio';

// EN: the Results / Reports page (portfolio). Client names, sectors and results live in content.cases.
export const portfolio: typeof Ro = {
  meta: {
    title: 'Brasov marketing case studies with real figures | Ribalta',
    description: 'Projects written up as reports: what I found, what I did, what changed. Websites, ads, video and social media, with measured figures and a source.',
  },
  title: 'Results',
  folio: 'Reports',
  hero: {
    eyebrow: 'Reports · Results',
    title: 'Results, with figures.',
    lead: 'Every project is written up as a report: what I found, what I did, what changed and what we don’t know yet. The figures are the measured ones, with no embellishment.',
  },
  grid: {
    eyebrow: 'Reports',
    title: 'Pick what interests you.',
    filterLabel: 'Filter the reports by type of work',
    filters: {
      all: 'All',
      ads: 'Ads',
      web: 'Websites',
      content: 'Video and photos',
      strategy: 'Strategy',
    },
    countOne: 'Showing 1 report',
    countMany: 'Showing {n} reports',
    servicesLabel: 'What I did',
    empty: 'I don’t have a published report in this category yet. Let’s talk about your business.',
    emptyAction: 'See all reports',
  },
  blog: {
    folio: 'From the blog',
    eyebrow: 'Reports · Blog',
    title: 'More reports, on the blog.',
    intro: 'Articles written the same way: a measured figure, its source and what it doesn’t show.',
    all: 'All articles',
    listLabel: 'Reports from the blog',
    read: 'Read the report',
    speedTitle: 'From {before} to {after} seconds.',
    pilotTitle: '{visits} visits from {budget}.',
    calculatorTitle: 'A calculator that answers “how much does it cost?”',
    speedRubric: 'Report · Websites',
    pilotRubric: 'Report · Ads',
    calculatorRubric: 'Report · Websites',
    speedMeta: 'Ioana Bălan, Romanian folk music singer',
    stoneMeta: 'Natural-stone company, Brașov',
    speedFigureLabel: 'seconds, loading on a phone',
    unitSeconds: 's',
    pilotSlot: '[Fotografie reală de la client – de adăugat]',
    calculatorSlot: '[Captură calculator – de adăugat]',
  },
  note: {
    title: 'How to read the figures',
    text: 'Every result on this page is measured in the client’s own accounts: reviews, visits or cost per enquiry. I don’t promise the same figures for your business. Each one starts from a different place, and on the call I tell you honestly what is realistic.',
  },
};
