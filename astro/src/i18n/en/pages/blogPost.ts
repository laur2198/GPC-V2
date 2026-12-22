import type { blogPost as Ro } from '../../ro/pages/blogPost';

// EN: article page labels and the <title> of each article. The Romanian Facebook Ads article body (`intro`,
// `sections`) stays Romanian only and is not part of this file. `mdMetaTitles` is keyed by the English Markdown slugs.
export const blogPost: Omit<typeof Ro, 'intro' | 'sections' | 'mdMetaTitles'> & { mdMetaTitles: Record<string, string> } = {
  mdMetaTitles: {
    'calculate-roas-correctly': 'How to calculate ROAS correctly | Ribalta',
    'facebook-ads-budget-2026': 'A starting Facebook Ads budget in 2026 | Ribalta',
    'facebook-ads-vs-google-ads': 'Facebook Ads or Google Ads: how to choose | Ribalta',
    'how-to-choose-marketing-agency': 'How to choose a marketing agency | Ribalta',
    'landing-page-anatomy': 'Anatomy of a landing page that converts | Ribalta',
    'online-marketing-sports-clubs': 'Online marketing for sports clubs and gyms | Ribalta',
    'service-area-pages-local-seo': 'Service-area pages: local SEO across regions | Ribalta',
    'website-vs-landing-page': 'Brochure website or landing page? | Ribalta',
    'what-to-ask-for-in-your-ads-report': 'What to ask for in your monthly ad report | Ribalta',
    'why-your-ads-dont-bring-clients': 'Why your ads don’t bring clients | Ribalta',
  },
  /** Meta descriptions of the articles whose excerpt is over 155 characters, written by hand. */
  metaDescriptions: {
    ioanaSpeed: 'A Romanian folk singer’s website: PageSpeed score up from 61 to 90, main content now visible in 3.2 seconds, not 7.9. What I measured and changed.',
    pilotMeta: 'A small-budget traffic pilot for a natural-stone company in Brașov: 855 visits, 0.88 lei per visit. What the figures show and what we don’t know.',
    stoneCalculator: 'A calculator on the website that gives a guide price for worktops, fireplaces, stairs and window sills before a quote request. Why and how it works.',
  },
  metaTitles: {
    // Romanian only (never shown in English): copied verbatim.
    metaAdsBudget: 'Buget Facebook Ads în 2026: cât să pui deoparte | Ribalta',
    ioanaSpeed: 'From 7.9 to 3.2 seconds: a faster mobile website | Ribalta',
    pilotMeta: '855 visits from 750 lei: a Meta Ads pilot | Ribalta',
    stoneCalculator: 'A website price calculator for natural stone | Ribalta',
    duplicateProfiles: 'Two Google profiles for one business | Ribalta',
    // Romanian only (never shown in English): copied verbatim.
    pageSpeed100: 'Scor 100 în PageSpeed: ce înseamnă și ce nu | Ribalta',
  },
  title: 'Facebook Ads budget in 2026',
  hero: {
    kicker: 'Article',
    publishedLabel: 'Published',
    rubricLabel: 'Column',
    readingLabel: 'Reading',
    authorLabel: 'Author',
    readingTime: '{minutes} min read',
  },
  toc: {
    title: 'Contents',
    label: 'Article contents',
  },
  cta: {
    eyebrow: 'A calculation for your business',
    title: 'Not sure how much to set aside?',
    text: 'Book a free 30-minute call. We do the calculation above together and I tell you honestly whether ads make sense right now.',
    button: 'Book a call',
    secondary: 'See the plan with ads',
    quickEyebrow: 'Let’s talk',
    quickText: 'Got a question about your website or your ads? Ask me on a free 30-minute call.',
  },
  author: {
    eyebrow: 'About the author',
    name: 'Laurențiu',
    role: 'Founder of Ribalta Studio',
    bio: 'I work directly with every client, from strategy to code and video. Here I write down what I learn from projects, so you can make good marketing decisions, even without me.',
    link: 'Who works on your project',
    portrait: '[Portret Laurențiu – de adăugat]',
  },
  related: {
    eyebrow: 'Further reading',
    title: 'Related articles',
  },
};
