# oelestrada.ru

The source of my portfolio: a static site in English, Spanish and Russian,
with case studies laid out as problem, decision, trade-off and measured
result. I'm Oel Estrada Campos, tech lead for frontend engineering at
Lexawise.

The site is designed as an engineering computation pad: a printed title
block, a pen margin rule, numbered steps, figures drawn in pen and measured
tables instead of adjectives.

## Stack

- **Web:** [Astro](https://astro.build) 7 with static output and strict
  TypeScript. No client framework yet; React islands only where something
  needs to be interactive.
- **API (next):** Spring Boot 3.5 on Java 17 for the contact form.
- **Tooling:** pnpm workspace, ESLint flat config, Prettier, Husky with
  lint-staged.

## How it is put together

- **Prefixed routes for every language** (`/en/`, `/es/`, `/ru/`), each page
  with a canonical, hreflang alternates, Open Graph data in its language and
  JSON-LD on the home page. The bare domain sends visitors to their browser's
  language.
- **Content is data.** Case studies and the profile live in per-language
  YAML collections; dates, metric values and pull-request counts live once in
  TypeScript and are formatted per language, so a translation can never
  change a figure. The build fails if any language is missing a case, a job
  or a metric label.
- **Generated from the same source:** the Open Graph cards are rendered from
  an Astro template, and the Spanish CV PDF is printed from one with headless
  Chrome (`pnpm cv`). Neither template ships as a page.
- **Fonts are self-hosted** with latin, latin-ext and Cyrillic subsets.
- **Motion is one moment:** pages change with a CSS view transition in which
  the title block stays put. Reduced motion turns it off.

## Layout

```text
apps/web            Astro site
  src/content       case studies and profile, one YAML file per language
  src/i18n          interface strings and the translation helper
  src/lib           language-neutral data: dates, figures, contact
  src/pages         routes, plus the OG and CV print templates
apps/api            Spring Boot contact API (not started)
scripts/i18n        checks and syncs the locale files
docs                content decisions and the approved design mockup
```

## Commands

```bash
pnpm install
pnpm dev            # dev server
pnpm build          # type check and static build to apps/web/dist
pnpm lint           # ESLint
pnpm i18n:check     # missing or extra interface keys across languages
pnpm cv             # print the Spanish CV to apps/web/public/cv/
```

## Status

The site is being rebuilt on the `v3-rebuild` branch. Done: the design
foundations, the pages and their translations, and the CV. Next: the contact
API, then deployment. Measured results for this site (Lighthouse, Core Web
Vitals) will be published once it is live.
