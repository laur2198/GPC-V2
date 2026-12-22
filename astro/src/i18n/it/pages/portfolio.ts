import type { portfolio as Ro } from '../../ro/pages/portfolio';

// IT: the Results / Reportage page. Client names, sectors and results live in content.cases.
export const portfolio: typeof Ro = {
  meta: {
    title: 'Brasov: risultati e reportage con numeri reali | Ribalta',
    description: 'Progetti raccontati come reportage: cosa ho trovato, cosa ho fatto, cosa è cambiato. Siti, pubblicità, video e social, con numeri misurati e fonte.',
  },
  title: 'Risultati',
  folio: 'Reportage',
  hero: {
    eyebrow: 'Reportage · Risultati',
    title: 'Risultati, con i numeri.',
    lead: 'Ogni progetto è scritto come un reportage: cosa ho trovato, cosa ho fatto, cosa è cambiato e cosa non sappiamo ancora. I numeri sono quelli misurati, senza abbellimenti.',
  },
  grid: {
    eyebrow: 'Reportage',
    title: 'Scegli cosa ti interessa.',
    filterLabel: 'Filtra i reportage per tipo di lavoro',
    filters: {
      all: 'Tutti',
      ads: 'Pubblicità',
      web: 'Siti',
      content: 'Video e foto',
      strategy: 'Strategia',
    },
    countOne: 'Viene mostrato 1 reportage',
    countMany: 'Vengono mostrati {n} reportage',
    servicesLabel: 'Cosa ho fatto',
    empty: 'Non ho ancora un reportage pubblicato in questa categoria. Parliamo della tua attività.',
    emptyAction: 'Vedi tutti i reportage',
  },
  blog: {
    folio: 'Dal blog',
    eyebrow: 'Reportage · Blog',
    title: 'Altri reportage, nel blog.',
    intro: 'Articoli scritti allo stesso modo: un numero misurato, la sua fonte e cosa non mostra.',
    all: 'Tutti gli articoli',
    listLabel: 'Reportage dal blog',
    read: 'Leggi il reportage',
    speedTitle: 'Da {before} a {after} secondi.',
    pilotTitle: '{visits} visite con {budget}.',
    calculatorTitle: 'Un calcolatore che risponde a «quanto costa?»',
    speedRubric: 'Reportage · Siti',
    pilotRubric: 'Reportage · Pubblicità',
    calculatorRubric: 'Reportage · Siti',
    speedMeta: 'Ioana Bălan, cantante di musica popolare',
    stoneMeta: 'Azienda di pietra naturale, Brașov',
    speedFigureLabel: 'secondi, caricamento sul telefono',
    unitSeconds: 's',
    pilotSlot: '[Fotografie reală de la client – de adăugat]',
    calculatorSlot: '[Captură calculator – de adăugat]',
  },
  note: {
    title: 'Come leggere i numeri',
    text: 'Ogni risultato su questa pagina è misurato negli account del cliente: recensioni, visite o costo per richiesta. Non prometto gli stessi numeri per la tua attività. Ognuno parte da un punto diverso, e in call ti dico sinceramente cosa è realistico.',
  },
};
