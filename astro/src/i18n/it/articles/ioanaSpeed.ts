import type { ArticleContent } from '../../richBlocks';

// IT: the Ioana Bălan site-speed article (same blocks as ro/articles/ioanaSpeed.ts; figures, dates and source unchanged).
export const ioanaSpeed: ArticleContent = {
  intro: [
    {
      p: 'Da telefono, la home page di ioana-balan.ro mostrava il contenuto principale in 7,9 secondi. Oggi lo stesso test segna 3,2 secondi e il punteggio di performance è salito da 61 a 90 su 100.',
    },
  ],
  sections: [
    {
      title: 'Perché la velocità conta per chi si esibisce agli eventi',
      blocks: [
        {
          p: 'Chi cerca una band per il matrimonio apre cinque o sei siti dal telefono, di solito la sera, e li confronta in fretta. Un sito che resta qualche secondo a schermo bianco perde il visitatore prima di mostrargli una foto o un prezzo. Anche Google tiene conto della velocità quando decide quali pagine mostrare da mobile.',
        },
        {
          p: 'Ioana Bălan è una cantante di musica popolare per matrimoni, battesimi ed eventi privati. Il sito era fatto in WordPress con Elementor, un page builder comodo, ma che carica molto codice in più se non è configurato con attenzione.',
        },
      ],
    },
    {
      title: 'Cosa ho misurato',
      blocks: [
        {
          p: 'Ho usato PageSpeed Insights di Google, nella versione per telefono, sulla home page. Sono test di laboratorio: un telefono simulato, su una connessione mobile simulata. Per questo sito Google non ha ancora dati di visitatori reali, quindi le cifre qui sotto sono confrontabili tra loro, non una promessa per ogni telefono.',
        },
        {
          table: {
            caption: 'PageSpeed Insights, da telefono, home page',
            head: ['Misurazione (mobile, home page)', 'Prima (14/09/2026)', 'Dopo l’ottimizzazione (14/09/2026)', 'Oggi (18/12/2026)'],
            rows: [
              ['Punteggio di performance', '61', '80', '90'],
              ['Primo contenuto visualizzato (FCP)', '4,8 s', '2,6 s', '2,1 s'],
              ['Contenuto principale visualizzato (LCP)', '7,9 s', '4,7 s', '3,2 s'],
              ['Indice di velocità (Speed Index)', '6,4 s', '2,8 s', '3,3 s'],
              ['Spostamento degli elementi (CLS)', '0', '0,017', '0,017'],
            ],
          },
        },
      ],
    },
    {
      title: 'Cosa ho cambiato',
      blocks: [
        {
          p: 'Il 14/09/2026 ho fatto un giro di ottimizzazioni della velocità: lo stesso giorno il punteggio da mobile è salito da 61 a 80 e il contenuto principale è comparso in 4,7 secondi, non più in 7,9.',
        },
        { note: 'L’elenco dettagliato degli interventi del 14/09/2026 verrà aggiunto qui.' },
        {
          p: 'Dopo il lancio del 10/09/2026 ho aggiunto altre 28 pagine nuove e articoli del blog. Il punteggio ha continuato a salire, non a scendere: vuol dire che le pagine nuove sono state costruite con le stesse regole.',
        },
      ],
    },
    {
      title: 'Cosa non mostrano queste cifre',
      blocks: [
        {
          list: [
            'Non sono vendite. Un sito più veloce non porta clienti da solo: semplicemente non li perde per strada.',
            'Un LCP di 3,2 secondi è ancora sopra la soglia di 2,5 secondi che Google considera «buona». Il prossimo passo è il contenuto sopra la piega: la foto principale e il font del titolo.',
            'I test di laboratorio variano da un’esecuzione all’altra. Confrontiamo la tendenza, non una singola cifra.',
          ],
        },
      ],
    },
    {
      title: 'In breve',
      blocks: [
        {
          p: 'Se il tuo sito è fatto in WordPress e da telefono sembra pesante, fai gratis il test su pagespeed.web.dev. Un punteggio sotto 50 e un LCP oltre i 4 secondi vogliono dire che perdi visitatori prima che vedano cosa fai.',
        },
        { cta: 'Prenota una call gratuita di 30 minuti e controlliamo insieme la velocità del tuo sito.' },
      ],
    },
  ],
};
