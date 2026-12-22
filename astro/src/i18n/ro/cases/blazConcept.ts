import type { CaseStory } from '../../richBlocks';

// BLAZ Concept: written from the studio's 2026-12-18 document. DRAFT until BLAZ gives its written agreement (the
// contract treats results as confidential). Campaign figures are Meta's; mentions and calls are counted by hand.
// No lead names, phone numbers, plots, offer prices or invoices.
export const blazConcept: CaseStory = {
  headline: '342 de cereri la 2,86 lei: lead‑uri pentru case modulare pe structură metalică',
  opening: [
    {
      slot: {
        kind: 'video',
        label: '[Video – de adăugat]',
        note: 'Reclama „Cere oferta pentru terenul tău”, filmată și editată de Laurențiu.',
      },
    },
  ],
  sections: [
    {
      title: 'Contextul',
      blocks: [
        {
          points: [
            { title: 'Clientul', text: 'BLAZ Concept, constructor de case modulare pe structură metalică.' },
            {
              title: 'Produsul',
              text: 'O casă, adică una dintre cele mai mari cheltuieli ale unei familii. Nimeni nu o cumpără dintr‑o reclamă; cumpără după o ofertă, o discuție și, de obicei, luni de gândire.',
            },
            {
              title: 'Punctul de plecare (25.09–22.10.2026)',
              text: 'Pagina de Facebook avea 0 lead‑uri și 0 conversații pe lună și aproximativ 200 de urmăritori.',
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
              title: 'Site nou, cu măsurare de la prima zi',
              text: 'blazconcept.ro, cu Google Tag Manager, GA4, Meta Pixel și Search Console, configurate pe 12–13.11.2026.',
            },
            {
              title: 'Două runde de campanii Meta',
              text: 'L1 (din 30.10) cu un formular și o variantă de apel direct, apoi L2 (din 08.12) cu reclame noi și reel‑uri.',
            },
            {
              title: 'Conținut filmat și editat de noi',
              text: 'Videoclipuri cu modelele de case, reel‑uri explicative („De ce structură metalică”, „Ce plătiți, de fapt”) și un calendar de 33 de postări.',
            },
            {
              title: 'Un sistem de urmărire a cererilor',
              text: 'Fiecare cerere intră într‑un tabel, primește o notă A, B sau C și un SMS cu link spre o pagină de ofertă personalizată, la care vedem dacă a fost deschisă.',
            },
            {
              title: 'Oferte trimise repede',
              text: '103 oferte orientative și 71 de oferte complete până pe 18.12.2026.',
            },
          ],
        },
        {
          slot: { kind: 'image', label: '[Imagine – de adăugat]', note: 'O pagină de ofertă personalizată pe telefon, fără date de client.' },
        },
      ],
    },
    {
      title: 'Rezultatele campaniilor',
      blocks: [
        {
          table: {
            caption: 'Campaniile Meta, 30.10–18.12.2026',
            head: ['Campanie', 'Perioadă', 'Cheltuit', 'Rezultat', 'Cost pe rezultat', 'CTR'],
            rows: [
              ['L1 — formular', '30.10–18.12.2026', '976,44 lei', '342 de cereri', '2,86 lei', '8,04%'],
              ['L1 — apel direct', '30.10.2026 – oprire', '449,98 lei', '9 apeluri', '50,00 lei', '3,55%'],
              ['L2 — formular', '08–18.12.2026', '637,62 lei', '119 cereri', '5,36 lei', '6,14%'],
            ],
          },
        },
        {
          p: 'Un singur videoclip, „Cere oferta pentru terenul tău”, a adus 256 din cele 342 de cereri L1, la 2,66 lei pe cerere. În L2, 71 din cele 120 de cereri înregistrate au primit nota A (cel mai mare interes).',
        },
        {
          p: 'Pe rețelele sociale, între 23.10 și 18.12.2026, pagina de Facebook a crescut de la aproximativ 200 la 412 urmăritori, iar contul de Instagram a pornit de la zero și a ajuns la 105. Reel‑ul „Ce plătiți, de fapt” a strâns 93.800 de vizualizări până pe 08.12.2026.',
        },
        { slot: { kind: 'video', label: '[Video – de adăugat]', note: 'Reel‑ul „Ce plătiți, de fapt”.' } },
      ],
    },
    {
      title: 'De la afișare la ofertă',
      kicker: 'drumul de la afișare la contract · 6 etape',
      blocks: [
        {
          funnel: {
            title: 'Din 130.513 afișări: 470 de cereri, 71 de oferte complete, 0 contracte',
            caption: 'Toate campaniile Meta, 30.10–18.12.2026 · lățimea barelor e proporțională cu numărul',
            steps: [
              { label: 'Afișări', value: '130.513', n: 130513 },
              { label: 'Click‑uri', value: '9.000', n: 9000 },
              { label: 'Cereri și apeluri', value: '470', n: 470 },
              { label: 'Oferte orientative trimise', value: '103', n: 103 },
              { label: 'Oferte complete', value: '71', n: 71 },
              { label: 'Contracte semnate', value: '0', n: 0 },
            ],
          },
        },
        {
          p: 'Partea grea nu e să aduci cereri, ci să le transformi în discuții: din 470 de cereri și apeluri au ieșit 71 de oferte complete, iar contractele vin în lunile următoare. Ofertele includ toate cererile, nu doar pe cele din reclame.',
        },
      ],
    },
    {
      title: 'Ce am învățat',
      blocks: [
        {
          points: [
            {
              title: 'Pentru un produs scump, oamenii cer întâi o ofertă, nu sună.',
              text: 'Formularul a adus cereri la 2,86 lei; apelul direct, la 50 de lei. De aceea varianta cu apel a fost oprită.',
            },
            {
              title: 'Mesajul despre terenul clientului a bătut prezentarea caselor.',
              text: '„Cere oferta pentru terenul tău” a adus 75% din cererile primei campanii. Oamenii se gândeau la propria situație, nu la un catalog.',
            },
            {
              title: 'O cerere ieftină nu e neapărat o cerere bună.',
              text: 'A doua campanie a costat aproape dublu pe cerere (5,36 lei), dar 71 din 120 de cereri au primit nota A.',
            },
            {
              title: 'Urmărirea contează cât reclama.',
              text: 'Un SMS trimis repede, cu o pagină de ofertă personalizată, ne‑a arătat cine deschide oferta și pe cine merită să sunăm primul.',
            },
          ],
        },
      ],
    },
    {
      title: 'Ce nu știm încă',
      blocks: [
        {
          points: [
            {
              title: 'Vânzările.',
              text: 'Până pe 18.12.2026 nu s‑a semnat niciun contract din aceste cereri. La o casă, decizia durează de obicei luni. [DE COMPLETAT: primul contract semnat, data și din ce campanie a venit.]',
            },
            {
              title: 'Calitatea primei campanii.',
              text: 'Din cele 342 de cereri L1, 273 nu au fost încă notate A, B sau C. Comparația dintre campanii e corectă abia după ce sunt notate toate.',
            },
            {
              title: 'Traficul pe site din Google.',
              text: 'Search Console și GA4 sunt instalate, dar cifrele nu au fost citite pentru acest text.',
            },
          ],
        },
        {
          cta: 'Vinzi un produs pe care oamenii îl cumpără după o ofertă, nu dintr‑un click? Programează un apel de 30 de minute și îți arăt cum construim drumul de la reclamă la ofertă.',
        },
      ],
    },
  ],
};
