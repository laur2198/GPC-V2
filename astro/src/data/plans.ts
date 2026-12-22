import type { PlanId } from './services';

// Order of the price list on /preturi (rows 01–05). Names, prices and features live in i18n: content.plans[id] (single source).
// Nothing is "recommended" or highlighted: prices of equal importance are equal.
export const planOrder: PlanId[] = ['social', 'socialAds', 'website', 'shop', 'audit'];

/** The three main prices shown on the cover (Abonamente section): the two monthly subscriptions and the website. */
export const teaserPlans: PlanId[] = ['social', 'socialAds', 'website'];

/** Whether a plan is paid every month ("Lunar") or once ("O singură plată"). The audit is a single payment too. */
export const monthlyPlans: readonly PlanId[] = ['social', 'socialAds'];
