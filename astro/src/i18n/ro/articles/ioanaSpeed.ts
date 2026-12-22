import type { ArticleContent } from '../../richBlocks';

// PUBLISHED. Source: the studio's document of 2026-12-18 (PageSpeed Insights on mobile: 14.09.2026, two runs, and
// 18.12.2026). The exact list of the 14.09 optimisations is not in the sources: it is not invented here, the page
// says it is still to be added. No lead or enquiry figures are used.
export const ioanaSpeed: ArticleContent = {
  intro: [
    {
      p: 'Pe telefon, pagina principală a site‑ului ioana-balan.ro își afișa conținutul principal în 7,9 secunde. Azi, același test arată 3,2 secunde, iar scorul de performanță a urcat de la 61 la 90 din 100.',
    },
  ],
  sections: [
    {
      title: 'De ce contează viteza pentru un artist de evenimente',
      blocks: [
        {
          p: 'Cine caută o formație pentru nuntă deschide cinci‑șase site‑uri de pe telefon, de obicei seara, și le compară repede. Un site care stă câteva secunde pe ecran alb pierde vizitatorul înainte să‑i arate o fotografie sau un preț. Google ține cont și el de viteză când decide ce pagini arată pe telefon.',
        },
        {
          p: 'Ioana Bălan este solistă de muzică populară pentru nunți, botezuri și evenimente private. Site‑ul era făcut în WordPress cu Elementor, un constructor de pagini comod, dar care încarcă mult cod în plus dacă nu e configurat atent.',
        },
      ],
    },
    {
      title: 'Ce am măsurat',
      blocks: [
        {
          p: 'Am folosit PageSpeed Insights de la Google, pe varianta de telefon, pe pagina principală. Sunt teste de laborator: un telefon simulat, pe o conexiune mobilă simulată. Pentru acest site Google nu are încă date de la vizitatori reali, așa că cifrele de mai jos sunt comparabile între ele, nu o promisiune pentru fiecare telefon.',
        },
        {
          table: {
            caption: 'PageSpeed Insights, pe telefon, pagina principală',
            head: ['Măsurătoare (mobil, pagina principală)', 'Înainte (14.09.2026)', 'După optimizare (14.09.2026)', 'Azi (18.12.2026)'],
            rows: [
              ['Scor performanță', '61', '80', '90'],
              ['Primul conținut afișat (FCP)', '4,8 s', '2,6 s', '2,1 s'],
              ['Conținutul principal afișat (LCP)', '7,9 s', '4,7 s', '3,2 s'],
              ['Indice de viteză (Speed Index)', '6,4 s', '2,8 s', '3,3 s'],
              ['Deplasare a elementelor (CLS)', '0', '0,017', '0,017'],
            ],
          },
        },
      ],
    },
    {
      title: 'Ce am schimbat',
      blocks: [
        {
          p: 'Pe 14.09.2026 am făcut o rundă de optimizări de viteză: în aceeași zi, scorul pe mobil a urcat de la 61 la 80, iar conținutul principal s‑a afișat în 4,7 secunde, nu în 7,9.',
        },
        { note: 'Lista detaliată a intervențiilor din 14.09.2026 urmează să fie adăugată aici.' },
        {
          p: 'După lansarea din 10.09.2026 am mai adăugat 28 de pagini noi și articole de blog. Scorul a continuat să crească, nu să scadă, ceea ce înseamnă că paginile noi au fost construite pe aceleași reguli.',
        },
      ],
    },
    {
      title: 'Ce nu arată aceste cifre',
      blocks: [
        {
          list: [
            'Nu sunt vânzări. Un site mai rapid nu aduce singur clienți; doar nu‑i mai pierde pe drum.',
            'LCP de 3,2 secunde e încă peste pragul de 2,5 secunde pe care Google îl consideră „bun”. Următorul pas este conținutul de deasupra liniei de ecran: fotografia principală și fontul titlului.',
            'Testele de laborator variază de la o rulare la alta. Comparăm tendința, nu o singură cifră.',
          ],
        },
      ],
    },
    {
      title: 'Pe scurt',
      blocks: [
        {
          p: 'Dacă site‑ul tău e făcut în WordPress și pe telefon pare greu, rulează gratuit testul de pe pagespeed.web.dev. Un scor sub 50 și un LCP peste 4 secunde înseamnă că pierzi vizitatori înainte să vadă ce faci.',
        },
        { cta: 'Programează un apel gratuit de 30 de minute și verificăm împreună viteza site‑ului tău.' },
      ],
    },
  ],
};
