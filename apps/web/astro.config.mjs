// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

import {
    DEFAULT_LANGUAGE,
    HREFLANG,
    SITE_URL,
    SUPPORTED_LANGUAGES,
} from './src/i18n/shared.ts';

/** @type {[string, ...string[]]} */
const SUBSETS = ['latin', 'latin-ext', 'cyrillic'];

export default defineConfig({
    site: SITE_URL,
    trailingSlash: 'always',
    output: 'static',
    // Keeps dev captures (OG cards, screenshots) free of the toolbar.
    devToolbar: { enabled: false },
    i18n: {
        locales: [...SUPPORTED_LANGUAGES],
        defaultLocale: DEFAULT_LANGUAGE,
        routing: {
            prefixDefaultLocale: true,
            // src/pages/index.astro picks the visitor's language instead.
            redirectToDefaultLocale: false,
        },
    },
    integrations: [
        sitemap({
            // The bare domain only redirects to a language; it is not a page.
            filter: (page) => page !== `${SITE_URL}/`,
            i18n: {
                defaultLocale: DEFAULT_LANGUAGE,
                locales: HREFLANG,
            },
        }),
    ],
    fonts: [
        {
            name: 'Literata',
            cssVariable: '--font-serif',
            provider: fontProviders.fontsource(),
            weights: ['400 800'],
            styles: ['normal'],
            subsets: SUBSETS,
            fallbacks: ['Georgia', 'serif'],
        },
        {
            name: 'Martian Mono',
            cssVariable: '--font-mono',
            provider: fontProviders.fontsource(),
            weights: ['400 600'],
            styles: ['normal'],
            subsets: SUBSETS,
            fallbacks: ['ui-monospace', 'monospace'],
        },
    ],
});
