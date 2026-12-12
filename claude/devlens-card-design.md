# Devlens card design standard

The rules every Devlens social card follows, automated or hand-made. Owner's instruction, 13 Dec 2026: every
Facebook and LinkedIn post goes out as a branded photo card in the news-outlet style, with a photo.
Code: `src/lib/social-card.js`. Posting rules: `claude/devlens-social.md`.

## Formats
| Use | Size | Path |
|---|---|---|
| Photo post (Facebook, LinkedIn, Instagram) | 1080 x 1350 (4:5) | `/social/cards/portrait/<id>.png` |
| Link preview (share page /s/<id>/, X) | 1200 x 628 (1.91:1) | `/social/cards/<id>.png` |

Make.com posts the portrait card as the photo, with the post text as the caption.

## Layout (portrait)
1. Background: Devlens dark green `#0b3d2e` with a fine grain texture (`public/media/brand/card-grain-*.jpg`).
2. White Devlens logo, centred, 64 px from the top.
3. Kind pill: green `#12b886`, ink text, uppercase, letter-spaced (LEAD STORY, the sector, JOBS, FUNDING, RESEARCH).
4. Headline: Source Serif 4 Bold, white, centred, 62 to 84 px. The first word (or `card.highlight`) is gold `#f2c94c`.
5. A short green rule (120 x 7 px) under the headline.
6. Jobs and funding only: up to 3 items with gold bullets. Each item keeps its closing date whole.
7. The photo in a light sand mat (`#f4f1e8`, 16 px border, soft shadow), filling the space down to the bottom line.
8. Bottom line: `devlensbd.org` in green and the date on the left; the photo credit on the right.

Landscape keeps the same parts: text column on the left, the framed photo on the right.

## Words
- Headline: one fact, under about 45 characters, sentence case, no full stop, no colon at the end.
- No summary on the card. The caption carries the detail.
- British English, numerals for all numbers, dates as 12 December 2026.
- Every fact must be on the linked Devlens page. Never add facts from memory.

## Photos
- Every card carries a photo. The story's own photo comes first.
- Hub posts (jobs, funding, research) and stories without a photo use the FALLBACK list in `social-card.js`:
  only photos Devlens has already published, each with its credit. Picked by date so posts differ.
- Credit format: `Photo: Author / Source, Licence`. Never "Photo: File photo:". Graphics read `Graphic: Devlens...`
  and are shown whole, not cropped.
- No stock photos, no photos from other outlets without a licence, no other organisations' logos or seals.
- Avoid photos that show identifiable children or people in distress unless the story's own photo does with consent.

## Quality check before publishing a change
- Render at least: a lead story, a short-headline stat card, a three-line headline, a jobs card, a funding card.
- Nothing overlaps or is cut mid-word; the photo starts below the rule or list; the credit fits on one line.
- Text is readable on a phone at about 40% size.
