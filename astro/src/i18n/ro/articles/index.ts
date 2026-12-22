import type { ArticleContent } from '../../richBlocks';
import { duplicateProfiles } from './duplicateProfiles';
import { ioanaSpeed } from './ioanaSpeed';
import { pageSpeed100 } from './pageSpeed100';
import { pilotMeta } from './pilotMeta';
import { stoneCalculator } from './stoneCalculator';

/**
 * Body text of the article pages (data/posts.ts has the status, date, image and category of each).
 * The Facebook Ads budget article keeps its own file: pages/blogPost.ts.
 */
export const articles: Record<'ioanaSpeed' | 'pilotMeta' | 'stoneCalculator' | 'duplicateProfiles' | 'pageSpeed100', ArticleContent> = {
  ioanaSpeed,
  pilotMeta,
  stoneCalculator,
  duplicateProfiles,
  pageSpeed100,
};
