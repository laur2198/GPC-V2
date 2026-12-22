import { en } from './en';
import { it } from './it';
import { ro, type Messages } from './ro';
import type { Lang, MessageKey, PartialMessages } from './types';

const dictionaries: Record<Lang, PartialMessages> = { ro, en, it };

function lookup(source: unknown, key: string): string | undefined {
  let current: unknown = source;
  for (const part of key.split('.')) {
    if (typeof current !== 'object' || current === null) return undefined;
    const next: unknown = Object.getOwnPropertyDescriptor(current, part)?.value;
    current = next;
  }
  return typeof current === 'string' ? current : undefined;
}

/** Returns the string for `key` in `lang`, falling back to Romanian, then to the key itself. */
export function translate(lang: Lang, key: MessageKey): string {
  return lookup(dictionaries[lang], key) ?? lookup(ro, key) ?? key;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Romanian as the base, with every key the other language has laid over it (lists replace whole). */
function merge(base: unknown, over: unknown): unknown {
  if (over === undefined) return base;
  if (!isPlainObject(base) || !isPlainObject(over)) return over;
  const out: Record<string, unknown> = { ...base };
  for (const key of Object.keys(over)) out[key] = merge(base[key], over[key]);
  return out;
}

const cache = new Map<Lang, Messages>();

/** The whole dictionary for `lang` — use it for lists (FAQ items, plan features); `translate` for single strings. */
export function messagesFor(lang: Lang): Messages {
  const hit = cache.get(lang);
  if (hit) return hit;
  const merged = (lang === 'ro' ? ro : merge(ro, dictionaries[lang])) as Messages;
  cache.set(lang, merged);
  return merged;
}
