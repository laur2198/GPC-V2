import type { ArticleContent } from '../../richBlocks';

// IT: the anonymous Meta Ads traffic pilot (same blocks as ro/articles/pilotMeta.ts; figures, period and source unchanged).
export const pilotMeta: ArticleContent = {
  intro: [
    {
      p: 'Con 750 lei spesi in Meta Ads a maggio 2026, il sito di un’azienda di pietra naturale di Brașov ha ricevuto 855 visite, cioè circa 0,88 lei a visita. Non è un risultato spettacolare: è un prezzo di partenza realistico per un’azienda che non aveva mai fatto pubblicità.',
    },
  ],
  sections: [
    {
      title: 'Perché un pilota di traffico',
      blocks: [
        {
          p: 'L’azienda vende piani di lavoro, caminetti, scale e davanzali in pietra. L’account pubblicitario non aveva storico, quindi non sapevamo quanto costasse portare sul sito una persona interessata. Sono partito con una sola campagna di traffico, con un budget piccolo, per scoprire il costo reale prima di puntare ai lead.',
        },
      ],
    },
    {
      title: 'I risultati',
      blocks: [
        {
          table: {
            caption: 'Pilota di traffico Meta Ads, maggio 2026',
            head: ['Indicatore', 'Valore'],
            rows: [
              ['Spesa', '750,70 lei'],
              ['Visite caricate sul sito (landing page views)', '855'],
              ['Costo per visita', '0,88 lei'],
              ['Clic sul link', '1.097'],
              ['Costo per clic sul link', '0,68 lei'],
              ['CTR sul link', '2,03%'],
              ['Costo per 1.000 impression (CPM)', '13,86 lei'],
            ],
          },
        },
        { note: 'Campagna di traffico, conclusa il 18/05/2026. Fonte: export di Meta Ads.' },
      ],
    },
    {
      title: 'Due cose che abbiamo verificato prima di scriverle',
      blocks: [
        {
          points: [
            {
              title: 'Un clic non è una visita.',
              text: 'Su 1.097 clic, 855 hanno portato a una pagina caricata. Gli altri sono andati via prima che il sito si aprisse. Per questo riportiamo il costo per visita (0,88 lei), non solo il costo per clic (0,68 lei).',
            },
            {
              title: '«Tutti i clic» gonfiano i risultati.',
              text: 'Meta conta anche i clic sulla foto o sul nome della pagina. Sullo stesso account il costo su tutti i clic risultava più basso del costo per clic sul link, e in un report avrebbe fatto più bella figura. Non lo usiamo.',
            },
          ],
        },
      ],
    },
    {
      title: 'Cosa non sappiamo',
      blocks: [
        {
          points: [
            {
              title: 'Quante richieste di preventivo sono arrivate da queste visite.',
              text: 'La campagna era di traffico, non di lead, e non abbiamo il numero di richieste arrivate in quel periodo.',
            },
            {
              title: 'Cosa hanno fatto i visitatori sul sito.',
              text: 'Per saperlo serve GA4 configurato con gli eventi (form inviato, chiamata, WhatsApp).',
            },
          ],
        },
      ],
    },
    {
      title: 'Cosa ti dice per la tua attività',
      blocks: [
        {
          p: 'Se parti con la pubblicità, un piccolo pilota di traffico ti dà il prezzo di una visita nel tuo mercato. Con quel prezzo puoi calcolare quanto ti costerebbe un cliente, se sai quale percentuale di visitatori chiede un preventivo.',
        },
        { cta: 'Vuoi sapere quanto ti costerebbe un cliente dalla pubblicità? Prenota una call di 30 minuti.' },
      ],
    },
  ],
};
