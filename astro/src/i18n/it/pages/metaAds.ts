import type { metaAds as Ro } from '../../ro/pages/metaAds';

// IT: the Meta Ads service page (Rubrica). The price and the pilot figures are read from content.*, never typed here.
export const metaAds: typeof Ro = {
  meta: {
    title: 'Brasov: Meta Ads, pubblicità che portano clienti | Ribalta',
    description: 'Pubblicità su Facebook e Instagram per messaggi, prenotazioni e vendite. Pixel configurato, ottimizzazione settimanale, report mensile. Lavori con me.',
  },
  title: 'Meta Ads',
  h1: 'Pubblicità Meta che portano clienti.',
  folio: 'Rubrica',
  hero: {
    eyebrow: 'Rubrica · Meta Ads',
    promise: 'Pubblicità su Facebook e Instagram che portano messaggi, prenotazioni e vendite, non solo like. Lavori direttamente con me e vedi i numeri ogni mese.',
    primary: 'Prenota una call gratuita',
    secondary: 'Vedi il prezzo',
    pilot: {
      kicker: 'Test Meta Ads · maggio 2026',
      sentence: 'visite al sito con {budget} spesi. Una visita è costata {cost} lei.',
      link: 'Leggi il reportage',
    },
  },
  deliverables: {
    folio: 'Cosa ricevi',
    eyebrow: 'Cosa ricevi',
    title: 'Tutto quello che riguarda le pubblicità, fatto da una sola persona.',
    intro: 'Non ricevi solo campagne avviate. Ricevi un sistema seguito ogni settimana e spiegato ogni mese.',
    items: [
      { title: 'Audit dell’account e del pixel', text: 'Controllo quello che hai già: l’account pubblicitario, il Meta Pixel e le vecchie campagne.' },
      { title: 'Tracciamento corretto delle conversioni', text: 'Configuro il Meta Pixel per sapere esattamente quale messaggio o quale vendita arriva dalle pubblicità.' },
      { title: 'Strategia di campagna e pubblici', text: 'Un obiettivo chiaro per ogni campagna e pubblici testati uno alla volta, non tutti insieme.' },
      { title: 'Testi e creatività per le pubblicità', text: 'Messaggi scritti per i tuoi clienti e materiali reali, dalla tua attività.' },
      { title: 'Ottimizzazione settimanale', text: 'Fermo quello che non va e sposto il budget su quello che porta risultati.' },
      { title: 'Report mensile, senza gergo', text: 'Quanto si è speso, cosa ha portato e cosa cambiamo il mese prossimo.' },
    ],
  },
  audience: {
    folio: 'Per chi',
    eyebrow: 'Per chi è',
    title: 'Fa per te se sei pronto a crescere.',
    forTitle: 'Fa per te, se',
    forItems: [
      'hai un’attività locale o un servizio che merita i suoi clienti',
      'vuoi messaggi, prenotazioni o vendite, non solo like',
      'puoi destinare alle pubblicità un budget mensile, separato dal compenso',
      'vuoi sapere esattamente dove vanno i soldi',
    ],
    notTitle: 'Non fa per te, se',
    notItems: [
      'cerchi risultati garantiti dalla prima settimana',
      'vuoi solo «mettere in evidenza» i post, senza strategia',
      'non puoi rispondere ai messaggi che arrivano dalle pubblicità',
    ],
  },
  steps: {
    folio: 'Come lavoriamo',
    eyebrow: 'Come lavoriamo',
    title: 'Dall’audit a campagne che portano clienti.',
    items: [
      { title: 'Audit', text: 'Controllo l’account, il pixel e quello che è stato fatto finora.' },
      { title: 'Strategia e creatività', text: 'Definiamo l’obiettivo, i pubblici e i messaggi. Preparo i materiali.' },
      { title: 'Lancio e test', text: 'Avvio le campagne e testo pubblici e messaggi uno alla volta.' },
      { title: 'Ottimizzazione e report', text: 'Aggiusto ogni settimana e ti mando il report mensile, scritto in modo chiaro.' },
    ],
  },
  relatedCase: {
    folio: 'Reportage',
    eyebrow: 'Reportage · Pubblicità',
    title: 'Come funziona in pratica.',
    intro: 'Un test di traffico per un’azienda di Brașov. I numeri sono reali, con fonte e periodo.',
    metricsLabel: 'I numeri del test',
    reportTitle: '{visits} visite con {budget}.',
    slot: '[Fotografie reală de la client – de adăugat]',
    read: 'Leggi il reportage',
  },
  faq: {
    folio: 'Domande',
    eyebrow: 'Domande frequenti',
    title: 'Cosa mi chiedono su Meta Ads.',
    items: [
      {
        q: 'Di quanto budget pubblicitario ho bisogno?',
        a: 'Dipende dall’obiettivo, dalla zona e da quanto è competitivo il tuo settore. Definiamo insieme un budget di partenza in call. Il budget si paga direttamente a Meta, separato dal mio compenso.',
      },
      {
        q: 'In quanto tempo vedo i risultati?',
        a: 'Le prime settimane sono di test: scopriamo quali pubblici e quali messaggi funzionano. A ogni report ti dico apertamente cosa vediamo, senza promesse vuote.',
      },
      {
        q: 'Puoi lavorare nel mio account pubblicitario esistente?',
        a: 'Sì. L’account, la pagina e il pixel restano tuoi. Cominciamo con un audit e teniamo quello che funziona.',
      },
      {
        q: 'Cosa succede se le pubblicità non funzionano?',
        a: 'Ottimizzo ogni settimana: fermo quello che non porta risultati e provo altro. Se il problema sta altrove (sito, pagine, offerta), te lo dico direttamente.',
      },
      {
        q: 'Mi servono anche i social media, non solo le pubblicità?',
        a: 'Le pubblicità da sole non vendono. Le persone passano dalla tua pagina prima di scriverti, quindi un profilo curato aiuta le pubblicità a convertire. Per questo il pacchetto unisce le due cose.',
      },
    ],
  },
  price: {
    folio: 'Prezzo',
    eyebrow: 'Prezzo di partenza',
    title: 'Meta Ads è nel pacchetto Social media + pubblicità.',
    text: 'Le pubblicità da sole non vendono: le persone passano dalla tua pagina prima di scriverti. Per questo le vendo insieme ai social media.',
    cta: 'Prenota una call gratuita',
    secondary: 'Vedi tutti i prezzi',
  },
};
