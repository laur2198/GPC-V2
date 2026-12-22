import ro from '../i18n/legacy/ro.json';
import en from '../i18n/legacy/en.json';
import it from '../i18n/legacy/it.json';

export type Locale = 'ro' | 'en' | 'it';

export const defaultLocale: Locale = 'ro';
export const locales: Locale[] = ['ro', 'en', 'it'];

export const localeLabels: Record<Locale, string> = {
  ro: 'RO',
  en: 'EN',
  it: 'IT',
};

const dictionaries = { ro, en, it } as const;

export type Dictionary = typeof ro;

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}

export function getLocaleFromUrl(url: URL | string): Locale {
  const pathname = typeof url === 'string' ? url : url.pathname;
  const segment = pathname.split('/').filter(Boolean)[0];
  if (segment === 'en' || segment === 'it') return segment;
  return defaultLocale;
}

export function stripLocaleFromPath(pathname: string): string {
  const parts = pathname.split('/').filter(Boolean);
  if (parts[0] === 'en' || parts[0] === 'it') parts.shift();
  return '/' + parts.join('/') + (pathname.endsWith('/') && parts.length ? '/' : '');
}

/**
 * Canonical directory form for a page path: a trailing slash before any
 * ?query or #hash. Paths ending in a file extension (assets, feeds) and
 * paths already ending in '/' are returned unchanged.
 */
export function withTrailingSlash(path: string): string {
  const [, pathname, suffix] = path.match(/^([^?#]*)(.*)$/s)!;
  if (pathname.endsWith('/') || /\.[a-z0-9]+$/i.test(pathname)) return path;
  return `${pathname}/${suffix}`;
}

export function localizedPath(locale: Locale, path: string): string {
  const clean = withTrailingSlash(path.startsWith('/') ? path : `/${path}`);
  if (locale === defaultLocale) return clean;
  return clean === '/' ? `/${locale}/` : `/${locale}${clean}`;
}

export function switchLocalePath(currentUrl: URL, target: Locale): string {
  const base = stripLocaleFromPath(currentUrl.pathname);
  return localizedPath(target, base === '/' ? '/' : base);
}

export function t<T = unknown>(locale: Locale, key: string): T {
  const dict = getDictionary(locale) as unknown as Record<string, unknown>;
  const parts = key.split('.');
  let cur: unknown = dict;
  for (const p of parts) {
    if (cur && typeof cur === 'object' && p in (cur as Record<string, unknown>)) {
      cur = (cur as Record<string, unknown>)[p];
    } else {
      return key as unknown as T;
    }
  }
  return cur as T;
}
