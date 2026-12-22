// Language-keyed texts that are not part of the Messages tree (the five kept service pages, the legacy case lines).
import type { Lang } from './types';
import { legacyCases as ro } from './ro/legacyCases';
import { legacyCases as en } from './en/legacyCases';
import { legacyCases as it } from './it/legacyCases';
import { serviceDetails as sro } from './ro/serviceDetails';
import { serviceDetails as sen } from './en/serviceDetails';
import { serviceDetails as sit } from './it/serviceDetails';

export const legacyCasesFor = (lang: Lang) => ({ ro, en, it })[lang];
export const serviceDetailsFor = (lang: Lang) => ({ ro: sro, en: sen, it: sit })[lang];
