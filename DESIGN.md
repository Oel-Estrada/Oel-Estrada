---
name: Oel Estrada Campos
description: A personal portfolio set as sheets of an engineering computation pad.
colors:
    paper: '#edf1e8'
    paper-raised: '#edf1e8'
    grid-minor: '#d9e3d4'
    grid-major: '#c3d3bd'
    ink: '#1d2622'
    ink-soft: '#4a5751'
    pen: '#2236b8'
    pen-wash: 'rgb(34 54 184 / 0.1)'
    on-ink: '#edf1e8'
    paper-night: '#151b18'
    paper-raised-night: '#19201c'
    grid-minor-night: '#1c2420'
    grid-major-night: '#243029'
    ink-night: '#e2e9df'
    ink-soft-night: '#a5b2aa'
    pen-night: '#9aabff'
    pen-wash-night: 'rgb(154 171 255 / 0.14)'
    on-ink-night: '#151b18'
typography:
    display:
        fontFamily: 'Literata, Georgia, serif'
        fontSize: 'clamp(2.75rem, 6.6vw, 5.75rem)'
        fontWeight: 800
        lineHeight: 0.98
        letterSpacing: '-0.035em'
    headline-page:
        fontFamily: 'Literata, Georgia, serif'
        fontSize: 'clamp(2.25rem, 4.6vw, 3.75rem)'
        fontWeight: 800
        lineHeight: 1.02
        letterSpacing: '-0.03em'
    headline:
        fontFamily: 'Literata, Georgia, serif'
        fontSize: 'clamp(1.875rem, 3.4vw, 2.75rem)'
        fontWeight: 800
        lineHeight: 1.08
        letterSpacing: '-0.025em'
    title:
        fontFamily: 'Literata, Georgia, serif'
        fontSize: '1.125rem'
        fontWeight: 600
        lineHeight: 1.35
        letterSpacing: '-0.005em'
    lead:
        fontFamily: 'Literata, Georgia, serif'
        fontSize: 'clamp(1.125rem, 1.7vw, 1.3125rem)'
        fontWeight: 400
        lineHeight: 1.55
    body:
        fontFamily: 'Literata, Georgia, serif'
        fontSize: '1.0625rem'
        fontWeight: 400
        lineHeight: 1.65
    body-small:
        fontFamily: 'Literata, Georgia, serif'
        fontSize: '0.9375rem'
        fontWeight: 400
        lineHeight: 1.4
    label-section:
        fontFamily: 'Martian Mono, ui-monospace, monospace'
        fontSize: '0.875rem'
        fontWeight: 600
        lineHeight: 1.5
    label-button:
        fontFamily: 'Martian Mono, ui-monospace, monospace'
        fontSize: '0.875rem'
        fontWeight: 600
        lineHeight: 1.3
    label-nav:
        fontFamily: 'Martian Mono, ui-monospace, monospace'
        fontSize: '0.8125rem'
        fontWeight: 400
        lineHeight: 1.5
    label:
        fontFamily: 'Martian Mono, ui-monospace, monospace'
        fontSize: '0.75rem'
        fontWeight: 400
        lineHeight: 1.5
    label-key:
        fontFamily: 'Martian Mono, ui-monospace, monospace'
        fontSize: '0.6875rem'
        fontWeight: 400
        lineHeight: 1.4
rounded:
    none: '0px'
spacing:
    cell: '20px'
    cell-mobile: '16px'
    gutter: '28px'
    margin: '168px'
    margin-mobile: '0px'
    margin-heading-mobile: '2.75rem'
    sheet-max: '1180px'
components:
    button-primary:
        backgroundColor: '{colors.ink}'
        textColor: '{colors.on-ink}'
        typography: '{typography.label-button}'
        rounded: '{rounded.none}'
        padding: '11px 18px'
    button-primary-hover:
        backgroundColor: '{colors.pen}'
        textColor: '{colors.on-ink}'
    button-ghost:
        backgroundColor: 'transparent'
        textColor: '{colors.ink}'
        typography: '{typography.label-button}'
        rounded: '{rounded.none}'
        padding: '11px 18px'
    button-ghost-hover:
        backgroundColor: '{colors.ink}'
        textColor: '{colors.on-ink}'
    title-block:
        backgroundColor: '{colors.paper-raised}'
        textColor: '{colors.ink}'
        typography: '{typography.label}'
        rounded: '{rounded.none}'
        padding: '8px 12px'
    section-number:
        textColor: '{colors.pen}'
        typography: '{typography.label-section}'
        width: '{spacing.margin}'
    margin-note:
        textColor: '{colors.pen}'
        typography: '{typography.label}'
        width: '{spacing.margin}'
    metrics-table:
        backgroundColor: '{colors.paper-raised}'
        textColor: '{colors.ink}'
        typography: '{typography.label-nav}'
        padding: '6px 12px'
    terminal:
        backgroundColor: '{colors.ink}'
        textColor: '{colors.on-ink}'
        typography: '{typography.label-nav}'
        padding: '16px 14px 20px'
