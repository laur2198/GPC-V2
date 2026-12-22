import type { about as Ro } from '../../ro/pages/about';

// EN: the About page (Editorial). letter.quote is a faithful translation of the founder's own sentence.
export const about: typeof Ro = {
  meta: {
    title: 'Brasov marketing studio: about Laurențiu Bogdan | Ribalta',
    description: 'One person, from strategy to code and video. Who I am, where the name Ribalta comes from and how I work, from Brașov, in Romanian, Italian or English.',
  },
  title: 'Who works on your project? Me.',
  folio: 'Editorial',
  hero: {
    eyebrow: 'Editorial · About',
    lead: 'One person, from strategy to code and video. Here you find out who I am, where the names come from and how I work.',
    primary: 'Book a free call',
    secondary: 'See how I work',
    factsLabel: 'About the author',
    facts: {
      nameLabel: 'Name',
      name: 'Laurențiu Bogdan',
      roleLabel: 'Role',
      role: 'Founder, the only person in the studio',
      cityLabel: 'City',
      city: 'Brașov',
      languagesLabel: 'Languages',
      hoursLabel: 'Hours',
    },
  },
  letter: {
    folio: 'The letter',
    eyebrow: 'The letter',
    title: 'A few lines from me.',
    quote: 'I want to build a future here, in Romania, and help the businesses that need me grow.',
    paragraphs: [
      'I’m Laurențiu. I work directly with every client, from the first call to the last report: no middlemen and no jargon. I tell you what works and what doesn’t, even if it means less work for me.',
      'I speak to you in Romanian, Italian or English. I work from Brașov, for businesses all over Romania, in Italy and in the UK.',
    ],
    signature: 'Laurențiu Bogdan',
    portraitLabel: '[Portret Laurențiu – de adăugat]',
    portraitNote: 'a real photo, not a generated image',
    portraitCaption: 'Laurențiu Bogdan · founder of Ribalta Studio · Brașov',
    cta: 'Book a free call',
  },
  name: {
    folio: 'The name',
    eyebrow: 'The story of the name',
    title: 'Where the two names come from.',
    listLabel: 'The two names',
    items: [
      {
        word: 'ribalta',
        gloss: 'Italian · the footlights',
        text: 'Ribalta is the footlights at the front of a theatre stage: the place reached by whoever deserves to be seen. That’s what I want for the businesses I work with. They are good at what they do, and I help them look it.',
      },
      {
        word: 'Laurențiu',
        gloss: 'from the Latin Laurentius · laurel',
        text: 'My name comes from the Latin Laurentius, linked to the laurel, the crown of the winners. I like how well it fits: here, victory is measured in figures, not in promises.',
      },
    ],
    closing: 'Two names, one idea: being seen for what you do well.',
  },
  roles: {
    folio: 'Who does what',
    eyebrow: 'Who does what',
    title: 'Five roles, one person.',
    intro: 'In an agency, every role is a different person. Here nothing gets lost between people, because there aren’t several people.',
    listLabel: 'The roles in your project',
    name: 'Laurențiu',
    items: [
      { role: 'Strategy and audit', note: 'The first call and the 3, 6 and 12-month plan' },
      { role: 'Website and code', note: 'Written from scratch, fast on a phone' },
      { role: 'Video and photos', note: 'Shot at your place, no stock images' },
      { role: 'Ads', note: 'Meta Ads and Google Ads' },
      { role: 'Monthly report', note: 'In plain words, from the same person' },
    ],
    footnote: 'You work directly with me. No account manager, no middlemen.',
  },
  values: {
    folio: 'Principles',
    eyebrow: 'What matters to me',
    title: 'Three things I don’t negotiate on.',
    items: [
      {
        title: 'Honesty',
        text: 'I tell you what works and what doesn’t, even if it means less work for me. I don’t promise results I can’t control.',
      },
      {
        title: 'Transparency',
        text: 'Public prices, reports you understand, and the domain and accounts stay in your name. No hidden costs.',
      },
      {
        title: 'Handmade work',
        text: 'Real content, from your business, and code written for you. Templates and bought photos can’t set you apart from the competition.',
      },
    ],
  },
  studio: {
    folio: 'Brașov',
    eyebrow: 'The studio',
    title: 'I work from Brașov, for clients anywhere.',
    text: 'The studio is in Brașov. From here I work with businesses all over Romania and with clients in Italy and the UK, by call, email or WhatsApp.',
    cityLabel: 'Brașov',
    citySlot: '[Brașov – fotografie reală de adăugat]',
    cityNote: 'a real photo of Brașov',
    cityCaption: 'Brașov, the studio’s city',
    workSlot: '[Laurențiu la lucru – fotografie reală de adăugat]',
    workNote: 'a real photo from work',
    workCaption: 'Laurențiu, at work',
  },
  languages: {
    folio: 'Languages',
    eyebrow: 'Languages',
    title: 'I work in Romanian, Italian and English.',
    intro: 'Websites, copy and ads can be in any of the three languages, or in all of them.',
    listLabel: 'The languages I work in',
    items: [
      { code: 'RO', name: 'Română', text: 'For businesses in Romania, from Brașov to anywhere in the country.' },
      { code: 'IT', name: 'Italiano', text: 'For clients in Italy and for the Romanian businesses there.' },
      { code: 'EN', name: 'English', text: 'For international clients and for the Romanian community in the UK.' },
    ],
    cta: 'See the work process',
  },
};
