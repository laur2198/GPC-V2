import type { ArticleContent } from '../../richBlocks';

// DRAFT, general and anonymous (same rules as duplicateProfiles). Publish only after the site goes live on its domain
// and the scores, SEO included, are measured again on the final domain.
export const pageSpeed100: ArticleContent = {
  draftNote: 'Se publică după lansarea site‑ului pe domeniu și o nouă măsurătoare.',
  intro: [
    {
      p: 'Site‑ul de prezentare pe care l‑am construit pentru un birou de servicii profesionale a obținut 100 la performanță, accesibilitate și bune practici în PageSpeed Insights, pe telefon. Un scor bun nu aduce clienți singur, dar înseamnă că site‑ul nu îi pierde pe cei care ajung pe el.',
    },
  ],
  sections: [
    {
      title: 'Ce măsoară PageSpeed',
      blocks: [
        {
          points: [
            { title: 'Performanță', text: 'Cât de repede apare conținutul pe un telefon obișnuit, pe o conexiune mobilă.' },
            {
              title: 'Accesibilitate',
              text: 'Dacă site‑ul poate fi folosit și de oameni cu vederea slăbită sau care navighează doar cu tastatura.',
            },
            { title: 'Bune practici', text: 'Securitate și cod fără erori cunoscute.' },
            {
              title: 'SEO',
              text: 'Dacă paginile sunt pregătite tehnic să fie citite de Google. Nu măsoară poziția în rezultate.',
            },
          ],
        },
      ],
    },
    {
      title: 'Cum am ajuns la 100',
      blocks: [
        {
          list: [
            'Un site static, construit în Astro și servit prin Cloudflare Pages, în loc de o platformă care generează paginile la fiecare vizită.',
            'Textele se editează dintr‑un panou simplu (Pages CMS), fără să încarce site‑ul cu pluginuri.',
            'Pagina principală mai ușoară: am redus codul HTML de la 263 la 159 KB înainte de comprimare.',
            'Am măsurat la fiecare schimbare importantă, nu doar la final: scorul de performanță a fost 94–97 pe versiunile intermediare și 100 pe cea finală.',
          ],
        },
      ],
    },
    {
      title: 'Ce nu înseamnă un scor de 100',
      blocks: [
        {
          list: [
            'Nu înseamnă că apari primul în Google. Pentru asta contează conținutul, profilul de afacere și recenziile.',
            'E un test de laborator. Google nu are încă date de la vizitatori reali pentru acest site.',
          ],
        },
        { p: '[DE COMPLETAT după lansare: scorul SEO măsurat pe domeniul final.]' },
        { cta: 'Vrei să știi cât de repede se încarcă site‑ul tău pe telefon? Programează un apel de 30 de minute.' },
      ],
    },
  ],
};
