import type { CaseStory } from '../../richBlocks';

// Soul Reset: written from the studio's 2026-12-18 document. DRAFT: the client's written agreement to publish is
// missing, and the results of the voucher campaign (ends 2026-12-22) are still to be filled in (highlighted gaps).
// Daily budget used everywhere: 30 lei/day (the approved one). Reviews: 19 (the studio's own review is excluded).
export const soulReset: CaseStory = {
  headline: 'Un salon de masaj construit de la zero',
  opening: [
    {
      slot: { kind: 'image', label: '[Imagine – de adăugat]', note: 'Logo‑ul și paleta Soul Reset, din manualul de brand.' },
    },
  ],
  sections: [
    {
      title: 'Contextul',
      blocks: [
        {
          points: [
            { title: 'Clientul', text: 'Andrei Simionescu, proprietarul unui salon de masaj în cartierul Astra din Brașov.' },
            {
              title: 'Punctul de plecare',
              text: 'Salonul vechi nu avea profil pe Google, iar noul nume nu exista încă. Pornea de la zero recenzii și de la zero pagini în Google.',
            },
            { title: 'Ce voia', text: '[DE COMPLETAT cu vorbele lui Andrei: ce voia să schimbe și de ce.]' },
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
              title: 'Identitate (septembrie–octombrie 2026)',
              text: 'Numele Soul Reset, paleta de culori, logo‑ul, lista de prețuri, cartea de vizită, voucherul, un flyer A5 și un manual de brand de 12 pagini.',
            },
            { title: 'Cercetare', text: 'Analiza a 17 saloane concurente, apoi un plan al site‑ului pe 15 planșe.' },
            {
              title: 'Site‑ul soulreset.ro, lansat pe 30.10.2026',
              text: 'În română și engleză, cu fotografiile din ședința foto din 23.10 și programări online prin SimplyBook.',
            },
            {
              title: 'Google',
              text: 'Profilul de afacere completat, Search Console și harta site‑ului trimise la lansare, plus un cod QR care duce direct la pagina de recenzii.',
            },
            {
              title: 'Rețele sociale',
              text: 'Paginile de Facebook, Instagram și TikTok configurate, cu textele aprobate de Andrei.',
            },
          ],
        },
        { slot: { kind: 'image', label: '[Imagine – de adăugat]', note: 'Site‑ul soulreset.ro pe laptop și pe telefon.' } },
        { slot: { kind: 'image', label: '[Imagine – de adăugat]', note: '2–3 fotografii din ședința foto din 23.10.' } },
      ],
    },
    {
      title: 'Rezultate până acum',
      blocks: [
        {
          table: {
            caption: 'Soul Reset, la 18.12.2026',
            head: ['Indicator', 'Înainte', 'Pe 18.12.2026'],
            rows: [
              ['Recenzii pe Google', '0 (profil nou)', '19 de la clienți, nota 5,0'],
              ['Prezență în Google', 'pagina principală neindexată (30.10)', 'site indexat, 4 pagini de rezultate la căutarea site:soulreset.ro'],
              ['PageSpeed pe mobil', '— (site nou)', '100 performanță, 100 accesibilitate, 100 bune practici, 100 SEO'],
            ],
          },
        },
        {
          p: 'Recenziile au venit după ce am pus la dispoziția salonului codul QR care duce direct la formularul de recenzie. [DE COMPLETAT: unde e afișat codul și cum îl folosește Andrei cu clienții.]',
        },
      ],
    },
    {
      title: 'Campania de vouchere de Crăciun',
      blocks: [
        {
          p: 'Pe 15.12.2026 am pornit o campanie Meta pentru vouchere‑cadou Soul Rituals cu 40 de lei reducere, cu 30 de lei pe zi, până pe 22.12.2026. Am pregătit 9 materiale grafice și 3 reclame, iar obiectivul a fost o conversație pe WhatsApp, nu un click.',
        },
        { slot: { kind: 'image', label: '[Imagine – de adăugat]', note: '2–3 dintre cele 9 materiale ale campaniei.' } },
        {
          table: {
            caption: 'Rezultatele campaniei, 15–22.12.2026',
            head: ['Indicator', 'Valoare (15–22.12.2026)'],
            rows: [
              ['Cheltuit', '[DE COMPLETAT]'],
              ['Afișări / persoane atinse', '[DE COMPLETAT]'],
              ['Conversații pe WhatsApp', '[DE COMPLETAT]'],
              ['Cost pe conversație', '[DE COMPLETAT]'],
              ['Vouchere vândute', '[DE COMPLETAT, din tabelul salonului]'],
            ],
          },
        },
      ],
    },
    {
      title: 'Ce am învățat',
      blocks: [{ p: '[DE COMPLETAT după 22.12: ce reclamă a adus conversații, câte s‑au transformat în vouchere, ce am schimba.]' }],
    },
    {
      title: 'Ce nu știm încă',
      blocks: [
        {
          points: [
            {
              title: 'Vizitele pe site.',
              text: 'Site‑ul a fost lansat intenționat fără GA4 și Meta Pixel. Nu avem încă date de trafic.',
            },
            { title: 'Programările.', text: 'Numărul de programări din SimplyBook nu a fost citit pentru acest text.' },
          ],
        },
        {
          cta: 'Deschizi o afacere nouă sau vrei să o iei de la capăt? Programează un apel de 30 de minute și vedem ce îți trebuie ca să arăți ca un brand din prima zi.',
        },
      ],
    },
  ],
};
