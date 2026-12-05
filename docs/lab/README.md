# Phase 2 lab: three visual directions

Static mockups of the hero, one case study (Core Web Vitals) and experience.
Same copy and section order in all three, so they differ only in design.
They live in `docs/`, outside any build, and two of them get thrown away.

Open them directly in a browser (`docs/lab/a.html`, `b.html`, `c.html`).
Screenshots are not committed; regenerate them with:

```sh
.claude/skills/impeccable/scripts/impeccable shot docs/lab/a.html --viewport 1440x900,390x844 --full --out docs/lab/shots/a
```

Fonts load from Google Fonts in the lab only. All of them are OFL and list
Cyrillic subsets in the Google Fonts CSS API (checked 2026-12-06), so
production can self-host latin, latin-ext and cyrillic subsets.

## A. Engineering notebook

- **Palette:** paper `#EDF1E8`, grid `#D9E3D4` / `#C3D3BD`, ink `#1D2622`,
  soft ink `#4A5751`, one accent, ballpoint blue `#2236B8`.
- **Type:** Literata for headings and body (optical sizes). Martian Mono is
  the pad's voice: title block, navigation, buttons, margin notes, figure
  labels and measurements.
- **Structure:**
    - The title block of an engineering computation pad serves as the masthead.
    - A margin rule, with section and step numbers in the margin.
    - A request-path diagram in SVG, with a vertical version on mobile.
    - Results in a table with tabular figures.

## B. Swiss / brutalist

- **Palette:** white `#FFFFFF`, black `#000000`, one strong colour
  (ultramarine `#1430E6`) used as a full-bleed field, grey `#5C5C5C` for
  secondary text.
- **Type:** Unbounded (display) + Golos Text (text). No radius, no shadows,
  no gradients; 2px black rules on a 12-column grid (4 on mobile).
- **Structure:**
    - The headline at poster scale.
    - A blue field holding the lead, facts and actions.
    - The case study's three key figures set as type across the grid.
    - The four steps in four columns.

## C. Dark outline (adapted from a Figma design the owner supplied)

Structure only; no text, logo or image from the reference is used.

- **Kept:**
    - The dark ground.
    - Giant outline words behind section headings.
    - Numbered 01–04 rows with large titles, an underlined number and a
      circled arrow.
    - The open row turning into a full-width colour band.
    - The centred hero, and a nav with a framed contact link.
- **Changed:**
    - The 01–04 rows carry a real sequence (problem, decision, trade-off,
      result) as native `<details>`.
    - 3D blobs and gradients are removed.
    - The magenta pill buttons become a flat lilac button with a 4px radius.
    - Pure black becomes an aubergine-tinted dark.
    - The display face changes because the original has no Cyrillic, and the
      body face changes as well.
- **Palette:** ground `#131019`, raised `#1D1925`, outline stroke `#3D3549`,
  text `#EFEBF6`, muted `#AAA2B9`, lilac `#C4B0FF` with ink `#1B1528` on it.
- **Type:** Wix Madefor Display + Onest.

## Detector (`impeccable detect`, 2026-12-06)

- `a.html`: no findings.
- `b.html`: no findings.
- `c.html`: one `cramped-padding` finding on `.rows` ("children flush
  against border-top"). Kept: that border is the top rule of a divider
  list, not a box, and every row's `summary` has 18–34px of vertical padding.

Devices kept because the brief asks for them: section numbers and margin
notes in A, and the 01–04 numbering in C. The case study is a real sequence,
which justifies the numbering.
