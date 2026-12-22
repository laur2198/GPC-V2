import type { about as Ro } from '../../ro/pages/about';

// IT: the About page (Editoriale). letter.quote is a faithful translation of the founder's own sentence.
export const about: typeof Ro = {
  meta: {
    title: 'Brasov: Laurențiu Bogdan, fondatore di Ribalta Studio',
    description: 'Una sola persona, dalla strategia al codice e al video. Chi sono, da dove viene il nome Ribalta e come lavoro, da Brașov, in rumeno, italiano o inglese.',
  },
  title: 'Chi lavora al tuo progetto? Io.',
  folio: 'Editoriale',
  hero: {
    eyebrow: 'Editoriale · Chi sono',
    lead: 'Una sola persona, dalla strategia al codice e al video. Qui scopri chi sono, da dove vengono i nomi e come lavoro.',
    primary: 'Prenota una call gratuita',
    secondary: 'Vedi come lavoro',
    factsLabel: 'Scheda dell’autore',
    facts: {
      nameLabel: 'Nome',
      name: 'Laurențiu Bogdan',
      roleLabel: 'Ruolo',
      role: 'Fondatore, l’unica persona dello studio',
      cityLabel: 'Città',
      city: 'Brașov',
      languagesLabel: 'Lingue',
      hoursLabel: 'Orari',
    },
  },
  letter: {
    folio: 'La lettera',
    eyebrow: 'La lettera',
    title: 'Due righe da parte mia.',
    quote: 'Voglio costruire un futuro qui, in Romania, e aiutare a crescere le attività che hanno bisogno di me.',
    paragraphs: [
      'Sono Laurențiu. Lavoro direttamente con ogni cliente, dalla prima call all’ultimo report: senza intermediari e senza gergo. Ti dico cosa funziona e cosa no, anche se significa meno lavoro per me.',
      'Ti parlo in rumeno, italiano o inglese. Lavoro da Brașov, per attività di tutta la Romania, dell’Italia e del Regno Unito.',
    ],
    signature: 'Laurențiu Bogdan',
    portraitLabel: '[Portret Laurențiu – de adăugat]',
    portraitNote: 'foto reale, non un’immagine generata',
    portraitCaption: 'Laurențiu Bogdan · fondatore di Ribalta Studio · Brașov',
    cta: 'Prenota una call gratuita',
  },
  name: {
    folio: 'Il nome',
    eyebrow: 'La storia del nome',
    title: 'Da dove vengono i due nomi.',
    listLabel: 'I due nomi',
    items: [
      {
        word: 'ribalta',
        gloss: 'italiano · la luce della ribalta',
        text: 'La ribalta è la luce sul bordo del palcoscenico di un teatro: il punto dove arriva chi merita di essere visto. È quello che voglio per le attività con cui lavoro. Sono brave in quello che fanno, e io le aiuto a farlo vedere.',
      },
      {
        word: 'Laurențiu',
        gloss: 'dal latino Laurentius · alloro',
        text: 'Il mio nome viene dal latino Laurentius, legato all’alloro, la corona dei vincitori. Mi piace come si abbina: qui la vittoria si misura in numeri, non in promesse.',
      },
    ],
    closing: 'Due nomi, la stessa idea: essere visti per quello che fai bene.',
  },
  roles: {
    folio: 'Chi fa cosa',
    eyebrow: 'Chi fa cosa',
    title: 'Cinque ruoli, una sola persona.',
    intro: 'In un’agenzia, ogni ruolo ha una persona diversa. Qui non si perde niente tra una persona e l’altra, perché non ci sono altre persone.',
    listLabel: 'I ruoli nel tuo progetto',
    name: 'Laurențiu',
    items: [
      { role: 'Strategia e audit', note: 'La prima call e il piano a 3, 6 e 12 mesi' },
      { role: 'Sito e codice', note: 'Scritto da zero, veloce sul telefono' },
      { role: 'Video e foto', note: 'Girati nella tua attività, senza immagini di stock' },
      { role: 'Pubblicità', note: 'Meta Ads e Google Ads' },
      { role: 'Report mensile', note: 'Chiaro, dalla stessa persona' },
    ],
    footnote: 'Lavori direttamente con me. Niente account manager, niente intermediari.',
  },
  values: {
    folio: 'Principi',
    eyebrow: 'Cosa conta per me',
    title: 'Tre cose su cui non tratto.',
    items: [
      {
        title: 'Sincerità',
        text: 'Ti dico cosa funziona e cosa no, anche se significa meno lavoro per me. Non prometto risultati che non posso controllare.',
      },
      {
        title: 'Trasparenza',
        text: 'Prezzi pubblici, report che capisci, e il dominio e gli account restano intestati a te. Niente costi nascosti.',
      },
      {
        title: 'Lavoro fatto a mano',
        text: 'Contenuti reali, dalla tua attività, e codice scritto per te. I template e le foto comprate non ti distinguono dalla concorrenza.',
      },
    ],
  },
  studio: {
    folio: 'Brașov',
    eyebrow: 'Lo studio',
    title: 'Lavoro da Brașov, per clienti ovunque.',
    text: 'Lo studio è a Brașov. Da qui lavoro con attività di tutta la Romania e con clienti in Italia e nel Regno Unito, in call, via email o su WhatsApp.',
    cityLabel: 'Brașov',
    citySlot: '[Brașov – fotografie reală de adăugat]',
    cityNote: 'foto reale di Brașov',
    cityCaption: 'Brașov, la città dello studio',
    workSlot: '[Laurențiu la lucru – fotografie reală de adăugat]',
    workNote: 'foto reale durante il lavoro',
    workCaption: 'Laurențiu, al lavoro',
  },
  languages: {
    folio: 'Lingue',
    eyebrow: 'Lingue',
    title: 'Lavoro in rumeno, italiano e inglese.',
    intro: 'Siti, testi e pubblicità possono essere in una qualsiasi delle tre lingue, o in tutte.',
    listLabel: 'Le lingue in cui lavoro',
    items: [
      { code: 'RO', name: 'Română', text: 'Per le attività in Romania, da Brașov a qualsiasi parte del paese.' },
      { code: 'IT', name: 'Italiano', text: 'Per i clienti in Italia e per le attività romene che lavorano lì.' },
      { code: 'EN', name: 'English', text: 'Per i clienti internazionali e per la diaspora nel Regno Unito.' },
    ],
    cta: 'Vedi il processo di lavoro',
  },
};
