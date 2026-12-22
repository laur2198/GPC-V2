import type { CaseStudy, CaseId } from '../../data/cases';
import { shotsFor } from '../../data/work';
import type { Messages } from '../../i18n/ro';
import type { CaseStory, RichBlock, StorySection } from '../../i18n/richBlocks';

/** A section of a report: the document's own, or one built from the classic template. `label` = the mono name after the number. */
export type CaseSection = StorySection & { label?: string };
export interface CaseBody {
  /** The first picture, full width under the title (real screenshots, or a labelled empty frame in preview). */
  opening: RichBlock[];
  sections: CaseSection[];
}

export function storyFor(m: Messages, id: CaseId): CaseStory | undefined {
  return (m.pages.caseStudy.stories as Partial<Record<CaseId, CaseStory>>)[id];
}

/**
 * One body for both Ribalta layouts: a story case reads its sections from the document; a classic case (BYG) builds the
 * same shape from its short template: challenge, work, what was delivered, the real work. No quote section: a client quote
 * is shown only when it is real and approved in writing, and none exists yet.
 */
export function bodyFor(m: Messages, study: CaseStudy): CaseBody {
  const story = storyFor(m, study.id);
  if (story) return { opening: story.opening, sections: story.sections };
  const copy = (m.pages.caseStudy.cases as Record<string, (typeof m.pages.caseStudy.cases)['bygTractari']>)[study.id];
  const labels = m.pages.caseStudy.classicSections;
  const shots = shotsFor(study.id);
  const home = shots.filter((s) => s.kind === 'desktop' || s.kind === 'mobile').map((s) => s.id);
  const pages = shots.filter((s) => s.kind === 'page' || s.kind === 'creative').map((s) => s.id);
  const slotNote = (labels.realWork.slots as Record<string, string | undefined>)[study.id];
  const realWork: RichBlock[] = [];
  if (pages.length > 0) realWork.push({ work: pages });
  if (slotNote) realWork.push({ slot: { kind: 'image', label: labels.realWork.slotLabel, note: slotNote } });
  return {
    opening: home.length > 0 ? [{ work: home }] : [],
    sections: [
      { label: labels.challengeEyebrow, title: copy.challenge.title, blocks: [...copy.challenge.paragraphs.map((p): RichBlock => ({ p })), { p: copy.challenge.placeholder }] },
      { label: labels.workEyebrow, title: copy.work.title, blocks: [{ p: copy.work.intro }, { points: [...copy.work.items] }, { p: copy.work.placeholder }] },
      { label: copy.results.eyebrow, title: copy.results.title, blocks: [{ note: copy.results.note }] },
      ...(realWork.length > 0 ? [{ label: labels.realWork.eyebrow, title: labels.realWork.title, blocks: realWork }] : []),
    ],
  };
}
