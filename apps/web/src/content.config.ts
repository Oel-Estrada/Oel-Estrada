import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { defineCollection } from 'astro:content';

const paragraphs = z.array(z.string().min(1)).min(1);

/**
 * Case studies, one YAML file per language and case:
 * src/content/work/{lang}/{slug}.yaml. Figures live in src/lib/work.ts.
 */
const work = defineCollection({
    loader: glob({ pattern: '*/*.yaml', base: './src/content/work' }),
    schema: z.object({
        title: z.string(),
        /** Where and when, in one line under the title. */
        context: z.string(),
        /** One line for the case index. */
        summary: z.string(),
        /** A result that has no published figure yet says so. */
        status: z.enum(['measured', 'qualitative', 'pending']),
        steps: z.object({
            problem: paragraphs,
            decision: paragraphs,
            tradeoff: paragraphs,
            result: paragraphs,
        }),
        metrics: z
            .object({
                caption: z.string(),
                rows: z.record(z.string(), z.string()),
            })
            .optional(),
    }),
});

/**
 * About, experience and stack, one YAML file per language:
 * src/content/profile/{lang}.yaml. Dates live in src/lib/experience.ts.
 */
const profile = defineCollection({
    loader: glob({ pattern: '*.yaml', base: './src/content/profile' }),
    schema: z.object({
        about: paragraphs,
        /** Formal education; closes About and opens the CV's education. */
        education: z.string(),
        /** Continuing education, shown after the education paragraph. */
        learning: z.object({ text: z.string(), link: z.string() }),
        employers: z.record(
            z.string(),
            z.object({ name: z.string(), place: z.string() }),
        ),
        roles: z.record(
            z.string(),
            z.object({ title: z.string(), bullets: paragraphs }),
        ),
        stack: z
            .array(z.object({ label: z.string(), items: z.string() }))
            .min(1),
    }),
});

export const collections = { profile, work };