---

# Design System: Oel Estrada Campos

## Overview

**Creative North Star: "The Computation Pad"**

Every page is a sheet torn from one engineering computation pad: pale green
paper under a two-weight grid, a printed title block across the top, a ruled
margin on the left, and writing in ink. The margin holds the pad's printed
apparatus (section numbers, step numbers, dates, labels); the body to the
right of the margin rule holds the writing. One ballpoint blue is the only
colour that is not paper or ink, and it marks what a person would mark with a
pen: numbers in the margin, links, the result that improved, the current
selection.

Density is that of a worked page, not a brochure. Content sits in rows and
ruled lists, separated by ink rules rather than boxes; a case study reads as a
problem worked step by step (n.1 to n.4) with dashed rules between the steps.
Depth comes from the grid showing through and from rule weight, never from
shadow. Dark mode is the same pad read at night: a graphite-green ground, ink
turned pale, the pen lightened to stay legible. It is never pure black and
nothing glows.

**Key Characteristics:**

- Paper, grid, ink and one pen. No other hue.
- A two-column sheet: a 168px margin for apparatus, a fluid body for writing.
- Square everything: zero radius, solid ink borders at 1.5px and 1px.
- Literata for writing; Martian Mono only for the pad's printed voice.
- Sections numbered as one sequence across the site (§1 to §9).
- Motion limited to turning to the next sheet.

## Colors

A near-monochrome pad: two greens of paper and grid, two inks, and a single
blue pen. Each token is written once as `light-dark(day, night)` and follows
the root's `color-scheme`: the system preference by default, pinned to one
scheme by `data-theme="light"` or `data-theme="dark"` from the theme switch.

### Primary

- **Ballpoint Blue** (`pen` / `pen-night`): links, section and step numbers in
  the margin, the pad's margin rule (at 0.55 opacity), list markers, the
  improved "after" figure in metrics tables, button hover fill, focus outline,
  text selection, caret, and the annotation strokes in figures.
- **Pen Wash** (`pen-wash` / `pen-wash-night`): the only tint, behind inline
  `code`.

### Neutral

- **Pad Green** (`paper` / `paper-night`): the page ground, under the grid.
- **Raised Sheet** (`paper-raised` / `paper-raised-night`): surfaces laid on
  the pad (title block, figure, metrics table). Identical to paper in light
  mode, so the grid simply stops behind them; one step lighter at night.
- **Minor Grid** (`grid-minor`): the 20px cell lines.
- **Major Grid** (`grid-major`): every fifth line (100px), dashed step rules,
  and the resting underline of case-index links.
- **Ink** (`ink` / `ink-night`): text, headings, all solid rules and borders,
  and the fill of primary buttons and the 404 terminal.
- **Soft Ink** (`ink-soft` / `ink-soft-night`): secondary text: title-block
  keys, dates, captions, summaries, context lines, footer.
- **Ink Reverse** (`on-ink` / `on-ink-night`): text on an ink fill; equal to
  paper.

### Named Rules

**The One Pen Rule.** Blue is the only accent. If something needs emphasis
and it is not a number, link, result or state, it gets weight or position,
not a colour.

**The Night Pad Rule.** Dark mode is graphite green (`paper-night`), never
`#000`, and no element emits light: no glow, no luminous shadows, no neon.

## Typography

**Body Font:** Literata (with Georgia, serif), variable 400 to 800, optical
sizing on.
**Label/Mono Font:** Martian Mono (with ui-monospace, monospace), 400 to 600.
Both are self-hosted with latin, latin-ext and cyrillic subsets.

**Character:** A bookish serif does the thinking, set heavy and tight in
headings; a technical mono is the ink the pad was printed with.

### Hierarchy

- **Display** (800, `clamp(2.75rem, 6.6vw, 5.75rem)`, 0.98, -0.035em,
  max 13ch): the home hero H1 only. Russian steps down to
  `clamp(2.5rem, 5.4vw, 4.75rem)` at 16ch to keep three lines.
- **Headline, page** (800, `clamp(2.25rem, 4.6vw, 3.75rem)`, 1.02): the H1 of
  a case-study page.
