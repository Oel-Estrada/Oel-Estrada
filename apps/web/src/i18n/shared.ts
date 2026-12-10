/**
 * Language configuration shared by the Astro config, the pages and the
 * i18n scripts in `scripts/i18n`. English is the reference language: every
 * key must exist there first.
 */
export const SITE_URL = 'https://oelestrada.ru';

export const SUPPORTED_LANGUAGES = ['en', 'es', 'ru'] as const;

export type Language = (typeof SUPPORTED_LANGUAGES)[number];

export const DEFAULT_LANGUAGE: Language = 'en';

/** BCP 47 tags for hreflang, `og:locale` uses the underscore form. */
export const HREFLANG: Record<Language, string> = {
    en: 'en',
    es: 'es',
    ru: 'ru',
};

export const OG_LOCALE: Record<Language, string> = {
    en: 'en_US',
    es: 'es_ES',
    ru: 'ru_RU',
};

/** Each language's name written in that language, for the switcher. */
export const LANGUAGE_NAMES: Record<Language, string> = {
    en: 'English',
    es: 'Español',
    ru: 'Русский',
};

export const isLanguage = (value: unknown): value is Language =>
    typeof value === 'string' &&
    (SUPPORTED_LANGUAGES as readonly string[]).includes(value);
