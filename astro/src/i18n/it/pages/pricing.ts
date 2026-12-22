import type { pricing as Ro } from '../../ro/pages/pricing';

// IT: the Pricing page. {social}, {socialAds}, {website}, {shop}, {audit}, {amount} = content.plans amounts (one source).
export const pricing: typeof Ro = {
  meta: {
    title: 'Brasov: prezzi, abbonamenti da {social}/mese | Ribalta',
    description: 'Social media da {social}/mese, con pubblicità da {socialAds}/mese. Sito da {website}, negozio online da {shop}, audit {audit}. Prezzi finali.',
  },
  title: 'Abbonamenti da {amount} al mese.',
  folio: 'Abbonamenti',
  hero: {
    eyebrow: 'Abbonamenti · Prezzi',
    lead: 'Non siamo soggetti a IVA, quindi i prezzi mostrati sono finali. Comincio con un audit da {audit}, che scalo dalla prima fattura dell’abbonamento.',
  },
  plans: {
    eyebrow: 'I cinque prezzi',
    title: 'Cinque prezzi, in chiaro.',
    listLabel: 'I prezzi di Ribalta Studio',
    cadenceMonthly: 'Mensile',
    cadenceOnce: 'Pagamento unico',
    featuresLabel: 'Cosa include',
    note: 'Dei pacchetti personalizzati parliamo in call.',
    noteDetail: 'Video, Google Ads, siti complessi o multilingue: ti faccio un’offerta dopo aver capito cosa ti serve. 30 minuti, gratis, direttamente con me.',
    cta: 'Prenota una call gratuita',
  },
  compare: {
    eyebrow: 'Confronto',
    title: 'Cosa include ogni abbonamento mensile.',
    intro: 'I due abbonamenti, uno accanto all’altro.',
    caption: 'Confronto tra i pacchetti Social media e Social media + pubblicità',
    featureCol: 'Cosa ricevi',
    rows: [
      { label: 'Strategia e calendario editoriale di 30 giorni', social: true, socialAds: true },
      { label: 'Testi e grafica per i post', social: true, socialAds: true },
      { label: 'Pubblicazione sulle tue pagine', social: true, socialAds: true },
      { label: 'Community management', social: true, socialAds: true },
      { label: 'Report mensile', social: true, socialAds: true },
      { label: 'Meta Pixel configurato correttamente', social: false, socialAds: true },
      { label: 'Campagne Meta Ads (Facebook, Instagram)', social: false, socialAds: true },
      { label: 'Ottimizzazione settimanale delle pubblicità', social: false, socialAds: true },
    ],
    footnote: 'Il budget pubblicitario non è incluso e si paga direttamente a Meta o Google.',
  },
  faq: {
    eyebrow: 'Domande sui prezzi',
    title: 'Cosa è utile sapere prima della call.',
    items: [
      {
        q: 'Perché «da»?',
        a: 'Perché ogni attività ha un volume di lavoro diverso. Il prezzo mostrato è il punto di partenza per il pacchetto base. Il prezzo finale lo scopri in call, prima di firmare qualsiasi cosa.',
      },
      {
        q: 'Il budget pubblicitario è incluso nell’abbonamento?',
        a: 'No. Il budget pubblicitario si paga direttamente a Meta o Google, dal tuo account. L’abbonamento copre il lavoro di strategia, creazione e ottimizzazione.',
      },
      {
        q: 'Cosa succede ai {audit} dell’audit?',
        a: 'Se dopo l’audit continuiamo con un abbonamento, l’importo si scala dalla prima fattura dell’abbonamento.',
      },
      {
        q: 'Come si paga un sito?',
        a: 'Il sito vetrina si paga una volta sola: 50% di acconto all’inizio e 50% alla fine.',
      },
      {
        q: 'I prezzi includono l’IVA?',
        a: 'Non siamo soggetti a IVA, quindi i prezzi mostrati sono finali.',
      },
      {
        q: 'Devo pagare una manutenzione mensile per il sito?',
        a: 'Non c’è un abbonamento fisso di manutenzione. Il sito e il dominio sono tuoi.',
      },
    ],
  },
};
