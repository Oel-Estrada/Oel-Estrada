# Content and information architecture (v3)

Source of truth for the site copy. English is the reference language; `es` and
`ru` are translated from this file once it is approved.

Sources: the brief, LinkedIn (`linkedin.com/in/oel-estrada`, read 2026-12-05)
and `PRODUCT.md`. The old README's percentages, "15+ web applications" and
"6+ years" are discarded by the owner and do not appear here.

`[PREGUNTA]` marks a fact I could not confirm. Nothing marked that way ships
until it is answered or removed.

---

## 1. Positioning

**Headline**

> Frontend tech lead. Full-stack by design.

**One sentence**

> I lead the frontend team at Lexawise, where I set the architecture for our
> next product and took a failing site to passing Core Web Vitals. Now I'm
> adding the backend: Java and Spring Boot, starting with this site's API.

Alternatives, if the first one doesn't land:

- "I build the whole request path, and I start at the browser."
- "Frontend depth, backend range."

Java scope (confirmed): first contributions to Lexa's Spring Boot backend,
still small, plus this site's API. The copy never claims more than that.

---

## 2. Navigation, footer, meta

| Key             | Text                                                |
| --------------- | --------------------------------------------------- |
| nav.about       | About                                               |
| nav.experience  | Experience                                          |
| nav.work        | Case studies                                        |
| nav.stack       | Stack                                               |
| nav.contact     | Contact                                             |
| nav.language    | Language                                            |
| nav.skip        | Skip to content                                     |
| footer.built    | Built with Astro and Spring Boot. Source on GitHub. |
| footer.location | Kaluga, Russia · Remote, UTC+3                      |
| footer.linkedin | LinkedIn                                            |
| footer.github   | GitHub                                              |
| cv.download     | Download CV (PDF)                                   |
| cv.fallback     | Available in Spanish only                           |

The only CV that exists is in Spanish, so for now `/en/` and `/ru/` offer it
with the "Available in Spanish only" note. When there's an English version,
it becomes the fallback, as the brief planned.

**Meta (home)**

- Title: `Oel Estrada · Frontend Tech Lead & Full-Stack Engineer`
- Description: `Tech lead for frontend engineering at Lexawise. React, Next.js and TypeScript on the front, Java and Spring Boot on the back. Case studies with the decisions and the trade-offs.`

---

## 3. Hero

- **Eyebrow:** Oel Estrada Campos · Tech Lead, Frontend Engineering at Lexawise
- **Headline:** Frontend tech lead. Full-stack by design.
- **Lead:** the one-sentence positioning above.
- **Facts row** (no badges, plain text):
    - Since 2019 building for the web
    - Leading frontend at Lexa Education Group since May 2026
    - Kaluga, Russia · remote for US teams
- **Primary action:** Read the case studies
- **Secondary action:** Download CV

`[PREGUNTA]` Should the hero state a number of years of experience? For now
it says "Since 2019".

---

## 4. About

> I started in Havana in 2019, building web catalogs and small Android apps in
> C++, then built websites, PHP plugins and tools, and maintained Laravel and
> CodeIgniter systems for a UK company. Since April 2023 I've worked on Lexawise, an e-learning platform
> for real-estate exam prep, first as a frontend engineer and, since May 2026,
> as the tech lead of the frontend team.
>
> Day to day that means architecture and stack decisions, code review,
> mentoring, and the unglamorous work that keeps a team fast: CI pipelines
> that only run when they should, a build tool migration, and AI skills and
> agents for Claude, Codex and Copilot that support TDD and other engineering
> practices.
>
> I'm extending my work toward the backend. I'm studying
> Java 17 and Spring Boot 3.5 and applying them as I go: I've made my first
> contributions to Lexa's backend, and this site's contact API is the first
> public piece.
>
> I hold a degree in Computer Engineering from CUJAE (Havana).

`[PREGUNTA]` Can I name Lexawise's niche ("real-estate exam prep")? I took it
from the company's public posts on LinkedIn.
`[PREGUNTA]` The degree: the old README says "Bachelor's Degree in Computer
Engineering, 2017–2021". Is that the exact title and dates?

---

## 5. Experience (timeline)

Most recent first. Bullets are rewritten from LinkedIn without adding claims.

### Tech Lead, Frontend Engineering · Lexa Education Group (Lexawise)

May 2026 – present · Remote, US

- Lead the frontend team: code review, mentoring, and coordination with product, design and marketing.
- Defined the architecture and stack for the company's new product, a public site plus a back office, chosen to fit the business model.
- Built AI skills and agents for Claude, Codex and GitHub Copilot that bring TDD and other engineering practices into the team's daily work.
- Took the site's Core Web Vitals from failing to passing on every metric.
- Set up and tuned the GitHub CI/CD pipelines so checks guard quality without running when nothing relevant changed.
- Build features with Next.js, TypeScript and Tailwind CSS.

### Frontend Engineer · Lexa Education Group (Lexawise)

Apr 2023 – May 2026 · Remote, US

- Built the Lexawise e-learning platform with React, Redux and Styled Components.
- Planned and ran the migration from Create React App to Vite.
- Integrated ChatGPT into the platform.
- Worked with marketing on SEO: user flow, sales and bounce rate.
- Designed interfaces and interactive prototypes in Figma; implemented animations; refactored for semantics and accessibility.

Figures for these bullets (CWV, CI) are under review with the owner before
publishing. Until approved, the bullets stay qualitative.

### Freelance Developer · Self-employed

Nov 2022 – Mar 2023 · Remote

- Built custom web apps for clients: landing pages, digital catalogs and PHP plugins.
- Integrated external APIs into existing applications.
- Built Android apps in C++ with Embarcadero.

