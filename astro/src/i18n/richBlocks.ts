import type { WorkShotId } from '../data/work';

// The block vocabulary shared by article pages and case-study stories. The text of a block lives in i18n; one block
// is one object with one key, which says what it is (see components/rich/RichBlocks.tsx).
//
// A gap in the source document stays visible as a highlighted placeholder: any "[DE COMPLETAT …]" or
// "[DE VERIFICAT …]" inside a string is shown marked (RichText). Published pages must not contain one: rephrase
// around the gap, or use a `note`.

export interface RichTable {
  /** Short title above the table; it also names the table for screen readers. */
  caption?: string;
  head: string[];
  rows: string[][];
  /** Totals row: the first cell is the row header, the last cell spans the columns that remain. */
  foot?: string[];
}

export interface RichFunnel {
  title: string;
  caption: string;
  /** Widest first. `n` sets the bar width (proportional); `value` is the figure as it is written. */
  steps: { label: string; value: string; n: number }[];
}

export type RichBlock =
  | { p: string }
  | { h3: string }
  | { list: string[] }
  | { steps: string[] }
  /** A ruled, numbered list whose items start with a short bold title. */
  | { points: { title: string; text: string }[] }
  | { table: RichTable }
  | { funnel: RichFunnel }
  /** Real screenshots / creatives from data/work.ts, in device frames. */
  | { work: WorkShotId[] }
  /** An honest empty frame for an image or a video still to be added. */
  | { slot: { kind: 'image' | 'video'; label: string; note: string } }
  /** A quiet aside (what a figure does not show, what is still to come). */
  | { note: string }
  /** The call to action: the text is the sentence of the "Îndemn". */
  | { cta: string };

export interface StorySection {
  title: string;
  /** Small line under the heading, e.g. "drumul de la afișare la contract · 6 etape". */
  kicker?: string;
  blocks: RichBlock[];
}

/** A case study written as a long page (layout 'story'): the document's headline, an opening, then its sections. */
export interface CaseStory {
  /** The document's own title; shown under the client name in the hero. */
  headline: string;
  /** Shown first, under the hero: a video or image slot, real screenshots. */
  opening: RichBlock[];
  sections: StorySection[];
}

export interface ArticleSection {
  /** Anchor of the heading (table of contents). Left out: made from the title. */
  id?: string;
  title: string;
  blocks: RichBlock[];
}

/** The body of one article page: lead blocks, then sections (each one H2 listed in the table of contents). */
export interface ArticleContent {
  intro: RichBlock[];
  sections: ArticleSection[];
  /** Drafts only: when the article may go live (shown next to the "Ciornă" badge). */
  draftNote?: string;
}
