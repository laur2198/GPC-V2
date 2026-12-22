import type { CaseStory } from '../../richBlocks';

// Kokoro: written from the studio's 2026-12-18 document. DRAFT until the academy gives its written agreement.
// This replaces the old Kokoro page, whose headline figures had no source (one came from a former employer, one from
// another client): they must never come back. Only figures from the document below.
// Messages, calls and the 8 September contacts are counted by the studio, not reported by Meta.
export const kokoro: CaseStory = {
  headline: 'O academie de ju‑jitsu care arată online la nivelul sportivilor ei',
  opening: [
    { slot: { kind: 'video', label: '[Video – de adăugat]', note: 'Highlight Brașov Open, editat de Laurențiu.' } },
  ],
  sections: [
    {
      title: 'Contextul',
      blocks: [
        {
          points: [
            { title: 'Clientul', text: 'Academia de Ju Jitsu Kokoro din Brașov, condusă de Sensei Lucian Bogluț.' },
            {
              title: 'Cine decide',
              text: 'Pentru grupele de copii, părintele. Iar un părinte caută întâi siguranță și încredere, apoi program și preț.',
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
              title: 'Site nou, kokoro.ro',
              text: 'Temă WordPress construită de la zero, cu o pagină de rezultate care adună 284 de sportivi, 2.717 rezultate și 140 de competiții.',
            },
            {
              title: 'Conținut filmat și editat de noi',
              text: 'Scripturi pentru reel‑uri, filmare în sală, reel‑uri editate și un highlight de la Brașov Open.',
            },
            {
              title: 'Recenzii',
              text: 'Un link direct spre formularul de recenzie (06.10.2026) și un tablou NFC de 13×18 cm pentru sală (08.12.2026), care deschide formularul de recenzie când e atins cu telefonul.',
            },
            { title: 'Reclame Meta', text: 'Pentru grupele de copii, în septembrie și octombrie 2026 (detalii mai jos).' },
          ],
        },
        { work: ['kokoroDesktop', 'kokoroMobile'] },
        { slot: { kind: 'image', label: '[Imagine – de adăugat]', note: 'Pagina kokoro.ro/rezultate.' } },
      ],
    },
    {
      title: 'Recenziile',
      blocks: [
        {
          table: {
            caption: 'Profilul Google al academiei',
            head: ['Data', 'Recenzii pe Google', 'Nota'],
            rows: [
              ['06.10.2026', '101', '4,8'],
              ['18.12.2026', '131', '4,9'],
            ],
          },
        },
        {
          p: 'În cele 10 săptămâni de după ce am introdus linkul direct de recenzie, academia a primit 30 de recenzii noi. Nu știm câte au venit prin link sau prin tablou și câte ar fi venit oricum. [DE VERIFICAT cu Lucian: câte recenzii primea academia lunar înainte de octombrie.]',
        },
      ],
    },
    {
      title: 'Reclamele: ce a mers și ce nu',
      blocks: [
        {
          p: 'În campania de înscrieri din septembrie, videoclipul a avut un CTR de aproape trei ori mai mare decât caruselul, dar a primit doar 7% din buget. Iar în octombrie, o conversație pe Messenger sau Instagram a costat de aproximativ cinci ori mai puțin decât una pe WhatsApp.',
        },
        {
          table: {
            caption: 'Patru formate în aceeași campanie (08–17.09.2026)',
            head: ['Format', 'Cheltuit', 'Din buget', 'CTR'],
            rows: [
              ['Carusel', '346,00 lei', '81%', '2,43%'],
              ['Imagine simplă', '33,66 lei', '8%', '1,90%'],
              ['Video', '31,78 lei', '7%', '6,75%'],
              ['Format a+l', '16,39 lei', '4%', '4,63%'],
            ],
            foot: ['Total', '427,83 lei', '93.175 afișări, 1.982 click‑uri pe link'],
          },
        },
        {
          p: 'Meta a pus aproape tot bugetul pe carusel, deși videoclipul era formatul la care oamenii dădeau click cel mai des. Lecția: când un format are CTR de trei ori mai mare, îl izolăm într‑un set de reclame separat, cu buget propriu.',
        },
        { slot: { kind: 'video', label: '[Video – de adăugat]', note: 'Reclama video din campania din septembrie.' } },
        {
          table: {
            caption: 'Chat sau WhatsApp (octombrie 2026)',
            head: ['Campanie', 'Cheltuit', 'Mesaje', 'Cost pe mesaj'],
            rows: [
              ['Messenger + Instagram', '97,82 lei (13–15.10)', '6', 'aproximativ 16 lei'],
              ['WhatsApp', '83,73 lei (până la 13.10)', '1', 'aproximativ 84 de lei'],
            ],
          },
        },
        {
          p: 'O explicație posibilă: părinții au scris mai ușor în chatul aplicației în care văzuseră reclama decât în WhatsApp, unde trebuiau să schimbe aplicația.',
        },
      ],
    },
    {
      title: 'Ce nu știm încă',
      blocks: [
        {
          points: [
            {
              title: 'Mesajele și apelurile au fost numărate manual.',
              text: 'Meta nu le‑a raportat; cifrele de mai sus (6 mesaje, 1 mesaj, 8 apeluri în septembrie) vin din evidența noastră.',
            },
            {
              title: 'Înscrierile.',
              text: 'Nu știm câți dintre cei care au scris s‑au înscris efectiv. [DE COMPLETAT cu Lucian: înscrieri noi în septembrie–noiembrie 2026 și de unde au venit.]',
            },
            {
              title: 'Campaniile sunt mici.',
              text: 'Sub 500 de lei pe campanie înseamnă că diferențele sunt indicii, nu reguli.',
            },
          ],
        },
        { cta: 'Ai o academie sportivă și reclamele aduc click‑uri, dar nu înscrieri? Programează un apel de 30 de minute.' },
      ],
    },
  ],
};
