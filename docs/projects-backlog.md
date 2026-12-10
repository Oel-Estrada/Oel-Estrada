# Full-stack projects backlog

Projects to prove the full-stack side, one at a time. Each one becomes a case
study (problem → decision → trade-off → result) once its MVP is live. The
order is not decided yet.

Hosting assumptions come from the brief and are **not yet checked** against
`timeweb.cloud/docs/apps`. That check happens in phase 6, before configuring
anything: static frontend billed per request (about 25–50 ₽/month at low
traffic), backend app from about 510 ₽/month for 1 GB, ephemeral filesystem
(wiped on every deploy), free Let's Encrypt TLS.

Shared conventions for every backend: Java 17, Spring Boot 3.5, Maven, a
multi-stage Dockerfile that runs the jar with `-XX:MaxRAMPercentage=75`,
config from environment variables, `/actuator/health` (or `/api/health`),
OpenAPI, JUnit tests and Testcontainers when there is a database.

---

## 1. CWV Watch

- **What it shows:** Spring Boot scheduled jobs, external API integration, data modelling for time series, and my performance specialty.
- **Stack:** Spring Boot (`@Scheduled`, `RestClient`), Spring Data JPA, managed Postgres, Flyway; Astro or a small React dashboard with charts; email alerts.
- **MVP (1–2 weeks):**
    - Register a list of URLs (no auth: a single owner, configured by environment variable).
    - Daily job: query the PageSpeed Insights API (lab data + CrUX field data when available) and store LCP, INP, CLS, FCP and TTFB at p75 per URL and device.
    - Endpoints: `GET /urls`, `GET /urls/{id}/history?metric=LCP&days=90`.
    - Dashboard: one chart per metric with Good / Needs improvement / Poor bands, plus the latest status per URL.
    - Alert: an email when a metric moves from Good to anything worse.
    - Tests: unit tests for threshold logic; Testcontainers for the repository; a mocked PSI client.
- **Out of scope:** multi-user accounts, RUM collection, Slack.
- **Timeweb:** API Docker image as an App; managed Postgres (cost to check); dashboard as a static App or as a page inside the portfolio. PSI API key in environment variables.

## 2. i18n-sync (npm CLI)

- **What it shows:** tooling, packaging, semantic versioning, open source hygiene (README, changelog, CI, tests).
- **Stack:** Node.js + TypeScript, a CLI parser (to choose), Vitest, tsup or unbuild for the build, Changesets for releases, GitHub Actions for publishing to npm.
- **MVP (1–2 weeks):**
    - Port this repo's `scripts/i18n` (`check`, `sort`, `sync`, `extract`) to a configurable package: locales directory, reference language, file layout (`{lang}/{ns}.json` or `{lang}.json`).
    - `check` returns a non-zero exit code and machine-readable output (`--json`) for CI.
    - `sync --no-interactive` fills gaps with the reference value plus a marker, for CI use.
    - Fixture-based tests for every command; README with examples; published as `0.x`.
- **Out of scope:** machine translation, YAML/PO formats.
- **Timeweb:** nothing to deploy. It runs on npm and GitHub. The portfolio consumes it in CI (dogfooding).

## 3. Real-time study tracker / flashcards

- **What it shows:** authentication (Spring Security + JWT), WebSockets, API design, a real algorithm (spaced repetition).
- **Stack:** Spring Boot (Security, WebSocket/STOMP, Data JPA), Postgres, Flyway; a React frontend.
- **MVP (1–2 weeks):**
    - Sign-up and login with email and password; short-lived access JWT plus refresh token.
    - Decks and cards (CRUD); daily review with SM-2 (or FSRS if time allows).
    - Real time: a review session shared between two devices of the same user, or a live counter of pending cards, over WebSocket.
    - Tests: security (protected endpoints, expired tokens), SM-2 logic, Testcontainers.
- **Out of scope:** OAuth providers, social decks, mobile app.
- **Timeweb:** API Docker image as an App (WebSocket support on Apps: **to check**), managed Postgres, frontend as a static App.

## 4. URL shortener with analytics

- **What it shows:** classic system design: caching, rate limiting, id generation, observability.
- **Stack:** Spring Boot, Postgres, Redis (cache and rate limiting), Micrometer + Prometheus endpoint; a minimal frontend.
- **MVP (1–2 weeks):**
    - `POST /links` (with per-IP rate limiting), `GET /{code}` → 301/302 with Redis cache-aside.
    - Short ids: base62 over a sequence, or random with collision checks (the decision goes in the case study).
    - Analytics: counted asynchronously (not on the redirect path); per-link clicks by day, referrer and country (if a GeoIP database fits the license).
    - Metrics: redirect latency p50/p95/p99, cache hit ratio, exposed at `/actuator/prometheus`.
    - Tests: Testcontainers with Postgres and Redis; a basic load test (k6) with the results in the case study.
- **Out of scope:** accounts, custom domains.
- **Timeweb:** API Docker image as an App; managed Redis and Postgres (availability and cost **to check**). This is where the single-VPS comparison below starts to matter.

## 5. AI pull request reviewer

- **What it shows:** LLM integration, CI automation, prompt and tool design. Based on what I already do at work.
- **Stack:** a GitHub Action (TypeScript) or a GitHub App (Spring Boot webhook receiver), the Claude API, the GitHub REST API.
- **MVP (1–2 weeks):**
    - Triggered on `pull_request`: read the diff, the repo's conventions file and the PR description.
    - Post one review with findings ranked by severity, citing files and lines; skip generated files.
    - Configurable rules file (for example "every new component needs a test").
    - Cost guardrails: maximum diff size, a token budget per run, and a skip label.
    - Tests: fixture diffs with expected findings (an evaluation set), not only unit tests.
- **Out of scope:** auto-fix commits, multiple LLM providers.
- **Timeweb:** as a GitHub Action, nothing to host. As a GitHub App, a Docker image as an App with the webhook secret and API key in environment variables.

---

## 0. Existing projects to polish first

Cheaper than starting from zero, and they already have history.

- **dev-flow-bot** (Spring Boot 4, Java 21, private). This is the quickest
  Java proof.
    - Update the README: it still describes a `!ping` command and Java 17.
    - Verify the `X-Hub-Signature-256` header on the webhook endpoints.
    - Add GitHub Actions (build + tests).
    - Scan the full history for secrets, then make the repo public.
    - Deploy as a Docker image on Apps.
- **postboard** (React 19, public).
    - Deploy it (static App).
    - Add CI.
    - Keep the name of the company that set the exercise out of the README.
- **torneo** (React, private).
    - Write a real README and deploy as a static App.
    - Add tests for the bracket and league logic.

## Hosting once there is more than one backend

Rough comparison to redo with verified prices in phase 6:

| Option                                                             | Monthly cost (unverified)                                                 | Pros                                                         | Cons                                                     |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------- | ------------------------------------------------------------ | -------------------------------------------------------- |
| One Timeweb App per backend                                        | ~510 ₽ × number of backends, plus managed databases                       | Git-push deploys, TLS and restarts handled for me, isolation | Cost grows linearly; one 1 GB instance per JVM           |
| One VPS with `docker compose` + a reverse proxy (Caddy or Traefik) | One VPS plan (to check) for all backends, plus self-hosted Postgres/Redis | Cheapest at 3+ backends; one place for logs and metrics      | I own updates, backups, TLS renewal and security patches |

The recommendation will come with real numbers once the second backend
exists. My working assumption: stay on Apps up to two backends, and move to
a VPS from the third one.
