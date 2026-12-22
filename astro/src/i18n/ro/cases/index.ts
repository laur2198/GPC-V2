import type { CaseStory } from '../../richBlocks';
import { blazConcept } from './blazConcept';
import { ioanaBalan } from './ioanaBalan';
import { kokoro } from './kokoro';
import { soulReset } from './soulReset';

/** The case studies written as long pages (data/cases.ts → layout 'story'), keyed by case id. */
export const stories: Record<'blazConcept' | 'soulReset' | 'kokoro' | 'ioanaBalan', CaseStory> = {
  blazConcept,
  soulReset,
  kokoro,
  ioanaBalan,
};
