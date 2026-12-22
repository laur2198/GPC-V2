import type { portfolio as Ro } from '../../ro/pages/portfolio';

// EN: the Results / Features page (portfolio). Client names, sectors and results live in content.cases.
export const portfolio: typeof Ro = {
  meta: {
    title: 'Brasov marketing case studies with real figures | Ribalta',
    description: 'Projects written up as features: what I found, what I did, what changed. Websites, ads, video and social media, with measured figures and a source.',
  },
  title: 'Results',
  folio: 'Features',
  hero: {
    eyebrow: 'Features · Results',
    title: 'Results, with figures.',
    lead: 'Every project is written up as a feature: what I found, what I did, what changed and what we don’t know yet. The figures are the measured ones, with no embellishment.',
  },
  grid: {
    eyebrow: 'Features',
    title: 'Pick what interests you.',
    filterLabel: 'Filter the features by type of work',
    filters: {
      all: 'All',
      ads: 'Ads',
      web: 'Websites',
      content: 'Video and photos',
      strategy: 'Strategy',
    },
    countOne: 'Showing 1 feature',
    countMany: 'Showing {n} features',
    servicesLabel: 'What I did',
    empty: 'I don’t have a published feature in this category yet. Let’s talk about your business.',
    emptyAction: 'See all features',
  },
  blog: {
    folio: 'From the blog',
    eyebrow: 'Features · Blog',
    title: 'More features, on the blog.',
    intro: 'Articles written the same way: a measured figure, its source and what it doesn’t show.',
    all: 'All articles',
    listLabel: 'Features from the blog',
    read: 'Read the feature',
    speedTitle: 'From {before} to {after} seconds.',
    pilotTitle: '{visits} visits from {budget}.',
    calculatorTitle: 'A calculator that answers “how much does it cost?”',
    speedRubric: 'Feature · Websites',
    pilotRubric: 'Feature · Ads',
    calculatorRubric: 'Feature · Websites',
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
