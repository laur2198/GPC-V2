import type { CaseId } from './cases';

// Real work: screenshots and creatives of the studio's own client projects, served from public/work/.
// They come from the studio's case-study pages on greenpheonixconcept.com/portofoliu (and one Playwright
// screenshot of piatra-naturala.ro on a phone). They are final files, never AI-generated, so they are shown with
// WorkImage, not PlannedImage. Alt text and captions live in i18n: content.work[id].
// Screenshots of the firm behind the anonymous articles (see data/cases.ts) stay on disk but are never used.
// To add a shot: drop the file in public/work/<case-slug>-<desktop|mobile|n>.<ext>, add an entry here and its
// alt + caption in content.work. See design_planning.md §14.

export type WorkShotId =
  | 'kokoroDesktop'
  | 'kokoroMobile'
  | 'kokoroPalmares'
  | 'kokoroSensei'
  | 'ioanaDesktop'
  | 'ioanaMobile'
  | 'ioanaZones'
  | 'ioanaOffers'
  | 'bygDesktop'
  | 'bygMobile'
  | 'bygRoute';

/** desktop / mobile = the client's home page; page = another page of the site; creative = a social graphic. */
export type WorkKind = 'desktop' | 'mobile' | 'page' | 'creative';

export interface WorkShot {
  id: WorkShotId;
  caseId: CaseId;
  kind: WorkKind;
  /** Literal path under public/. */
  src: string;
  aiId: string;
  width: number;
  height: number;
  /** The client's website, shown in the browser bar of the frame. */
  domain?: string;
}

// Order per case = order in the case-study gallery.
export const workShots: WorkShot[] = [
  { id: 'kokoroDesktop', caseId: 'kokoro', kind: 'desktop', src: '/work/kokoro-desktop.webp', aiId: 'work-kokoro-desktop', width: 1440, height: 900, domain: 'kokoro.ro' },
  { id: 'kokoroMobile', caseId: 'kokoro', kind: 'mobile', src: '/work/kokoro-mobile.webp', aiId: 'work-kokoro-mobile', width: 780, height: 1688 },
  { id: 'kokoroPalmares', caseId: 'kokoro', kind: 'creative', src: '/work/kokoro-1.webp', aiId: 'work-kokoro-1', width: 900, height: 1200 },
  { id: 'kokoroSensei', caseId: 'kokoro', kind: 'creative', src: '/work/kokoro-2.webp', aiId: 'work-kokoro-2', width: 600, height: 600 },
  { id: 'ioanaDesktop', caseId: 'ioanaBalan', kind: 'desktop', src: '/work/ioana-balan-desktop.webp', aiId: 'work-ioana-balan-desktop', width: 1440, height: 900, domain: 'ioana-balan.ro' },
  { id: 'ioanaMobile', caseId: 'ioanaBalan', kind: 'mobile', src: '/work/ioana-balan-mobile.webp', aiId: 'work-ioana-balan-mobile', width: 780, height: 1688 },
  { id: 'ioanaZones', caseId: 'ioanaBalan', kind: 'page', src: '/work/ioana-balan-1.webp', aiId: 'work-ioana-balan-1', width: 1440, height: 900, domain: 'ioana-balan.ro' },
  { id: 'ioanaOffers', caseId: 'ioanaBalan', kind: 'page', src: '/work/ioana-balan-2.webp', aiId: 'work-ioana-balan-2', width: 1440, height: 900, domain: 'ioana-balan.ro' },
  { id: 'bygDesktop', caseId: 'bygTractari', kind: 'desktop', src: '/work/byg-tractari-desktop.webp', aiId: 'work-byg-tractari-desktop', width: 1440, height: 900, domain: 'tractari-byg.ro' },
  { id: 'bygMobile', caseId: 'bygTractari', kind: 'mobile', src: '/work/byg-tractari-mobile.webp', aiId: 'work-byg-tractari-mobile', width: 780, height: 1688 },
  { id: 'bygRoute', caseId: 'bygTractari', kind: 'page', src: '/work/byg-tractari-1.webp', aiId: 'work-byg-tractari-1', width: 1440, height: 900, domain: 'tractari-byg.ro' },
];

export function getShot(id: WorkShotId): WorkShot {
  const found = workShots.find((s) => s.id === id);
  if (!found) throw new Error(`Unknown work shot: ${id}`);
  return found;
}

/** Every real shot of one case, in gallery order. */
export function shotsFor(caseId: CaseId): WorkShot[] {
  return workShots.filter((s) => s.caseId === caseId);
}
