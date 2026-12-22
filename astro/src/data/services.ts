import { paths } from '../paths';

export type IconName = 'clapperboard' | 'compass' | 'megaphone' | 'monitor-smartphone' | 'search' | 'target' | 'handshake' | 'eye' | 'pen-tool';

export type ServiceId = 'socialMedia' | 'metaAds' | 'googleAds' | 'content' | 'web' | 'strategy';
export type PlanId = 'social' | 'socialAds' | 'website' | 'shop' | 'audit';

export interface Service {
  id: ServiceId;
  /** Anchor on /servicii (the card's id). */
  anchor: string;
  /** Lucide icon name, rendered by components/ui/Icon.astro. */
  icon: IconName;
  /** Dedicated service page (all six exist on the live site and are kept: docs/url-map.csv). */
  to: string;
  /** The price plan this service is sold in, if it has a public price. */
  plan?: PlanId;
}

// Order = order on the site. Text lives in i18n: content.services[id].
export const services: Service[] = [
  { id: 'socialMedia', anchor: 'social-media', icon: 'megaphone', to: paths.serviceSocialMedia, plan: 'social' },
  { id: 'metaAds', anchor: 'meta-ads', icon: 'target', to: paths.serviceMetaAds, plan: 'socialAds' },
  { id: 'googleAds', anchor: 'google-ads', icon: 'search', to: paths.serviceGoogleAds },
  { id: 'content', anchor: 'productie-continut', icon: 'clapperboard', to: paths.serviceContent },
  { id: 'web', anchor: 'site-uri-web', icon: 'monitor-smartphone', to: paths.serviceWeb, plan: 'website' },
  { id: 'strategy', anchor: 'strategie-audit', icon: 'compass', to: paths.serviceStrategy, plan: 'audit' },
];

/** Where a service card links: its own page. */
export function serviceHref(service: Service): string {
  return service.to;
}
