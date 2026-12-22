import type { process as Ro } from '../../ro/pages/process';

// IT: the Process page. Step names come from content.process.steps; the anchors stay as in RO (they are element ids).
export const process: typeof Ro = {
  meta: {
    title: 'Brasov: come lavoro, 5 passi fino ai risultati | Ribalta',
    description: 'Call conoscitiva, audit e strategia, esecuzione, report mensile, ottimizzazione. Sai fin dall’inizio cosa succede, chi fa il lavoro e quando hai notizie.',
  },
  title: 'Dalla prima call ai risultati.',
  folio: 'Il processo',
  hero: {
    eyebrow: 'Il processo · Chi sono',
    lead: 'Cinque passi, gli stessi per ogni cliente. Sai fin dall’inizio cosa viene dopo, chi fa il lavoro e quando hai notizie.',
    primary: 'Comincia dal passo 1',
    indexLabel: 'I cinque passi',
  },
  overview: {
    folio: 'In breve',
    eyebrow: 'In breve',
    title: 'Un percorso chiaro, senza sorprese.',
    intro: 'Ogni passo ha un risultato che vedi. Non andiamo avanti finché quello prima non è pronto.',
  },
  backstage: {
    folio: 'Dietro le quinte',
    eyebrow: 'Dietro le quinte',
    title: 'Come sono due dei passi.',
    stepLabel: 'Passo',
    linkLabel: 'Leggi il passo',
    items: [
      {
        anchor: 'audit-si-strategie',
        text: 'Prima di qualsiasi pagina o campagna, il piano viene messo su carta: pagine, messaggi, priorità, nell’ordine in cui contano.',
        slot: '[Planul pe hârtie – fotografie reală de adăugat]',
        note: 'foto reale da un audit',
      },
      {
        anchor: 'executie',
        text: 'Le foto e i video si fanno nella tua attività, con la luce sistemata per il tuo prodotto. Niente immagini di stock.',
        slot: '[Laurențiu filmând pentru un client – fotografie reală de adăugat]',
        note: 'foto reale da una ripresa',
      },
    ],
  },
  detail: {
    folio: 'Nel dettaglio',
    eyebrow: 'Nel dettaglio',
    title: 'Cosa succede a ogni passo.',
    durationLabel: 'Durata',
    youGetLabel: 'Cosa ricevi',
    steps: [
      {
        anchor: 'apel-de-descoperire',
        duration: '30 minuti, gratis',
        text: 'Parliamo della tua attività: cosa vendi, a chi, cosa hai provato finora e dove vuoi arrivare. Se non posso aiutarti, te lo dico subito, sul momento.',
        gets: ['Una risposta sincera: siamo fatti per lavorare insieme o no', 'Le prime osservazioni su quello che hai già', 'I passi successivi, se andiamo avanti'],
      },
      {
        anchor: 'audit-si-strategie',
        duration: 'L’audit si consegna in 48 ore',
        text: 'Analizzo il sito, le pagine social e le pubblicità, poi ti propongo un piano con priorità e budget. Non inizio nulla senza questo passo.',
        gets: ['Report video e scritto', 'Raccomandazioni in ordine di priorità', 'Piano a 3, 6 e 12 mesi'],
      },
      {
        anchor: 'executie',
        duration: 'In base al progetto, definita dopo l’audit',
        text: 'Costruisco quello che abbiamo stabilito: il sito, i contenuti, le campagne. Strada facendo ti mostro cosa faccio e ti chiedo un parere prima delle cose importanti.',
        gets: ['Lavori direttamente con me, senza intermediari', 'Dominio e account intestati a te', 'Materiali approvati da te prima della pubblicazione'],
      },
      {
        anchor: 'raportare-lunara',
        duration: 'Una volta al mese',
        text: 'Un report breve, scritto in modo chiaro. Niente screenshot senza spiegazioni e niente numeri messi lì solo per fare bella figura.',
        gets: ['Cosa ha funzionato e cosa no', 'Quanto hai speso e cosa hai ottenuto in cambio', 'Cosa viene il mese prossimo'],
      },
      {
        anchor: 'optimizare',
        duration: 'Continua; le pubblicità, ogni settimana',
        text: 'Teniamo quello che porta clienti e lasciamo quello che non li porta. Aumentiamo budget e impegno solo dove i numeri lo giustificano.',
        gets: ['Ottimizzazione settimanale delle pubblicità', 'Test dei messaggi e dei pubblici', 'Decisioni prese sui dati, non sulle impressioni'],
      },
    ],
  },
  faq: {
    folio: 'Domande',
    eyebrow: 'Domande sul processo',
    title: 'Cosa mi chiedono prima di cominciare.',
    items: [
      {
        q: 'Cosa succede se dopo la call non siamo fatti per lavorare insieme?',
        a: 'Niente. La call è gratuita e non ti obbliga a nulla. Se non sono la persona giusta per quello che ti serve, te lo dico sinceramente e, quando posso, ti dico cosa cercare altrove.',
      },
      {
        q: 'Posso saltare l’audit e cominciare subito con le pubblicità?',
        a: 'No. La strategia viene prima dell’esecuzione: senza audit non so cosa va sistemato, e i soldi delle pubblicità possono finire su un sito o un profilo che non convince.',
      },
      {
        q: 'Quanto costa l’audit?',
        a: 'L’audit costa {audit} e si scala dalla prima fattura dell’abbonamento, se continuiamo a lavorare insieme.',
      },
      {
        q: 'Chi si occupa davvero del mio progetto?',
        a: 'Io, Laurențiu. Lavori direttamente con me a ogni passo, dalla prima call al report mensile.',
      },
      {
        q: 'Cosa serve per cominciare?',
        a: 'L’accesso agli account che hai già (sito, pagine social, pubblicità), qualche risposta sui tuoi clienti e una persona da parte tua che possa approvare i materiali.',
      },
    ],
  },
};
