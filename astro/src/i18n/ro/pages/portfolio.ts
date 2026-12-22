// Rezultate / Reportaje (/portofoliu). Client names, sectors and results live in content.cases; the filter labels are
// here (they follow data/disciplines.ts). Only the figures listed in design_planning.md §7 may appear here.
export const portfolio = {
  meta: {
    title: 'Rezultate: reportaje cu cifre reale | Ribalta Studio',
    description: 'Proiecte scrise ca reportaje: ce am găsit, ce am făcut, ce s‑a schimbat. Site‑uri, reclame, video și social media, cu cifre măsurate și sursă.',
  },
  /** Page title (browser tab, breadcrumb): the menu calls the page "Rezultate". */
  title: 'Rezultate',
  /** Editorial folio in the left margin. */
  folio: 'Reportaje',
  hero: {
    eyebrow: 'Reportaje · Rezultate',
    title: 'Rezultate, cu cifre.',
    lead: 'Fiecare proiect e scris ca un reportaj: ce am găsit, ce am făcut, ce s‑a schimbat și ce nu știm încă. Cifrele sunt cele măsurate, fără înfrumusețări.',
  },
  grid: {
    eyebrow: 'Reportaje',
    title: 'Alege ce te interesează.',
    filterLabel: 'Filtrează reportajele după tipul de lucrare',
    /** Chip labels: the four lines of the cover's Cuprins (data/disciplines.ts) plus "all". */
    filters: {
      all: 'Toate',
      ads: 'Reclame',
      web: 'Site‑uri',
      content: 'Video și foto',
      strategy: 'Strategie',
    },
    countOne: 'Se afișează 1 reportaj',
    countMany: 'Se afișează {n} reportaje',
    servicesLabel: 'Ce am făcut',
    empty: 'Încă nu am un reportaj publicat în categoria asta. Hai să vorbim despre afacerea ta.',
    emptyAction: 'Vezi toate reportajele',
  },
  /** Reports that live in the blog (published articles): keeps the page full when the drafts are hidden. */
  blog: {
    folio: 'Din blog',
    eyebrow: 'Reportaje · Blog',
    title: 'Mai multe reportaje, în blog.',
    intro: 'Articole scrise la fel: o cifră măsurată, sursa ei și ce nu arată ea.',
    all: 'Toate articolele',
    listLabel: 'Reportaje din blog',
    read: 'Citește reportajul',
    /** "{before}" and "{after}" = the LCP in seconds (data/figures.ts). */
    speedTitle: 'De la {before} la {after} secunde.',
    /** "{visits}" and "{budget}" come from content.pilot.metrics. */
    pilotTitle: '{visits} de vizite din {budget}.',
    calculatorTitle: 'Un calculator care răspunde la „cât costă?”',
    speedRubric: 'Reportaj · Site‑uri',
    pilotRubric: 'Reportaj · Reclame',
    calculatorRubric: 'Reportaj · Site‑uri',
    speedMeta: 'Ioana Bălan, solistă de muzică populară',
    stoneMeta: 'Firmă de piatră naturală, Brașov',
    speedFigureLabel: 'secunde, încărcarea pe telefon',
    unitSeconds: 's',
    pilotSlot: '[Fotografie reală de la client – de adăugat]',
    calculatorSlot: '[Captură calculator – de adăugat]',
  },
  note: {
    title: 'Cum citești cifrele',
    text: 'Fiecare rezultat de pe pagină e măsurat în conturile clientului: recenzii, vizite sau cost per cerere. Nu promit aceleași cifre pentru afacerea ta. Fiecare pornește din alt loc, iar pe apel îți spun sincer ce e realist.',
  },
};
