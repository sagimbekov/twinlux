// Languages of the site.
//
//   Russian  — the main language, at the old addresses:  /catalog/
//   Kazakh   — under /kz/:                               /kz/catalog/
//   English  — under /en/:                               /en/catalog/
//
// The address of a page is the same in every language apart from this prefix.
// In the page code Kazakh is called `kk` (its language code for browsers and search engines);
// `kz` is only what the visitor sees in the address.
//
// Where the texts are:
//   ui.ru.ts, ui.kk.ts, ui.en.ts            — menus, buttons and the texts of every page
//   catalog.ru.ts, catalog.kk.ts, catalog.en.ts — words for product pages; Kazakh and English section texts
//   solutions.kk.ts, solutions.en.ts        — Kazakh and English texts of the solution pages
// The Russian texts of catalog sections and solutions stay in src/data/products.ts and src/data/solutions.ts.
import { href, site, siteTexts } from '../data/site';
import ru from './ui.ru';
import kk from './ui.kk';
import en from './ui.en';

export type Lang = 'ru' | 'kk' | 'en';
export type UI = typeof ru;

export const DEFAULT_LANG: Lang = 'ru';

/** `prefix` is the first part of the address, `html` the language code, `label` the text in the switcher. */
export const LANGS: { lang: Lang; prefix: string; html: string; og: string; locale: string; label: string; name: string }[] = [
  { lang: 'ru', prefix: '', html: 'ru', og: 'ru_KZ', locale: 'ru-RU', label: 'РУС', name: 'Русский' },
  { lang: 'kk', prefix: 'kz', html: 'kk', og: 'kk_KZ', locale: 'ru-RU', label: 'ҚАЗ', name: 'Қазақша' },
  { lang: 'en', prefix: 'en', html: 'en', og: 'en_US', locale: 'en-US', label: 'ENG', name: 'English' },
];

const TEXTS: Record<Lang, UI> = { ru, kk, en };
const info = (lang: Lang) => LANGS.find((l) => l.lang === lang)!;

/** Interface and page texts in the given language. */
export const ui = (lang: Lang): UI => TEXTS[lang];
export const langInfo = info;

/** The language of the page being built, from the `lang` part of its address. */
export function useLang(astro: { params: Record<string, string | undefined> }): Lang {
  return LANGS.find((l) => l.prefix === (astro.params.lang ?? ''))?.lang ?? DEFAULT_LANG;
}

/** For getStaticPaths of a page that has no other parameters: one copy per language. */
export const langPaths = () => LANGS.map((l) => ({ params: { lang: l.prefix || undefined } }));
/** The `lang` parameter of a page address for getStaticPaths of pages with more parameters. */
export const langParam = (lang: Lang) => info(lang).prefix || undefined;

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
const PREFIX = new RegExp(`^/(${LANGS.map((l) => l.prefix).filter(Boolean).join('|')})(?=/)`);

/** A site path without the sub-path of a preview build and without the language prefix. */
export function barePath(path: string) {
  const local = base && path.startsWith(base + '/') ? path.slice(base.length) : path;
  return local.replace(PREFIX, '');
}

/**
 * Address of a page in the given language, ready for a link.
 * Takes a plain path ("/catalog/") or an address that already has a language or the sub-path, so it is safe to call twice.
 */
export function lhref(lang: Lang, path: string) {
  if (!path.startsWith('/')) return path;
  const prefix = info(lang).prefix;
  return href((prefix ? '/' + prefix : '') + barePath(path));
}

/** The same page in every language: for the switcher and for hreflang. */
export const alternates = (path: string) => LANGS.map((l) => ({ ...l, href: lhref(l.lang, path) }));

/** Company name line and address in the given language. Phone and e-mail are the same everywhere. */
export const company = (lang: Lang) => ({ ...site, ...siteTexts[lang] });

/** Puts values into a text: fill('Код: {code}', { code: '001' }). */
export function fill(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (match, key) => (key in values ? String(values[key]) : match));
}
