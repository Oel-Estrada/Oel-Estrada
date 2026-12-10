# CLAUDE.md

Guidance for Claude Code (claude.ai/code) in this repository.

## Project

Personal portfolio of Oel Estrada Campos, rebuilt from scratch on the
`v3-rebuild` branch. The repo is **public and read by recruiters**: commit
messages, docs and code are part of the portfolio.

- `PRODUCT.md`: product truth (audience, positioning, banned copy, evidence).
- `docs/content.md`: the approved English reference copy and every content
  decision. Never invent facts, figures or projects; ask the owner.
- `docs/projects-backlog.md`: planned personal projects.
- `docs/lab/a.html`: the approved visual direction (engineering notebook).

Branches: `main` is the development branch; `release/deploy` is what
Timeweb builds for production (still set up for the old React app).
`v3-rebuild` reaches `main` only through its reviewed pull request, merged
by the owner. **Nothing reaches `release/deploy` until Timeweb is
reconfigured for Astro (phase 6).**

## Layout

pnpm workspace (pnpm only, never npm or yarn).

- `apps/web`: Astro 7, static output, strict TypeScript. React islands only
  where something is interactive (none yet).
- `apps/api`: Spring Boot 3.5 / Java 17 contact API (phase 5, not started).
- `scripts/i18n`: key checking and syncing for the locale files.

## Commands

```bash
pnpm dev            # Astro dev server
pnpm build          # astro check + astro build (apps/web/dist)
pnpm lint           # ESLint (flat config, Astro + TypeScript)
pnpm format         # Prettier
pnpm i18n:check     # missing or extra keys across locales
pnpm i18n:sort      # sort locale files
pnpm i18n:sync      # interactive sync from the reference language
```

## i18n

- Routes are always prefixed: `/en/`, `/es/`, `/ru/`. English is the default
  and the reference language. `src/pages/index.astro` sends the bare domain
  to the browser's language.
- Languages are defined once in `apps/web/src/i18n/shared.ts`.
- Strings live in `apps/web/src/i18n/locales/{lang}/{namespace}.json`; read
  them with `useTranslations(lang, namespace)` from `@/i18n/t.ts`.
  Interpolation is `{name}`; plurals are objects keyed by CLDR category
  (`one`, `few`, `many`, `other`) and take `count`.
- Build links with `getRelativeLocaleUrl` / `getAbsoluteLocaleUrl` from
  `astro:i18n`, never by hand.
- `404.astro` is a single page for every language; it switches language on
  the client from the missing address's prefix.

## Design

- Tokens: `apps/web/src/styles/tokens.css` (light and dark). Fonts:
  Literata and Martian Mono, self-hosted through the Astro fonts API with
  latin, latin-ext and cyrillic subsets (`astro.config.mjs`).
- Martian Mono is only for the pad's printed voice: title block, navigation,
  buttons, margin notes, labels and numbers. Body and headings are Literata.
- The direction contract lives in
  `.impeccable/surfaces/apps-web-src-pages-lang-index-astro.md` (local,
  not committed). Never copy it into source or rendered output.
- Contact data lives only in `apps/web/src/lib/site.ts`.
- Open Graph cards (`apps/web/public/og/{lang}.png`) are rendered from
  `src/pages/og/[lang].astro`, which only builds with `OG_TEMPLATES=1`.
  After changing the headline, role or the card itself: run
  `OG_TEMPLATES=1 pnpm dev`, capture `/og/{lang}/` at 1200×630 for each
  language, copy the captures over the PNGs and keep their embedded origin
  note.
- The CV (`apps/web/public/cv/oel-estrada-cv-es.pdf`, Spanish only, copied
  to `public/cv.pdf` for links to the previous site) is printed from
  `src/pages/cv/[lang].astro` with `pnpm cv` (needs Chrome). It reads the
  same Spanish content as the site, and nothing checks that the committed
  PDF is current: reprint it after changing any of
    - name, role or contact data (`common.json`, `src/lib/site.ts`);
    - the home lead or the "since" line (`home.json`: `lead`,
      `facts.years.text`);
    - roles, dates or PR counts (`src/lib/experience.ts`, the profile's
      `employers` and `roles`);
    - case study titles or summaries (`src/content/work/es/`);
    - stack, education or learning (the profile's `stack`, `education`,
      `learning`).

    It never states a count of years.

## Conventions

- Imports sorted by `simple-import-sort`; `import type` for types; explicit
  `.ts` extensions in imports.
- 4-space indent, single quotes, semicolons, trailing commas, 80 columns.
- Husky runs lint-staged (Prettier + ESLint) on commit.
- Small conventional commits that explain why.
- Never commit anything under `.claude/` or `.impeccable/`.
