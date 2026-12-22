import type { Messages } from './ro';

export const LANGS = ['ro', 'en', 'it'] as const;
export type Lang = (typeof LANGS)[number];

/** Strings and lists are replaced whole; nested objects may be partially translated. */
export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends string
    ? string
    : T[K] extends readonly unknown[]
      ? T[K]
      : DeepPartial<T[K]>;
};

/** Translation file for a non-default language: any key may be missing (falls back to RO). */
export type PartialMessages = DeepPartial<Messages>;

type Leaves<T> = {
  [K in keyof T & string]: T[K] extends string
    ? K
    : T[K] extends readonly unknown[]
      ? never
      : `${K}.${Leaves<T[K]>}`;
}[keyof T & string];

/** Dotted key of every single string in ro.ts, e.g. "pages.home.title" (lists are read through `m`). */
export type MessageKey = Leaves<Messages>;
