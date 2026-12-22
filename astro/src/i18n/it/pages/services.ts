import type { services as Ro } from '../../ro/pages/services';

// IT: the Services page (Sommario). Prices are read from content.plans, the pilot figures from content.pilot.
export const services: typeof Ro = {
  meta: {
    title: 'Brasov: pubblicità, siti web, video e social | Ribalta',
    description: 'Meta Ads e Google Ads, siti veloci, video e foto, strategia e social media. Quattro servizi, una sola persona, da Brașov. Prezzi in chiaro.',
  },
  title: 'Cosa faccio per la tua attività.',
  folio: 'Sommario',
  hero: {
    eyebrow: 'Sommario · Servizi',
    indexLabel: 'I quattro servizi',
    lead: 'Quattro servizi, una sola persona. Scegli quello che ti serve adesso, il resto lo aggiungiamo quando ne hai bisogno. Lavori direttamente con me, dalla strategia al codice e al video.',
    primary: 'Prenota una call gratuita',
    secondary: 'Vedi i prezzi',
  },
  lines: {
    title: 'I quattro servizi, con quello che contengono',
    listLabel: 'I quattro servizi',
    pilotLine: 'visite con {budget}',
    pilotSource: 'Meta Ads, maggio 2026',
    pilotLink: 'Leggi il reportage',
    slots: {
      reel: { label: '[Cadru din Reels – de adăugat]', note: 'fotogramma da un Reel reale' },
      capture: { label: '[Captură reală – de adăugat]', note: 'screenshot reale da un progetto' },
    },
    items: {
      ads: { title: 'Pubblicità che portano clienti', text: 'Meta Ads e Google Ads, con i numeri sul tavolo ogni mese. Sai dove va ogni centesimo.' },
      web: { title: 'Siti costruiti da zero', text: 'Veloci sul telefono, chiari e misurati. Niente template, niente plugin inutili.' },
      content: { title: 'Video e foto che vendono', text: 'Reels, riprese e montaggio, fatti nella tua attività. Persone vere, non immagini di stock.' },
      strategy: { title: 'Strategia e social media', text: 'Prima un piano, poi un calendario e una community che risponde. Non pubblichiamo a caso.' },
    },
  },
  list: {
    includesLabel: 'Include',
    priceOnCall: 'Prezzo definito in call',
    priceOnCallText: 'Dipende dal settore e dall’obiettivo. Ti dico il prezzo esatto dopo una call di 30 minuti.',
    startingPrice: 'Prezzo di partenza',
    price: 'Prezzo',
    detailsCta: 'Vedi la pagina del servizio',
    callCta: 'Parliamone in call',
    pricingCta: 'Vedi i dettagli del prezzo',
  },
  principles: {
    folio: 'Principi',
    eyebrow: 'Principi · Come ragiono',
    title: 'Marketing fatto con la testa.',
    intro: 'Quattro regole con cui lavoro con ogni cliente, qualunque sia il servizio.',
    listLabel: 'Quattro principi',
  },
  audit: {
    folio: 'L’audit',
    eyebrow: 'Non sai da dove cominciare?',
    title: 'Comincia con un audit.',
    text: 'In 48 ore ricevi un report video e scritto su cosa funziona e cosa no. L’importo si scala dalla prima fattura dell’abbonamento.',
    cta: 'Vedi i dettagli dell’audit',
  },
};
