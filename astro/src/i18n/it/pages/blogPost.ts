import type { blogPost as Ro } from '../../ro/pages/blogPost';

// IT: article page labels and <title>s. The Romanian Facebook Ads article body (`intro`, `sections`) is left out: it falls
// back to Romanian and is never shown in IT. mdMetaTitles is keyed by the Italian Markdown article slugs.
export const blogPost: Omit<typeof Ro, 'intro' | 'sections' | 'mdMetaTitles'> & { mdMetaTitles: Record<string, string> } = {
  mdMetaTitles: {
    'anatomia-landing-page': 'Anatomia di una landing page che converte | Ribalta',
    'budget-facebook-ads-2026': 'Budget Facebook Ads 2026: con quanto partire | Ribalta',
    'come-calcolare-roas': 'Come calcolare il ROAS in modo corretto | Ribalta',
    'come-scegliere-agenzia-marketing': 'Come scegliere un’agenzia di marketing | Ribalta',
    'cosa-chiedere-nel-report-ads': 'Cosa chiedere nel report mensile delle ads | Ribalta',
    'facebook-ads-o-google-ads': 'Facebook Ads o Google Ads: come scegliere | Ribalta',
    'marketing-online-club-sportivi': 'Marketing online per club sportivi e palestre | Ribalta',
    'pagine-locali-seo-locale': 'Pagine locali: SEO locale in più province | Ribalta',
    'perche-i-tuoi-annunci-non-portano-clienti': 'Perché i tuoi annunci non portano clienti | Ribalta',
    'sito-vetrina-vs-landing-page': 'Sito vetrina o landing page? | Ribalta',
  },
  /** Meta descriptions of the articles whose excerpt is over 155 characters, written by hand. */
  metaDescriptions: {
    ioanaSpeed: 'Il sito di una cantante di musica popolare: punteggio PageSpeed da 61 a 90, contenuto principale in 3,2 secondi, non in 7,9. Cosa ho misurato e cambiato.',
    pilotMeta: 'Test di traffico a budget ridotto per un’azienda di pietra naturale di Brașov: 855 visite, 0,88 lei a visita. Cosa mostrano i numeri e cosa no.',
    stoneCalculator: 'Un calcolatore sul sito che dà un prezzo indicativo per piani, camini, scale e davanzali prima del preventivo. Perché l’ho fatto e come funziona.',
  },
  metaTitles: {
    // Romanian only (never shown in IT).
    metaAdsBudget: 'Buget Facebook Ads în 2026: cât să pui deoparte | Ribalta',
    ioanaSpeed: 'Da 7,9 a 3,2 secondi: un sito più veloce su mobile | Ribalta',
    pilotMeta: '855 visite con 750 lei: test pilota Meta Ads | Ribalta',
    stoneCalculator: 'Calcolatore di prezzo per la pietra naturale | Ribalta',
    duplicateProfiles: 'Due profili Google per la stessa attività | Ribalta',
    // Romanian only (never shown in IT).
    pageSpeed100: 'Scor 100 în PageSpeed: ce înseamnă și ce nu | Ribalta',
  },
  title: 'Budget Facebook Ads nel 2026',
  hero: {
    kicker: 'Articolo',
    publishedLabel: 'Pubblicato',
    rubricLabel: 'Rubrica',
    readingLabel: 'Lettura',
    authorLabel: 'Autore',
    readingTime: '{minutes} min di lettura',
  },
  toc: {
    title: 'Sommario',
    label: 'Sommario dell’articolo',
  },
  cta: {
    eyebrow: 'Un calcolo per la tua attività',
    title: 'Non sai quanto mettere da parte?',
    text: 'Prenota una call di 30 minuti, gratuita. Facciamo insieme il calcolo qui sopra e ti dico sinceramente se le pubblicità hanno senso adesso.',
    button: 'Prenota una call',
    secondary: 'Vedi il pacchetto con le pubblicità',
    quickEyebrow: 'Parliamone',
    quickText: 'Hai una domanda sul tuo sito o sulle tue pubblicità? Me la fai in una call di 30 minuti, gratuita.',
  },
  author: {
    eyebrow: 'L’autore',
    name: 'Laurențiu',
    role: 'Fondatore di Ribalta Studio',
    bio: 'Lavoro direttamente con ogni cliente, dalla strategia al codice e al video. Qui scrivo quello che imparo dai progetti, così puoi prendere buone decisioni di marketing, anche senza di me.',
    link: 'Chi lavora al tuo progetto',
    portrait: '[Portret Laurențiu – de adăugat]',
  },
  related: {
    eyebrow: 'Per approfondire',
    title: 'Articoli correlati',
  },
};
