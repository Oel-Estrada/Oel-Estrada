# Phase 2 lab: the chosen direction

Three static mockups were made in phase 2: A (engineering notebook), B (Swiss /
brutalist) and C (a dark outline layout). The owner chose **A** on
2026-12-06. B and C were removed; they stay in the git history (commit
`ec7d884`).

`a.html` is kept as the composition reference for the Astro build in
`apps/web`. It lives outside any build. Open it directly in a browser.
Screenshots are not committed; regenerate them with:

```sh
.claude/skills/impeccable/scripts/impeccable shot docs/lab/a.html --viewport 1440x900,390x844 --full --out docs/lab/shots/a
```

The lab loads its fonts from Google Fonts; the site self-hosts them.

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

Detector (`impeccable detect`, 2026-12-06): no findings.
