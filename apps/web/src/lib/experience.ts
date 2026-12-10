import { getEntry } from 'astro:content';

import type { Language } from '@/i18n/shared.ts';

import { type Month, toDate } from './format.ts';

interface Role {
    id: string;
    start: Month;
    end: Month | null;
}

interface Employer {
    id: string;
    roles: readonly Role[];
}

/**
 * Employers and roles, most recent first. Dates are language-neutral;
 * titles, places and bullets live in each language's profile file under
 * the same ids.
 */
export const EMPLOYERS: readonly Employer[] = [
    {
        id: 'lexa',
        roles: [
            { id: 'lexa-lead', start: '2026-05', end: null },
            { id: 'lexa-frontend', start: '2023-04', end: '2026-05' },
        ],
    },
    {
        id: 'freelance',
        roles: [{ id: 'freelance', start: '2022-11', end: '2023-03' }],
    },
    {
        id: 'social-media-latino',
        roles: [
            { id: 'social-media-latino', start: '2020-09', end: '2022-11' },
        ],
    },
    {
        id: 'la-casita-verde',
        roles: [{ id: 'la-casita-verde', start: '2019-09', end: '2020-09' }],
    },
];

const ROLES = EMPLOYERS.flatMap((employer) => employer.roles);

export const roleStart = (id: string): Month => {
    const role = ROLES.find((item) => item.id === id);
    if (!role) throw new Error(`Role ${id} is not in EMPLOYERS`);
    return role.start;
};

/** First job. Years of experience count from it. */
export const CAREER_START: Month = ROLES.map((role) => role.start).reduce(
    (first, start) => (start < first ? start : first),
);

/** Whole years since the first job, at build time. */
export const careerYears = (now = new Date()): number => {
    const start = toDate(CAREER_START);
    let years = now.getUTCFullYear() - start.getUTCFullYear();
    if (now.getUTCMonth() < start.getUTCMonth()) years -= 1;
    return years;
};

/**
 * Pull requests in the Lexa organisation since it moved to GitHub, counted
 * by hand with the GitHub CLI. Earlier years were on another host and are
 * not counted. Refresh by hand; no token lives in CI.
 */
export const PR_STATS = {
    employer: 'lexa',
    authored: 855,
    reviewed: 494,
    since: '2026-02',
    counted: '2026-12-06',
} as const;

/**
 * The profile text of one language. Throws when an employer or role has
 * no text, so a language can never silently drop a job.
 */
export const getProfile = async (lang: Language) => {
    const entry = await getEntry('profile', lang);
    if (!entry) throw new Error(`Missing profile for "${lang}"`);

    const { employers, roles } = entry.data;
    const missing = EMPLOYERS.flatMap((employer) => [
        ...(employers[employer.id] ? [] : [employer.id]),
        ...employer.roles
            .filter((role) => !roles[role.id])
            .map((role) => role.id),
    ]);
    if (missing.length) {
        throw new Error(
            `Profile "${lang}" has no text for [${missing.join(', ')}]`,
        );
    }

    return entry.data;
};
