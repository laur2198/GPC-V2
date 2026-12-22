import type { caseStudy as Ro } from '../../ro/pages/caseStudy';

// EN: the case study (report) page template labels and the short BYG Tractări page. `stories` (the long case pages)
// are drafts and stay Romanian only, so they are not part of this file.
export const caseStudy: Omit<typeof Ro, 'stories'> = {
  metaDescription: '{client}, {sector}: {result}. What I found, what I did, what changed.',
  legacy: { website: 'Website', services: 'What I delivered', status: 'Status', gallery: 'Gallery', galleryTitle: 'The project in pictures' },
  documentTitle: '{client} case study',
  folio: 'Report',
  hero: {
    rubric: 'Report',
    openingLabel: 'The report’s opening image',
  },
  facts: {
    title: 'Report fact sheet',
    client: 'Client',
    city: 'City',
    services: 'Services',
    period: 'Period',
    toc: 'In this report',
  },
  report: {
    kicker: 'The report’s figure',
    source: 'Source',
    period: 'Period',
    moreTitle: 'More figures from the report',
    byCase: {
      blazConcept: { source: 'Meta Ads', figurePeriod: '30.10 – 18.12.2026', period: 'September – December 2026' },
      soulReset: { source: 'Google Maps', figurePeriod: 'as of 18.12.2026', period: 'September – December 2026' },
      kokoro: { source: 'Google Maps', figurePeriod: '06.10 – 18.12.2026', period: 'September – December 2026' },
      ioanaBalan: { source: 'delivered project', figurePeriod: 'published on 12.10.2026', period: 'September – December 2026' },
      bygTractari: { source: 'delivered project', figurePeriod: 'launched in October 2026', period: 'October 2026' },
    },
  },
  story: {
    tableHint: 'The table scrolls sideways: swipe it with your finger.',
  },
  classicSections: {
    challengeEyebrow: 'The challenge',
    workEyebrow: 'What I did',
    realWork: {
      eyebrow: 'The real work',
      title: 'The project, as it looks',
      slotLabel: '[Captură reală – de adăugat]',
      slots: {
        bygTractari: 'results from Google, after the first months',
      },
    },
  },
  next: {
    eyebrow: 'Next report',
    action: 'Read the report',
    backToAll: 'All reports',
  },
  cases: {
    bygTractari: {
      challenge: {
        title: 'A tow to another country is searched for by the exact route',
        paragraphs: [
          'BYG Tractări Sibiu tows vehicles from Sibiu, including on international routes.',
          'Someone who needs a tow across the border searches for the exact route, not just “towing Sibiu”. Each route needed its own page.',
        ],
        placeholder: '[Situația de pornire în detaliu: site anterior, de unde veneau cererile — de completat]',
      },
      work: {
        title: 'A new website, with a page for every route',
        intro: 'I built the website from scratch, simple and fast, with the route pages at its centre.',
        items: [
          {
            title: 'New website',
            text: 'Built in Astro, with no CMS and no plugins: fast on a phone, where people search for a tow.',
          },
          {
            title: '8 route pages',
            text: 'One page for each of the 8 countries, for anyone searching for a tow on that route.',
          },
          {
            title: 'Launch',
            text: 'The website launched in October 2026. Measurement comes next: the first figures appear here once they exist.',
          },
        ],
        placeholder: 'The 8 routes to Romania: Germany, Austria, the Netherlands, Belgium, France, Italy, Czechia, Poland.',
      },
      results: {
        eyebrow: 'Deliverables',
        title: 'What I delivered. The results come later.',
        note: 'The website launched only recently, so I don’t have traffic results to show yet. I’ll add them here once they exist, with no embellishment.',
      },
    },
  },
};
