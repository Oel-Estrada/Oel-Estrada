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

The current `public/cv.pdf` (read 2026-12-06) can't ship as it is: it says
"Frontend Engineer" and "más de 6 años", keeps every discarded figure
(50 %, 15+ apps, 40 %, 30 %), lists the FaucetScript, and gives CUJAE an
end date with no note that the degree wasn't finished. Phase 4 builds a new
Spanish CV from this document, and the site links to that one.

**Meta (home)**

- Title: `Oel Estrada · Frontend Tech Lead & Full-Stack Engineer`
- Description: `Tech lead for frontend engineering at Lexawise. React, Next.js and TypeScript on the front, Java and Spring Boot on the back. Case studies with the decisions and the trade-offs.`

---

## 3. Hero

- **Masthead** (site identity, not a label above the headline): Oel Estrada Campos · Tech Lead, Frontend Engineering at Lexawise
- **Headline:** Frontend tech lead. Full-stack by design.
- **Lead:** the one-sentence positioning above.
- **Facts row** (no badges, plain text):
    - {years} years building for the web
    - Leading frontend at Lexa Education Group since May 2026
    - Kaluga, Russia · remote for US teams
- **Primary action:** Read the case studies
- **Secondary action:** Download CV

Decision (owner, 2026-12-06): show every year on the CV and LinkedIn, counted
from the first job in September 2019 (7 in December 2026). `{years}` is
computed at build time from that date, so the number never goes stale.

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
> I trained as a computing technician (Técnico Medio en Informática, IPI Raúl
> Cepero Bonilla, Havana, 2011–2014), then studied Computer Engineering at
> CUJAE from 2017. I left in the third year, during the pandemic.

Naming Lexawise's niche ("real-estate exam prep") approved by the owner on
2026-12-06.
Education wording drafted from the owner's explanation (2026-12-06; dates
from LinkedIn, whose entry now says the same). The degree
was not completed, so the site never says "degree" or "bachelor's". The
old README's "Bachelor's Degree in Computer Engineering" is wrong and goes
away with it.

