// Strings of the Facebook Ads budget article (/blog/buget-facebook-ads-2026). The other articles are in i18n/ro/articles/.
// Article body: `intro` paragraphs, then `sections` (each one H2 with an anchor id, shown in the table of contents).
// A block is a paragraph (`p`), a bullet list (`list`) or a numbered list (`steps`).
// Placeholders filled from the single sources: {plan} / {price} = content.plans.socialAds, {pilotCost} = the cost per
// visit of the anonymous Meta Ads pilot (content.pilot). No other figures in the article.
export const blogPost = {
  /** <title> of each article page (under 60 characters; the long headline stays the H1). */
  /** <title> of the live site's articles kept at their URLs (Markdown), keyed by slug. */
  mdMetaTitles: {
    'cum-alegi-agentie-marketing': 'Cum alegi o agenție de marketing | Ribalta',
    'cum-calculezi-roas': 'Cum calculezi ROAS-ul corect | Ribalta',
    'de-ce-reclamele-nu-aduc-clienti': 'De ce reclamele nu aduc clienți | Ribalta',
    'facebook-ads-sau-google-ads': 'Facebook Ads sau Google Ads: cum alegi | Ribalta',
    'landing-page-care-converteste': 'Anatomia unui landing page care convertește | Ribalta',
    'pagini-de-zona-seo-local': 'Pagini de zonă: SEO local pe mai multe județe | Ribalta',
    'promovare-online-cluburi-sportive': 'Promovare online pentru cluburi sportive | Ribalta',
    'raport-ads-ce-sa-ceri-agentiei': 'Ce să ceri în raportul lunar de reclame | Ribalta',
    'site-de-prezentare-vs-landing-page': 'Site de prezentare sau landing page? | Ribalta',
  },
  /** Meta descriptions of the articles whose excerpt is over 155 characters, written by hand. */
  metaDescriptions: {
    ioanaSpeed: 'Scorul PageSpeed al site‑ului unei soliste de muzică populară a urcat de la 61 la 90, iar conținutul principal apare în 3,2 secunde, nu în 7,9.',
    pilotMeta: 'Pilot de trafic cu buget mic pentru o firmă de piatră naturală din Brașov: 855 de vizite, 0,88 lei pe vizită. Ce arată cifrele și ce nu știm.',
    stoneCalculator: 'Un calculator pe site care dă un preț orientativ pentru blaturi, șeminee, scări și glafuri, înainte de cererea de ofertă. De ce și cum funcționează.',
  } as Record<string, string>,
  metaTitles: {
    metaAdsBudget: 'Buget Facebook Ads în 2026: cât să pui deoparte | Ribalta',
    ioanaSpeed: 'De la 7,9 la 3,2 secunde: site mai rapid pe mobil | Ribalta',
    pilotMeta: '855 de vizite din 750 de lei: pilot Meta Ads | Ribalta',
    stoneCalculator: 'Calculator de preț pentru piatră naturală | Ribalta',
    duplicateProfiles: 'Două profiluri Google pentru aceeași afacere | Ribalta',
    pageSpeed100: 'Scor 100 în PageSpeed: ce înseamnă și ce nu | Ribalta',
  },
  title: 'Buget Facebook Ads în 2026',
  hero: {
    kicker: 'Articol',
    publishedLabel: 'Publicat',
    rubricLabel: 'Rubrica',
    readingLabel: 'Citire',
    authorLabel: 'Autor',
    readingTime: '{minutes} min de citit',
  },
  toc: {
    title: 'Cuprins',
    label: 'Cuprinsul articolului',
  },
  cta: {
    eyebrow: 'Un calcul pentru afacerea ta',
    title: 'Nu știi ce sumă să pui deoparte?',
    text: 'Programează un apel de 30 de minute, gratuit. Facem împreună calculul de mai sus și îți spun sincer dacă reclamele au sens acum.',
    button: 'Programează un apel',
    secondary: 'Vezi pachetul cu reclame',
    // The short box in the middle of every other article.
    quickEyebrow: 'Hai să vorbim',
    quickText: 'Ai o întrebare despre site‑ul sau reclamele tale? Îmi spui pe un apel de 30 de minute, gratuit.',
  },
  author: {
    eyebrow: 'Despre autor',
    name: 'Laurențiu',
    role: 'Fondator Ribalta Studio',
    bio: 'Lucrez direct cu fiecare client, de la strategie la cod și video. Aici scriu ce învăț din proiecte, ca să poți lua decizii bune despre marketing, chiar și fără mine.',
    link: 'Cine lucrează la proiectul tău',
    portrait: '[Portret Laurențiu – de adăugat]',
  },
  related: {
    eyebrow: 'Mai departe',
    title: 'Articole înrudite',
  },
  intro: [
    'Întrebarea pe care o aud cel mai des la primul apel este: „Cât ar trebui să dau pe reclame?” Răspunsul sincer e că depinde. Dar nu de noroc, ci de câteva lucruri pe care le poți calcula singur, înainte să plătești primul leu către Meta.',
    'În articolul ăsta îți arăt cum gândesc eu un buget de reclame pe Facebook și Instagram pentru o afacere mică: de unde pornești, cum îl împarți, cât aștepți până tragi concluzii și când are sens să‑l crești. Nu îți dau o sumă magică, pentru că nu există una corectă pentru toată lumea.',
  ],
  sections: [
    {
      id: 'obiectivul-intai',
      title: 'Întâi obiectivul, apoi suma',
      blocks: [
        { p: 'Un buget fără obiectiv e doar o cheltuială. Înainte de orice cifră, decide ce vrei să se întâmple după ce cineva vede reclama: să‑ți scrie, să facă o programare, să cumpere de pe site sau să te sune.' },
        { p: 'Obiectivul schimbă tot: tipul de campanie, ce optimizează Meta și cum măsori dacă a mers. Două campanii cu același buget pot aduce rezultate complet diferite, pentru că urmăresc lucruri diferite.' },
        {
          list: [
            'Mesaje pe WhatsApp, Messenger sau Instagram: potrivite pentru servicii locale, unde oamenii vor să întrebe înainte să cumpere.',
            'Programări sau formulare: potrivite când ai un pas clar de rezervare.',
            'Vânzări pe site: doar dacă site‑ul și Meta Pixel sunt configurate corect.',
            'Notorietate: rar e primul pas potrivit pentru o afacere mică, pentru că e greu de legat de clienți reali.',
          ],
        },
      ],
    },
    {
      id: 'doua-costuri',
      title: 'Două costuri diferite: reclamele și munca',
      blocks: [
        { p: 'Când compari oferte, ai grijă să compari lucruri comparabile. Costul unei campanii are, de fapt, două părți:' },
        {
          list: [
            'Bugetul de reclame: banii plătiți direct către Meta, pentru afișarea reclamelor.',
            'Administrarea: munca de strategie, creație, configurare, optimizare și raportare.',
          ],
        },
        { p: 'La mine, pachetul {plan} pornește de la {price} și acoperă munca. Bugetul de reclame se plătește separat, direct către Meta, de pe cardul tău. Contul de reclame rămâne al tău: vezi oricând cât s‑a cheltuit și pe ce.' },
        { p: 'Dacă cineva îți propune un pachet în care bugetul de reclame și onorariul sunt amestecate, întreabă cât ajunge efectiv la Meta. Ai dreptul să știi.' },
      ],
    },
    {
      id: 'suma-de-pornire',
      title: 'Cum ajungi la o sumă de pornire',
      blocks: [
        { p: 'Cel mai sănătos mod de a calcula un buget e de la coadă la cap: pornești de la câți clienți îți dorești și de la cât îți permiți să plătești pentru unul.' },
        {
          steps: [
            'Câți clienți noi vrei într‑o lună? Fii realist cu câți poți servi bine, nu cu câți ți‑ar plăcea.',
            'Cât valorează un client pentru tine? Nu doar prima comandă, ci tot ce lasă în timp: reveniri, abonamente, recomandări.',
            'Cât poți plăti, cel mult, ca să câștigi un client și să rămâi pe profit? Acesta e plafonul tău de cost pe client.',
            'Din câte cereri (mesaje, programări) iese un client? Dacă nu știi încă, notează de acum fiecare cerere și ce s‑a întâmplat cu ea.',
            'Înmulțește numărul de clienți doriți cu plafonul de cost pe client. Rezultatul e bugetul lunar maxim care are sens pentru tine.',
          ],
        },
        { p: 'Exemplu, cu litere în loc de cifre: dacă vrei C clienți noi pe lună și îți permiți să plătești cel mult P pentru fiecare, bugetul lunar nu ar trebui să treacă de C × P. Dacă suma iese mai mare decât poți pune deoparte, scade ținta de clienți. Costul pe client nu îl alegi tu, îl dă piața.' },
        { p: 'Prima lună îți arată costul real pe client în domeniul și orașul tău. Abia atunci formula devine precisă.' },
        { p: 'Și încă ceva: un cost dintr‑un alt proiect nu e un reper pentru tine. Într‑un pilot de trafic pentru o firmă de piatră naturală din Brașov, o vizită pe site a costat {pilotCost}. Cifra spune ceva despre publicul, oferta și site‑ul lor, nu despre ce vei plăti tu.' },
      ],
    },
    {
      id: 'prima-luna',
      title: 'Prima lună e pentru învățat',
      blocks: [
        { p: 'Primele săptămâni de campanie sunt o perioadă de test, atât pentru tine, cât și pentru Meta. Sistemul are nevoie de rezultate ca să învețe cui să arate reclamele, iar asta durează.' },
        {
          list: [
            'Nu schimba bugetul, publicul sau reclamele în fiecare zi. O modificare mare repornește învățarea.',
            'Nu trage concluzii după două-trei zile. Uită‑te la tendință pe o săptămână, apoi pe o lună.',
            'Testează puține variante deodată: două sau trei reclame diferite îți spun mai mult decât zece împrăștiate.',
            'Notează ce se întâmplă după click: câte mesaje au primit răspuns și câte au devenit programări.',
          ],
        },
        { p: 'Cu cât bugetul e mai mic, cu atât e mai important să nu‑l împarți în prea multe bucăți. Mai bine o campanie care primește destui bani ca să învețe decât cinci care nu ajung nicăieri.' },
      ],
    },
    {
      id: 'impartirea-bugetului',
      title: 'Cum împarți bugetul',
      blocks: [
        { p: 'Gândește‑te la public în două grupuri: oameni care nu te cunosc încă și oameni care au avut deja de‑a face cu tine. Ți‑au vizitat site‑ul, ți‑au scris sau îți urmăresc pagina.' },
        {
          list: [
            'Oameni noi: de obicei aici merge cea mai mare parte a bugetului, pentru că de aici vin clienții noi.',
            'Oameni care te cunosc deja: o parte mai mică, cu un mesaj mai direct, de exemplu o ofertă, o recenzie reală sau un răspuns la o întrebare frecventă.',
            'Creația: ține mereu câteva reclame noi pregătite. Aceeași reclamă, văzută de prea multe ori de aceiași oameni, se tocește.',
          ],
        },
        { p: 'Meta îți permite să setezi bugetul la nivel de campanie, lăsând sistemul să‑l distribuie, sau la nivel de set de reclame, când vrei control strict. Pentru bugete mici, distribuirea automată la nivel de campanie e un punct de plecare bun, cu condiția să nu pui prea multe variante în ea.' },
        { p: 'Bugetul zilnic e mai ușor de urmărit decât cel pe toată durata campaniei. Meta poate cheltui într‑o zi ceva mai mult sau mai puțin decât ai setat, apoi echilibrează. Verifică totalul pe săptămână, nu pe fiecare zi.' },
      ],
    },
    {
      id: 'cand-cresti-bugetul',
      title: 'Când are sens să crești bugetul',
      blocks: [
        { p: 'Crește bugetul când ai motive, nu când ai emoții. Semnele bune:' },
        {
          list: [
            'Costul pe rezultat e stabil de câteva săptămâni, nu doar într‑o zi bună.',
            'Rezultatele devin clienți care plătesc, nu doar mesaje.',
            'Poți servi mai mulți clienți fără să scadă calitatea sau timpul de răspuns.',
            'Ai reclame noi pregătite, ca să nu obosești publicul cu aceleași imagini.',
          ],
        },
        { p: 'Crește treptat, nu dublând peste noapte. Un salt brusc poate readuce campania în faza de învățare și poate scumpi rezultatele pentru o vreme.' },
        { p: 'Semnele că nu e momentul: site‑ul se încarcă greu, nimeni nu răspunde la mesaje în aceeași zi, nu ai recenzii reale sau oferta nu e clară. Mai mulți bani pe reclame doar amplifică problemele astea.' },
      ],
    },
    {
      id: 'greseli',
      title: 'Greșeli care consumă bugetul',
      blocks: [
        {
          list: [
            'Butonul „Promovează” apăsat fără un obiectiv clar. E comod, dar rareori optimizează pentru ce îți trebuie de fapt.',
            'Meta Pixel lipsă sau configurat greșit. Fără el, Meta nu știe cine a cumpărat sau cine a completat formularul.',
            'Trafic trimis spre un site lent sau greu de folosit pe telefon.',
            'Prea multe seturi de reclame pentru un buget mic.',
            'Imagini de stoc pe care oamenii le recunosc și le derulează fără să se oprească.',
            'Mesaje fără răspuns. Cel mai scump click e cel căruia nu‑i răspunde nimeni.',
          ],
        },
      ],
    },
    {
      id: 'ce-e-diferit-in-2026',
      title: 'Ce e diferit în 2026',
      blocks: [
        { p: 'În ultimii ani, Meta a mutat tot mai mult din munca de targetare către automatizare. Alegi mai puțin cui arăți reclama și mai mult ce arăți. Creația a devenit principalul mod prin care îi spui sistemului cine e clientul tău.' },
        { p: 'Pentru buget, asta înseamnă două lucruri. Primul: o parte din investiție trebuie să meargă în conținut, adică video și fotografii reale, făcute la tine, cu oamenii și locul tău. Al doilea: măsurarea contează mai mult ca oricând, iar o parte din date se pierde din cauza setărilor de confidențialitate și a consimțământului pentru cookie-uri. Ține și tu evidența cererilor și a clienților, nu te baza doar pe ce raportează Meta.' },
        { p: 'Un lucru practic de lămurit cu contabilul tău: cum se facturează reclamele Meta pentru firma ta și cum se tratează TVA‑ul. Regulile depind de situația fiecărei firme.' },
      ],
    },
    {
      id: 'pe-scurt',
      title: 'Pe scurt',
      blocks: [
        {
          list: [
            'Alege un singur obiectiv clar pentru început.',
            'Calculează bugetul de la coadă la cap: clienți doriți × cât îți permiți să plătești pe client.',
            'Ține separat bugetul de reclame și costul administrării.',
            'Lasă prima lună să învețe; nu schimba totul zilnic.',
            'Crește treptat, doar când rezultatele sunt stabile și poți servi mai mulți clienți.',
            'Investește în conținut real: creația face acum o mare parte din targetare.',
          ],
        },
        { p: 'Dacă vrei să facem calculul împreună, pentru afacerea ta, programează un apel. În 30 de minute îți spun sincer dacă reclamele au sens acum sau dacă e mai bine să pornim cu altceva.' },
      ],
    },
  ],
};
