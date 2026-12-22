// Contact data that is the same in every language.
import { bookingHref } from '../paths';
export const site = {
  phoneDisplay: '+40 793 650 902',
  phoneHref: 'tel:+40793650902',
  whatsappHref: 'https://wa.me/40793650902',
  /** The current address, kept until the new domain's mailbox exists. */
  email: 'contact@greenpheonixconcept.com',
  emailHref: 'mailto:contact@greenpheonixconcept.com',
  /** Where every "Programează un apel" button goes (paths.ts; Cal.com later). */
  bookingHref,
  /** Time zone of the studio: the live local time on the cover is shown in it, whatever the visitor's own zone. */
  timeZone: 'Europe/Bucharest',
} as const;

/** Month and year printed in every editorial folio ("p. 03 · Cuprins · 12.2026"). Update it when the site is refreshed. */
export const folioDate = '12.2026';
