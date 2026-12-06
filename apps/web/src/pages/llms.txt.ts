import type { APIRoute } from 'astro';
import { getAbsoluteLocaleUrl } from 'astro:i18n';

import { LANGUAGE_NAMES, SUPPORTED_LANGUAGES } from '@/i18n/shared.ts';
import { useTranslations } from '@/i18n/t.ts';
import { CONTACT, LINKS } from '@/lib/site.ts';

/**
 * llms.txt (https://llmstxt.org): a plain summary of the site for language
 * models, built from the same dictionaries as the pages so it never drifts.
 */
export const GET: APIRoute = () => {
    const home = useTranslations('en', 'home');
    const common = useTranslations('en', 'common');

    const languages = SUPPORTED_LANGUAGES.map(
        (lang) =>
            `- [${LANGUAGE_NAMES[lang]}](${getAbsoluteLocaleUrl(lang, '')})`,
    ).join('\n');

    const body = `# ${common('name')}

> ${home('meta.description')}

${home('lead')}

## Pages

${languages}

## Contact

- Email: ${CONTACT.email}
- [LinkedIn](${LINKS.linkedin})
- [GitHub](${LINKS.github})
`;

    return new Response(body, {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
};
