import type { notFound as Ro } from '../../ro/pages/notFound';

// IT: the 404 page, "a missing page of the magazine".
export const notFound: typeof Ro = {
  title: 'Pagina non trovata',
  headline: 'Una pagina mancante della rivista.',
  folio: 'Pagina mancante',
  eyebrow: 'Pagina mancante · 404',
  lead: 'L’indirizzo non esiste o la pagina è stata spostata. Niente di grave: torna alla copertina o dai un’occhiata ai reportage.',
  backHome: 'Torna alla Copertina',
  reports: 'Vedi i reportage',
  linksLabel: 'Le pagine della rivista',
};
