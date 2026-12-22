import type { CaseId } from '../../data/cases';

// Shared content used on several pages: services, price plans, case studies, blog posts, process, principles.
// Facts and prices here are the only ones the site may show. Missing facts stay as [placeholder].

/** Card / hero text of one case study. */
interface CaseText {
  client: string;
  /** Name shown as the placeholder wordmark in the clients strip (ClientLogo) until a real logo file exists. */
  logo: string;
  sector: string;
  /** Unknown for some clients: then it is left out (never guessed). */
  location?: string;
  result: string;
  summary: string;
  metrics: { value: string; label: string }[];
}

// Figures come only from the studio's documents (the 2026-12-18 case studies) and the measurements they cite.
const cases: Record<CaseId, CaseText> = {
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
    sector: 'Academie de ju‑jitsu',
    location: 'Brașov',
    result: 'Recenzii Google de la 101 la 131, în 10 săptămâni',
    summary:
      'Kokoro are sute de sportivi cu rezultate la competiții. Am trecut‑o de la imaginea de club la cea de academie: am reconstruit site‑ul, am filmat și editat conținut în sală și am pus la punct un sistem simplu pentru recenzii. În 10 săptămâni, profilul Google a trecut de la 101 la 131 de recenzii.',
    metrics: [
      { value: '101 → 131', label: 'recenzii pe Google, între 06.10 și 18.12.2026' },
      { value: '4,8 → 4,9', label: 'nota profilului Google, în aceeași perioadă' },
      { value: '6,75%', label: 'CTR al videoclipului, față de 2,43% al caruselului, în campania din septembrie' },
    ],
  },
  ioanaBalan: {
    client: 'Ioana Bălan / Grand Music Events',
    logo: 'Ioana Bălan',
    sector: 'Solistă de muzică populară',
    location: 'București',
    result: '20 de pagini de județ și scor PageSpeed de la 61 la 90',
    summary:
      'Ioana Bălan cântă la nunți, botezuri și evenimente private în mai multe județe, dar site‑ul ei vorbea doar despre București. Am reconstruit site‑ul, am adăugat câte o pagină pentru fiecare zonă în care cântă și am pregătit măsurarea, ca să vedem ce aduce fiecare pagină.',
    metrics: [
      { value: '20', label: 'pagini de județ, plus un hub /zone/' },
      { value: '61 → 90', label: 'scor de performanță PageSpeed pe mobil, pagina principală' },
      { value: '≈ 57', label: 'pagini indexate în Google (căutarea site:, 18.12.2026)' },
    ],
  },
  bygTractari: {
    client: 'BYG Tractări Sibiu',
    logo: 'BYG Tractări',
    sector: 'Tractări auto',
    location: 'Sibiu',
    result: '8 pagini de rută, lansat în octombrie 2026',
    summary: 'Site nou pentru o firmă de tractări din Sibiu, cu 8 pagini de rută pentru 8 țări. Lansat în octombrie 2026: încă nu are rezultate de trafic de arătat.',
    metrics: [
      { value: '8', label: 'pagini de rută' },
      { value: '8', label: 'țări, câte una pe pagină' },
      { value: 'oct. 2026', label: 'lansarea site‑ului' },
    ],
  },
};

