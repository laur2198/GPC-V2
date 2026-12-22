import type { ServiceId } from './services';
import type { WorkShotId } from './work';

// The four things the studio sells, all equal (brief §1): the four lines of the Cuprins (cover §5 and /servicii).
// 01 Reclame · 02 Site-uri · 03 Video și foto · 04 Strategie și social media.
// What stands next to each: a real work (a published screenshot, or the figure of the anonymous pilot) or a LABELLED EMPTY
// FRAME where a real asset will go: never a stock or AI picture. BYG Tractări stays in the portfolio only (brief §7).
// Text lives in i18n: pages.home.contents.items[id]; the link label comes from content.services[id].title.
export type DisciplineId = 'ads' | 'web' | 'content' | 'strategy';

export type DisciplineProof =
  /** The figures of the anonymous Meta Ads pilot (content.pilot): no screenshot of that client may be shown. */
  | { kind: 'pilot' }
  /** A real screenshot of a published client project (data/work.ts). */
  | { kind: 'shot'; shot: WorkShotId }
  /** A labelled empty frame: `slot` selects the label in pages.home.contents.slots. */
  | { kind: 'slot'; slot: 'reel' | 'capture' };

export interface Discipline {
  id: DisciplineId;
  /** Anchor of the line on /servicii. */
  anchor: string;
  /** Services of /servicii that belong to this discipline: the first one is where the line links. */
  services: ServiceId[];
  proof: DisciplineProof;
}

export const disciplines: Discipline[] = [
  { id: 'ads', anchor: 'reclame', services: ['metaAds', 'googleAds'], proof: { kind: 'pilot' } },
  { id: 'web', anchor: 'site-uri', services: ['web'], proof: { kind: 'shot', shot: 'ioanaDesktop' } },
  { id: 'content', anchor: 'video-si-foto', services: ['content'], proof: { kind: 'slot', slot: 'reel' } },
  { id: 'strategy', anchor: 'strategie-si-social-media', services: ['strategy', 'socialMedia'], proof: { kind: 'slot', slot: 'capture' } },
];
