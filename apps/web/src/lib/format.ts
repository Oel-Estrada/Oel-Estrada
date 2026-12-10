import type { Language } from '@/i18n/shared.ts';

/** A month as `YYYY-MM`. */
export type Month = `${number}-${number}`;

export const toDate = (month: Month): Date => {
    const [year, mon] = month.split('-').map(Number);
    return new Date(Date.UTC(year ?? 1970, (mon ?? 1) - 1, 1));
};

/**
 * Short: "May 2026", "may 2026", "май 2026".
 * Long: "May 2026", "mayo de 2026", "май 2026".
 */
export const formatMonth = (
    lang: Language,
    month: Month,
    style: 'short' | 'long' = 'short',
): string =>
    new Intl.DateTimeFormat(lang, {
        month: style,
        year: 'numeric',
        timeZone: 'UTC',
    })
        .format(toDate(month))
        // Russian appends "г." (year); a compact range reads better without.
        .replace(/\s?г\.$/, '');

/** "December 6, 2026", "6 de diciembre de 2026", "6 декабря 2026 г.". */
export const formatDay = (lang: Language, isoDate: string): string =>
    new Intl.DateTimeFormat(lang, {
        dateStyle: 'long',
        timeZone: 'UTC',
    }).format(new Date(`${isoDate}T00:00:00Z`));

export const formatNumber = (
    lang: Language,
    value: number,
    digits = 0,
): string =>
    new Intl.NumberFormat(lang, {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
    }).format(value);

/** Unit symbols as each language prints them in a table. */
const UNITS = {
    s: { en: 's', es: 's', ru: 'с' },
    ms: { en: 'ms', es: 'ms', ru: 'мс' },
    min: { en: 'min', es: 'min', ru: 'мин' },
    KB: { en: 'KB', es: 'KB', ru: 'КБ' },
    MB: { en: 'MB', es: 'MB', ru: 'МБ' },
} as const satisfies Record<string, Record<Language, string>>;

export type Unit = keyof typeof UNITS | 'duration';

/**
 * One measured value, stored once and printed in every language, so a
 * translation can never change a figure. `duration` is in seconds and
 * prints as minutes and seconds.
 */
export interface Measure {
    value: number | readonly [number, number];
    unit?: Unit;
    digits?: number;
    approx?: boolean;
}

// No-break space: keeps a number and its unit on one line.
const NBSP = String.fromCharCode(0xa0);

const formatDuration = (lang: Language, seconds: number): string => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    const parts = [];
    if (min) parts.push(`${formatNumber(lang, min)}${NBSP}${UNITS.min[lang]}`);
    if (sec || !min)
        parts.push(`${formatNumber(lang, sec)}${NBSP}${UNITS.s[lang]}`);
    return parts.join(' ');
};

export const formatMeasure = (lang: Language, measure: Measure): string => {
    const { value, unit, digits = 0, approx = false } = measure;
    const prefix = approx ? `≈${NBSP}` : '';

    if (unit === 'duration' && typeof value === 'number') {
        return prefix + formatDuration(lang, value);
    }

    const number =
        typeof value === 'number'
            ? formatNumber(lang, value, digits)
            : value.map((v) => formatNumber(lang, v, digits)).join('–');
    const symbol =
        unit && unit !== 'duration' ? `${NBSP}${UNITS[unit][lang]}` : '';

    return prefix + number + symbol;
};

const ESCAPES: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
};

/**
 * Escapes plain text and turns `backticks` into <code>. Prose in the
 * content files needs nothing more, so no Markdown pipeline is involved.
 */
export const inline = (text: string): string =>
    text
        .replace(/[&<>"]/g, (char) => ESCAPES[char] ?? char)
        .replace(/`([^`]+)`/g, '<code>$1</code>');
