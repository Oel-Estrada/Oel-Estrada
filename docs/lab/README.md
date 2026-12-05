# Phase 2 lab: three visual directions

Static mockups of the hero, one case study (Core Web Vitals) and experience.
Same copy and section order in all three, so they differ only in design.
They live in `docs/`, outside any build, and two of them get thrown away.

Open them directly in a browser (`docs/lab/a.html`, `b.html`, `c.html`).
Screenshots are not committed; regenerate them with:

```sh
.claude/skills/impeccable/scripts/impeccable shot docs/lab/a.html --viewport 1440x900,390x844 --full --out docs/lab/shots/a
```

Fonts load from Google Fonts in the lab only. All of them are OFL and ship
Cyrillic subsets (checked against the Google Fonts CSS API on 2026-12-06), so
production can self-host latin, latin-ext and cyrillic subsets.

## A. Engineering notebook

- **Palette:** paper `#EDF1E8`, grid `#D9E3D4` / `#C3D3BD`, ink `#1D2622`,
  soft ink `#4A5751`, one accent, ballpoint blue `#2236B8`.
- **Type:** Literata (display and body, optical sizes) + Martian Mono (title
  block, margin notes, figure labels, measurements).
- **Structure:** the title block of an engineering computation pad as the
  masthead; margin rule; section and step numbers in the margin; a
  request-path diagram drawn in SVG (a vertical version on mobile); results
  in a tabular figure table.
- **Why it doesn't read as AI-made:** the ground is the green of an
  engineering pad with a 5-square major grid, not cream; mono appears only
  where there is a measurement or a field of the title block; and the figure
  is a real diagram of the problem, with every label taken from the case study.

## B. Swiss / brutalist

- **Palette:** white `#FFFFFF`, black `#000000`, one strong colour,
  ultramarine `#1430E6`, used as a full-bleed field (never to colour a single
  word), plus grey `#5C5C5C` for secondary text.
- **Type:** Unbounded (display, very wide) + Golos Text (text). No radius,
  no shadows, no gradients; 2px black rules on a 12-column grid (4 on mobile).
- **Structure:** a headline at poster scale, a blue field holding the lead,
  facts and actions, the case study's three key figures as type across the
  grid, then the four steps in four columns.
- **Why it doesn't read as AI-made:** there is no condensed display face and
  no offset black-box shadow. The wide face sets the whole scale, and the
  colour works as a field that carries content, not as an accent.

## C. LexaTech adaptation

Read from the Figma file (structure only; no text, logo or image from it is
used here).

- **Kept:** dark ground; giant outline words behind each section heading;
  the numbered 01–04 rows with large titles, an underlined number and a
  circled arrow; the open row turning into a full-width colour band; the
  centred hero; the nav with a framed contact link.
- **Changed:**
    - The 01–04 rows now carry a real sequence (problem, decision, trade-off,
      result) as native `<details>`, so they open with the keyboard.
    - Iridescent 3D blobs and purple gradients are removed.
    - The magenta `#FF00FF` pill buttons become a flat lilac `#C4B0FF`
      button with a 4px radius.
    - Pure black becomes an aubergine-tinted dark `#131019`.
    - Sora became Wix Madefor Display because Sora has no Cyrillic. Roboto
      became Onest.
- **Palette:** ground `#131019`, raised `#1D1925`, outline stroke `#3D3549`,
  text `#EFEBF6`, muted `#AAA2B9`, lilac `#C4B0FF` with ink `#1B1528` on it.
- **Why it doesn't read as AI-made:** there is no glow, gradient or blob
  left; the only colour is a flat band that marks which step is open, and the
  outline words are structure inherited from a real design rather than
  decoration.

## Detector (`impeccable detect`, 2026-12-06)

- `a.html`: no findings.
- `b.html`: no findings.
- `c.html`: one `cramped-padding` finding on `.rows` ("children flush
  against border-top"). Kept as is: that border is the top rule of a divider
  list, not a box, and every row's `summary` has 18–34px of vertical padding.

Brief-pinned devices the craft rules would otherwise question, kept on
purpose: section numbers and margin notes in A, the 01–04 numbering in C
(justified there because the case study is a real sequence).