- **Headline** (800, `clamp(1.875rem, 3.4vw, 2.75rem)`, 1.08, max 24ch):
  section H2s, the featured case title on home, the 404 heading.
- **Title** (600, 1.125rem, 1.35): H3s: roles in the experience log, case
  index links.
- **Lead** (400, `clamp(1.125rem, 1.7vw, 1.3125rem)`, 1.55, max 54ch): the
  paragraph under the hero and under the contact heading.
- **Body** (400, 1.0625rem, 1.65; 1rem at 860px and below): running text in
  `.prose`, capped at 66ch. Headings balance, paragraphs wrap pretty.
- **Label** (mono, 0.75rem, 1.5): margin notes, dates, definition terms,
  captions, footer. Keys in the title block drop to 0.6875rem; section numbers
  rise to 0.875rem at 600; nav is 0.8125rem; buttons 0.875rem at 600.

### Named Rules

**The Printed Voice Rule.** Martian Mono is reserved for what the pad itself
prints or what a hand jots in the margin: title block, navigation, buttons,
margin notes, section numbers, labels, numbers, tables, captions, the
terminal. Headings and body copy are always Literata.

**The Deliberate Hero Rule.** The hero H1 clamp
(`clamp(2.75rem, 6.6vw, 5.75rem)`) is intentional and overrides automated
"oversized H1" findings. The headline is the first thing the page states and
is sized as the pad's largest writing; do not reduce it to satisfy a
detector.

**The Tabular Figures Rule.** Any number a reader might compare (dates,
title-block values, metrics, PR counts, phone numbers) uses
`font-variant-numeric: tabular-nums`.

## Layout

The unit is the grid cell (`cell`, 20px; 16px at 860px and below). Vertical
rhythm is written in cells: sections start 7 cells apart (5 on mobile),
blocks inside a section 2 cells apart, the hero 4 cells below the masthead
(2.5 on mobile).

The sheet is centred at `sheet-max` (1180px) with 2 cells of padding (1 on
mobile). Every content block is a `.row`: a two-column grid of `margin`
(168px) and a fluid body. The margin column carries numbers and notes with a
28px gutter before the pen margin rule, which is drawn 12px left of the body
edge. Title block, nav and footer align to the same margin.

At 860px and below the margin collapses to 0 and rows stack: margin notes sit
above their content inline (bold number, then label), and the margin rule is
hidden. Heading rows are the exception: they keep a 2.75rem margin with the
section number beside the heading, and the word label beside the number is
visually hidden, so the number never reads as a label stacked over the title.
The title block reflows from six fields to three columns at 1080px and to two
at 860px, with language and theme taking full rows.

The grid itself is a background on `body`: 1px major lines every 5 cells over
1px minor lines every cell, offset by -1px.

## Elevation & Depth

The system is flat. There are no shadows anywhere. Depth is conveyed in three
ways only: the grid showing through the paper, a raised-sheet ground for
surfaces laid on the pad (visible only at night), and rule weight, where a
1.5px ink border marks an object and a 1px ink rule divides within it.

### Named Rules

**The Drawn Not Lifted Rule.** Objects on the pad are outlined in ink, never
lifted with a shadow or blur.

## Shapes

Every corner is square (`rounded.none`). Form is made of rules:

- **Object rule** (`--rule`, 1.5px solid ink): title block, buttons, figure,
  terminal, hero facts strip, footer top, case pager.
- **Hairline** (`--hair`, 1px solid ink): fields inside the title block,
  rows of ruled lists (case index, experience log, stack, contact), table
  cells.
- **Step rule** (1px dashed `grid-major`): between the worked steps of a
  case, before the PR statistics, and between employers on the printed CV.
- **Margin rule** (1px solid pen at 0.55 opacity): the full-height vertical
  line of the pad.

## Components

### Buttons

Rubber-stamped on the pad: mono, square, ink.

- **Shape:** square, 1.5px ink border, 11px 18px padding.
- **Primary:** ink fill, paper text.
- **Hover / Focus:** fill and border turn pen blue over 160ms
  (`cubic-bezier(0.16, 1, 0.3, 1)`); focus is the global 2px pen outline at
  3px offset.
- **Ghost:** transparent with ink text; on hover fills with ink. A `small`
  inside a button (format note) is 400 weight at 0.8 opacity.
- At most one primary and one ghost side by side, 28px apart.

### Title Block