### Web Developer · Social Media Latino Ltd

Sep 2020 – Nov 2022 · Remote, England

- Built interactive websites, landing pages and internal tools.
- Wrote PHP plugins and scripts for internal features; integrated APIs and maintained Laravel and CodeIgniter systems.

### Web Developer · La Casita Verde

Sep 2019 – Sep 2020 · Havana, Cuba

- Built web applications and audiovisual digital catalogs for the web.
- Built Android apps in C++ with Embarcadero.

---

## 6. Case studies

Each one follows **problem → decision → trade-off → measurable result**. The
"result" field must hold a number or something verifiable (a link, a
Lighthouse report); if it doesn't exist yet, it says so.

### 6.1 This portfolio: Astro + Spring Boot on Timeweb (confirmed)

- **Problem.** The previous site was a React SPA that loaded its
  translations over HTTP at runtime and spent months showing only a "coming
  soon" page in production. For a site whose job is to prove frontend and
  backend skills, it proved neither.
- **Decision.** Static output with Astro and native i18n routing (`/en/`,
  `/es/`, `/ru/`), React islands only where something is interactive, and a
  small Spring Boot 3.5 / Java 17 API for the contact form (validation, rate
  limiting, email, OpenAPI). Both run on Timeweb Cloud Apps, with the API in a
  multi-stage Docker image.
- **Trade-off.** Two deploys and a paid always-on backend (about 510 ₽/month
  for 1 GB, to be verified) instead of a free form service or a serverless
  function. I pay that to own and show a real Java service. Static pages
  keep the content readable when the API is down; the form then falls back to
  the email address.
- **Result.** Pending until launch. Targets: Lighthouse mobile ≥ 95 in every
  category, CWV in the green, zero missing i18n keys in CI, and an API with
  unit and web-layer integration tests. The real figures go here, with a
  link to the report.

### 6.2 Personal projects

Material from freelance work and earlier jobs is lost, so this section is
built from current personal repos (reviewed 2026-12-06):

- **postboard** (public): users, posts and a validated create form against
  JSONPlaceholder. React 19, TypeScript, Vite, zod, Vitest + MSW,
  Playwright. Ready once it has a deployed URL. Written up without naming
  the company that set the exercise.
- **dev-flow-bot** (private): a Discord bot that posts GitHub webhook events
  (PRs, reviews). Spring Boot 4 on Java 21, Docker, JUnit. The only personal
  Java piece. Needs cleanup before it goes public (see the backlog).
- **torneo** (private): pool tournament manager (knockout, league or both).
  React, TypeScript, Vitest. Needs a README, deploy and more tests.

### 6.3 Lexawise work

Drafts are under review with the owner and are not stored in this public
repo until each one is approved, along with the figures it may disclose.
Topics: Core Web Vitals, CI/CD path filtering, AI agents for spec-first
TDD, the new product's architecture, and a small Spring Boot feature in the
company backend.

### 6.4 New projects

They come from `docs/projects-backlog.md` and get added as each MVP ships.

---

## 7. Stack

Grouped by how I use it, not as a logo wall.

- **Current role:** TypeScript, Next.js, Tailwind CSS.
- **Lexawise platform (2023–2026):** React, Redux, Styled Components, Vite.
- **Backend:** Java 17 and Spring Boot 3.5 (studying and applying); PHP with Laravel and CodeIgniter (2020–2023).
- **Quality and delivery:** GitHub Actions, code review, TDD, Core Web Vitals and Lighthouse, accessibility and semantic HTML, SEO.
- **AI in the workflow:** skills and agents for Claude, Codex and GitHub Copilot; ChatGPT integrated into the Lexawise platform.
- **Design:** Figma.

`[PREGUNTA]` The old README also lists React Testing Library, Jest, Vitest,
Mock Service Worker, Zustand, GraphQL, SASS, Python and C++. Which ones do
you still use or could defend in an interview? I'll only add those.

---

## 8. Contact

- **Heading:** Get in touch
- **Lead:** Questions about my work, a project, or something on this site? Write to me and I'll reply within two working days.
- **Form fields:** Name · Email · Message · (hidden honeypot)
- **Submit:** Send message
- **Sending:** Sending…
- **Success:** Thanks, your message is on its way. I'll reply to the address you gave.
- **Validation errors:** "Enter your name." · "Enter a valid email address." · "Write a message of at least {min} characters." (the minimum is decided in phase 5, when the API validation is designed)
- **API down / rate limited:** The form isn't available right now. Email me directly at oelestradacampos@gmail.com.
- **Other channels:** Email · Telegram (@Oel_Estrada) · Phone / WhatsApp · LinkedIn · GitHub

Decision: the site shows and receives mail at `oelestradacampos@gmail.com`.
A domain address can replace it later without touching the copy, since it
lives in a single constant. How the API sends mail (SMTP provider, sender
address) is decided in phase 5.

---

## 9. 404 (terminal)

Kept from the current site, with the text adjusted.

- **Title:** Page not found
- **Description:** `Module not found: {route} was moved or deleted from main.`
- **Terminal header:** `bash — 80x24`
- **Prompt:** `➜ portfolio (main) $`
- **Command (typed):** `find-page {route}`
- **Output:** `Error: no route matches {route}`
- **Actions:** Go to the home page · See the case studies

The old copy said "Cannot find entry point in manifest.json". I changed it
because the error should name the route the visitor typed, not a file they
know nothing about.

---

## 10. Blog (hidden)

The `/[lang]/blog` structure and its content collection are prepared but not
linked or built in production. No copy for now.
