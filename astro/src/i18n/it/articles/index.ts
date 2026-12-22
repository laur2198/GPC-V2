import type { ArticleContent } from '../../richBlocks';
import { duplicateProfiles } from './duplicateProfiles';
import { ioanaSpeed } from './ioanaSpeed';
import { pilotMeta } from './pilotMeta';
import { stoneCalculator } from './stoneCalculator';
// IT: article bodies. Drafts (pageSpeed100) stay Romanian only.
export const articles: Partial<Record<'ioanaSpeed' | 'pilotMeta' | 'stoneCalculator' | 'duplicateProfiles', ArticleContent>> = {
  ioanaSpeed, pilotMeta, stoneCalculator, duplicateProfiles,
};
