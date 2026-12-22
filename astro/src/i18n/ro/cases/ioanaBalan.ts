import type { CaseStory } from '../../richBlocks';

// Ioana Bălan / Grand Music Events, SEO local: written from the studio's 2026-12-18 document. DRAFT until the
// Search Console reading for 2026-10-10 → 2026-12-31 and the client's written agreement for the figures.
// What is not used (and must not be): the 4,525 form messages (older than the project), "20–30 leads a year" (no
// source), the August Meta ad (not the studio's). The speed story is the published article (data/posts.ts → ioanaSpeed).
export const ioanaBalan: CaseStory = {
  headline: '20 de pagini de județ pentru o solistă de muzică populară',
  opening: [{ work: ['ioanaDesktop', 'ioanaMobile'] }],
  sections: [
    {
      title: 'Contextul',
      blocks: [
        {
          points: [
            { title: 'Clientul', text: 'Ioana Bălan, solistă de muzică populară, împreună cu Grand Music Events.' },
            {
              title: 'Piața',
              text: 'Aproximativ 8.140 de căutări pe lună pe 239 de termeni legați de formații de nuntă, cu vârf în ianuarie (10.380) și minim în decembrie (5.950). Sursa: Google Keyword Planner, octombrie 2025 – septembrie 2026.',
            },
            {
              title: 'Punctul de plecare',
              text: 'Între iulie 2025 și iunie 2026, site‑ul vechi a adus între 5 și 18 click‑uri pe lună din Google, majoritatea la căutarea numelui ei.',
            },
          ],
        },
      ],
    },
    {
      title: 'Ce am făcut',
      blocks: [
        {
          points: [
            {
              title: 'Site nou pe WordPress, lansat pe 10.09.2026',
              text: 'Cu pagini de servicii pentru nuntă, botez, eveniment privat și corporate, plus repertoriu și formație.',
            },
            {
              title: '20 de pagini de județ și un hub /zone/',
              text: 'Publicate pe 12.10.2026, fiecare cu informații proprii despre zona respectivă, nu același text cu alt nume de oraș.',
            },
            {
              title: 'Articole de blog pe întrebările pe care le pun mirii',
              text: 'Hora miresei, gătitul miresei, cât costă o solistă de muzică populară, ce muzică se pune la botez.',
            },
            { title: 'Viteză', text: 'Scorul pe mobil a urcat de la 61 la 90 (detalii în articolul despre viteza site‑ului).' },
            { title: 'Măsurare', text: 'Search Console și GA4 instalate la lansare, cu acordul pentru cookie‑uri respectat.' },
          ],
        },
        { work: ['ioanaZones', 'ioanaOffers'] },
      ],
    },
    {
      title: 'Rezultate',
      blocks: [
        {
          table: {
            caption: 'Înainte și după, din Search Console și de la client',
            head: ['Indicator', 'Înainte', 'După', 'Perioadă'],
            rows: [
              ['Click‑uri din Google pe lună', '5–18 (iul. 2025 – iun. 2026)', '[DE COMPLETAT]', 'oct.–dec. 2026, din Search Console'],
              ['Afișări în Google pe lună', '739–1.654', '[DE COMPLETAT]', 'idem'],
              ['Pagini indexate', '[DE COMPLETAT]', 'aproximativ 57 (site: pe Google, 18.12.2026)', '—'],
              ['Cereri de ofertă de pe site', '[DE COMPLETAT]', '[DE COMPLETAT]', 'de la Grand Music Events'],
            ],
          },
        },
        {
          p: 'În septembrie 2026, luna lansării, site‑ul a adus 46 de click‑uri. Luna amestecă însă zile dinainte și de după lansare, așa că nu o folosim ca rezultat.',
        },
      ],
    },
    {
      title: 'Ce nu atribuim proiectului',
      blocks: [
        {
          p: 'Poziția medie în Google a început să se îmbunătățească din iunie 2026, înainte de lansarea noului site. Acea îmbunătățire nu e meritul nostru și nu o prezentăm ca rezultat.',
        },
      ],
    },
    {
      title: 'Ce am învățat',
      blocks: [
        {
          p: '[DE COMPLETAT după citirea Search Console: ce pagini de județ au primit primele afișări, ce căutări noi au apărut, ce a adus cereri.]',
        },
        {
          cta: 'Lucrezi în mai multe orașe și site‑ul tău vorbește doar despre unul? Programează un apel și vedem ce pagini îți lipsesc.',
        },
      ],
    },
  ],
};
