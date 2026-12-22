// Publishing switch for case studies and articles.
//
// Every case study (data/cases.ts) and every article (data/posts.ts) has a status:
//   'publicat' = ready for the live site;
//   'ciorna'   = written from a real document but still waiting for the client's written agreement (cases) or for a
//                new measurement (articles). Drafts carry a visible "Ciornă" badge.
//
// SHOW_DRAFTS = true  → this preview: drafts appear in the lists, the homepage, the routes and the clients strip.
// SHOW_DRAFTS = false → launch: every draft disappears (lists, homepage, filters and counts, routes answer with the
//                       404 page). Flip this one constant; nothing else needs to change.
// Remember to remove the draft routes from the App map / UI-check config (.biela/app-map.json,
// tests/ui/ui-check.config.json) at the same time: see design_planning.md §16.
export const SHOW_DRAFTS = true;

export type PublishStatus = 'publicat' | 'ciorna';

/** True when something with this status may be shown right now. */
export function isShown(status: PublishStatus): boolean {
  return status === 'publicat' || SHOW_DRAFTS;
}

/** True when the badge "Ciornă" belongs on it (a draft that is currently shown). */
export function isDraft(status: PublishStatus): boolean {
  return status === 'ciorna';
}
