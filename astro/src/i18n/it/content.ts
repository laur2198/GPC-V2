import type { content as Ro } from '../ro/content';

// IT: shared content (services, price plans, case studies, blog posts, process, principles). Same shape as the RO file.
// Prices and figures are copied from RO, never changed. Drafts (BLAZ Concept, Soul Reset) and the Romanian-only posts
// (pageSpeed100, metaAdsBudget, website, content) stay in Romanian: they are never shown in Italian.
export const content: typeof Ro = {
  services: {
    socialMedia: {
      title: 'Social media',
      text: 'Calendario editoriale di 30 giorni, testi e grafica, pubblicazione e risposte ai commenti. Pagine curate, che mostrano che sei attivo.',
      includes: ['Strategia e calendario mensile', 'Testi e grafica per i post', 'Community management', 'Report mensile'],
    },
    metaAds: {
      title: 'Meta Ads',
      text: 'Pubblicità su Facebook, Instagram e Threads, costruite su un obiettivo chiaro: messaggi, prenotazioni o vendite.',
      includes: ['Meta Pixel configurato correttamente', 'Campagne e pubblici testati', 'Ottimizzazione settimanale', 'Report mensile'],
    },
    googleAds: {
      title: 'Google Ads',
      text: 'Campagne Search, Performance Max e YouTube, per le persone che ti stanno già cercando.',
      includes: ['Ricerca delle parole chiave', 'Campagne Search e Performance Max', 'Tracciamento delle conversioni', 'Report mensile'],
    },
    content: {
      title: 'Produzione di contenuti',
      text: 'Video e foto reali, fatti nella tua attività: Reels, UGC, caroselli. Niente immagini di stock.',
      includes: ['Reels e video brevi', 'Foto di prodotto e degli spazi', 'Caroselli e materiali per le pubblicità'],
    },
    web: {
      title: 'Siti web',
      text: 'Siti veloci, scritti da zero, che si vedono bene sul telefono e trasformano i visitatori in clienti.',
      includes: ['Struttura pensata sugli obiettivi', 'SEO di base', 'WhatsApp, chiamata e modulo', 'Pagine GDPR e ANPC'],
    },
    strategy: {
      title: 'Strategia e audit',
      text: 'Un audit sincero della tua presenza online e un piano a 3, 6 e 12 mesi. Prima di qualsiasi esecuzione.',
      includes: ['Audit consegnato in 48 ore', 'Report video e scritto', 'Piano a 3, 6 e 12 mesi'],
    },
  },
  plans: {
    social: {
      name: 'Social media',
      prefix: 'da',
      amount: '490 €',
      period: '/mese',
      summary: 'Per le attività che vogliono essere presenti con costanza, senza doversene occupare da sole.',
      features: [
        'Strategia e calendario editoriale di 30 giorni',
        'Testi e grafica per i post',
        'Pubblicazione sulle tue pagine',
        'Community management',
        'Report mensile',
      ],
      fineprint: '',
    },
    socialAds: {
      name: 'Social media + pubblicità',
      prefix: 'da',
      amount: '890 €',
      period: '/mese',
      summary: 'Tutto quello che c’è in Social media, più pubblicità Meta che portano clienti.',
      features: [
        'Tutto quello che include il pacchetto Social media',
        'Meta Pixel configurato correttamente',
        'Campagne Meta Ads (Facebook, Instagram)',
        'Ottimizzazione settimanale',
      ],
      fineprint: 'Il budget pubblicitario si paga a parte, direttamente a Meta o Google.',
    },
    website: {
      name: 'Sito vetrina',
      prefix: 'da',
      amount: '1.200 €',
      period: '',
      summary: 'Un sito veloce e chiaro, che lavora per te, anche sul telefono.',
      features: [
        'Le pagine essenziali dell’attività',
        'Ottimizzato per il mobile',
        'SEO di base',
        'WhatsApp, chiamata e modulo di contatto',
        'Pagine GDPR e ANPC',
      ],
      fineprint: 'Pagamento unico.',
    },
    shop: {
      name: 'Negozio online',
      prefix: 'da',
      amount: '2.500 €',
      period: '',
      summary: 'Un sito con prodotti e ordini, costruito con la stessa cura per la velocità.',
      features: [],
      fineprint: 'Pagamento unico.',
    },
    audit: {
      name: 'Audit di marketing',
      prefix: '',
      amount: '290 €',
      period: '',
      summary: 'Un report sincero su cosa funziona e cosa no, prima di investire di più.',
      features: [
        'Sito, pagine social e pubblicità analizzati',
        'Consegnato in 48 ore',
        'Report video e scritto',
        'Raccomandazioni in ordine di priorità',
      ],
      fineprint: 'Si scala dalla prima fattura dell’abbonamento.',
    },
  },
  caseCategories: {
    all: 'Tutti',
    site: 'Siti',
    social: 'Social media',
    ads: 'Pubblicità',
  },
  cases: {
    // Draft, Romanian only (never shown in IT).
    blazConcept: {
      client: 'BLAZ Concept',
      logo: 'BLAZ Concept',
      sector: 'Case modulare pe structură metalică',
      result: '342 de cereri de ofertă, la 2,86 lei fiecare',
      summary:
        'În apte săptămâni, campaniile Meta pentru BLAZ Concept au adus 461 de cereri de ofertă și 9 apeluri, cu 2.064 de lei cheltuiți în reclame. Formularul a costat 2,86 lei pe cerere în prima campanie; apelul direct, 50 de lei.',
      metrics: [
        { value: '342', label: 'cereri de ofertă în prima campanie, la 2,86 lei fiecare' },
        { value: '71', label: 'oferte complete trimise până pe 18.12.2026' },
        { value: '2.064 lei', label: 'cheltuiți în reclame Meta, în apte săptămâni' },
      ],
    },
    // Draft, Romanian only (never shown in IT).
    soulReset: {
      client: 'Soul Reset',
      logo: 'Soul Reset',
      sector: 'Salon de masaj',
      location: 'Brașov',
      result: 'Salon construit de la zero: 19 recenzii Google de 5 stele',
      summary:
        'Soul Reset a pornit fără nume, fără site și fără profil pe Google. Pe 18.12.2026 avea o identitate completă, un site cu scor 100 din 100 în toate cele patru categorii PageSpeed și 19 recenzii de 5 stele de la clienți.',
      metrics: [
        { value: '19', label: 'recenzii de la clienți pe Google, nota 5,0' },
        { value: '100', label: 'din 100 în toate cele patru categorii PageSpeed, pe mobil' },
      ],
    },
    kokoro: {
      client: 'Kokoro',
      logo: 'Kokoro',
      sector: 'Accademia di ju-jitsu',
      location: 'Brașov',
      result: 'Recensioni Google da 101 a 131, in 10 settimane',
      summary:
        'Kokoro ha centinaia di atleti con risultati nelle competizioni. L’ho portata dall’immagine di club a quella di accademia: ho ricostruito il sito, ho girato e montato contenuti in palestra e ho messo a punto un sistema semplice per le recensioni. In 10 settimane, il profilo Google è passato da 101 a 131 recensioni.',
      metrics: [
        { value: '101 → 131', label: 'recensioni su Google, tra il 06.10 e il 18.12.2026' },
        { value: '4,8 → 4,9', label: 'voto del profilo Google, nello stesso periodo' },
        { value: '6,75%', label: 'CTR del video, contro il 2,43% del carosello, nella campagna di settembre' },
      ],
    },
    ioanaBalan: {
      client: 'Ioana Bălan / Grand Music Events',
      logo: 'Ioana Bălan',
      sector: 'Cantante di musica popolare',
      location: 'Bucarest',
      result: '20 pagine di provincia e punteggio PageSpeed da 61 a 90',
      summary:
        'Ioana Bălan canta a matrimoni, battesimi ed eventi privati in diverse province, ma il suo sito parlava solo di Bucarest. Ho ricostruito il sito, ho aggiunto una pagina per ogni zona in cui canta e ho preparato la misurazione, per vedere cosa porta ogni pagina.',
      metrics: [
        { value: '20', label: 'pagine di provincia, più un hub /zone/' },
        { value: '61 → 90', label: 'punteggio di performance PageSpeed su mobile, pagina principale' },
        { value: '≈ 57', label: 'pagine indicizzate su Google (ricerca site:, 18.12.2026)' },
      ],
    },
    bygTractari: {
      client: 'BYG Tractări Sibiu',
      logo: 'BYG Tractări',
      sector: 'Soccorso stradale',
      location: 'Sibiu',
      result: '8 pagine dedicate alle tratte, online da ottobre 2026',
      summary:
        'Sito nuovo per un’azienda di soccorso stradale di Sibiu, con 8 pagine di tratta per 8 paesi. Lanciato a ottobre 2026: non ha ancora risultati di traffico da mostrare.',
      metrics: [
        { value: '8', label: 'pagine di tratta' },
        { value: '8', label: 'paesi, uno per pagina' },
        { value: 'ott. 2026', label: 'lancio del sito' },
      ],
    },
  },
  pilot: {
    client: 'Un’azienda di pietra naturale di Brașov',
    when: 'maggio 2026',
    summary:
      'Un test pilota di traffico su Meta Ads per un’azienda che non aveva mai fatto pubblicità: il prezzo reale di una visita, prima di chiedere lead.',
    costPerVisit: '0,88 lei',
    metrics: [
      { value: '855', label: 'visite al sito con pagina caricata, a maggio 2026' },
      { value: '750,70 lei', label: 'spesi su Meta Ads, in una sola campagna di traffico' },
      { value: '0,88 lei', label: 'costo per visita; costo per clic sul link: 0,68 lei' },
    ],
  },
  work: {
    kokoroDesktop: { alt: 'La pagina principale di kokoro.ro su desktop', caption: 'kokoro.ro, pagina principale su desktop' },
    kokoroMobile: { alt: 'La pagina principale di kokoro.ro sul telefono', caption: 'kokoro.ro sul telefono' },
    kokoroPalmares: {
      alt: 'Materiale Kokoro per i social: Adrian Bogluț con la medaglia del Campionato del Mondo e il suo palmarès',
      caption: 'Creatività per i social: il palmarès di Adrian Bogluț',
    },
    kokoroSensei: {
      alt: 'Materiale Kokoro: il sensei Lucian Bogluț in kimono, sullo sfondo dell’emblema dell’accademia',
      caption: 'Creatività per i social: il sensei Lucian Bogluț',
    },
    ioanaDesktop: {
      alt: 'La pagina principale di ioana-balan.ro su desktop, con sfondo scuro e accento bordeaux',
      caption: 'ioana-balan.ro, pagina principale',
    },
    ioanaMobile: {
      alt: 'La pagina principale di ioana-balan.ro sul telefono, con il pulsante per prenotare su WhatsApp',
      caption: 'ioana-balan.ro sul telefono',
    },
    ioanaZones: {
      alt: 'La pagina delle zone servite su ioana-balan.ro, con l’elenco delle 20 province',
      caption: 'La pagina delle zone: 20 province, una pagina per ciascuna',
    },
    ioanaOffers: {
      alt: 'La pagina delle offerte su ioana-balan.ro, con i pacchetti mostrati pubblicamente',
      caption: 'La pagina delle offerte, con prezzi pubblici',
    },
    bygDesktop: { alt: 'La pagina principale di tractari-byg.ro su desktop', caption: 'tractari-byg.ro, pagina principale' },
    bygMobile: {
      alt: 'La pagina principale di tractari-byg.ro sul telefono, con i pulsanti di chiamata e WhatsApp',
      caption: 'tractari-byg.ro sul telefono',
    },
    bygRoute: {
      alt: 'La pagina della tratta Germania – Romania su tractari-byg.ro',
      caption: 'Una delle 8 pagine di tratta: Germania – Romania',
    },
  },
  posts: {
    ioanaSpeed: {
      title: 'Da 7,9 a 3,2 secondi. Come ho velocizzato il sito di una cantante di musica popolare',
      category: 'Caso studio',
      excerpt:
        'Il punteggio di performance del sito di una cantante di musica popolare è salito da 61 a 90, e il contenuto principale appare in 3,2 secondi, non in 7,9. Cosa ho misurato, cosa ho cambiato e cosa i numeri non mostrano.',
    },
    pilotMeta: {
      title: '855 visite al sito con 750 lei. Un test pilota Meta Ads per un’azienda di pietra naturale',
      category: 'Performance marketing',
      excerpt:
        'Un test di traffico con un budget piccolo per un’azienda di pietra naturale di Brașov: 855 visite, 0,88 lei a visita. Cosa mostrano i numeri, cosa non sappiamo e perché conta il costo per visita, non solo il costo per clic.',
    },
    stoneCalculator: {
      title: 'Un calcolatore di prezzo sul sito per la pietra naturale. Come l’ho costruito',
      category: 'Web e UX',
      excerpt:
        'Un calcolatore direttamente sul sito, che dà un prezzo indicativo per piani, camini, scale e davanzali, prima che la persona chieda un preventivo. Perché l’ho fatto, come funziona e cosa non sappiamo ancora.',
    },
    duplicateProfiles: {
      title: 'Due profili Google per la stessa attività. Perché è un problema e come risolverlo',
      category: 'Strategia',
      excerpt:
        'Come nasce un profilo duplicato su Google Maps, perché porta i clienti sulla pagina sbagliata e cosa controllare nella tua attività.',
    },
    // Romanian only (never shown in IT).
    pageSpeed100: {
      title: 'Scor 100 în PageSpeed pentru un site de servicii. Ce înseamnă și ce nu',
      category: 'Web și UX',
      excerpt:
        'Ce măsoară PageSpeed, cum am ajuns la 100 la performanță, accesibilitate și bune practici și ce nu garantează un scor perfect.',
    },
    // Romanian only (never shown in IT).
    metaAdsBudget: {
      title: 'Buget Facebook Ads în 2026',
      category: 'Performance marketing',
      excerpt: 'Cât să pui deoparte pentru reclame, cum împarți bugetul și când are sens să‑l crești.',
    },
    // Romanian only (never shown in IT).
    website: {
      title: 'Site de prezentare vs landing page: ce îți trebuie de fapt ca să aduci clienți',
      category: 'Web și UX',
      excerpt: 'Diferența practică dintre un site de prezentare și un landing page, când are sens fiecare și cum eviți să plătești pentru ce nu îți trebuie.',
    },
    // Romanian only (never shown in IT).
    content: {
      title: 'Promovare online pentru cluburi sportive și săli: ce funcționează în 2026',
      category: 'Performance marketing',
      excerpt: 'Cum atragi membri noi într‑un club de arte marțiale, o sală sau o școală sportivă: ce canale folosești și ce greșeli costă înscrieri.',
    },
  },
  process: {
    steps: [
      { title: 'Call conoscitiva', text: '30 minuti, gratis. Scopro cosa vendi, a chi e cosa non ha funzionato finora.' },
      { title: 'Audit e strategia', text: 'Analizzo quello che hai già e ti propongo un piano chiaro, con priorità e budget.' },
      { title: 'Esecuzione', text: 'Costruisco il sito, i contenuti e le campagne. Lavori direttamente con me, senza intermediari.' },
      { title: 'Report mensile', text: 'Un report breve e chiaro: cosa ha funzionato, cosa no e cosa viene dopo.' },
      { title: 'Ottimizzazione', text: 'Teniamo quello che porta clienti, lasciamo quello che non li porta e cresciamo un passo alla volta.' },
    ],
  },
  principles: [
    { title: 'Semplicità', text: 'Niente gergo e niente complicazioni inutili. Sai sempre cosa paghi e perché.' },
    { title: 'Base organica', text: 'Le pubblicità da sole non vendono. Un profilo curato e le recensioni reali fanno la differenza.' },
    { title: 'Autenticità', text: 'Contenuti reali, dalla tua attività. Le persone sentono la differenza, e gli algoritmi pure.' },
    { title: 'Strategia prima dell’esecuzione', text: 'Non inizio nulla senza un audit. Prima capiamo, poi costruiamo.' },
  ],
};
