// Servicii (Cuprins, /servicii). Voice: first person, short titles. Clitic hyphens use U+2011. Prices are NEVER typed here:
// they are read from content.plans; the pilot figures from content.pilot. Lemet Stone and BYG are not named on this page.
export const services = {
  meta: {
    title: 'Servicii: reclame, site-uri, video, social media | Ribalta',
    description: 'Meta Ads și Google Ads, site‑uri rapide, video și foto, strategie și social media. Patru servicii, un singur om, din Brașov. Prețuri la vedere.',
  },
  title: 'Ce fac pentru afacerea ta.',
  folio: 'Cuprins',
  hero: {
    eyebrow: 'Cuprins · Servicii',
    indexLabel: 'Cele patru servicii',
    lead: 'Patru servicii, un singur om. Alegi ce îți trebuie acum, iar restul îl adăugăm când ai nevoie. Lucrezi direct cu mine, de la strategie la cod și video.',
    primary: 'Programează un apel gratuit',
    secondary: 'Vezi prețurile',
  },
  /** The four lines of the Cuprins (data/disciplines.ts), each with the real work or a labelled empty frame beside it. */
  lines: {
    title: 'Cele patru servicii, cu lucrurile din ele',
    listLabel: 'Cele patru servicii',
    /** Next to the pilot figure: "{budget}" = content.pilot.metrics[1].value. */
    pilotLine: 'de vizite din {budget}',
    pilotSource: 'Meta Ads, mai 2026',
    pilotLink: 'Citește reportajul',
    slots: {
      reel: { label: '[Cadru din Reels – de adăugat]', note: 'cadru dintr‑un Reel real' },
      capture: { label: '[Captură reală – de adăugat]', note: 'captură reală dintr‑un proiect' },
    },
    items: {
      ads: { title: 'Reclame care aduc clienți', text: 'Meta Ads și Google Ads, cu cifrele puse pe masă în fiecare lună. Știi unde merge fiecare leu.' },
      web: { title: 'Site‑uri construite de la zero', text: 'Rapide pe telefon, clare și măsurate. Fără șabloane, fără pluginuri inutile.' },
      content: { title: 'Video și foto care vând', text: 'Reels, filmare și editare, făcute la tine în afacere. Oameni reali, nu imagini de stoc.' },
      strategy: { title: 'Strategie și social media', text: 'Mai întâi un plan, apoi un calendar și o comunitate care răspunde. Nu postăm la nimereală.' },
    },
  },
  list: {
    includesLabel: 'Include',
    priceOnCall: 'Preț stabilit pe apel',
    priceOnCallText: 'Depinde de domeniu și de obiectiv. Îți spun prețul exact după un apel de 30 de minute.',
    startingPrice: 'Preț de pornire',
    price: 'Preț',
    detailsCta: 'Vezi pagina serviciului',
    callCta: 'Discută pe apel',
    pricingCta: 'Vezi detaliile prețului',
  },
  principles: {
    folio: 'Principii',
    eyebrow: 'Principii · Cum gândesc',
    title: 'Marketing făcut cu cap.',
    intro: 'Patru reguli după care lucrez cu fiecare client, indiferent de serviciu.',
    listLabel: 'Patru principii',
  },
  audit: {
    folio: 'Auditul',
    eyebrow: 'Nu știi de unde să începi?',
    title: 'Începe cu un audit.',
    text: 'Primești în 48 de ore un raport video și scris despre ce funcționează și ce nu. Suma se scade din prima factură de abonament.',
    cta: 'Vezi detaliile auditului',
  },
};