export const content = {
  services: {
    socialMedia: {
      title: 'Social media',
      text: 'Calendar de conținut pe 30 de zile, texte și design, publicare și răspunsuri la comentarii. Pagini îngrijite, care arată că ești activ.',
      includes: ['Strategie și calendar lunar', 'Texte și design pentru postări', 'Community management', 'Raport lunar'],
    },
    metaAds: {
      title: 'Meta Ads',
      text: 'Reclame pe Facebook, Instagram și Threads, construite pe un obiectiv clar: mesaje, programări sau vânzări.',
      includes: ['Meta Pixel configurat corect', 'Campanii și publicuri testate', 'Optimizare săptămânală', 'Raport lunar'],
    },
    googleAds: {
      title: 'Google Ads',
      text: 'Campanii Search, Performance Max și YouTube, pentru oamenii care te caută deja.',
      includes: ['Cercetare de cuvinte cheie', 'Campanii Search și Performance Max', 'Urmărirea conversiilor', 'Raport lunar'],
    },
    content: {
      title: 'Producție de conținut',
      text: 'Video și foto reale, făcute la tine: Reels, UGC, carusele. Fără imagini de stoc.',
      includes: ['Reels și video scurt', 'Fotografii de produs și de spațiu', 'Carusele și materiale pentru reclame'],
    },
    web: {
      title: 'Site-uri web',
      text: 'Site-uri rapide, scrise de la zero, care arată bine pe telefon și transformă vizitatorii în clienți.',
      includes: ['Structură gândită pe obiective', 'SEO de bază', 'WhatsApp, apel și formular', 'Pagini GDPR și ANPC'],
    },
    strategy: {
      title: 'Strategie și audit',
      text: 'Un audit sincer al prezenței tale online și un plan pe 3, 6 și 12 luni. Înainte de orice execuție.',
      includes: ['Audit livrat în 48 de ore', 'Raport video și scris', 'Plan pe 3, 6 și 12 luni'],
    },
  },
  // The only prices on the site. Everything else: "Pachetele personalizate le discutăm pe apel."
  plans: {
    social: {
      name: 'Social media',
      prefix: 'de la',
      amount: '490 €',
      period: '/lună',
      summary: 'Pentru afaceri care vor să fie prezente constant, fără să se ocupe singure.',
      features: [
        'Strategie și calendar de conținut pe 30 de zile',
        'Texte și design pentru postări',
        'Publicare pe paginile tale',
        'Community management',
        'Raport lunar',
      ],
      fineprint: '',
    },
    socialAds: {
      name: 'Social media + reclame',
      prefix: 'de la',
      amount: '890 €',
      period: '/lună',
      summary: 'Tot ce e în Social media, plus reclame Meta care aduc clienți.',
      features: [
        'Tot ce include pachetul Social media',
        'Meta Pixel configurat corect',
        'Campanii Meta Ads (Facebook, Instagram)',
        'Optimizare săptămânală',
      ],
      fineprint: 'Bugetul de reclame se plătește separat, direct către Meta sau Google.',
    },
    website: {
      name: 'Site de prezentare',
      prefix: 'de la',
      amount: '1.200 €',
      period: '',
      summary: 'Un site rapid și clar, care lucrează pentru tine, inclusiv pe telefon.',
      features: [
        'Paginile esențiale ale afacerii',
        'Optimizat pentru mobil',
        'SEO de bază',
        'WhatsApp, apel și formular de contact',
        'Pagini GDPR și ANPC',
      ],
      fineprint: 'Plată unică.',
    },
    shop: {
      name: 'Magazin online',
      prefix: 'de la',
      amount: '2.500 €',
      period: '',
      summary: 'Un site cu produse și comenzi, construit cu aceeași grijă pentru viteză.',
      features: [],
      fineprint: 'Plată unică.',
    },
    audit: {
      name: 'Audit de marketing',
      prefix: '',
      amount: '290 €',
      period: '',
      summary: 'Un raport sincer despre ce funcționează și ce nu, înainte să investești mai mult.',
      features: [
        'Site, pagini sociale și reclame analizate',
        'Livrat în 48 de ore',
        'Raport video și scris',
        'Recomandări în ordinea priorității',
      ],
      fineprint: 'Se scade din prima factură de abonament.',
    },
  },
  caseCategories: {
    all: 'Toate',
    site: 'Site-uri',
    social: 'Social media',
    ads: 'Reclame',
  },
  cases,
  /**
   * The anonymous Meta Ads pilot (May 2026) of a natural-stone firm from Brașov: one source for the figures shown on the
   * homepage, on the Meta Ads page and in the two articles. The firm gave no consent to be named: never add its name,
   * logo or screenshots.
   */
  pilot: {
    client: 'O firmă de piatră naturală din Brașov',
    when: 'mai 2026',
    summary: 'Un pilot de trafic Meta Ads pentru o firmă care nu mai făcuse reclame: prețul real al unei vizite, înainte de a cere lead‑uri.',
    costPerVisit: '0,88 lei',
    metrics: [
      { value: '855', label: 'vizite încărcate pe site, în mai 2026' },
      { value: '750,70 lei', label: 'cheltuiți în Meta Ads, într‑o singură campanie de trafic' },
      { value: '0,88 lei', label: 'cost pe vizită; cost pe click pe link: 0,68 lei' },
    ],
  },
  /** Real screenshots and creatives (data/work.ts): alt text and the caption shown under them. */
  work: {
    kokoroDesktop: { alt: 'Pagina principală kokoro.ro pe desktop', caption: 'kokoro.ro, pagina principală pe desktop' },
    kokoroMobile: { alt: 'Pagina principală kokoro.ro pe telefon', caption: 'kokoro.ro pe telefon' },
    kokoroPalmares: {
      alt: 'Material Kokoro pentru social media: Adrian Bogluț cu medalia de la Campionatul Mondial și palmaresul lui',
      caption: 'Creativ pentru social media: palmaresul lui Adrian Bogluț',
    },
    kokoroSensei: {
      alt: 'Material Kokoro: sensei Lucian Bogluț în kimono, pe fundalul emblemei academiei',
      caption: 'Creativ pentru social media: sensei Lucian Bogluț',
    },
    ioanaDesktop: {
      alt: 'Pagina principală ioana-balan.ro pe desktop, cu fundal închis și accent bordo',
      caption: 'ioana-balan.ro, pagina principală',
    },
    ioanaMobile: {
      alt: 'Pagina principală ioana-balan.ro pe telefon, cu butonul de rezervare pe WhatsApp',
      caption: 'ioana-balan.ro pe telefon',
    },
    ioanaZones: {
      alt: 'Pagina Zone deservite de pe ioana-balan.ro, cu lista celor 20 de județe',
      caption: 'Pagina de zone: 20 de județe, câte o pagină pentru fiecare',
    },
    ioanaOffers: {
      alt: 'Pagina de oferte de pe ioana-balan.ro, cu pachetele afișate public',
      caption: 'Pagina de oferte, cu prețuri publice',
    },
    bygDesktop: { alt: 'Pagina principală tractari-byg.ro pe desktop', caption: 'tractari-byg.ro, pagina principală' },
    bygMobile: {
      alt: 'Pagina principală tractari-byg.ro pe telefon, cu butoanele de apel și WhatsApp',
      caption: 'tractari-byg.ro pe telefon',
    },
    bygRoute: {
      alt: 'Pagina de rută Germania – România pe tractari-byg.ro',
      caption: 'Una dintre cele 8 pagini de rută: Germania – România',
    },
  },
  posts: {
    ioanaSpeed: {
      title: 'De la 7,9 la 3,2 secunde. Cum am accelerat site‑ul unei soliste de muzică populară',
      category: 'Studiu de caz',
      excerpt:
        'Scorul de performanță al site‑ului unei soliste de muzică populară a urcat de la 61 la 90, iar conținutul principal apare în 3,2 secunde, nu în 7,9. Ce am măsurat, ce am schimbat și ce nu arată cifrele.',
    },
    pilotMeta: {
      title: '855 de vizite pe site din 750 de lei. Un pilot Meta Ads pentru o firmă de piatră naturală',
      category: 'Performance marketing',
      excerpt:
        'Un pilot de trafic cu buget mic pentru o firmă de piatră naturală din Brașov: 855 de vizite, 0,88 lei pe vizită. Ce arată cifrele, ce nu știm și de ce contează costul pe vizită, nu doar costul pe click.',
    },
    stoneCalculator: {
      title: 'Calculator de preț pe site pentru piatră naturală. Cum l‑am construit',
      category: 'Web și UX',
      excerpt:
        'Un calculator direct pe site, care dă un preț orientativ pentru blaturi, șeminee, scări și glafuri, înainte ca omul să ceară o ofertă. De ce l‑am făcut, cum funcționează și ce nu știm încă.',
    },
    duplicateProfiles: {
      title: 'Două profiluri Google pentru aceeași afacere. De ce e o problemă și cum o rezolvi',
      category: 'Strategie',
      excerpt:
        'Cum apare un profil duplicat pe Google Maps, de ce îi duce pe clienți pe pagina greșită și ce să verifici la afacerea ta.',
    },
    pageSpeed100: {
      title: 'Scor 100 în PageSpeed pentru un site de servicii. Ce înseamnă și ce nu',
      category: 'Web și UX',
      excerpt:
        'Ce măsoară PageSpeed, cum am ajuns la 100 la performanță, accesibilitate și bune practici și ce nu garantează un scor perfect.',
    },
    metaAdsBudget: {
      title: 'Buget Facebook Ads în 2026',
      category: 'Performance marketing',
      excerpt: 'Cât să pui deoparte pentru reclame, cum împarți bugetul și când are sens să‑l crești.',
    },
    website: {
      title: 'Site de prezentare vs landing page: ce îți trebuie de fapt ca să aduci clienți',
      category: 'Web și UX',
      excerpt: 'Diferența practică dintre un site de prezentare și un landing page, când are sens fiecare și cum eviți să plătești pentru ce nu îți trebuie.',
    },
    content: {
      title: 'Promovare online pentru cluburi sportive și săli: ce funcționează în 2026',
      category: 'Performance marketing',
      excerpt: 'Cum atragi membri noi într‑un club de arte marțiale, o sală sau o școală sportivă: ce canale folosești și ce greșeli costă înscrieri.',
    },
  },
  process: {
    steps: [
      { title: 'Apel de descoperire', text: '30 de minute, gratuit. Aflu ce vinzi, cui și ce n‑a mers până acum.' },
      { title: 'Audit și strategie', text: 'Analizez ce ai deja și îți propun un plan clar, cu priorități și buget.' },
      { title: 'Execuție', text: 'Construiesc site‑ul, conținutul și campaniile. Lucrezi direct cu mine, fără intermediari.' },
      { title: 'Raportare lunară', text: 'Un raport scurt, pe înțelesul tău: ce a funcționat, ce nu și ce urmează.' },
      { title: 'Optimizare', text: 'Păstrăm ce aduce clienți, renunțăm la ce nu aduce și creștem treptat.' },
    ],
  },
  principles: [
    { title: 'Simplitate', text: 'Fără jargon și fără complicații inutile. Știi mereu ce plătești și de ce.' },
    { title: 'Fundație organică', text: 'Reclamele singure nu vând. Un profil îngrijit și recenziile reale fac diferența.' },
    { title: 'Autenticitate', text: 'Conținut real, din afacerea ta. Oamenii simt diferența, iar algoritmii la fel.' },
    { title: 'Strategie înainte de execuție', text: 'Nu încep nimic fără audit. Mai întâi înțelegem, apoi construim.' },
  ],
};
