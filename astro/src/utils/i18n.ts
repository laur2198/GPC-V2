// URL helpers for the three languages (RO unprefixed, EN under /en/, IT under /it/). The texts live in src/i18n.
export type Locale = 'ro' | 'en' | 'it';

export const defaultLocale: Locale = 'ro';
export const locales: Locale[] = ['ro', 'en', 'it'];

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
