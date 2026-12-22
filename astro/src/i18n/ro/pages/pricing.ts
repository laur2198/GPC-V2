export const pricing = {
  /** <title> and meta description: {social}, {socialAds}, {website}, {shop}, {audit} = content.plans amounts. */
  meta: {
    title: 'Prețuri: abonamente de la {social}/lună | Ribalta Studio',
    description: 'Social media de la {social}/lună, cu reclame de la {socialAds}/lună. Site de la {website}, magazin online de la {shop}, audit {audit}. Prețuri finale.',
  },
  /** "{amount}" = the monthly price of content.plans.social ("490 €"): one source for the figure. */
  title: 'Abonamente de la {amount} pe lună.',
  folio: 'Abonamente',
  hero: {
    eyebrow: 'Abonamente · Prețuri',
    lead: 'Nu suntem plătitori de TVA, deci prețurile afișate sunt finale. Încep cu un audit de {audit}, pe care îl scad din prima factură de abonament.',
  },
  plans: {
    eyebrow: 'Cele cinci prețuri',
    title: 'Cinci prețuri, la vedere.',
    listLabel: 'Prețurile Ribalta Studio',
    cadenceMonthly: 'Lunar',
    cadenceOnce: 'O singură plată',
    featuresLabel: 'Ce include',
    note: 'Pachetele personalizate le discutăm pe apel.',
    noteDetail: 'Video, Google Ads, site-uri complexe sau multilingve: îți fac o ofertă după ce înțeleg ce îți trebuie. 30 de minute, gratuit, direct cu mine.',
    cta: 'Programează un apel gratuit',
  },
  compare: {
    eyebrow: 'Comparație',
    title: 'Ce include fiecare abonament lunar.',
    intro: 'Cele două abonamente, unul lângă altul.',
    caption: 'Comparație între pachetele Social media și Social media + reclame',
    featureCol: 'Ce primești',
    rows: [
      { label: 'Strategie și calendar de conținut pe 30 de zile', social: true, socialAds: true },
      { label: 'Texte și design pentru postări', social: true, socialAds: true },
      { label: 'Publicare pe paginile tale', social: true, socialAds: true },
      { label: 'Community management', social: true, socialAds: true },
      { label: 'Raport lunar', social: true, socialAds: true },
      { label: 'Meta Pixel configurat corect', social: false, socialAds: true },
      { label: 'Campanii Meta Ads (Facebook, Instagram)', social: false, socialAds: true },
      { label: 'Optimizare săptămânală a reclamelor', social: false, socialAds: true },
    ],
    footnote: 'Bugetul de reclame nu este inclus și se plătește direct către Meta sau Google.',
  },
  faq: {
    eyebrow: 'Întrebări despre prețuri',
    title: 'Ce e bine să știi înainte de apel.',
    items: [
      {
        q: 'De ce „de la”?',
        a: 'Pentru că fiecare afacere are alt volum de lucru. Prețul afișat e punctul de plecare pentru pachetul de bază. Prețul final îl afli pe apel, înainte să semnezi ceva.',
      },
      {
        q: 'Bugetul de reclame e inclus în abonament?',
        a: 'Nu. Bugetul de reclame se plătește direct către Meta sau Google, din contul tău. Abonamentul acoperă munca de strategie, creație și optimizare.',
      },
      {
        q: 'Ce se întâmplă cu cei {audit} pe audit?',
        a: 'Dacă după audit continuăm cu un abonament, suma se scade din prima factură de abonament.',
      },
      {
        q: 'Cum se plătește un site?',
        a: 'Site‑ul de prezentare are plată unică: 50% avans la început și 50% la final.',
      },
      {
        q: 'Prețurile includ TVA?',
        a: 'Nu suntem plătitori de TVA, deci prețurile afișate sunt finale.',
      },
      {
        q: 'Trebuie să plătesc mentenanță lunară pentru site?',
        a: 'Nu există un abonament fix de mentenanță. Site‑ul și domeniul sunt ale tale.',
      },
    ],
  },
};