> I've been studying on Platzi since 2024: TypeScript, React, Java,
> PostgreSQL and AI-assisted development ([profile](https://platzi.com/p/oelestradacampos/)).

Continuing education, approved by the owner on 2026-12-06. Placed after the
education paragraph and in the CV, never in the title block or contact.
The topics come from the owner's course list (first course November 2024;
TypeScript path December 2026; React path August 2025; Java SE object
orientation, functional programming and persistence plus PostgreSQL in
March 2025; Claude AI and AI-assisted testing courses in 2026). No course or
path counts: they change, and the CV PDF would freeze them.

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
- Took part in the migration from Create React App to Vite: prerendering for the glossary and blog, recovery from failed chunk preloads, and the later upgrade to Vite 7.
- Integrated ChatGPT into the platform.
- Worked with marketing on SEO: user flow, sales and bounce rate.
- Designed interfaces and interactive prototypes in Figma; implemented animations; refactored for semantics and accessibility.

**Lexa, across both roles:** since the organisation moved to GitHub in
February 2026, 855 merged PRs authored and 494 PRs by others reviewed
(counted 2026-12-06 with `gh` search across the organisation; earlier years
were on another host and aren't counted). Shown under the company heading,
not under one role, with its date; refreshed by
hand with `pnpm stats:prs` (a local script using the owner's `gh` login), not at build time, so no GitHub token lives in CI or on Timeweb.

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

### 6.3 Lexawise work (approved by the owner on 2026-12-06)

Disclosure rule: technical facts and figures only. No cloud provider names,
analytics vendors, internal hosts, ticket IDs, traffic or revenue facts, or
teammates' names.

#### a) Core Web Vitals: from 30/100 to passing field data

- **Problem.** The Lexawise home page scored 30/100 on Lighthouse mobile
  (FCP 6.8 s, LCP 9.7 s, TBT 1,750 ms) and 53/100 on desktop.
- **Diagnosis.** HTML was never cached at the edge, so TTFB reached 12 s;
  the page shipped 57 `modulepreload` tags; third-party scripts dominated
  blocking time.
- **Decision.** Judge by field data (CrUX p75), not by one lab run. For lab
  checks, take the median of three cold runs and compare A/B builds side by
  side. Since October 2026 no performance PR merges without A/B proof.
- **Trade-off.** Slower delivery: every idea costs a measurement, and several
  were measured and dropped (each one logged with its numbers, so nobody
  retries it blind).
- **Result.** CrUX passed on mobile and desktop in October 2026; mobile LCP
  p75 went from 2.94 s to 2.33 s. One hero image went from 1.24 MB to 89 KB
  (−93 %); blog font-swap CLS from 0.17 to 0.008. Mobile LCP slipped back
  over the threshold in November, when network round-trip times in the field
  data more than doubled; as of 2026-12-06 CrUX passes again (mobile LCP
  2.3 s, CLS 0) and Lighthouse mobile reads 68 performance, 100 accessibility,
  100 best practices and 100 SEO.

#### b) CI that runs only what changed

- **Problem.** Every PR waited about 10 minutes for the full pipeline,
  whatever it touched.
- **Decision.** Path filters decide which jobs run; lint and tests run in
  parallel on cached dependencies; Jest runs only tests related to the
  changed files; a client-only bundle check (96 s) replaces the full build
  (about 10 min) on PRs; end-to-end tests run only on release PRs or when
  labelled.
- **Trade-off.** Filters can miss a dependency. A nightly full run on `main`
  is the safety net.
- **Result.** PR pipeline from about 10 min to 6 min 13 s with cold caches
  and about 4 min warm. Lint from 72 s to 3 s; dependency setup from 206 s
  to 18–28 s.

#### c) AI agents that write the failing test first

- **Problem.** AI agents wrote more code than the team could review, and
  they bent the evidence to fit the result: tests written after the code
  approve whatever it does, bugs included; a failing test gets edited instead
  of the code; mocks are so complete the test can't fail. A coverage
  threshold catches none of that.
- **Decision.** A four-agent pipeline (spec writer → test author →
  implementer → reviewer) with hooks that gate each step. The test author
  writes failing tests from the spec without reading the implementation, one
  per acceptance criterion. One set of agent and skill definitions serves
  Claude, Codex and Copilot (Codex went from 10 duplicated agents to 6 that
  point at the shared files).
- **Trade-off.** More ceremony per feature, and the spec has to be written
  first.
- **Result.** Every new feature in the new product starts with this
  pipeline. Beyond that the result is qualitative: there is no productivity
  metric, and none is claimed.

#### d) Architecture of the new product: a static student app and a back office

- **Problem.** The company's new product needed a student-facing app and an
  admin back office. The two had opposite inputs: the student app had a
  Figma design and no table requirement; the admin had a table requirement
  and no designs.
- **Decision.** An Nx + pnpm monorepo with two Next.js 16 / React 19 /
  Tailwind v4 apps. Static export with no Node server. Radix primitives for
  the student app, Ant Design for the admin. One design-token source. Each
  decision lives in an ADR, and every claim in an ADR is graded MEASURED,
  READ or INFERRED, so readers know what was tested and what was assumed.
- **Trade-off.** Static export gives up server rendering per request and
  pushes dynamic work to the client and the API. Two UI libraries mean two
  theming conventions and two update paths. One library for both was
  rejected: it meant either overriding a design system to reach the Figma
  output or hand-building the tables a library already ships. A measured
  cost stays on record too: about 128 KB of the admin library's CSS is
  inlined into each page.
- **Result.** `[PENDIENTE]` A measurable result once there is one to publish
  (for example Lighthouse or CrUX for the student app at launch).

#### e) My first Spring Boot feature: a field-data collector for Web Vitals

- **Problem.** Field data from CrUX covers the whole site, not each page
  type, so we couldn't tell which page templates pulled the p75 of LCP, INP
  and CLS down. The field measurements we already sent through analytics
  arrived almost empty (1 LCP and 3 INP samples in 53 days), because the
  analytics setup filtered most sessions out. We needed our own per-template
  data to decide what to optimize.
- **Decision.** A real-user-monitoring endpoint in the company's Spring Boot
  backend: an entity and Flyway migration, a controller and service, a
  rate-limit interceptor, an asynchronous writer, and a scheduled job that
  deletes expired rows.
- **Trade-off.** Storing our own metrics means owning retention and abuse
  protection, hence the rate limit and the cleanup job.
- **Result.** One small feature built end to end with unit and integration
  tests (about 1,570 lines across three commits). Small on purpose; it's the
  bridge between my performance work and the backend.

### 6.4 New projects

They come from `docs/projects-backlog.md` and get added as each MVP ships.

---

## 7. Stack

Grouped by how I use it, not as a logo wall.

- **Current role:** TypeScript, Next.js, Tailwind CSS.
- **Lexawise platform (2023–2026):** React, Redux, Styled Components, Vite.
- **State:** Redux and Redux Toolkit, Zustand.
- **Backend:** Java 17 and Spring Boot 3.5 (studying and applying); PHP with Laravel and CodeIgniter (2020–2023).
- **Testing:** Jest and Vitest with React Testing Library; Mock Service Worker for API mocks.
- **Quality and delivery:** GitHub Actions, code review, TDD, Core Web Vitals and Lighthouse, accessibility and semantic HTML, SEO.
- **AI in the workflow:** skills and agents for Claude, Codex and GitHub Copilot; ChatGPT integrated into the Lexawise platform.
- **Design:** Figma.

The old README also listed GraphQL, SASS, Python and C++. GraphQL and SASS
appear in no current repo and Python has no evidence, so they stay out. C++
shows up only in the 2019–2023 roles, where the experience section already
names it. Zustand is listed on the owner's word (2026-12-06): it is used in
the new product.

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
