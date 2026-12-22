import type { services as Ro } from '../../ro/pages/services';

// EN: the Services page (Contents). Prices come from content.plans and pilot figures from content.pilot.
export const services: typeof Ro = {
  meta: {
    title: 'Brasov ads, websites, video & social media | Ribalta',
    description: 'Meta Ads and Google Ads, fast websites, video and photos, strategy and social media. Four services, one person, in Brașov, Romania. Prices up front.',
  },
  title: 'What I do for your business.',
  folio: 'Contents',
  hero: {
    eyebrow: 'Contents · Services',
    indexLabel: 'The four services',
    lead: 'Four services, one person. You pick what you need now, and we add the rest when you need it. You work directly with me, from strategy to code and video.',
    primary: 'Book a free call',
    secondary: 'See the prices',
  },
  lines: {
    title: 'The four services, and what goes into them',
    listLabel: 'The four services',
    pilotLine: 'visits from {budget}',
    pilotSource: 'Meta Ads, May 2026',
    pilotLink: 'Read the feature',
    slots: {
      reel: { label: '[Cadru din Reels – de adăugat]', note: 'a frame from a real Reel' },
      capture: { label: '[Captură reală – de adăugat]', note: 'a real screenshot from a project' },
    },
    items: {
      ads: { title: 'Ads that bring in clients', text: 'Meta Ads and Google Ads, with the figures on the table every month. You know where every leu goes.' },
      web: { title: 'Websites built from scratch', text: 'Fast on a phone, clear and measured. No templates, no needless plugins.' },
      content: { title: 'Video and photos that sell', text: 'Reels, filming and editing, done at your business. Real people, not stock images.' },
      strategy: { title: 'Strategy and social media', text: 'A plan first, then a calendar and a community that answers back. No random posting.' },
    },
  },
  list: {
    includesLabel: 'Includes',
    priceOnCall: 'Price agreed on a call',
    priceOnCallText: 'It depends on your field and your goal. I give you the exact price after a 30-minute call.',
    startingPrice: 'Starting price',
    price: 'Price',
    detailsCta: 'See the service page',
    callCta: 'Talk it over on a call',
    pricingCta: 'See the price details',
  },
  principles: {
    folio: 'Principles',
    eyebrow: 'Principles · How I think',
    title: 'Marketing done with sense.',
    intro: 'Four rules I follow with every client, whatever the service.',
    listLabel: 'Four principles',
  },
  audit: {
    folio: 'The audit',
    eyebrow: 'Not sure where to start?',
    title: 'Start with an audit.',
    text: 'Within 48 hours you get a video and written report on what works and what doesn’t. The amount is deducted from your first subscription invoice.',
    cta: 'See the audit details',
  },
};
