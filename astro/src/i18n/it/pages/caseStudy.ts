import type { caseStudy as Ro } from '../../ro/pages/caseStudy';

// IT: the case-study (reportage) page labels and the short BYG Tractări template. `stories` (the long case pages, drafts
// included) is left out on purpose: it falls back to Romanian. Bracketed [… — de completat] placeholders stay in Romanian.
export const caseStudy: Omit<typeof Ro, 'stories'> = {
  /** Meta description of each case page, written by hand (≤ 155 characters: the build fails above that). */
  metaByCase: {
    kokoro: 'Kokoro Ju Jitsu Academy, Brasov: da club sportivo ad accademia. Nuova identità, sito WordPress fatto da zero e un piano di contenuti di 14 giorni.',
    ioanaBalan: 'Ioana Bălan, cantante di musica popolare di Bucarest: nuovo sito, 20 pagine locali, una per provincia, prezzi pubblici e prenotazione su WhatsApp.',
    bygTractari: 'BYG Tractări Sibiu: nuovo sito con 8 pagine di tratta, una per ogni Paese delle sue tratte verso la Romania. Online da ottobre 2026.',
  },
  legacy: { website: 'Sito', services: 'Cosa ho consegnato', status: 'Stato', gallery: 'Galleria', galleryTitle: 'Il progetto in immagini' },
  documentTitle: '{client} — caso studio',
  folio: 'Reportage',
  hero: {
    rubric: 'Reportage',
    openingLabel: 'L’immagine di apertura del reportage',
  },
  facts: {
    title: 'La scheda del reportage',
    client: 'Cliente',
    city: 'Città',
    services: 'Servizi',
    period: 'Periodo',
    toc: 'In questo reportage',
  },
  report: {
    kicker: 'Il numero del reportage',
    source: 'Fonte',
    period: 'Periodo',
    moreTitle: 'Altri numeri del reportage',
    byCase: {
      blazConcept: { source: 'Meta Ads', figurePeriod: '30.10 – 18.12.2026', period: 'settembre – dicembre 2026' },
      soulReset: { source: 'Google Maps', figurePeriod: 'situazione al 18.12.2026', period: 'settembre – dicembre 2026' },
      kokoro: { source: 'Google Maps', figurePeriod: '06.10 – 18.12.2026', period: 'settembre – dicembre 2026' },
      ioanaBalan: { source: 'progetto consegnato', figurePeriod: 'pubblicate il 12.10.2026', period: 'settembre – dicembre 2026' },
      bygTractari: { source: 'progetto consegnato', figurePeriod: 'lanciato a ottobre 2026', period: 'ottobre 2026' },
    },
  },
  story: {
    tableHint: 'La tabella scorre di lato: trascinala con il dito.',
  },
  classicSections: {
    challengeEyebrow: 'La sfida',
    workEyebrow: 'Cosa ho fatto',
    realWork: {
      eyebrow: 'Il lavoro reale',
      title: 'Il progetto, così com’è',
      slotLabel: '[Captură reală – de adăugat]',
      slots: {
        bygTractari: 'risultati da Google, dopo i primi mesi',
      },
    },
  },
  next: {
    eyebrow: 'Il prossimo reportage',
    action: 'Leggi il reportage',
    backToAll: 'Tutti i reportage',
  },
  cases: {
    bygTractari: {
      challenge: {
        title: 'Chi cerca un carro attrezzi per un altro paese cerca la tratta esatta',
        paragraphs: [
          'BYG Tractări Sibiu fa trasporti con carro attrezzi da Sibiu, anche su tratte internazionali.',
          'Chi ha bisogno di un traino oltre confine cerca la tratta esatta, non solo «carro attrezzi Sibiu». Ogni tratta aveva bisogno della sua pagina.',
        ],
        placeholder: '[Situația de pornire în detaliu: site anterior, de unde veneau cererile — de completat]',
      },
      work: {
        title: 'Un sito nuovo, con una pagina per ogni tratta',
        intro: 'Ho costruito il sito da zero, semplice e veloce, con le pagine delle tratte al centro.',
        items: [
          {
            title: 'Sito nuovo',
            text: 'Costruito in Astro, senza CMS e senza plugin: veloce sul telefono, dove si cerca un carro attrezzi.',
          },
          {
            title: '8 pagine di tratta',
            text: 'Una pagina per ciascuno degli 8 paesi, per chi cerca un traino su quella tratta.',
          },
          {
            title: 'Lancio',
            text: 'Il sito è stato lanciato a ottobre 2026. Ora si misura: i primi numeri compaiono qui quando ci sono.',
          },
        ],
        placeholder: 'Le 8 tratte verso la Romania: Germania, Austria, Paesi Bassi, Belgio, Francia, Italia, Repubblica Ceca, Polonia.',
      },
      results: {
        eyebrow: 'Cosa ho consegnato',
        title: 'Cosa ho consegnato. I risultati arrivano dopo.',
        note: 'Il sito è online da poco, quindi non ho ancora risultati di traffico da mostrare. Li aggiungo qui quando ci sono, senza abbellimenti.',
      },
    },
  },
};
