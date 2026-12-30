# DevLens Bangladesh design notes

The values in use on devlensbd.org. Tokens live in `:root` in `src/styles/site.css`; use the names, not raw values.
The dark theme is generated at build time (`integrations/dark-theme.mjs`), so write light colours only.

## Colour
| Token | Value | Role |
|---|---|---|
| `--ink` | #0e1116 | Headings, main text, selected tabs |
| `--ink-2` | #3b4450 | Supporting text |
| `--muted`, `--faint` | #6b6f76, #686d74 | Notes, sources, dates |
| `--line` | #e7e7e1 | Hairlines between items |
| `--sand` | #f4f4ef | One quiet panel per section |
| `--green` | #10ad6d | Brand green: buttons, the latest bar in a comparison |
| `--green-dark` | #0c7e4f | Links, topic labels, chart bars (readable on white) |
| `--amber` | #b45309 | Earlier year in two-series charts |

## Type
- Manrope for text and page titles, Source Serif 4 for section headings and large figures.
- Page title 56px, section heading 34px, lead figure 48px, list figure 32px, body 15 to 17px, notes 13px. On phones: 40, 28, 40, 28.
- Text lines stay under about 760px wide. Sentence case for labels on the Data page.

## Spacing and shape
- Content width 1240px with 24px side padding. 72px between Data page sections, 52px on phones.
- Radius 20px for panels, 999px for buttons, 4px for chart bars. No shadows on cards.

## Data page
- Order: latest figures, dashboards (on a full-width sand band), all indicators, then graphics if there are any.
- Every figure links to its source. Use the original report first, then the outlet that reported it.
- Do not put every figure in its own box. Three "Then and now" figures share one dark (`--ink`) panel, six follow in a ruled list, the rest are folded.
- `src/components/LatestFigures.astro` picks the lead three from items in `numbers` that have `compare`, by size of change.
- In the table, the text before the first bracket, comma or semicolon in a Value cell is shown in bold. Put the main number first.
- Bars start at zero, show their values, and use at most two colours. The latest bar is full green, earlier ones pale green.
