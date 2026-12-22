// Language helpers for .astro components. The language comes from the URL (Astro i18n: RO unprefixed, /en/, /it/),
// so no component needs a `lang` prop. Strings: t('header.cta'); lists and objects: m.content.plans.
import { messagesFor, translate } from './translate';
import { LANGS, type Lang, type MessageKey } from './types';
import type { Messages } from './ro';

export function langOf(currentLocale: string | undefined): Lang {
  return (LANGS as readonly string[]).includes(currentLocale ?? '') ? (currentLocale as Lang) : 'ro';
}

export function i18n(currentLocale: string | undefined): { lang: Lang; t: (key: MessageKey) => string; m: Messages } {
  const lang = langOf(currentLocale);
  return { lang, t: (key) => translate(lang, key), m: messagesFor(lang) };
}
