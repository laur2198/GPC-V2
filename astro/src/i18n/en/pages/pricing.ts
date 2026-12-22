import type { pricing as Ro } from '../../ro/pages/pricing';

// EN: the Pricing page. Amounts are filled in from content.plans ({social}, {socialAds}, {website}, {shop}, {audit}, {amount}).
export const pricing: typeof Ro = {
  meta: {
    title: 'Brasov pricing: plans from {social}/month | Ribalta Studio',
    description: 'Social media from {social}/month, with ads from {socialAds}/month. Website from {website}, online shop from {shop}, audit {audit}. Final prices.',
  },
  title: 'Plans from {amount} a month.',
  folio: 'Plans',
  hero: {
    eyebrow: 'Plans · Prices',
    lead: 'We are not VAT-registered, so the prices shown are final. I start with an audit at {audit}, which I deduct from your first subscription invoice.',
  },
  plans: {
    eyebrow: 'The five prices',
    title: 'Five prices, out in the open.',
    listLabel: 'Ribalta Studio prices',
    cadenceMonthly: 'Monthly',
    cadenceOnce: 'One-off payment',
    featuresLabel: 'What’s included',
    note: 'Custom packages are discussed on a call.',
    noteDetail: 'Video, Google Ads, complex or multilingual websites: I make you an offer once I understand what you need. 30 minutes, free, directly with me.',
    cta: 'Book a free call',
  },
  compare: {
    eyebrow: 'Comparison',
    title: 'What each monthly plan includes.',
    intro: 'The two plans, side by side.',
    caption: 'Comparison between the Social media and Social media + ads plans',
    featureCol: 'What you get',
    rows: [
      { label: '30-day content strategy and calendar', social: true, socialAds: true },
      { label: 'Copy and design for posts', social: true, socialAds: true },
      { label: 'Posting on your pages', social: true, socialAds: true },
      { label: 'Community management', social: true, socialAds: true },
      { label: 'Monthly report', social: true, socialAds: true },
      { label: 'Meta Pixel set up correctly', social: false, socialAds: true },
      { label: 'Meta Ads campaigns (Facebook, Instagram)', social: false, socialAds: true },
      { label: 'Weekly ad optimisation', social: false, socialAds: true },
    ],
    footnote: 'The ad budget is not included and is paid directly to Meta or Google.',
  },
  faq: {
    eyebrow: 'Questions about prices',
    title: 'Good to know before the call.',
    items: [
      {
        q: 'Why “from”?',
        a: 'Because every business has a different workload. The price shown is the starting point for the basic package. You find out the final price on the call, before you sign anything.',
      },
      {
        q: 'Is the ad budget included in the plan?',
        a: 'No. The ad budget is paid directly to Meta or Google, from your own account. The plan covers the strategy, creative and optimisation work.',
      },
      {
        q: 'What happens to the {audit} for the audit?',
        a: 'If we continue with a plan after the audit, the amount is deducted from your first subscription invoice.',
      },
      {
        q: 'How do I pay for a website?',
        a: 'The business website is a one-off payment: 50% upfront at the start and 50% at the end.',
      },
      {
        q: 'Do the prices include VAT?',
        a: 'We are not VAT-registered, so the prices shown are final.',
      },
      {
        q: 'Do I have to pay monthly maintenance for the website?',
        a: 'There is no fixed maintenance subscription. The website and the domain are yours.',
      },
    ],
  },
};
