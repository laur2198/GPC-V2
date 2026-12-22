// Procesul (/procesul). The five step names and short texts come from content.process.steps;
// this file adds the detail for each step, in the same order. No durations beyond the known facts.
export const process = {
  meta: {
    title: 'Procesul: 5 pași, de la primul apel la rezultate | Ribalta',
    description: 'Apel de descoperire, audit și strategie, execuție, raport lunar, optimizare. Știi de la început ce urmează, cine face treaba și când primești vești.',
  },
  title: 'De la primul apel la rezultate.',
  folio: 'Procesul',
  hero: {
    eyebrow: 'Procesul · Despre',
    lead: 'Cinci pași, aceiași pentru fiecare client. Știi de la început ce urmează, cine face treaba și când primești vești.',
    primary: 'Începe cu pasul 1',
    indexLabel: 'Cei cinci pași',
  },
  overview: {
    folio: 'Pe scurt',
    eyebrow: 'Pe scurt',
    title: 'Un drum clar, fără surprize.',
    intro: 'Fiecare pas are un rezultat pe care îl vezi. Nu trecem mai departe până nu e gata cel de dinainte.',
  },
  backstage: {
    folio: 'În culise',
    eyebrow: 'În culise',
    title: 'Cum arată doi dintre pași.',
    stepLabel: 'Pasul',
    linkLabel: 'Citește pasul',
    items: [
      {
        anchor: 'audit-si-strategie',
        text: 'Înainte de orice pagină sau campanie, planul e pus pe hârtie: pagini, mesaje, priorități, în ordinea în care contează.',
        slot: '[Planul pe hârtie – fotografie reală de adăugat]',
        note: 'fotografie reală de la un audit',
      },
      {
        anchor: 'executie',
        text: 'Fotografiile și video‑urile se fac la tine, cu lumina pusă pentru produsul tău. Fără imagini de stoc.',
        slot: '[Laurențiu filmând pentru un client – fotografie reală de adăugat]',
        note: 'fotografie reală de la o filmare',
      },
    ],
  },
  detail: {
    folio: 'În detaliu',
    eyebrow: 'În detaliu',
    title: 'Ce se întâmplă la fiecare pas.',
    durationLabel: 'Durată',
    youGetLabel: 'Ce primești',
    steps: [
      {
        anchor: 'apel-de-descoperire',
        duration: '30 de minute, gratuit',
        text: 'Vorbim despre afacerea ta: ce vinzi, cui, ce ai încercat până acum și unde vrei să ajungi. Dacă nu te pot ajuta, îți spun direct, pe loc.',
        gets: ['Un răspuns sincer: ne potrivim sau nu', 'Primele observații despre ce ai deja', 'Pașii următori, dacă mergem mai departe'],
      },
      {
        anchor: 'audit-si-strategie',
        duration: 'Auditul se livrează în 48 de ore',
        text: 'Analizez site‑ul, paginile sociale și reclamele, apoi îți propun un plan cu priorități și buget. Nu încep nimic fără acest pas.',
        gets: ['Raport video și scris', 'Recomandări în ordinea priorității', 'Plan pe 3, 6 și 12 luni'],
      },
      {
        anchor: 'executie',
        duration: 'În funcție de proiect, stabilit după audit',
        text: 'Construiesc ce am stabilit: site‑ul, conținutul, campaniile. Îți arăt pe parcurs ce fac și îți cer părerea înainte de lucrurile importante.',
        gets: ['Lucru direct cu mine, fără intermediari', 'Domeniul și conturile pe numele tău', 'Materiale aprobate de tine înainte de publicare'],
      },
      {
        anchor: 'raportare-lunara',
        duration: 'O dată pe lună',
        text: 'Un raport scurt, scris pe înțelesul tău. Fără capturi de ecran fără explicații și fără cifre puse acolo doar ca să arate bine.',
        gets: ['Ce a funcționat și ce nu', 'Cât ai cheltuit și ce ai primit în schimb', 'Ce urmează luna viitoare'],
      },
      {
        anchor: 'optimizare',
        duration: 'Continuu; reclamele, săptămânal',
        text: 'Păstrăm ce aduce clienți și renunțăm la ce nu aduce. Creștem bugetul și efortul doar acolo unde cifrele o justifică.',
        gets: ['Optimizare săptămânală a reclamelor', 'Testarea mesajelor și a publicurilor', 'Decizii luate pe date, nu pe impresii'],
      },
    ],
  },
  faq: {
    folio: 'Întrebări',
    eyebrow: 'Întrebări despre proces',
    title: 'Ce mă întreabă oamenii înainte să începem.',
    items: [
      {
        q: 'Ce se întâmplă dacă după apel nu ne potrivim?',
        a: 'Nimic. Apelul e gratuit și nu te obligă la nimic. Dacă nu sunt omul potrivit pentru ce ai nevoie, îți spun sincer și, când pot, îți spun ce să cauți în altă parte.',
      },
      {
        q: 'Pot sări peste audit și să încep direct cu reclamele?',
        a: 'Nu. Strategia vine înaintea execuției: fără audit nu știu ce trebuie reparat, iar banii de reclame se pot duce pe un site sau un profil care nu convinge.',
      },
      {
        q: 'Cât costă auditul?',
        a: 'Auditul costă {audit} și se scade din prima factură de abonament, dacă lucrăm mai departe împreună.',
      },
      {
        q: 'Cine se ocupă efectiv de proiectul meu?',
        a: 'Eu, Laurențiu. Lucrezi direct cu mine la fiecare pas, de la primul apel până la raportul lunar.',
      },
      {
        q: 'De ce am nevoie ca să începem?',
        a: 'De acces la conturile pe care le ai deja (site, pagini sociale, reclame), de câteva răspunsuri despre clienții tăi și de cineva din partea ta care poate aproba materialele.',
      },
    ],
  },
};
