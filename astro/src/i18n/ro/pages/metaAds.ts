// Meta Ads (Rubrică, /servicii/meta-ads). First person, short, no guarantees. Clitic hyphens use U+2011. The price is read from
// content.plans.socialAds, the pilot figures from content.pilot and data/figures.ts: never typed here. The pilot firm is never named.
export const metaAds = {
  meta: {
    title: 'Meta Ads în Brașov: reclame care aduc clienți | Ribalta',
    description: 'Reclame pe Facebook și Instagram pentru mesaje, programări și vânzări. Pixel configurat, optimizare săptămânală, raport lunar. Lucrezi direct cu mine.',
  },
  title: 'Meta Ads',
  /** The H1 (the page `title` stays "Meta Ads" for the tab and the breadcrumb). */
  h1: 'Reclame Meta care aduc clienți.',
  folio: 'Rubrică',
  hero: {
    eyebrow: 'Rubrică · Meta Ads',
    promise: 'Reclame pe Facebook și Instagram care aduc mesaje, programări și vânzări, nu doar like‑uri. Lucrezi direct cu mine și vezi cifrele în fiecare lună.',
    primary: 'Programează un apel gratuit',
    secondary: 'Vezi prețul',
    /** The pilot figure beside the title. "{budget}" = content.pilot.metrics[1].value, "{cost}" = the cost per visit (data/figures.ts). */
    pilot: {
      kicker: 'Pilot Meta Ads · mai 2026',
      sentence: 'de vizite pe site din {budget} cheltuiți. O vizită a costat {cost} lei.',
      link: 'Citește reportajul',
    },
  },
  deliverables: {
    folio: 'Ce primești',
    eyebrow: 'Ce primești',
    title: 'Tot ce ține de reclame, făcut de un singur om.',
    intro: 'Nu primești doar campanii pornite. Primești un sistem urmărit săptămânal și explicat lunar.',
    items: [
      { title: 'Audit al contului și al pixelului', text: 'Verific ce ai deja: contul de reclame, Meta Pixel‑ul și campaniile vechi.' },
      { title: 'Urmărire corectă a conversiilor', text: 'Configurez Meta Pixel‑ul ca să știm exact ce mesaj sau ce vânzare vine din reclame.' },
      { title: 'Strategie de campanie și publicuri', text: 'Un obiectiv clar pe campanie și publicuri testate pe rând, nu toate deodată.' },
      { title: 'Texte și creative pentru reclame', text: 'Mesaje scrise pentru clienții tăi și materiale reale, din afacerea ta.' },
      { title: 'Optimizare săptămânală', text: 'Opresc ce nu merge și mut bugetul pe ce aduce rezultate.' },
      { title: 'Raport lunar, fără jargon', text: 'Ce s‑a cheltuit, ce a adus și ce schimbăm luna viitoare.' },
    ],
  },
  audience: {
    folio: 'Pentru cine',
    eyebrow: 'Pentru cine e',
    title: 'Potrivit dacă ești gata să crești.',
    forTitle: 'Pentru tine, dacă',
    forItems: [
      'ai o afacere locală sau un serviciu care își merită clienții',
      'vrei mesaje, programări sau vânzări, nu doar like‑uri',
      'poți aloca un buget lunar de reclame, separat de onorariu',
      'vrei să știi exact unde merg banii',
    ],
    notTitle: 'Nu e pentru tine, dacă',
    notItems: [
      'cauți rezultate garantate din prima săptămână',
      'vrei doar „boost” la postări, fără strategie',
      'nu poți răspunde la mesajele care vin din reclame',
    ],
  },
  steps: {
    folio: 'Cum lucrăm',
    eyebrow: 'Cum lucrăm',
    title: 'De la audit la campanii care aduc clienți.',
    items: [
      { title: 'Audit', text: 'Verific contul, pixelul și ce s‑a făcut până acum.' },
      { title: 'Strategie și creative', text: 'Stabilim obiectivul, publicurile și mesajele. Pregătesc materialele.' },
      { title: 'Lansare și testare', text: 'Pornesc campaniile și testez publicuri și mesaje pe rând.' },
      { title: 'Optimizare și raport', text: 'Ajustez săptămânal și îți trimit raportul lunar, pe înțelesul tău.' },
    ],
  },
  /** The linked report: the anonymous pilot. Its comparator strings are read from pages.home.figures.pilot (one source). */
  relatedCase: {
    folio: 'Reportaj',
    eyebrow: 'Reportaj · Reclame',
    title: 'Cum arată în practică.',
    intro: 'Un pilot de trafic pentru o firmă din Brașov. Cifrele sunt reale, cu sursă și perioadă.',
    metricsLabel: 'Cifrele pilotului',
    /** "{visits}" and "{budget}" come from content.pilot.metrics. */
    reportTitle: '{visits} de vizite din {budget}.',
    slot: '[Fotografie reală de la client – de adăugat]',
    read: 'Citește reportajul',
  },
  faq: {
    folio: 'Întrebări',
    eyebrow: 'Întrebări frecvente',
    title: 'Ce mă întreabă oamenii despre Meta Ads.',
    items: [
      {
        q: 'Cât buget de reclame îmi trebuie?',
        a: 'Depinde de obiectiv, de zonă și de cât de concurențial e domeniul tău. Stabilim împreună un buget de pornire pe apel. Bugetul se plătește direct către Meta, separat de onorariul meu.',
      },
      {
        q: 'În cât timp văd rezultate?',
        a: 'Primele săptămâni sunt de testare: aflăm ce publicuri și ce mesaje funcționează. Îți spun deschis ce vedem la fiecare raport, fără promisiuni goale.',
      },
      {
        q: 'Poți lucra în contul meu de reclame existent?',
        a: 'Da. Contul, pagina și pixelul rămân ale tale. Începem cu un audit al lor și păstrăm ce funcționează.',
      },
      {
        q: 'Ce se întâmplă dacă reclamele nu merg?',
        a: 'Optimizez săptămânal: opresc ce nu aduce rezultate și testez altceva. Dacă problema e în altă parte (site, pagini, ofertă), îți spun asta direct.',
      },
      {
        q: 'Am nevoie și de social media, nu doar de reclame?',
        a: 'Reclamele singure nu vând. Oamenii intră pe pagina ta înainte să‑ți scrie, așa că un profil îngrijit ajută reclamele să convertească. De aceea pachetul combină cele două.',
      },
    ],
  },
  price: {
    folio: 'Preț',
    eyebrow: 'Preț de pornire',
    title: 'Meta Ads vine în pachetul Social media + reclame.',
    text: 'Reclamele singure nu vând: oamenii intră pe pagina ta înainte să‑ți scrie. De aceea le vând împreună cu social media.',
    cta: 'Programează un apel gratuit',
    secondary: 'Vezi toate prețurile',
  },
};
