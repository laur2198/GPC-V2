import type { Messages } from '../i18n/ro';
import { legacyCasesFor } from '../i18n/byLang';
import type { Lang } from '../i18n/types';
import type { CaseCategory, CaseStudy } from './cases';
import type { DisciplineId } from './disciplines';

type CaseText = Messages['content']['cases'][keyof Messages['content']['cases']];

/**
 * The text a tile, a cover or "next report" shows for a case: the Ribalta text, or, for a live case kept with its legacy
 * text, the legacy line (client, sector, city, result) and NO metrics (its Ribalta figures are not approved yet).
 */
export function caseText(m: Messages, study: CaseStudy, lang: Lang = 'ro'): CaseText {
  const text = m.content.cases[study.id];
  if (!study.legacy) return text;
  const legacyCases = legacyCasesFor(lang);
  const legacy = legacyCases[study.id as keyof typeof legacyCases];
  return { ...text, ...legacy, metrics: [] } as unknown as CaseText;
}

export function categoriesOf(study: CaseStudy): CaseCategory[] {
  return study.legacy?.categories ?? study.categories;
}

// The portfolio filters follow the four lines of the Cuprins (Reclame · Site‑uri · Video și foto · Strategie):
//   Reclame ← ads · Site‑uri ← site · Strategie ← social · Video și foto ← the cases the studio filmed or photographed.
const FILMED_BY_US = new Set<CaseStudy['id']>(['blazConcept', 'kokoro', 'soulReset']);

export function disciplinesOf(study: CaseStudy): DisciplineId[] {
  const cats = categoriesOf(study);
  const out: DisciplineId[] = [];
  if (cats.includes('ads')) out.push('ads');
  if (cats.includes('site')) out.push('web');
  if (FILMED_BY_US.has(study.id)) out.push('content');
  if (cats.includes('social')) out.push('strategy');
  return out;
}

export type DisciplineFilter = 'all' | DisciplineId;
export const disciplineFilters: DisciplineFilter[] = ['all', 'ads', 'web', 'content', 'strategy'];
