import type { metaAds as Ro } from '../../ro/pages/metaAds';

// EN: the Meta Ads service page. The price comes from content.plans.socialAds; pilot figures from content.pilot
// and data/figures.ts. The pilot company is never named.
export const metaAds: typeof Ro = {
  meta: {
    title: 'Brasov Meta Ads: ads that bring in clients | Ribalta',
    description: 'Facebook and Instagram ads for messages, bookings and sales. Pixel set up, weekly optimisation, a monthly report. You work directly with me, in Brașov.',
  },
  title: 'Meta Ads',
  h1: 'Meta ads that bring in clients.',
  folio: 'Column',
  hero: {
    eyebrow: 'Column · Meta Ads',
    promise: 'Facebook and Instagram ads that bring in messages, bookings and sales, not just likes. You work directly with me and see the figures every month.',
    primary: 'Book a free call',
    secondary: 'See the price',
    pilot: {
      kicker: 'Meta Ads pilot · May 2026',
      sentence: 'website visits from {budget} spent. A visit cost {cost} lei.',
      link: 'Read the feature',
    },
  },
  deliverables: {
    folio: 'What you get',
    eyebrow: 'What you get',
    title: 'Everything to do with ads, done by one person.',
    intro: 'You don’t just get campaigns switched on. You get a system that is watched weekly and explained monthly.',
    items: [
      { title: 'Account and pixel audit', text: 'I check what you already have: the ad account, the Meta Pixel and your past campaigns.' },
      { title: 'Correct conversion tracking', text: 'I set up the Meta Pixel so we know exactly which message or sale comes from the ads.' },
      { title: 'Campaign strategy and audiences', text: 'One clear goal per campaign and audiences tested one at a time, not all at once.' },
      { title: 'Ad copy and creatives', text: 'Messages written for your clients and real materials, from your business.' },
      { title: 'Weekly optimisation', text: 'I stop what doesn’t work and move the budget to what brings results.' },
      { title: 'A monthly report, no jargon', text: 'What was spent, what it brought in and what we change next month.' },
    ],
  },
  audience: {
    folio: 'Who it’s for',
    eyebrow: 'Who it’s for',
    title: 'A good fit if you’re ready to grow.',
    forTitle: 'It’s for you if',
    forItems: [
      'you have a local business or a service that deserves its clients',
      'you want messages, bookings or sales, not just likes',
      'you can set aside a monthly ad budget, separate from my fee',
      'you want to know exactly where the money goes',
    ],
    notTitle: 'It’s not for you if',
    notItems: [
      'you want guaranteed results in the first week',
      'you only want to “boost” posts, with no strategy',
      'you can’t reply to the messages the ads bring in',
    ],
  },
  steps: {
    folio: 'How we work',
    eyebrow: 'How we work',
    title: 'From the audit to campaigns that bring in clients.',
    items: [
      { title: 'Audit', text: 'I check the account, the pixel and what has been done so far.' },
      { title: 'Strategy and creatives', text: 'We set the goal, the audiences and the messages. I prepare the materials.' },
      { title: 'Launch and testing', text: 'I launch the campaigns and test audiences and messages one at a time.' },
      { title: 'Optimisation and report', text: 'I adjust every week and send you the monthly report, in plain words.' },
    ],
  },
  relatedCase: {
    folio: 'Feature',
    eyebrow: 'Feature · Ads',
    title: 'What it looks like in practice.',
    intro: 'A traffic pilot for a company in Brașov. The figures are real, with a source and a period.',
    metricsLabel: 'The pilot’s figures',
    reportTitle: '{visits} visits from {budget}.',
    slot: '[Fotografie reală de la client – de adăugat]',
    read: 'Read the feature',
  },
  faq: {
    folio: 'Questions',
    eyebrow: 'Frequently asked questions',
    title: 'What people ask me about Meta Ads.',
    items: [
      {
        q: 'How much ad budget do I need?',
        a: 'It depends on your goal, your area and how competitive your field is. We set a starting budget together on the call. The budget is paid directly to Meta, separately from my fee.',
      },
      {
        q: 'How soon will I see results?',
        a: 'The first weeks are for testing: we find out which audiences and which messages work. I tell you openly what we see in every report, no empty promises.',
      },
      {
        q: 'Can you work in my existing ad account?',
        a: 'Yes. The account, the page and the pixel stay yours. We start with an audit of them and keep what works.',
      },
      {
        q: 'What happens if the ads don’t work?',
        a: 'I optimise every week: I stop what doesn’t bring results and test something else. If the problem lies elsewhere (the website, the pages, the offer), I tell you so directly.',
      },
      {
        q: 'Do I need social media too, not just ads?',
        a: 'Ads alone don’t sell. People visit your page before they message you, so a well-kept profile helps the ads convert. That’s why the plan combines the two.',
      },
    ],
  },
  price: {
    folio: 'Price',
    eyebrow: 'Starting price',
    title: 'Meta Ads comes in the Social media + ads plan.',
    text: 'Ads alone don’t sell: people visit your page before they message you. That’s why I sell them together with social media.',
    cta: 'Book a free call',
    secondary: 'See all prices',
  },
};
