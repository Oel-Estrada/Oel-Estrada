import enCommon from './locales/en/common.json';
import enHome from './locales/en/home.json';
import enNotFound from './locales/en/notFound.json';
import enWork from './locales/en/work.json';
import esCommon from './locales/es/common.json';
import esHome from './locales/es/home.json';
import esNotFound from './locales/es/notFound.json';
import esWork from './locales/es/work.json';
import ruCommon from './locales/ru/common.json';
import ruHome from './locales/ru/home.json';
import ruNotFound from './locales/ru/notFound.json';
import ruWork from './locales/ru/work.json';
import type { Language } from './shared.ts';

const DICTIONARIES = {
    en: { common: enCommon, home: enHome, notFound: enNotFound, work: enWork },
    es: { common: esCommon, home: esHome, notFound: esNotFound, work: esWork },
    ru: { common: ruCommon, home: ruHome, notFound: ruNotFound, work: ruWork },
} as const;

/** The English files are the reference: their shape defines the keys. */
type Reference = (typeof DICTIONARIES)['en'];
export type Namespace = keyof Reference;

type PluralForms = Partial<Record<Intl.LDMLPluralRule, string>>;

type Leaves<T, Prefix extends string = ''> = {
    [K in keyof T & string]: T[K] extends string
        ? `${Prefix}${K}`
        : T[K] extends { other: string }
          ? `${Prefix}${K}`
          : Leaves<T[K], `${Prefix}${K}.`>;
}[keyof T & string];

export type Key<N extends Namespace> = Leaves<Reference[N]>;

type Vars = Record<string, string | number>;

const lookup = (tree: unknown, path: string): unknown =>
    path
        .split('.')
        .reduce<unknown>(
            (node, part) =>
                node && typeof node === 'object'
                    ? (node as Record<string, unknown>)[part]
                    : undefined,
            tree,
        );

const interpolate = (text: string, vars: Vars): string =>
    text.replace(/\{(\w+)\}/g, (match, name: string) =>
        name in vars ? String(vars[name]) : match,
    );

/**
 * Returns a translator for one language and namespace. A missing key in a
 * translation falls back to English, so a gap shows up as English text
 * rather than a raw key; `pnpm i18n:check` reports the gap.
 *
 * Plural values are objects keyed by CLDR category; pass `count` in vars.
 */
export const useTranslations = <N extends Namespace>(
    lang: Language,
    namespace: N,
) => {
    const plurals = new Intl.PluralRules(lang);

    return (key: Key<N>, vars: Vars = {}): string => {
        const value =
            lookup(DICTIONARIES[lang][namespace], key) ??
            lookup(DICTIONARIES.en[namespace], key);

        if (typeof value === 'string') return interpolate(value, vars);

        if (value && typeof value === 'object' && 'other' in value) {
            const forms = value as PluralForms;
            const count = Number(vars['count'] ?? 0);
            const form = forms[plurals.select(count)] ?? forms.other ?? '';
            return interpolate(form, vars);
        }

        throw new Error(`Missing translation: ${lang}/${namespace}/${key}`);
    };
};

/** All three dictionaries of one namespace, for the client-side 404. */
export const allDictionaries = <N extends Namespace>(namespace: N) => ({
    en: DICTIONARIES.en[namespace],
    es: DICTIONARIES.es[namespace],
    ru: DICTIONARIES.ru[namespace],
});
