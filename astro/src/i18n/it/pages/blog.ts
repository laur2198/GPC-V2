import type { blog as Ro } from '../../ro/pages/blog';

// IT: the Blog index strings (also read by the article page for its related posts).
export const blog: typeof Ro = {
  meta: {
    title: 'Brasov: blog su siti, pubblicità e social media | Ribalta',
    description: 'Cosa ho imparato lavorando a siti, contenuti e pubblicità per piccole attività: ROAS, budget Facebook Ads, SEO locale, landing page. Senza gergo.',
  },
  title: 'Blog',
  hero: {
    eyebrow: 'Rubriche · Blog',
    title: 'Appunti da dietro le quinte.',
    folio: 'Rubriche',
    lead: 'Cosa ho imparato lavorando a siti, contenuti e pubblicità per piccole attività. Scritto in modo chiaro, senza gergo.',
    searchLabel: 'Cerca per titolo',
    searchPlaceholder: 'Per esempio: budget, sito',
    searchSubmit: 'Cerca',
    clearSearch: 'Cancella la ricerca',
  },
  list: {
    title: 'Tutti gli articoli',
    folio: 'Articoli',
    latestTitle: 'I più recenti',
    moreTitle: 'Altri appunti',
    filterLabel: 'Filtra per categoria',
    all: 'Tutti',
    featuredLabel: 'Articolo in evidenza',
    resultsOne: '1 articolo',
    resultsMany: '{count} articoli',
    resultsFor: 'per «{query}»',
    emptyTitle: 'Nessun articolo corrisponde.',
    emptyText: 'Prova un’altra parola o scegli un’altra categoria.',
    reset: 'Cancella la ricerca',
    comingSoon: 'L’articolo completo arriva presto',
    seeCase: 'Nel frattempo, guarda il caso studio',
    readArticle: 'Leggi l’articolo',
    comingLabel: 'a breve',
  },
  categories: {
    caseStudy: 'Casi studio',
    performance: 'Performance marketing',
    strategy: 'Strategia',
    webUx: 'Web e UX',
  },
  categoryLabel: {
    caseStudy: 'Caso studio',
    performance: 'Performance marketing',
    strategy: 'Strategia',
    webUx: 'Web e UX',
  },
  archive: {
    localPages: {
      title: 'Pagine locali: come fare SEO locale quando lavori in più province',
      excerpt: 'Cosa ho imparato dal sito di Ioana Bălan, con 20 pagine di provincia: cosa serve a una pagina di zona per essere indicizzata e come collegarla a richieste reali.',
    },
    adsReport: {
      title: 'Il tuo report mensile ha cinque righe. È una ricevuta, non un report.',
      excerpt: 'Un report che si ferma a impressioni, clic, CPC e budget speso non ti dice cosa fare dopo. Cosa manca e quale decisione ti aiuta a prendere ogni numero.',
    },
    chooseAgency: {
      title: 'Come scegliere un’agenzia di marketing (e come evitare quella sbagliata)',
      excerpt: 'Quali domande fare, quali campanelli d’allarme tenere d’occhio e come riconoscere un’agenzia seria prima di firmare.',
    },
    adsNoClients: {
      title: 'Perché i tuoi annunci non portano clienti: è la campagna o la landing page?',
      excerpt: 'Quando le pubblicità non portano clienti, cerca dove si rompe la catena: nella campagna, nell’offerta o nella pagina su cui arrivano le persone.',
    },
    googleOrMeta: {
      title: 'Facebook Ads o Google Ads per la tua piccola impresa: come scegliere bene',
      excerpt: 'Quando funziona meglio ciascuna piattaforma, in base al settore e al budget, con esempi dalla Romania.',
    },
    roas: {
      title: 'Come calcolare il ROAS in modo corretto (e perché le piattaforme ti mentono)',
      excerpt: 'Un metodo pratico per il ROAS reale: il quadro d’insieme, la misurazione lato server e il confronto tra i dati di GA4, Meta e Google.',
    },
  },
};
