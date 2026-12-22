// Publishing switch for case studies, articles and labelled placeholders.
//
// Every case study (data/cases.ts) and every article (data/posts.ts) has a status:
//   'publicat' = ready for the live site;
//   'ciorna'   = written from a real document but still waiting for the client's written agreement (cases) or for a
//                new measurement (articles). Drafts carry a visible "Ciornă" badge.
//
// SHOW_DRAFTS = false → production: every draft disappears (lists, homepage, filters and counts, sitemap) and its route
//                       is not built; every labelled empty frame ("[… – de adăugat]", EmptyWorkSlot) is not rendered and
//                       the sections lay out without it.
// SHOW_DRAFTS = true  → preview: drafts appear with their badge and `noindex`, empty frames show where a real photo goes.
//
// The value comes from the build: an explicit SHOW_DRAFTS=true|false wins; otherwise Cloudflare Pages previews
// (CF_PAGES_BRANCH other than the production branch `main`) show drafts, and production and local builds do not.
const env: Record<string, string | undefined> = typeof process !== 'undefined' ? process.env : {};
const explicit = env.SHOW_DRAFTS;
export const SHOW_DRAFTS: boolean =
  explicit !== undefined ? explicit === 'true' : Boolean(env.CF_PAGES_BRANCH && env.CF_PAGES_BRANCH !== 'main');

/** Labelled empty frames ("[Portret Laurențiu – de adăugat]") follow the same switch: never shown in production. */
export const SHOW_PLACEHOLDERS: boolean = SHOW_DRAFTS;

export type PublishStatus = 'publicat' | 'ciorna';

/** True when something with this status may be shown right now. */
export function isShown(status: PublishStatus): boolean {
  return status === 'publicat' || SHOW_DRAFTS;
}

/** True when the badge "Ciornă" belongs on it (a draft that is currently shown). */
export function isDraft(status: PublishStatus): boolean {
  return status === 'ciorna';
}
