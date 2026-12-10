# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

User decision (v3 rebuild):

- **Web:** Astro (static output) with native i18n routing for `en`, `es`, `ru`. React islands only where interactivity is required. Strict TypeScript. pnpm workspace at `apps/web`.
- **API:** Spring Boot 3.5 on Java 17 (Maven) at `apps/api`: contact form (validation, rate limiting, email delivery), health endpoint, OpenAPI. No persistent disk; anything stored goes to email or a managed Postgres.
- **Hosting:** Timeweb Cloud Apps (static frontend preset; Spring preset or Dockerfile for the API). Domain `oelestrada.ru`.

## Users

- **Technical recruiters** screening for Senior Frontend, Full Stack and Software Engineer roles. They have minutes per profile and need role, seniority, stack and proof of impact in the first screen.
- **Engineering managers** deciding whether to interview. They read case studies for judgement: the problem, the decision, what was traded off, and the measured result.
- **Freelance clients** looking for someone to build or rescue a web product (confirmed secondary audience).

Markets: remote companies in the US and globally (primary), the Spanish-speaking market, and freelance work. The Russian version is required by the owner (the owner lives in Kaluga, Russia); the Russian job market was not selected as a target.

## Product Purpose

The personal site of Oel Estrada Campos. It presents Oel as a **full-stack engineer with a frontend foundation**: a senior frontend engineer and tech lead growing into the backend (Java 17 + Spring Boot 3.5: first contributions to Lexa's backend, plus this site's API).

The owner is **not actively job hunting**. The site exists for web presence and as a place to publish new full-stack projects. Copy must not signal a job search or availability.

Success means a recruiter, EM or client leaves knowing what Oel does, at what level, with which evidence, and gets in touch through the form or email.

## Positioning

A frontend tech lead who owns the full path: architecture and stack decisions, performance (Core Web Vitals taken from failing to passing), CI/CD, AI tooling for the team, and now the backend. The site itself is a case study: an Astro frontend plus a Spring Boot API, deployed by Oel, with the trade-offs written down.

## Operating Context

- (Inferred, to confirm) Visitors arrive from LinkedIn, a job application or a direct link, on phone and on desktop.
- Content is read in English by default; Spanish and Russian are full translations, not summaries.
- A CV PDF is downloadable per language. Only a Spanish CV exists today (`apps/web/public/cv/oel-estrada-cv-es.pdf`, also served at the old `/cv.pdf`), so every language offers it, labelled as Spanish, until an English one exists and becomes the fallback.

## Capabilities and Constraints

- Sections: home/hero, about, experience (timeline), case studies, stack, contact, and a terminal-style 404. A blog is prepared in the structure but hidden.
- Case studies follow problem → decision → trade-off → measurable result, stored as translated content collections.
- Contact form posts to the Spring Boot API; when the API is down, the page shows the email as fallback.
- Public contact channels (confirmed): email (`oelestradacampos@gmail.com`, no domain mailbox yet), contact form, Telegram, phone / WhatsApp, LinkedIn, GitHub.
- Reply-time promise on the contact section: two working days (confirmed).

## Brand Commitments

- Name: Oel Estrada Campos. Domain: `oelestrada.ru`.
- Voice: first person, concrete, verbs and real figures.
- **Banned copy:** "pixel-perfect", "high-performance digital experiences", "passionate", "crafting", "seamless", "cutting-edge", "turning ideas into reality". No "99+ score" badges, no blinking "Available for projects" badges.
- Visual direction is not decided here; three directions are mocked in phase 2 before choosing.

## Evidence on Hand

Confirmed achievements at Lexa Education Group (Lexawise), April 2023 – present (Frontend Engineer, then Tech Lead, Frontend Engineering since May 2026):

- Took a site's Core Web Vitals from failing to passing on every metric.
- Defined the architecture and stack of the company's new project: public site plus back office.
- Built AI skills and agents for Claude, Codex and Copilot (TDD, team productivity).
- Optimised the GitHub CI/CD pipelines.
- Migrated from CRA to Vite.
- Integrated ChatGPT into the e-learning platform.
- Code review and mentoring.

Earlier: freelance (Nov 2022 – Mar 2023), Social Media Latino (PHP / Laravel / CodeIgniter, Sep 2020 – Nov 2022), La Casita Verde (Havana, Sep 2019 – Sep 2020).

Assets: the Spanish CV is printed from the site's own content with `pnpm cv` (`apps/web/public/cv/oel-estrada-cv-es.pdf`, copied to `apps/web/public/cv.pdf` so links to the previous site keep working). The previous hand-made PDF and its discarded figures are gone.

**Do not fabricate.** The old README's percentages (−50 % load time, +40 % traffic, +30 % engagement), "15+ web applications" and "6+ years" are discarded by the owner. Years of experience are shown only as computed from the first job (September 2019) at build time. No testimonials, client logos or traffic numbers exist.

## Product Principles

1. Proof over adjectives: every claim points to a decision, a trade-off or a measured result.
2. The first screen answers who, what level, and which stack, for a recruiter in under a minute.
3. The site is its own evidence: its architecture, performance and accessibility are part of the pitch.
4. Three languages, one truth: translations carry the same facts, never extra claims.
5. Graceful degradation: content is static and readable without the API or JavaScript.

## Accessibility & Inclusion

WCAG 2.2 AA: semantic HTML, visible focus, AA contrast, full keyboard navigation, `prefers-reduced-motion` respected. Cyrillic and Spanish diacritics must render in the self-hosted fonts.
