// Coperta (Acasă, /). Voice: first person singular ("lucrez direct cu tine"), short titles with verbs and figures.
// Clitic hyphens use U+2011 (never break a line). Every figure comes from data/figures.ts or content.* (pilot, cases): a
// number is never typed twice; placeholders such as {after} and {before} are filled by the sections. Lemet Stone is never
// named; BYG, Kokoro and drafts are not on the cover. See design_planning.md §6 and the brief §5.
export const home = {
  /** <title> and meta description (SEO: title < 60, description < 155 characters). */
  meta: {
    title: 'Agenție de marketing și site-uri în Brașov | Ribalta Studio',
    description: 'Site‑uri rapide, reclame Meta și Google, video și social media pentru afaceri bune din România. Lucrezi direct cu mine, din Brașov.',
  },
  title: 'Afaceri bune, puse în valoare.',
  hero: {
    eyebrow: 'Studio de marketing și web · Brașov',
    sub: 'Site‑uri, reclame, video și social media pentru afaceri care sunt bune la ce fac și vor să și arate așa. Lucrezi direct cu mine, în română, italiană sau engleză.',
    primary: 'Programează un apel gratuit',
    secondary: 'Vezi prețurile',
    trust: ['apel gratuit de 30 de minute', 'răspuns în 24 de ore lucrătoare', 'lucrezi direct cu mine'],
    /** The three languages, shown in short (Despre / Studio). */
    languages: 'RO · IT · EN',
  },
  /** The cover report: the number is read from data/figures.ts (speedFigure). */
  cover: {
    folio: 'Coperta',
    kicker: 'Reportajul de copertă',
    unit: 's',
    /** "{after}" and "{before}" = the LCP in seconds, formatted. */
    sentence: 'Site‑ul Ioanei Bălan se încarcă acum pe telefon în {after} secunde. Înainte: {before}.',
    title: 'Comparator înainte / după',
    before: 'Înainte',
    after: 'Acum',
    scale: 'scală {max} s',
    source: 'PageSpeed Insights, mobil, 14.09 și 18.12.2026',
    link: 'Citește reportajul',
  },
  portrait: {
    folio: 'Omul la vedere',
    kicker: 'Omul la vedere',
    name: 'Laurențiu Bogdan',
    quote: 'Lucrez direct cu fiecare client, de la strategie la cod și video.',
    whatsapp: 'WhatsApp',
    place: 'Brașov',
    timeLabel: 'ora locală',
    portraitSlot: '[Portret Laurențiu – de adăugat]',
    portraitNote: 'fotografie reală, nu imagine generată',
    workSlot: '[Laurențiu filmând pentru un client – de adăugat]',
    workNote: 'fotografie reală de la lucru',
  },
  /** Cuprins: the four services as a table of contents. */
  contents: {
    folio: 'Cuprins',
    eyebrow: 'Cuprins · Servicii',
    title: 'Ce fac pentru afacerea ta.',
    intro: 'Patru servicii, la fel de importante. Lucrezi cu o singură persoană, de la strategie la cod și video.',
    listLabel: 'Cele patru servicii',
    /** The pilot's figure next to "Reclame": "{visits} vizite din {budget}". */
    pilotLine: 'de vizite din {budget}',
    pilotSource: 'Meta Ads, mai 2026',
    seeService: 'Vezi serviciul',
    slots: {
      reel: { label: '[Cadru din Reels – de adăugat]', note: 'cadru dintr‑un Reel real' },
      capture: { label: '[Captură reală – de adăugat]', note: 'captură reală dintr‑un proiect' },
    },
    shotCaption: 'ioana-balan.ro, pagina principală',
    items: {
      ads: { title: 'Reclame care aduc clienți', text: 'Meta Ads și Google Ads, cu cifrele puse pe masă în fiecare lună.' },
      web: { title: 'Site‑uri construite de la zero', text: 'Astro sau WordPress, rapide și măsurate.' },
      content: { title: 'Video și foto care vând', text: 'Reels, UGC, filmare și editare.' },
      strategy: { title: 'Strategie și social media', text: 'Plan, calendar, comunitate.' },
    },
  },
  /** "Te recunoști?": four problems I hear most. */
  problems: {
    folio: 'Probleme',
    eyebrow: 'Probleme frecvente',
    title: 'Te recunoști?',
    intro: 'Patru probleme pe care le aud cel mai des.',
    listLabel: 'Patru probleme frecvente',
    items: [
      'Reclame care costă, dar nu aduc clienți.',
      'Site lent sau învechit.',
      'Social media fără plan.',
      'Nu știi ce funcționează și ce nu.',
    ],
  },
  /** Reportaje recente: ONLY what is published (the Ioana speed article, the anonymous pilot, the anonymous calculator). */
  reports: {
    folio: 'Reportaje',
    eyebrow: 'Reportaje · Rezultate',
    title: 'Reportaje recente.',
    all: 'Toate reportajele',
    listLabel: 'Reportaje recente',
    read: 'Citește reportajul',
    /** "{before}" and "{after}" = the LCP in seconds, formatted (data/figures.ts). */
    speedTitle: 'De la {before} la {after} secunde.',
    items: {
      ioanaSpeed: {
        rubric: 'Reportaj · Site‑uri',
        meta: 'Ioana Bălan, solistă de muzică populară',
        figureLabel: 'secunde, încărcarea pe telefon',
      },
      pilotMeta: {
        rubric: 'Reportaj · Reclame',
        /** "{visits}" and "{budget}" come from content.pilot.metrics. */
        title: '{visits} de vizite din {budget}.',
        meta: 'Firmă de piatră naturală, Brașov',
        slot: '[Fotografie reală de la client – de adăugat]',
      },
      stoneCalculator: {
        rubric: 'Reportaj · Site‑uri',
        title: 'Un calculator care răspunde la „cât costă?”',
        meta: 'Firmă de piatră naturală, Brașov',
        slot: '[Captură calculator – de adăugat]',
      },
    },
  },
  /** Cifrele lunii: two comparators. */
  figures: {
    folio: 'Cifrele lunii',
    eyebrow: 'Cifrele lunii · Rezultate',
    title: 'Cifre reale, cu sursă.',
    intro: 'Fiecare cifră are sursa și perioada ei sub ea. Fără rotunjiri favorabile.',
    speed: {
      kicker: 'Viteza pe telefon',
      title: 'Se încarcă de aproape 2,5 ori mai repede.',
      lcp: 'Conținutul principal, în secunde',
      score: 'Scor PageSpeed, din 100',
      before: 'Înainte',
      after: 'Acum',
      scaleSeconds: 'scală {max} s',
      scaleScore: 'scală {max}',
      unitSeconds: 's',
      source: 'Ioana Bălan · PageSpeed Insights, mobil, 14.09 și 18.12.2026',
    },
    pilot: {
      kicker: 'Pilot de trafic · Meta Ads',
      title: 'Un click nu e o vizită.',
      click: 'Pe click',
      visit: 'Pe vizită',
      unit: 'lei',
      scale: 'scală {max} lei',
      note: 'Nu e un înainte/după: sunt două costuri diferite din aceeași campanie. Costul pe vizită e mai mare, pentru că nu fiecare click duce la o pagină încărcată.',
      source: 'Firmă de piatră naturală, Brașov · export Meta Ads, mai 2026',
    },
  },
  process: {
    folio: 'Procesul',
    eyebrow: 'Procesul',
    title: 'Cinci pași, fără surprize.',
    intro: 'De la primul apel la primul raport, știi mereu ce urmează.',
  },
  subscriptions: {
    folio: 'Abonamente',
    eyebrow: 'Abonamente · Prețuri',
    /** "{amount}" = the monthly price from content.plans.social. */
    title: 'De la {amount} pe lună.',
    intro: 'Nu suntem plătitori de TVA, deci prețurile afișate sunt finale.',
    cadenceMonthly: 'Lunar',
    cadenceOnce: 'O singură plată',
    listLabel: 'Cele trei prețuri principale',
    all: 'Vezi toate prețurile',
  },
  editorial: {
    folio: 'Editorial',
    eyebrow: 'Editorial · Despre',
    title: 'O scrisoare scurtă.',
    /** The founder's own sentence: do not reword. */
    quote: 'Vreau să construiesc un viitor aici, în România, și să ajut afacerile care au nevoie de mine să crească.',
    text: 'Sunt Laurențiu. Lucrez direct cu fiecare client, de la primul apel până la ultimul raport: fără intermediari și fără jargon. Îți vorbesc în română, italiană sau engleză.',
    signature: 'Laurențiu Bogdan',
    cta: 'Programează un apel gratuit',
    more: 'Citește despre mine',
  },
};
