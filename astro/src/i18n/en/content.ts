import type { content as Ro } from '../ro/content';

// EN: shared content (services, price plans, case cards, the anonymous pilot, image alts, post cards, process,
// principles). Same facts and prices as the Romanian source. BLAZ Concept, Soul Reset and the Romanian-only posts
// (pageSpeed100, metaAdsBudget, website, content) are drafts or RO-only: copied verbatim, never shown in English.
export const content: typeof Ro = {
  services: {
    socialMedia: {
      title: 'Social media',
      text: 'A 30-day content calendar, copy and design, posting and replies to comments. Pages that look cared for and show you are active.',
      includes: ['Strategy and a monthly calendar', 'Copy and design for posts', 'Community management', 'Monthly report'],
    },
    metaAds: {
      title: 'Meta Ads',
      text: 'Ads on Facebook, Instagram and Threads, built around one clear goal: messages, bookings or sales.',
      includes: ['Meta Pixel set up correctly', 'Campaigns and audiences tested', 'Weekly optimisation', 'Monthly report'],
    },
    googleAds: {
      title: 'Google Ads',
      text: 'Search, Performance Max and YouTube campaigns, for the people who are already looking for you.',
      includes: ['Keyword research', 'Search and Performance Max campaigns', 'Conversion tracking', 'Monthly report'],
    },
    content: {
      title: 'Content production',
      text: 'Real video and photos, shot at your place: Reels, UGC, carousels. No stock images.',
      includes: ['Reels and short video', 'Product and space photography', 'Carousels and ad materials'],
    },
    web: {
      title: 'Websites',
      text: 'Fast websites, written from scratch, that look good on a phone and turn visitors into clients.',
      includes: ['Structure built around your goals', 'Basic SEO', 'WhatsApp, call and form', 'GDPR and ANPC pages'],
    },
    strategy: {
      title: 'Strategy and audit',
      text: 'An honest audit of your online presence and a 3, 6 and 12-month plan. Before any execution.',
      includes: ['Audit delivered in 48 hours', 'Video and written report', '3, 6 and 12-month plan'],
    },
  },
  plans: {
    social: {
      name: 'Social media',
      prefix: 'from',
      amount: '490 €',
      period: '/month',
      summary: 'For businesses that want to show up consistently, without doing it themselves.',
      features: [
        '30-day content strategy and calendar',
        'Copy and design for posts',
        'Posting on your pages',
        'Community management',
        'Monthly report',
      ],
      fineprint: '',
    },
    socialAds: {
      name: 'Social media + ads',
      prefix: 'from',
      amount: '890 €',
      period: '/month',
      summary: 'Everything in Social media, plus Meta ads that bring in clients.',
      features: [
        'Everything in the Social media plan',
        'Meta Pixel set up correctly',
        'Meta Ads campaigns (Facebook, Instagram)',
        'Weekly optimisation',
      ],
      fineprint: 'The ad budget is paid separately, directly to Meta or Google.',
    },
    website: {
      name: 'Business website',
      prefix: 'from',
      amount: '1.200 €',
      period: '',
      summary: 'A fast, clear website that works for you, on a phone too.',
      features: [
        'The essential pages of your business',
        'Optimised for mobile',
        'Basic SEO',
        'WhatsApp, call and contact form',
        'GDPR and ANPC pages',
      ],
      fineprint: 'One-off payment.',
    },
    shop: {
      name: 'Online shop',
      prefix: 'from',
      amount: '2.500 €',
      period: '',
      summary: 'A website with products and orders, built with the same care for speed.',
      features: [],
      fineprint: 'One-off payment.',
    },
    audit: {
      name: 'Marketing audit',
      prefix: '',
      amount: '290 €',
      period: '',
      summary: 'An honest report on what works and what doesn’t, before you invest more.',
      features: [
        'Website, social pages and ads reviewed',
        'Delivered in 48 hours',
        'Video and written report',
        'Recommendations in order of priority',
      ],
      fineprint: 'Deducted from your first subscription invoice.',
    },
  },
  caseCategories: {
    all: 'All',
    site: 'Websites',
    social: 'Social media',
    ads: 'Ads',
  },
  cases: {
    // Draft, Romanian only (never shown in English): copied verbatim.
    blazConcept: {
      client: 'BLAZ Concept',
      logo: 'BLAZ Concept',
      sector: 'Case modulare pe structură metalică',
      result: '342 de cereri de ofertă, la 2,86 lei fiecare',
      summary:
        'În apte săptămâni, campaniile Meta pentru BLAZ Concept au adus 461 de cereri de ofertă și 9 apeluri, cu 2.064 de lei cheltuiți în reclame. Formularul a costat 2,86 lei pe cerere în prima campanie; apelul direct, 50 de lei.',
      metrics: [
        { value: '342', label: 'cereri de ofertă în prima campanie, la 2,86 lei fiecare' },
        { value: '71', label: 'oferte complete trimise până pe 18.12.2026' },
        { value: '2.064 lei', label: 'cheltuiți în reclame Meta, în apte săptămâni' },
      ],
    },
    // Draft, Romanian only (never shown in English): copied verbatim.
    soulReset: {
      client: 'Soul Reset',
      logo: 'Soul Reset',
      sector: 'Salon de masaj',
      location: 'Brașov',
      result: 'Salon construit de la zero: 19 recenzii Google de 5 stele',
      summary:
        'Soul Reset a pornit fără nume, fără site și fără profil pe Google. Pe 18.12.2026 avea o identitate completă, un site cu scor 100 din 100 în toate cele patru categorii PageSpeed și 19 recenzii de 5 stele de la clienți.',
      metrics: [
        { value: '19', label: 'recenzii de la clienți pe Google, nota 5,0' },
        { value: '100', label: 'din 100 în toate cele patru categorii PageSpeed, pe mobil' },
      ],
    },
    kokoro: {
      client: 'Kokoro',
      logo: 'Kokoro',
      sector: 'Ju-jitsu academy',
      location: 'Brașov',
      result: 'Google reviews from 101 to 131, in 10 weeks',
      summary:
        'Kokoro has hundreds of athletes with competition results. I moved it from the image of a club to that of an academy: I rebuilt the website, filmed and edited content in the gym and set up a simple system for reviews. In 10 weeks, the Google profile went from 101 to 131 reviews.',
      metrics: [
        { value: '101 → 131', label: 'Google reviews, between 06.10 and 18.12.2026' },
        { value: '4.8 → 4.9', label: 'Google profile rating, over the same period' },
        { value: '6.75%', label: 'CTR of the video, against 2.43% for the carousel, in the September campaign' },
      ],
    },
    ioanaBalan: {
      client: 'Ioana Bălan / Grand Music Events',
      logo: 'Ioana Bălan',
      sector: 'Romanian folk music singer',
      location: 'Bucharest',
      result: '20 county pages and a PageSpeed score from 61 to 90',
      summary:
        'Ioana Bălan sings at weddings, christenings and private events in several counties, but her website only talked about Bucharest. I rebuilt the website, added a page for each area where she performs and set up measurement, so we can see what each page brings in.',
      metrics: [
        { value: '20', label: 'county pages, plus a /zone/ hub' },
        { value: '61 → 90', label: 'PageSpeed performance score on mobile, home page' },
        { value: '≈ 57', label: 'pages indexed in Google (site: search, 18.12.2026)' },
      ],
    },
    bygTractari: {
      client: 'BYG Tractări Sibiu',
      logo: 'BYG Tractări',
      sector: 'Vehicle towing',
      location: 'Sibiu',
      result: '8 route pages, launched in October 2026',
      summary: 'A new website for a towing company in Sibiu, with 8 route pages for 8 countries. Launched in October 2026: no traffic results to show yet.',
      metrics: [
        { value: '8', label: 'route pages' },
        { value: '8', label: 'countries, one per page' },
        { value: 'Oct 2026', label: 'website launch' },
      ],
    },
  },
  pilot: {
    client: 'A natural-stone company in Brașov',
    when: 'May 2026',
    summary: 'A Meta Ads traffic pilot for a company that had never run ads before: the real price of a visit, before asking for leads.',
    costPerVisit: '0.88 lei',
    metrics: [
      { value: '855', label: 'loaded visits to the website, in May 2026' },
      { value: '750.70 lei', label: 'spent on Meta Ads, in a single traffic campaign' },
      { value: '0.88 lei', label: 'cost per visit; cost per link click: 0.68 lei' },
    ],
  },
  work: {
    kokoroDesktop: { alt: 'The kokoro.ro home page on desktop', caption: 'kokoro.ro, home page on desktop' },
    kokoroMobile: { alt: 'The kokoro.ro home page on a phone', caption: 'kokoro.ro on a phone' },
    kokoroPalmares: {
      alt: 'Kokoro social media creative: Adrian Bogluț with his World Championship medal and his record',
      caption: 'Social media creative: Adrian Bogluț’s record',
    },
    kokoroSensei: {
      alt: 'Kokoro creative: sensei Lucian Bogluț in a kimono, against the academy’s emblem',
      caption: 'Social media creative: sensei Lucian Bogluț',
    },
    ioanaDesktop: {
      alt: 'The ioana-balan.ro home page on desktop, with a dark background and a burgundy accent',
      caption: 'ioana-balan.ro, home page',
    },
    ioanaMobile: {
      alt: 'The ioana-balan.ro home page on a phone, with the WhatsApp booking button',
      caption: 'ioana-balan.ro on a phone',
    },
    ioanaZones: {
      alt: 'The areas served page on ioana-balan.ro, with the list of 20 counties',
      caption: 'The areas page: 20 counties, one page each',
    },
    ioanaOffers: {
      alt: 'The offers page on ioana-balan.ro, with the packages shown publicly',
      caption: 'The offers page, with public prices',
    },
    bygDesktop: { alt: 'The tractari-byg.ro home page on desktop', caption: 'tractari-byg.ro, home page' },
    bygMobile: {
      alt: 'The tractari-byg.ro home page on a phone, with the call and WhatsApp buttons',
      caption: 'tractari-byg.ro on a phone',
    },
    bygRoute: {
      alt: 'The Germany – Romania route page on tractari-byg.ro',
      caption: 'One of the 8 route pages: Germany – Romania',
    },
  },
  posts: {
    ioanaSpeed: {
      title: 'From 7.9 to 3.2 seconds. How I sped up a Romanian folk singer’s website',
      category: 'Case study',
      excerpt:
        'The performance score of a Romanian folk singer’s website went up from 61 to 90, and the main content now appears in 3.2 seconds, not 7.9. What I measured, what I changed and what the figures don’t show.',
    },
    pilotMeta: {
      title: '855 website visits from 750 lei. A Meta Ads pilot for a natural-stone company',
      category: 'Performance marketing',
      excerpt:
        'A small-budget traffic pilot for a natural-stone company in Brașov: 855 visits, 0.88 lei per visit. What the figures show, what we don’t know and why cost per visit matters, not just cost per click.',
    },
    stoneCalculator: {
      title: 'A price calculator on a natural-stone website. How I built it',
      category: 'Web and UX',
      excerpt:
        'A calculator right on the website that gives a guide price for worktops, fireplaces, stairs and window sills, before people ask for a quote. Why I built it, how it works and what we don’t know yet.',
    },
    duplicateProfiles: {
      title: 'Two Google profiles for the same business. Why it’s a problem and how to fix it',
      category: 'Strategy',
      excerpt:
        'How a duplicate profile appears on Google Maps, why it sends clients to the wrong page and what to check for your business.',
    },
    // Romanian only (never shown in English): copied verbatim.
    pageSpeed100: {
      title: 'Scor 100 în PageSpeed pentru un site de servicii. Ce înseamnă și ce nu',
      category: 'Web și UX',
      excerpt:
        'Ce măsoară PageSpeed, cum am ajuns la 100 la performanță, accesibilitate și bune practici și ce nu garantează un scor perfect.',
    },
    metaAdsBudget: {
      title: 'Buget Facebook Ads în 2026',
      category: 'Performance marketing',
      excerpt: 'Cât să pui deoparte pentru reclame, cum împarți bugetul și când are sens să‑l crești.',
    },
    website: {
      title: 'Site de prezentare vs landing page: ce îți trebuie de fapt ca să aduci clienți',
      category: 'Web și UX',
      excerpt: 'Diferența practică dintre un site de prezentare și un landing page, când are sens fiecare și cum eviți să plătești pentru ce nu îți trebuie.',
    },
    content: {
      title: 'Promovare online pentru cluburi sportive și săli: ce funcționează în 2026',
      category: 'Performance marketing',
      excerpt: 'Cum atragi membri noi într‑un club de arte marțiale, o sală sau o școală sportivă: ce canale folosești și ce greșeli costă înscrieri.',
    },
  },
  process: {
    steps: [
      { title: 'Discovery call', text: '30 minutes, free. I find out what you sell, to whom, and what hasn’t worked so far.' },
      { title: 'Audit and strategy', text: 'I look at what you already have and propose a clear plan, with priorities and a budget.' },
      { title: 'Execution', text: 'I build the website, the content and the campaigns. You work directly with me, no middlemen.' },
      { title: 'Monthly reporting', text: 'A short report you can actually follow: what worked, what didn’t and what comes next.' },
      { title: 'Optimisation', text: 'We keep what brings in clients, drop what doesn’t and grow step by step.' },
    ],
  },
  principles: [
    { title: 'Simplicity', text: 'No jargon and no needless complications. You always know what you pay for and why.' },
    { title: 'Organic foundation', text: 'Ads alone don’t sell. A well-kept profile and real reviews make the difference.' },
    { title: 'Authenticity', text: 'Real content, from your business. People feel the difference, and so do the algorithms.' },
    { title: 'Strategy before execution', text: 'I don’t start anything without an audit. First we understand, then we build.' },
  ],
};
