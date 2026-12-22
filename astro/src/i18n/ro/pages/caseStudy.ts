import { stories } from '../cases';

// Reportaj / studiu de caz (/portofoliu/:slug). Client, sector, city, summary, figures and image alts live in
// content.cases[id]; the template labels are at the top. Two layouts (data/cases.ts → layout), one page shell:
//  - story: the long page written from the client's document, `stories[id]` (i18n/ro/cases/*.ts);
//  - classic: the short template, `cases[id]` below (only BYG Tractări); caseCopy.ts turns it into the same sections.
// Only facts from the documents (design_planning.md §7). A gap stays a visible [placeholder].
export const caseStudy = {
  /** <meta description> of a case page: "{client}", "{sector}", "{result}". */
  /** Meta description of each case page, written by hand (≤ 155 characters: the build fails above that). */
  metaByCase: {
    kokoro: 'Kokoro Ju Jitsu Academy, Brașov: din club sportiv în academie. Identitate nouă, site WordPress construit de la zero și un plan de conținut pe 14 zile.',
    ioanaBalan: 'Ioana Bălan, solistă de muzică populară din București: site nou, 20 de pagini de zonă, una pe județ, prețuri publice și rezervare pe WhatsApp.',
    bygTractari: 'BYG Tractări Sibiu: site nou cu 8 pagini de rută, câte una pentru fiecare țară de pe rutele spre România. Lansat în octombrie 2026.',
    blazConcept: 'BLAZ Concept, case modulare pe structură metalică: 342 de cereri de ofertă la 2,86 lei fiecare, din prima campanie Meta.',
    soulReset: 'Soul Reset, salon de masaj din Brașov construit de la zero: identitate, site cu scor 100 în PageSpeed și 19 recenzii Google de 5 stele.',
  } as Record<string, string>,
  /** Legacy pages (the live site's text): labels of the extra fact rows and the gallery. */
  legacy: { website: 'Site', services: 'Ce am livrat', status: 'Stadiu', gallery: 'Galerie', galleryTitle: 'Proiectul în imagini' },
  /** "{client}" is replaced with the client's name. */
  documentTitle: '{client} — reportaj',
  /** Editorial folio in the left margin. */
  folio: 'Reportaj',
  hero: {
    /** First word of the kicker: "Reportaj · Site‑uri · Reclame". */
    rubric: 'Reportaj',
    openingLabel: 'Imaginea de deschidere a reportajului',
  },
  /** The fact sheet in the left column (sticky on wide screens). */
  facts: {
    title: 'Fișa reportajului',
    client: 'Client',
    city: 'Oraș',
    services: 'Servicii',
    period: 'Perioadă',
    toc: 'În acest reportaj',
  },
  /** The report number: the case's first figure, big, with where it comes from and for which period. */
  report: {
    kicker: 'Cifra reportajului',
    source: 'Sursa',
    period: 'Perioada',
    moreTitle: 'Alte cifre din reportaj',
    /** Per case: where the main figure was read and for which period (design_planning.md §7; the project period goes in the fact sheet). */
    byCase: {
      blazConcept: { source: 'Meta Ads', figurePeriod: '30.10 – 18.12.2026', period: 'septembrie – decembrie 2026' },
      soulReset: { source: 'Google Maps', figurePeriod: 'situația la 18.12.2026', period: 'septembrie – decembrie 2026' },
      kokoro: { source: 'Google Maps', figurePeriod: '06.10 – 18.12.2026', period: 'septembrie – decembrie 2026' },
      ioanaBalan: { source: 'proiect livrat', figurePeriod: 'publicate pe 12.10.2026', period: 'septembrie – decembrie 2026' },
      bygTractari: { source: 'proiect livrat', figurePeriod: 'lansat în octombrie 2026', period: 'octombrie 2026' },
    },
  },
  story: {
    /** Under a wide table, shown only while it scrolls sideways. */
    tableHint: 'Tabelul se derulează lateral: trage‑l cu degetul.',
  },
  /** Classic layout: titles of the sections built from the short template. */
  classicSections: {
    challengeEyebrow: 'Provocarea',
    workEyebrow: 'Ce am făcut',
    realWork: {
      eyebrow: 'Lucrarea reală',
      title: 'Proiectul, așa cum arată',
      slotLabel: '[Captură reală – de adăugat]',
      /** Per case: what the empty slot waits for. */
      slots: {
        bygTractari: 'rezultate din Google, după primele luni',
      },
    },
  },
  next: {
    eyebrow: 'Următorul reportaj',
    action: 'Citește reportajul',
    backToAll: 'Toate reportajele',
  },
  cases: {
    bygTractari: {
      challenge: {
        title: 'O tractare spre altă țară se caută pe ruta exactă',
        paragraphs: [
          'BYG Tractări Sibiu face tractări auto din Sibiu, inclusiv pe rute internaționale.',
          'Cine are nevoie de o tractare peste graniță caută ruta exactă, nu doar „tractări Sibiu”. Fiecare rută avea nevoie de pagina ei.',
        ],
        placeholder: '[Situația de pornire în detaliu: site anterior, de unde veneau cererile — de completat]',
      },
      work: {
        title: 'Un site nou, cu o pagină pentru fiecare rută',
        intro: 'Am construit site‑ul de la zero, simplu și rapid, cu paginile de rută în centru.',
        items: [
          {
            title: 'Site nou',
            text: 'Construit în Astro, fără CMS și fără plugin‑uri: rapid pe telefon, acolo unde cauți o tractare.',
          },
          {
            title: '8 pagini de rută',
            text: 'Câte o pagină pentru fiecare dintre cele 8 țări, pentru cine caută o tractare pe ruta aceea.',
          },
          {
            title: 'Lansare',
            text: 'Site‑ul a fost lansat în octombrie 2026. Urmează măsurarea: primele cifre apar aici când există.',
          },
        ],
        placeholder: 'Cele 8 rute spre România: Germania, Austria, Olanda, Belgia, Franța, Italia, Cehia, Polonia.',
      },
      results: {
        eyebrow: 'Livrabile',
        title: 'Ce am livrat. Rezultatele vin după.',
        note: 'Site‑ul e lansat de puțin timp, așa că încă nu am rezultate de trafic de arătat. Le adaug aici când există, fără înfrumusețări.',
      },
    },
  },
  stories,
};
