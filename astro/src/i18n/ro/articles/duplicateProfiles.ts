import type { ArticleContent } from '../../richBlocks';

// PUBLISHED, general and anonymous: no name, city, field, screenshot or figure that could identify the client (the
// portfolio clause was removed from that contract). Not written, on purpose: the ratings and review counts of the two
// profiles, the position on the Google map, the contract prices. The exact steps and how long Google took are not in
// the source: left out, not guessed.
export const duplicateProfiles: ArticleContent = {
  intro: [
    {
      p: 'Când o afacere are două profiluri pe Google Maps, clienții pot ajunge pe cel greșit: cu alt număr de telefon, alt program sau o notă mai mică. Într‑un proiect recent pentru un birou de servicii profesionale am găsit exact această situație și am rezolvat‑o închizând profilul vechi.',
    },
  ],
  sections: [
    {
      title: 'Cum apare un profil duplicat',
      blocks: [
        {
          list: [
            'Afacerea s‑a mutat sau și‑a schimbat numele, iar cineva a creat un profil nou în loc să‑l actualizeze pe cel vechi.',
            'Un angajat, un client sau o platformă de anunțuri a adăugat afacerea pe hartă fără să știe că există deja.',
            'Proprietarul a pierdut accesul la profilul inițial și a creat altul.',
          ],
        },
      ],
    },
    {
      title: 'Ce am găsit',
      blocks: [
        {
          p: 'Afacerea avea două profiluri active. Cel corect era gestionat de client. Al doilea, mai vechi, avea o notă vizibil mai mică și un link spre un director online, nu spre site‑ul afacerii.',
        },
      ],
    },
    {
      title: 'Ce am făcut',
      blocks: [
        {
          steps: [
            'Am verificat care profil e controlat de client și care are datele corecte: adresă, telefon, program, site.',
            'Am cerut închiderea profilului vechi, marcat acum în Google ca „Închis definitiv”.',
          ],
        },
      ],
    },
    {
      title: 'Ce s‑a întâmplat după',
      blocks: [
        {
          p: 'Profilul vechi apare acum în Google Maps cu eticheta „Locație închisă definitiv”. Nu dispare complet, iar recenziile de pe el rămân acolo; nu se mută pe profilul corect. Dar oricine ajunge pe el vede imediat că nu e locul activ.',
        },
      ],
    },
    {
      title: 'Ce să verifici la afacerea ta',
      blocks: [
        {
          steps: [
            'Caută numele afacerii pe Google Maps și pe Google, în mai multe variante (cu și fără prenume, cu numele vechi).',
            'Dacă apar două profiluri, verifică pe care îl controlezi din contul tău Google.',
            'Pe cel pe care nu îl controlezi, propune marcarea ca închis sau ca duplicat; pe cel corect, completează tot.',
          ],
        },
        { cta: 'Nu ești sigur câte profiluri are afacerea ta pe Google? Programează un apel de 30 de minute și verificăm împreună.' },
      ],
    },
  ],
};
