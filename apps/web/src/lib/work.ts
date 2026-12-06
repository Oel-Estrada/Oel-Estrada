import { type CollectionEntry, getCollection } from 'astro:content';

import { type Language, SUPPORTED_LANGUAGES } from '@/i18n/shared.ts';

import type { Measure } from './format.ts';

/**
 * The case studies in reading order. The position is the case number the
 * page prints (§1, steps 1.1 to 1.4), so numbers stay stable across
 * languages. Every slug needs a file in every language.
 */
export const CASES = [
    'core-web-vitals',
    'selective-ci',
    'test-first-agents',
    'web-vitals-collector',
    'new-product-architecture',
] as const;

export type CaseSlug = (typeof CASES)[number];

/** The case the home page shows in full. */
export const FEATURED: CaseSlug = 'core-web-vitals';

export interface MetricRow {
    before: Measure;
    after: Measure;
}

/**
 * Measured figures, language-neutral. Row labels live in each language's
 * case file under the same ids.
 */
export const METRICS: Partial<Record<CaseSlug, Record<string, MetricRow>>> = {
    'core-web-vitals': {
        lcp: {
            before: { value: 2.94, unit: 's', digits: 2 },
            after: { value: 2.33, unit: 's', digits: 2 },
        },
        hero: {
            before: { value: 1.24, unit: 'MB', digits: 2 },
            after: { value: 89, unit: 'KB' },
        },
        cls: {
            before: { value: 0.17, digits: 2 },
            after: { value: 0.008, digits: 3 },
        },
    },
    'selective-ci': {
        cold: {
            before: { value: 600, unit: 'duration', approx: true },
            after: { value: 373, unit: 'duration' },
        },
        warm: {
            before: { value: 600, unit: 'duration', approx: true },
            after: { value: 240, unit: 'duration', approx: true },
        },
        lint: {
            before: { value: 72, unit: 's' },
            after: { value: 3, unit: 's' },
        },
        deps: {
            before: { value: 206, unit: 's' },
            after: { value: [18, 28], unit: 's' },
        },
    },
};

export type Case = CollectionEntry<'work'>;

const slugOf = (entry: Case): string => entry.id.split('/')[1] ?? '';

/**
 * All cases of one language in reading order. Throws when a language is
 * missing a case or has one the list does not know, because every page
 * links to its translations and a gap would be a broken alternate.
 */
export const getCases = async (lang: Language) => {
    const entries = await getCollection('work');

    for (const code of SUPPORTED_LANGUAGES) {
        const slugs = entries
            .filter((entry) => entry.id.startsWith(`${code}/`))
            .map(slugOf);
        const missing = CASES.filter((slug) => !slugs.includes(slug));
        const unknown = slugs.filter(
            (slug) => !(CASES as readonly string[]).includes(slug),
        );
        if (missing.length || unknown.length) {
            throw new Error(
                `Case studies out of sync in "${code}": missing [${missing.join(', ')}], unknown [${unknown.join(', ')}]`,
            );
        }
    }

    return CASES.map((slug, index) => {
        const entry = entries.find((e) => e.id === `${lang}/${slug}`);
        if (!entry) throw new Error(`Missing case ${lang}/${slug}`);

        const labels = entry.data.metrics?.rows ?? {};
        const values = METRICS[slug] ?? {};
        const missingLabels = Object.keys(values).filter((id) => !labels[id]);
        if (missingLabels.length) {
            throw new Error(
                `Case ${lang}/${slug} has no label for metrics [${missingLabels.join(', ')}]`,
            );
        }

        return { slug, number: index + 1, entry, metrics: values };
    });
};

export type NumberedCase = Awaited<ReturnType<typeof getCases>>[number];
