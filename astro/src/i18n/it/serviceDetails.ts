// IT: the five service pages (same shape as ro/serviceDetails.ts). First person singular, informal "tu".
// {audit} is filled from content.plans.audit. Strings may hold <strong> and <a>: rendered with set:html.
import type { ServiceDetails } from '../ro/serviceDetails';

export const serviceDetails: ServiceDetails = {
  googleAds: {
    eyebrow: 'Rubrica · Google Ads',
    h1: 'Google Ads. L’intento prima dell’interesse.',
    subHeadline: 'Search + Performance Max + YouTube. Intercetto la domanda che esiste già, non la costruisco da zero. Rende di più quando il tuo prodotto viene cercato attivamente.',
    meta: {
      title: 'Brasov: Google Ads, Search e Performance Max | Ribalta',
      description: 'Campagne Google Ads basate sull’intento: prima il Search, negative keyword aggressive, landing page allineate e conversion tracking avanzato.',
    },
    forWho: {
      heading: 'Per chi funziona',
      goodTitle: 'Google Ads fa per te se:',
      good: [
        '<strong>Il tuo prodotto viene cercato attivamente</strong> — le persone sanno cosa vogliono e cercano con un intento preciso (es.: «installazione condizionatori Brașov», «avvocato divorzio urgente», «pietra naturale cucina»)',
        '<strong>Hai un buon margine per vendita</strong> — il CPC di Google è più alto di Meta e servono ROAS aggressivi',
        '<strong>Il tuo sito è pronto a convertire</strong> — landing page veloce, CTA chiara, segnali di fiducia visibili',
        '<strong>Vuoi volumi prevedibili</strong> — le campagne Search scalano in modo prevedibile, con meno sorprese che su Meta',
      ],
      badTitle: 'NON fa per te se:',
      bad: [
        'Il tuo prodotto non ha domanda di ricerca (categoria nuova, lifestyle aspirazionale)',
        'Budget media molto basso — su Search il CPC medio in Romania è di 1-5 EUR e serve budget per un test significativo',
        'Il tuo sito non converte (Google Ads fa emergere i problemi di UX e di conversione in modo più brutale di Meta)',
      ],
    },
    approach: {
      eyebrow: 'Approccio',
      heading: 'La mia strategia Google Ads',
      points: [
        {
          title: 'Prima il Search, poi l’automazione',
          body: 'I clienti giusti partono con campagne Search manuali (CPC manuale o CPA target), non con Performance Max. Costruisco una base di dati prima di cedere il controllo all’AI.',
        },
        {
          title: 'Negative keyword aggressive',
          body: 'Il 30% del lavoro mensile è ripulire le ricerche irrilevanti. Il budget buttato in «ricerche tangenziali» è la perdita numero 1 delle campagne Google.',
        },
        {
          title: 'Landing page allineate',
          body: 'Ogni ad group ha la sua landing page dedicata. Messaggio dell’annuncio = messaggio della landing. Quality Score più alto = CPC più basso.',
        },
        {
          title: 'Performance Max con strategia, non d’impulso',
          body: 'Uso PMax solo quando ho una base Search chiara. Costruisco gli asset group per temi semantici, senza ammucchiare tutto insieme.',
        },
        {
          title: 'Conversion tracking avanzato',
          body: 'Enhanced Conversions, tracking server-side, import delle conversioni offline per il B2B con un ciclo di vendita lungo.',
        },
      ],
    },
    deliverables: {
      eyebrow: 'Deliverable',
      heading: 'Cosa ricevi, in concreto',
      items: [
        {
          num: '01',
          title: 'Keyword research approfondita',
          bullets: [
            'Strumenti: Google Keyword Planner + Ahrefs + Semrush + AnswerThePublic',
            'Cluster per intento (informativo, commerciale, transazionale)',
            'Keyword long-tail con un CPC sostenibile',
          ],
        },
        {
          num: '02',
          title: 'Struttura dell’account pulita',
          bullets: [
            'Campagne separate per obiettivo (Search Brand / Search Generic / PMax / Display Retargeting)',
            'Ad group organizzati per tema, NON keyword stuffing',
          ],
        },
        {
          num: '03',
          title: 'Testi degli annunci testati',
          bullets: [
            'Responsive Search Ads con 15 titoli + 4 descrizioni per ad group',
            'Test sistematici, decisioni sui dati dopo 14 giorni',
            'Allineamento messaggio dell’annuncio ↔ landing page',
          ],
        },
        {
          num: '04',
          title: 'Tracking completo',
          bullets: [
            'GA4 + conversion tracking di Google Ads',
            'Enhanced Conversions con dati first-party',
            'Import offline se hai un CRM (Hubspot, Salesforce, Pipedrive)',
          ],
        },
        {
          num: '05',
          title: 'Gestione delle negative keyword',
          bullets: [
            'Lista iniziale basata sulla ricerca',
            'Audit settimanale del Search Terms Report',
            'Lista di negative condivisa tra le campagne',
          ],
        },
        {
          num: '06',
          title: 'Performance Max con strategia',
          bullets: [
            'Asset group per temi semantici (non in blocco)',
            'Audience signals per l’avvio',
            'Esclusioni del brand chiare',
          ],
        },
        {
          num: '07',
          title: 'Report mensile con analisi',
          bullets: [
            'Performance per ad group, non solo per campagna',
            'Andamento del Quality Score',
            'Raccomandazioni concrete per il mese successivo',
          ],
        },
      ],
    },
    kpi: {
      eyebrow: 'KPI',
      heading: 'Come misuro il successo',
      primaryTitle: 'Principali',
      primary: [
        '<strong>CPA</strong> — confrontato con l’LTV target',
        '<strong>ROAS</strong> sulle campagne e-commerce',
        '<strong>Volume di conversioni qualificate</strong> (NON i clic)',
        'Margine di profitto dopo la spesa pubblicitaria',
      ],
      secondaryTitle: 'Secondari',
      secondary: [
        'Quality Score (target 7+ sulle keyword principali)',
        'Impression Share (quota persa su Search: budget vs ranking)',
        'CTR per ad group',
        'Tasso di conversione per landing',
      ],
      avoidTitle: 'Cosa NON inseguo come obiettivo finale',
      avoid: [
        'Volumi di clic senza il contesto delle conversioni',
        'Posizione assoluta (la posizione 1 non vuol dire redditizia)',
        '«Brand awareness» tramite Search (per quella c’è il Display)',
      ],
    },
  },
  socialMedia: {
    eyebrow: 'Rubrica · Social media',
    h1: 'Social media. Una presenza organica che vende.',
    subHeadline: 'Le pubblicità da sole non vendono. Costruiamo insieme la base organica che moltiplica il ROI di ogni campagna successiva. Calendario editoriale, produzione, community management.',
    meta: {
      title: 'Brasov: social media, contenuti e community | Ribalta',
      description: 'Presenza organica che vende: content pillar, ciclo di produzione di 14 giorni, community management. La base che moltiplica il ROI delle pubblicità.',
    },
    forWho: {
      heading: 'Per chi funziona',
      goodTitle: 'La gestione dei social fa per te se:',
      good: [
        '<strong>Vuoi costruire una presenza che duri</strong>, non solo campagne a singhiozzo',
        '<strong>Sai che i risultati arrivano in 3-6 mesi</strong>, non da un giorno all’altro',
        '<strong>Puoi sostenere la produzione di contenuti</strong> — li produco io oppure hai risorse interne',
        '<strong>Hai un brand con personalità</strong> che vale la pena amplificare (non generico)',
      ],
      badTitle: 'NON fa per te se:',
      bad: [
        'Vuoi solo «postare 3 volte a settimana per esserci» — è uno spreco di soldi, non una strategia',
        'Ti aspetti un ROI attribuibile direttamente a ogni post (il social organico è long-tail)',
        'Non vuoi apparire davanti alla camera né mostrare il tuo team (l’autenticità è un fattore critico)',
      ],
    },
    approach: {
      eyebrow: 'Approccio',
      heading: 'Perché l’autenticità batte la produzione pomposa',
      intro: 'Nel 2026 gli algoritmi di Meta e TikTok penalizzano i contenuti «pubblicitari». I contenuti che funzionano sono veri (persone reali, non modelli da stock), imperfetti (video verticali girati con l’iPhone, non riprese cinematografiche in 4K), conversazionali (parlano direttamente al pubblico) e raccontati (i vantaggi passano dal contesto, non da elenchi di caratteristiche).',
      points: [
        {
          title: 'Audit dei contenuti esistenti',
          body: 'Guardo cosa ha funzionato da te finora, cosa no e cosa posso replicare su scala.',
        },
        {
          title: 'Definizione dei content pillar',
          body: '3-4 pilastri tematici che coprono autorevolezza + community + conversione.',
        },
        {
          title: 'Ciclo di produzione di 14 giorni',
          body: 'Calendario su 2 settimane, produzione in batch, pianificazione costante.',
        },
        {
          title: 'Ciclo di feedback sui risultati',
          body: 'Ogni 30 giorni valuto cosa funziona e aggiusto pilastri, formati e frequenza.',
        },
      ],
    },
    deliverables: {
      eyebrow: 'Deliverable',
      heading: 'Cosa ricevi, in concreto',
      items: [
        {
          num: '01',
          title: 'Documento di strategia iniziale',
          bullets: [
            'Definizione delle buyer persona',
            'Content pillar (3-4 temi)',
            'Linee guida sul tono di voce',
            'Benchmark della concorrenza',
          ],
        },
        {
          num: '02',
          title: 'Calendario editoriale di 30 giorni',
          bullets: [
            'Per piattaforma (Instagram, Facebook, TikTok, LinkedIn se serve)',
            'Mix autorevolezza / community / conversione',
            'Hook + caption + brief visivo',
          ],
        },
        {
          num: '03',
          title: 'Produzione di contenuti',
          bullets: [
            'Produzione di Reels (2-3 a settimana)',
            'Caroselli editoriali (1-2 a settimana)',
            'Template riutilizzabili per le Stories',
            'UGC sourcing, se serve',
          ],
        },
        {
          num: '04',
          title: 'Pubblicazione + community management',
          bullets: [
            'Pubblicazione negli orari migliori (in base ai dati)',
            'Risposta ai commenti entro 12 ore al massimo',
            'Gestione dei DM per i lead caldi',
            'Gestione delle crisi, se capitano',
          ],
        },
        {
          num: '05',
          title: 'Strategia hashtag + ottimizzazione dei Reels',
          bullets: [
            'Rotazione dei gruppi di hashtag',
            'Ricerca dei suoni di tendenza',
            'Ottimizzazione dell’hook dei Reels (regola dei 3 secondi)',
          ],
        },
        {
          num: '06',
          title: 'Report mensile',
          bullets: [
            'Follower netti + engagement rate',
            'Post migliori, con analisi',
            'La storia del mese + raccomandazioni',
          ],
        },
      ],
    },
    kpi: {
      eyebrow: 'KPI',
      heading: 'Come misuro il successo',
      primaryTitle: 'Principali',
      primary: [
        '<strong>Engagement rate</strong> (rispetto alla media del settore)',
        'Visite al profilo + clic al sito',
        'Salvataggi + condivisioni (intento reale)',
        'Conversioni attribuibili (via UTM + last-click)',
      ],
      secondaryTitle: 'Secondari',
      secondary: [
        'Crescita netta dei follower',
        'Reach + impression',
        'Schemi ricorrenti dei contenuti migliori',
      ],
      avoidTitle: 'Cosa NON inseguo come obiettivo finale',
      avoid: [
        'Il numero di follower di facciata',
        'Like totali (segnale di intento debole)',
        'Frequenza di pubblicazione «per esserci»',
      ],
    },
  },
  webDev: {
    eyebrow: 'Rubrica · Siti web',
    h1: 'Web development. Siti che vendono.',
    subHeadline: 'Astro, WordPress e plugin su misura. Costruisco siti veloci, pensati per la conversione. Dalla landing page all’e-commerce su misura — con una struttura che dura.',
    meta: {
      title: 'Brasov: siti web veloci in Astro e WordPress | Ribalta',
      description: 'Siti veloci pensati per convertire: Astro per la performance, WordPress per i contenuti, plugin su misura. Core Web Vitals 95+, pronti per SEO e AEO.',
    },
    forWho: {
      heading: 'Per chi funziona',
      goodTitle: 'Lavoro al tuo sito se:',
      good: [
        '<strong>Vuoi un sito che porti affari</strong>, non un portfolio decorativo',
        '<strong>Sai che la performance conta</strong> — i Core Web Vitals incidono direttamente su SEO e conversioni',
        '<strong>Vuoi che sia davvero tuo</strong> — dominio a tuo nome, hosting professionale, codice documentato',
        '<strong>Hai un contesto di business chiaro</strong> — sai cosa vendi, a chi lo vendi, cosa deve fare il visitatore',
      ],
      badTitle: 'NON ci lavoro se:',
      bad: [
        'Vuoi «un sito bello che costi il meno possibile» senza criteri di business',
        'Non vuoi investire in un hosting professionale (sotto i 25 EUR/mese = performance compromessa)',
        'Ti aspetti che sia pronto in una settimana con uno scope non definito',
      ],
    },
    approach: {
      eyebrow: 'Approccio',
      heading: 'Perché scelgo gli stack che uso',
      intro: 'Non uso un solo framework «perché è quello che so». Scelgo lo stack in base alla tua esigenza concreta:',
      points: [
        {
          title: 'Astro 5 — siti statici, multilingue, ottimizzati per l’AI',
          body: 'Performance massima (zero JS di default), Core Web Vitals 95+ di base, pronto per SEO e AEO/GEO (schema markup nativo), multilingue senza plugin esterni, hosting economico (Cloudflare, Netlify, Vercel). <strong>Lo uso per</strong>: siti di marketing, landing page, blog professionali.',
        },
        {
          title: 'WordPress — contenuti aggiornati spesso',
          body: 'E-commerce complessi con WooCommerce, blog con più autori e flusso editoriale, form e integrazioni CRM estese, plugin su misura sviluppati da me. <strong>Lo uso per</strong>: e-commerce, siti aggiornati ogni giorno, integrazioni di business complesse.',
        },
        {
          title: 'Plugin WordPress su misura — funzionalità uniche',
          body: 'Sviluppati da zero, non adattati da soluzioni pronte. Codice documentato e mantenuto, pannello di amministrazione proprio, per gestirlo anche senza competenze tecniche. <strong>Esempio reale</strong>: il calcolatore di prezzo per un’azienda di pietra naturale di Brașov (configurazione dei pezzi in pietra direttamente sul sito, preventivi automatici, documentazione tecnica per la produzione).',
        },
      ],
    },
    deliverables: {
      eyebrow: 'Deliverable',
      heading: 'Cosa ricevi, in concreto',
      items: [
        {
          num: '01',
          title: 'Discovery + strategia',
          bullets: [
            'Wireframe funzionali (NON template prefabbricati)',
            'Mappa dei percorsi utente (chi arriva, cosa fa, dove converte)',
            'Audit dei contenuti (cosa hai, cosa va creato)',
          ],
        },
        {
          num: '02',
          title: 'Design system su misura',
          bullets: [
            'Palette di colori adattata al brand',
            'Regole tipografiche (max 2 famiglie di font)',
            'Libreria di componenti riutilizzabili',
            'Responsive mobile-first',
          ],
        },
        {
          num: '03',
          title: 'Sviluppo',
          bullets: [
            'Codice scritto da zero (NON temi pronti)',
            'Architettura a componenti',
            'Performance budget: Lighthouse 95+ su tutte le pagine',
            'Accessibilità conforme a WCAG 2.1 AA',
          ],
        },
        {
          num: '04',
          title: 'Setup SEO + AEO/GEO',
          bullets: [
            'Schema markup completo (Organization, LocalBusiness, FAQPage, ecc.)',
            'Open Graph + Twitter Cards ottimizzati',
            'Sitemap XML + robots.txt configurati',
            'llms.txt per i motori di ricerca AI',
            'hreflang se il sito è multilingue',
          ],
        },
        {
          num: '05',
          title: 'Integrazioni',
          bullets: [
            'Form collegati a CRM ed email marketing (Mailerlite, ActiveCampaign, Hubspot)',
            'Analytics (GA4 + Microsoft Clarity per le heatmap)',
            'Pixel di tracciamento (Meta, Google, TikTok)',
            'Sistemi di pagamento, se servono (Stripe, Netopia, EuPlatesc)',
          ],
        },
        {
          num: '06',
          title: 'Consegna + formazione',
          bullets: [
            'Documentazione tecnica completa',
            'Video di formazione per il pannello di amministrazione (se WordPress)',
            'Setup dell’hosting consigliato (ti guido nella sottoscrizione)',
            '30 giorni di supporto dopo il lancio, inclusi',
          ],
        },
      ],
    },
    kpi: {
      eyebrow: 'KPI',
      heading: 'Come misuro il successo',
      primaryTitle: 'Principali',
      primary: [
        '<strong>Tasso di conversione</strong> (form compilato / vendita / call prenotata)',
        'Bounce rate (sotto il 50% per le landing, sotto il 60% per i blog)',
        'Punteggi Core Web Vitals (LCP, FID, CLS in «Good»)',
        'Time to interactive (sotto i 3 secondi)',
      ],
      secondaryTitle: 'Secondari',
      secondary: [
        'Crescita del traffico organico',
        'Pagine per sessione',
        'Obiettivi completati in GA4',
      ],
      avoidTitle: 'Cosa NON inseguo come obiettivo finale',
      avoid: [
        '«Quanto è bello» (soggettivo, irrilevante per il business)',
        'Page view totali senza il contesto delle conversioni',
        'Premi di facciata (Awwwards, ecc.)',
      ],
    },
  },
  strategyAudit: {
    eyebrow: 'Rubrica · Strategia e audit',
    h1: 'Strategia e audit. Prima dell’esecuzione.',
    subHeadline: 'Discovery + audit dell’ecosistema + piano su misura. La differenza tra «agenzia che preme bottoni» e «agenzia che produce risultati» comincia qui.',
    meta: {
      title: 'Brasov: strategia e audit di marketing | Ribalta Studio',
      description: 'Audit dell’ecosistema su 5 assi (sito, ads, organico, concorrenza, tracking), priorità ICE, roadmap a 3-6-12 mesi. Discovery call gratuita.',
    },
    forWho: {
      heading: 'Per chi funziona',
      goodTitle: 'Strategia e audit fanno per te se:',
      good: [
        '<strong>Vuoi decidere in base ai dati</strong>, non a intuizioni o pressioni commerciali',
        '<strong>Sei stanco delle proposte generiche</strong> ricevute da altre agenzie (stesso template, cambia solo il logo)',
        '<strong>Hai un budget che vuoi investire con criterio</strong> — non disperderlo su canali che non funzionano',
        '<strong>Gestisci un’attività seria</strong> che merita un’analisi professionale, non tentativi a caso',
      ],
      badTitle: 'NON fa per te se:',
      bad: [
        'Vuoi solo una conferma per una decisione già presa («dimmi che ho ragione»)',
        'Non vuoi sentire un feedback duro («ma la concorrenza fa X, perché io no?»)',
        'Ti aspetti una «strategia» in 30 minuti (un’analisi seria richiede 1-2 settimane)',
      ],
    },
    approach: {
      eyebrow: 'Approccio',
      heading: 'Cosa faccio di diverso dalle altre agenzie',
      intro: 'Gli audit generici che ricevi sono per lo più testo da template + screenshot di Lighthouse. NON è quello che faccio io.',
      points: [
        {
          title: 'Discovery call approfondita',
          body: '60-90 minuti, non 30 — domande che smontano le supposizioni, invece di confermare quello che vuoi sentirti dire.',
        },
        {
          title: 'Audit su 5 assi in parallelo',
          body: 'Sito, Ads, Organico, Concorrenza, Tracking. Ognuno con un metodo chiaro.',
        },
        {
          title: 'Sintesi strategica',
          body: 'Non una lista generica di «problemi da sistemare», ma priorità basate sul framework ICE (Impact × Confidence × Ease).',
        },
        {
          title: 'Roadmap su misura',
          body: 'Piano a 3-6-12 mesi con traguardi concreti, non «faremo marketing digitale».',
        },
        {
          title: 'Criteri di decisione documentati',
          body: 'Cosa deve essere vero per continuare nella direzione X e quali segnali ci fanno cambiare rotta.',
        },
      ],
    },
    deliverables: {
      eyebrow: 'Deliverable',
      heading: 'Cosa ricevi, in concreto',
      items: [
        {
          num: '01',
          title: 'Documento di discovery',
          bullets: [
            'Sintesi della conversazione: cosa vuoi, cosa hai, cosa ti blocca',
            'Ipotesi iniziali (verificabili, non parole vuote)',
            'Vincoli (budget, tempi, risorse)',
          ],
        },
        {
          num: '02',
          title: 'Audit completo dell’ecosistema (10-20 pagine)',
          bullets: [
            '<strong>Sito</strong>: performance, SEO on-page + tecnica, UX/CRO, accessibilità, prontezza AEO/GEO',
            '<strong>Ads</strong>: struttura degli account Meta + Google, strategia di pubblico, inventario delle creatività, qualità del tracking, allocazione del budget',
            '<strong>Organico</strong>: social media, engagement rispetto ai benchmark, costanza dei contenuti, Google My Business + recensioni',
            '<strong>Concorrenza</strong>: 3-5 concorrenti, visibilità della spesa pubblicitaria (Meta Ad Library), posizionamento organico, lacune',
            '<strong>Tracking</strong>: verifica di GA4, qualità dei dati dei pixel, stato della Conversions API, conformità GDPR',
          ],
        },
        {
          num: '03',
          title: 'Raccomandazioni in ordine di priorità (framework ICE)',
          bullets: [
            'Quick win (impatto alto, sforzo basso) — 5-10 azioni',
            'Mosse strategiche (impatto alto, sforzo moderato) — 3-5 iniziative',
            'Progetti di lungo periodo (impatto alto, sforzo alto) — 1-2 direttrici',
          ],
        },
        {
          num: '04',
          title: 'Roadmap a 3-6-12 mesi',
          bullets: [
            'Traguardi concreti con KPI',
            'Budget consigliato per canale',
            'Fattori di rischio + come mitigarli',
            'Punti di decisione chiari (quando valutiamo, quando cambiamo rotta)',
          ],
        },
        {
          num: '05',
          title: 'Sessione strategica dal vivo (90 min)',
          bullets: [
            'Lettura guidata del documento',
            'Domande tue, risposte argomentate',
            'Aggiustamenti in base alle tue priorità',
          ],
        },
      ],
    },
    kpi: {
      eyebrow: 'KPI',
      heading: 'Come misuro il successo',
      intro: 'Un audit o una strategia non producono fatturato diretto: producono decisioni informate. Ecco come si misura il successo:',
      primaryTitle: 'Criteri di qualità dell’audit',
      primary: [
        'Individui almeno 3 opportunità che prima non vedevi',
        'Capisci perché un canale X funziona o non funziona (non solo CHE funziona)',
        'Hai una roadmap chiara a 6 mesi, con punti di decisione',
      ],
      secondaryTitle: 'ROI nel lungo periodo',
      secondary: [
        'Decisioni finanziarie informate (dove investi, dove tagli)',
        'Eviti gli errori costosi (campagne pensate male, sito rifatto 3 volte)',
        'Esecuzione più veloce',
      ],
      avoidTitle: 'Cosa NON è',
      avoid: [
        'Una conferma per una decisione già presa',
        'Un template generico con il logo cambiato',
        'Una «strategia» consegnata in 30 minuti',
      ],
    },
    format: {
      eyebrow: 'Formato',
      heading: 'Come si parte',
      paragraphs: [
        '<strong>Discovery call di 30 minuti — gratuita.</strong> Prima ascolto, poi valuto se siamo fatti per lavorare insieme.',
        '<strong>Audit singolo</strong> — progetto puntuale. Documento completo, deliverable concreti, nessun obbligo di continuare.',
        '<strong>Audit completo — {audit}, consegna in 48 ore.</strong> Lo scalo per intero dalla prima fattura se lavoriamo insieme.',
        'I prezzi di partenza sono nella pagina <a href="/it/preturi/" class="link-underline">Prezzi</a>. Il prezzo finale lo fissiamo dopo la discovery call, perché dipende dallo scope: un semplice audit Meta Ads ≠ un audit completo dell’ecosistema su 5 assi; una discovery di 60 minuti ≠ un workshop strategico di 2 giorni. Ti dico onestamente quanto costa nel tuo caso concreto.',
      ],
    },
  },
  contentProduction: {
    eyebrow: 'Rubrica · Produzione di contenuti',
    h1: 'Produzione di contenuti. Contenuti che funzionano.',
    subHeadline: 'Reels, UGC, caroselli, foto di prodotto. Produco contenuti autentici che funzionano con gli algoritmi di oggi — non video pomposi che nessuno guarda.',
    meta: {
      title: 'Brasov: produzione di contenuti, Reels e UGC | Ribalta',
      description: 'Contenuti autentici che funzionano con gli algoritmi di oggi: Reels, TikTok, caroselli, UGC, foto di prodotto. Produzione in-house, niente stock.',
    },
    forWho: {
      heading: 'Per chi funziona',
      goodTitle: 'La produzione di contenuti fa per te se:',
      good: [
        '<strong>Vuoi contenuti con personalità</strong>, non materiale generico da stock',
        '<strong>Sei disposto ad apparire davanti alla camera</strong> (o hai qualcuno nel team) — l’autenticità batte la produzione',
        '<strong>Sai che il processo è iterativo</strong> — i primi Reels non faranno un milione di visualizzazioni',
        '<strong>Hai un prodotto o un servizio con una storia</strong> che vale la pena raccontare',
      ],
      badTitle: 'NON fa per te se:',
      bad: [
        'Vuoi restare anonimo al 100% (i brand senza volto hanno poche possibilità di vincere su TikTok e Reels)',
        'Ti aspetti «contenuti virali garantiti» — queste promesse sono sempre false',
        'Non vuoi mostrare il tuo prodotto reale (l’UGC funziona solo con il prodotto reale)',
      ],
    },
    approach: {
      eyebrow: 'Approccio',
      heading: 'Perché i classici contenuti da agenzia non funzionano nel 2026',
      intro: 'Gli algoritmi di Meta e TikTok riconoscono i «contenuti pubblicitari» da: inquadrature cinematografiche, musica di stock generica, color grading esagerato, voice-over senza personalità, branding pesante, una produzione che sa chiaramente «di agenzia». I contenuti che vincono sono video verticali girati con l’iPhone, hook nei primi 3 secondi, raccontati come storie, guidati da una persona, con musica di tendenza nativa della piattaforma e un voice-over informale.',
      points: [
        {
          body: 'Non vuol dire «trascurato»: vuol dire «curato nella direzione giusta». Produco con criterio e ottimizzo per la piattaforma, non per lo showreel.',
        },
      ],
    },
    deliverables: {
      eyebrow: 'Deliverable',
      heading: 'Cosa produco, in concreto',
      items: [
        {
          num: '01',
          title: 'Reels (Instagram + Facebook)',
          bullets: [
            '8-15 secondi, la durata ideale per l’engagement',
            'Hook nei primi 3 secondi',
            'Sottotitoli impressi nel video (per chi guarda senza audio)',
            'Verticale 9:16, musica di tendenza nativa della piattaforma',
            'Produzione: 4-8 Reels al mese di base',
          ],
        },
        {
          num: '02',
          title: 'TikTok',
          bullets: [
            'Formato nativo TikTok (NON repost diretti dei Reels)',
            'Ricerca settimanale dei trend',
            'Ricerca dei suoni per l’hook',
            'Occasioni per duetti e stitch',
            'Produzione: 6-12 TikTok al mese di base',
          ],
        },
        {
          num: '03',
          title: 'Caroselli editoriali',
          bullets: [
            '5-10 slide su un tema specifico',
            'Hook forte sulla prima slide',
            'Contenuti da salvare (educativi, consigli, framework)',
            'Brand presente con discrezione, senza esagerare',
            'Produzione: 4-6 caroselli al mese',
          ],
        },
        {
          num: '04',
          title: 'UGC: ricerca dei creator e coaching',
          bullets: [
            'Selezione di creator adatti alla tua nicchia',
            'Brief dettagliati, NON «fai come vuoi»',
            'Coaching su hook + storia',
            'Revisione + feedback a più giri',
            'Produzione: 2-4 UGC al mese, in base al budget',
          ],
        },
        {
          num: '05',
          title: 'Foto di prodotto (se serve)',
          bullets: [
            'In studio, se hai un prodotto fisico',
            'Foto lifestyle per il lookbook',
            'Foto di dettaglio per l’e-commerce',
            'Mockup per le landing page',
          ],
        },
        {
          num: '06',
          title: 'Strategia e coaching',
          bullets: [
            'Definizione dei content pillar',
            'Framework di hook documentati',
            'Guida a voce e tono, per la coerenza',
            'Coaching per te o per il tuo team',
          ],
        },
      ],
    },
    kpi: {
      eyebrow: 'KPI',
      heading: 'Come misuro il successo',
      primaryTitle: 'Principali',
      primary: [
        'Reach + impression per post (rispetto alla media dell’account)',
        '<strong>Engagement rate</strong> (rispetto al benchmark)',
        'Salvataggi + condivisioni (segnale di intento reale)',
        'Visite al profilo + clic al sito (attribuibili)',
      ],
      secondaryTitle: 'Secondari',
      secondary: [
        'Follower organici netti',
        'Riproduzioni dei Reels + completion rate',
        'Qualità dei commenti (segnale di profondità)',
      ],
      avoidTitle: 'Cosa NON inseguo come obiettivo finale',
      avoid: [
        'Il singolo video «virale» (effimero, irripetibile)',
        'Like totali (segnale di intento debole)',
        'La cura della produzione fine a se stessa («funziona» > «sembra un film»)',
      ],
    },
  },
};
