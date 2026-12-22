import type { ArticleContent } from '../../richBlocks';

// IT: the duplicate Google Maps profiles article (same blocks as ro/articles/duplicateProfiles.ts). General and anonymous.
export const duplicateProfiles: ArticleContent = {
  intro: [
    {
      p: 'Quando un’attività ha due profili su Google Maps, i clienti possono finire su quello sbagliato: con un altro numero di telefono, altri orari o una valutazione più bassa. In un progetto recente per uno studio di servizi professionali ho trovato proprio questa situazione e l’ho risolta chiudendo il profilo vecchio.',
    },
  ],
  sections: [
    {
      title: 'Come nasce un profilo duplicato',
      blocks: [
        {
          list: [
            'L’attività si è trasferita o ha cambiato nome, e qualcuno ha creato un profilo nuovo invece di aggiornare quello vecchio.',
            'Un dipendente, un cliente o una piattaforma di annunci ha aggiunto l’attività sulla mappa senza sapere che c’era già.',
            'Il titolare ha perso l’accesso al profilo iniziale e ne ha creato un altro.',
          ],
        },
      ],
    },
    {
      title: 'Cosa ho trovato',
      blocks: [
        {
          p: 'L’attività aveva due profili attivi. Quello corretto era gestito dal cliente. Il secondo, più vecchio, aveva una valutazione visibilmente più bassa e un link a una directory online, non al sito dell’attività.',
        },
      ],
    },
    {
      title: 'Cosa ho fatto',
      blocks: [
        {
          steps: [
            'Ho verificato quale profilo è controllato dal cliente e quale ha i dati corretti: indirizzo, telefono, orari, sito.',
            'Ho chiesto la chiusura del profilo vecchio, ora segnato su Google come «Chiuso definitivamente».',
          ],
        },
      ],
    },
    {
      title: 'Cosa è successo dopo',
      blocks: [
        {
          p: 'Il profilo vecchio ora compare su Google Maps con l’etichetta «Chiuso definitivamente». Non sparisce del tutto e le recensioni restano lì: non si spostano sul profilo corretto. Ma chiunque ci arrivi vede subito che non è la sede attiva.',
        },
      ],
    },
    {
      title: 'Cosa controllare per la tua attività',
      blocks: [
        {
          steps: [
            'Cerca il nome della tua attività su Google Maps e su Google, in più varianti (con e senza nome di battesimo, con il nome vecchio).',
            'Se compaiono due profili, controlla quale gestisci dal tuo account Google.',
            'Per quello che non controlli, proponi di segnarlo come chiuso o come duplicato; su quello corretto, compila tutto.',
          ],
        },
        { cta: 'Non sai quanti profili ha la tua attività su Google? Prenota una call di 30 minuti e controlliamo insieme.' },
      ],
    },
  ],
};
