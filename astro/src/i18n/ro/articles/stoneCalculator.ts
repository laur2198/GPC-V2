import type { ArticleContent } from '../../richBlocks';

// PUBLISHED, anonymous: no name, no screenshot (a labelled empty slot stands in), no real prices.
// Two facts of the source are still open ("can the firm change prices itself?", "what does the customer get at the
// end?"): they are left out here, not guessed. Add them when confirmed.
export const stoneCalculator: ArticleContent = {
  intro: [
    {
      p: 'Prima întrebare a multor clienți ai unei firme de piatră naturală e aceeași: „cât ar costa blatul meu?”. Am construit un calculator direct pe site, care dă un preț orientativ pentru blaturi, șeminee, scări și glafuri, înainte ca omul să ceară o ofertă.',
    },
    {
      slot: {
        kind: 'image',
        label: '[Imagine – de adăugat]',
        note: 'Calculatorul pe site, fără numele firmei și fără prețuri reale.',
      },
    },
  ],
  sections: [
    {
      title: 'De ce un calculator',
      blocks: [
        {
          p: 'Prețul pietrei depinde de material, dimensiuni, grosime și finisaje. Fără un ordin de mărime, mulți vizitatori nu cer ofertă de teamă că e prea scump, iar alții cer oferte pentru proiecte pe care nu și le permit. Un preț orientativ îi filtrează pe ambii.',
        },
      ],
    },
    {
      title: 'Cum funcționează',
      blocks: [
        {
          list: [
            'Un plugin WordPress propriu, legat de WooCommerce, ca prețurile să vină din același loc în care firma își ține produsele.',
            'Module separate pentru fiecare tip de lucrare: blat, șemineu, scară, glaf. Fiecare are propriile reguli de calcul.',
            'Reguli de preț: material, dimensiuni și finisaje, separat pe fiecare tip de lucrare.',
          ],
        },
      ],
    },
    {
      title: 'Ce nu știm încă',
      blocks: [
        {
          p: 'Nu avem date despre câte calcule s‑au făcut și câte s‑au transformat în cereri de ofertă. Pentru asta, fiecare calcul ar trebui măsurat ca eveniment în GA4.',
        },
        { cta: 'Clienții tăi te întreabă mereu „cât costă?” înainte să ceară o ofertă? Programează un apel și vedem dacă un calculator te‑ar ajuta.' },
      ],
    },
  ],
};
