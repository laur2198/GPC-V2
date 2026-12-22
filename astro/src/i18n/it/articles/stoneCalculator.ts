import type { ArticleContent } from '../../richBlocks';

// IT: the anonymous natural-stone price calculator (same blocks as ro/articles/stoneCalculator.ts). The slot label
// stays in Romanian on purpose: code detects it by its words.
export const stoneCalculator: ArticleContent = {
  intro: [
    {
      p: 'La prima domanda di molti clienti di un’azienda di pietra naturale è sempre la stessa: «quanto costerebbe il mio piano?». Ho costruito un calcolatore direttamente sul sito, che dà un prezzo indicativo per piani di lavoro, caminetti, scale e davanzali, prima che la persona chieda un preventivo.',
    },
    {
      slot: {
        kind: 'image',
        label: '[Imagine – de adăugat]',
        note: 'Il calcolatore sul sito, senza il nome dell’azienda e senza prezzi reali.',
      },
    },
  ],
  sections: [
    {
      title: 'Perché un calcolatore',
      blocks: [
        {
          p: 'Il prezzo della pietra dipende da materiale, dimensioni, spessore e finiture. Senza un ordine di grandezza, molti visitatori non chiedono il preventivo per paura che sia troppo caro, e altri lo chiedono per progetti che non possono permettersi. Un prezzo indicativo fa da filtro in tutti e due i casi.',
        },
      ],
    },
    {
      title: 'Come funziona',
      blocks: [
        {
          list: [
            'Un plugin WordPress su misura, collegato a WooCommerce, così i prezzi arrivano dallo stesso posto in cui l’azienda gestisce i suoi prodotti.',
            'Moduli separati per ogni tipo di lavoro: piano, caminetto, scala, davanzale. Ognuno ha le sue regole di calcolo.',
            'Regole di prezzo: materiale, dimensioni e finiture, separate per ogni tipo di lavoro.',
          ],
        },
      ],
    },
    {
      title: 'Cosa non sappiamo ancora',
      blocks: [
        {
          p: 'Non abbiamo dati su quanti calcoli sono stati fatti e su quanti si sono trasformati in richieste di preventivo. Per saperlo, ogni calcolo andrebbe misurato come evento in GA4.',
        },
        { cta: 'I tuoi clienti ti chiedono sempre «quanto costa?» prima di chiedere un preventivo? Prenota una call e vediamo se un calcolatore ti sarebbe utile.' },
      ],
    },
  ],
};
