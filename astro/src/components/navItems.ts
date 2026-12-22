import type { MessageKey } from '../i18n/types';
import { paths } from '../paths';

// Main navigation, in the order of the brief (§4): normal words only. The magazine names (Cuprins, Reportaje, Editorial)
// live in small overlines on the pages, never here. Shared by the header, the drawer and the footer. RO paths: callers
// pass them through localize(lang, …).
export const navItems: { to: string; label: MessageKey }[] = [
  { to: paths.services, label: 'nav.services' },
  { to: paths.portfolio, label: 'nav.portfolio' },
  { to: paths.pricing, label: 'nav.pricing' },
  { to: paths.about, label: 'nav.about' },
  { to: paths.blog, label: 'nav.blog' },
  { to: paths.contact, label: 'nav.contact' },
];