The masthead, printed like an engineering pad's title block: a 1.5px ink box
of fields split by 1px ink rules. Each field is a soft-ink mono key
(0.6875rem) over a 600-weight tabular value: name (links home), role,
location, updated date, language links, theme switch. The current language is
ink, unlinked in style. The theme switch is a bare pen-blue underlined mono
button cycling auto, light, dark. Main navigation sits one cell below,
aligned to the margin, in mono ink links that turn pen and underline on hover.

### Margin Note and Section Number

The margin's two voices. Section numbers (`§n`, mono 0.875rem, 600, pen) head
every section and case, one sequence across the site: cases §1 to §5, then
home sections §6 to §9; the hero carries §0. Margin notes (mono 0.75rem,
pen) mark worked steps as `n.1` to `n.4` in bold ink with the step name
under it, plus a soft-ink status line when a result is not yet measured.

### Worked Case

A case is a heading row (section number, title, soft-ink context line at
62ch), then four step rows (problem, decision, trade-off, result) separated
by dashed step rules, each with its margin note and prose body.

### Figure

A 1.5px ink frame on raised sheet, padding 16px 18px 12px. Drawings are
inline SVG in tokens: ink strokes at 1.5, pen annotation strokes at 1.2,
serif labels at 15px, mono detail at 12px (11px on narrow). Wide and narrow
drawings are separate, switching at 860px. The narrow drawing is 340 units
wide and set at most 360px, so on the narrowest phones (320px) its text
scales down a little (about 15%) rather than reflowing. The caption is a soft-ink mono line numbered `Fig. n.1`.

### Metrics Table

A collapsed mono table on raised sheet, 1px ink cell borders, 6px 12px cells
(6px 8px on mobile), figures right-aligned and tabular. The caption sits on
top in soft ink. The "after" column is pen blue at 600: the only coloured
figure, because it is the result.

### Case Index

The pad's contents page: hairline-ruled list, `§n` in the margin, the case
title as a 600 Literata link whose underline rests in `grid-major` and turns
full colour on hover, then a one-line soft-ink summary.

### Experience Log

Hairline-ruled list, most recent first. Date ranges sit in the margin in
soft-ink tabular mono. Roles are H3s with the employer inline in soft ink;
an employer with several roles names itself once above them. Bullets use pen
markers and a 66ch measure. The PR statistics close their employer below a
dashed step rule.

### Stack and Contact Lists

Definition lists as ruled rows: the term in soft-ink mono in the margin, the
definition in Literata in the body. Stack definitions are written lists, not
logo walls; contact definitions are links with tabular figures.

### 404 Terminal

The one inverted surface: an ink-filled block with a 1.5px ink border, a mono
bar caption over a 1px reverse rule, and a mono command that types itself
once (34 to 74ms per character, 400ms delay, output 260ms after) behind a
block cursor. Followed by the standard primary and ghost button pair.

### Motion

- **Sheet turn:** cross-document view transitions (`navigation: auto`). The
  masthead has its own transition name so it stays put; only the sheet below
  changes, the old one leaving up 8px over 180ms
  (`cubic-bezier(0.4, 0, 1, 1)`), the new one rising 12px over 320ms
  (`cubic-bezier(0.16, 1, 0.3, 1)`). No JavaScript; unsupported browsers
  navigate normally.
- **Reduced motion:** all animations and transitions collapse to 0.01ms, the
  view transition is turned off, and the 404 command renders whole.

## Do's and Don'ts

### Do:

- **Do** put every block on the margin-plus-body row and keep apparatus in
  the margin.
- **Do** number new sections and cases in the single `§` sequence, continuing
  from §9.
- **Do** separate content with ink rules (1.5px for objects, 1px within) and
  dashed `grid-major` rules between steps.
- **Do** write spacing in multiples of `cell`.
- **Do** use Martian Mono only for the printed voice and Literata for every
  heading and paragraph.
- **Do** keep the hero H1 at `clamp(2.75rem, 6.6vw, 5.75rem)`.
- **Do** give every new colour use a night value from the existing token set.

### Don't:

- **Don't** use cards: no rounded, shadowed or filled boxes around content.
  A surface is a ruled frame or a ruled row.
- **Don't** add eyebrows or kickers above headings; the section number in
  the margin is the only label a heading gets.
- **Don't** introduce a second accent colour or tint beyond `pen-wash`.
- **Don't** use pure black (`#000`) in either theme, or white grounds on
  screen.
- **Don't** add glow, box-shadow, blur or gradients other than the grid.
- **Don't** round corners.
- **Don't** set headings or body text in mono, or labels and numbers in the
  serif.
- **Don't** animate anything beyond the sheet turn and the 404 terminal.
