import type { ArticleContent } from '../../richBlocks';

// PUBLISHED, anonymous: the firm gave no consent to be named, so there is no name, logo, screenshot or site address.
// Source: the Meta Ads export of the traffic campaign that ended on 18.05.2026. Not used: the cost per ALL clicks
// (it is lower than the cost per link click and flatters the report) and the old client testimonial.
// The figures are the same as content.pilot (homepage, Meta Ads page): change them together.
export const pilotMeta: ArticleContent = {
  intro: [
    {
      p: 'Cu 750 de lei cheltuiți în Meta Ads în mai 2026, site‑ul unei firme de piatră naturală din Brașov a primit 855 de vizite, adică aproximativ 88 de bani pe vizită. Nu e un rezultat spectaculos, ci un preț de pornire realist pentru o firmă care nu mai făcuse reclame.',
    },
  ],
  sections: [
    {
      title: 'De ce un pilot de trafic',
      blocks: [
        {
          p: 'Firma vinde blaturi, șeminee, scări și glafuri din piatră. Contul de reclame nu avea istoric, deci nu știam cât costă să aducem un om interesat pe site. Am pornit cu o singură campanie de trafic, cu buget mic, ca să aflăm costul real înainte de a cere lead‑uri.',
        },
      ],
    },
    {
      title: 'Rezultatele',
      blocks: [
        {
          table: {
            caption: 'Pilot de trafic Meta Ads, mai 2026',
            head: ['Indicator', 'Valoare'],
            rows: [
              ['Cheltuit', '750,70 lei'],
              ['Vizite încărcate pe site (landing page views)', '855'],
              ['Cost pe vizită', '0,88 lei'],
              ['Click‑uri pe link', '1.097'],
              ['Cost pe click pe link', '0,68 lei'],
              ['CTR pe link', '2,03%'],
              ['Cost la 1.000 de afișări (CPM)', '13,86 lei'],
            ],
          },
        },
        { note: 'Campanie de trafic, încheiată pe 18.05.2026. Sursa: exportul din Meta Ads.' },
      ],
    },
    {
      title: 'Două lucruri pe care le‑am verificat înainte să le scriem',
      blocks: [
        {
          points: [
            {
              title: 'Click nu înseamnă vizită.',
              text: 'Din 1.097 de click‑uri, 855 au dus la o pagină încărcată. Restul au plecat înainte ca site‑ul să se deschidă. De aceea raportăm costul pe vizită (0,88 lei), nu doar costul pe click (0,68 lei).',
            },
            {
              title: '„Toate click‑urile” umflă rezultatele.',
              text: 'Meta numără și click‑urile pe poză sau pe numele paginii. Pe același cont, costul pe toate click‑urile ieșea mai mic decât costul pe link, și ar fi arătat mai bine într‑un raport. Nu îl folosim.',
            },
          ],
        },
      ],
    },
    {
      title: 'Ce nu știm',
      blocks: [
        {
          points: [
            {
              title: 'Câte cereri de ofertă au venit din aceste vizite.',
              text: 'Campania a fost de trafic, nu de lead‑uri, și nu avem numărul de cereri venite în acea perioadă.',
            },
            {
              title: 'Ce au făcut vizitatorii pe site.',
              text: 'Pentru asta e nevoie de GA4 configurat pe evenimente (formular trimis, apel, WhatsApp).',
            },
          ],
        },
      ],
    },
    {
      title: 'Ce îți spune pentru afacerea ta',
      blocks: [
        {
          p: 'Dacă începi cu reclamele, un pilot mic de trafic îți dă prețul unei vizite în piața ta. Cu acest preț poți calcula cât te‑ar costa un client, dacă știi ce procent din vizitatori cer o ofertă.',
        },
        { cta: 'Vrei să știi cât te‑ar costa un client din reclame? Programează un apel de 30 de minute.' },
      ],
    },
  ],
};
