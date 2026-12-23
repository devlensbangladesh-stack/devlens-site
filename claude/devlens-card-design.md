# Devlens card design standard

The rules every Devlens social card follows, automated or hand-made. Owner's instruction, 13 Dec 2026: every
Facebook and LinkedIn post goes out as a branded photo card in the news-outlet style, with a photo.
Code: `src/lib/social-card.js`. Posting rules: `claude/devlens-social.md`.

## Formats
| Use | Size | Path |
|---|---|---|
| Photo post (Facebook, LinkedIn, Instagram) | 1080 x 1080 (1:1, since 15 Dec 2026; was 4:5) | `/social/cards/portrait/<id>.png` (path kept for Make.com) |
| Link preview (share page /s/<id>/, X) | 1200 x 628 (1.91:1) | `/social/cards/<id>.png` |

Make.com posts the portrait card as the photo, with the post text as the caption.

## Layout (current style, owner's instruction 14 Dec 2026, square from 15 Dec 2026)
From the owner's "Big floods could hit Ganges-Brahmaputra basin every two years" reference card (square). Replaces the
13 Dec dark green grain style.
1. White background.
2. Headline top-left: Manrope ExtraBold, 54 to 70 px square (36 to 50 landscape), at most 3 lines. The lines
   alternate brand green `#10ad6d` and dark grey `#4a4f57` (line 1 green, line 2 grey, line 3 green). The code breaks
   the lines itself so each line can take its colour.
3. Body under the headline in a narrow left column: the `card.summary` (story excerpt by default), Manrope 400, 27 to 31 px
   (steps down until the whole summary fits; cut on a whole sentence only as a last resort), ink
   `#1f2328`. Key phrases in ExtraBold: mark them with `**...**` in `card.summary`; with no marks, numbers and the
   unit after them are bolded (dates are not). Jobs and funding cards show up to 3 items with green bullets
   instead, each keeping its closing date whole.
4. The photo in a large circle (900 px) with a thick green ring, low right, cut off by the right and bottom edges, plus
   a green bar down the right edge that runs into the ring so the two read as the "d" of the logo.
5. Bottom-left: the latest full-colour Devlens logo (`public/media/2026/12/devlens-logo.png`), then the date
   (13 December 2026) and `www.devlensbd.org` in green.
6. Photo credit small at the bottom right: white with a shadow on the photo (square card), grey on landscape.

Landscape (1200x628) keeps the same parts: headline and body on the left, the circle on the right, logo with the
date and domain in one row at the bottom left.

## Words
- Headline: one fact, sentence case, no full stop, no colon at the end. Up to about 65 characters fits in 3 lines.
- Body: one or two sentences, under about 200 characters. Bold only the 1 to 3 phrases that carry the story.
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

- Fit in the frame (owner's instruction, 22 Dec 2026): the photo fills only the part of the circle that shows on the
  card, with its subject in the middle of it. The subject point comes from `src/data/photo-focus.json` (photo path to
  `[x, y]`, 0 to 1 from the top left), or `card.focus` on a post to override it. With no entry the centre is used, so
  add one for every new photo. Never cut a face or leave the subject at the edge of the frame.

## Quality check before publishing a change
- Render at least: a lead story, a short-headline stat card, a three-line headline, a jobs card, a funding card.
- Nothing overlaps or is cut mid-word; the body stays clear of the circle and above the logo; the credit fits on one line.
- Text is readable on a phone at about 40% size.

## Year in Review card (owner's instruction, 23 Dec 2026)
A separate card used only for DevLens Year in Review posts: dark green `#081812`, gold "2026" beside "DevLens Year in
Review", a full-width photo, a gold label naming the report, the headline in white serif and up to three key figures.
Set it on the post: `"card": {"theme": "year-review", "sector": "Report 1: Health", "headline": "...",
"stats": [["1,484", "deaths with measles symptoms, to 22 December"], ...], "credit": "..."}`.
Every figure must be on the linked page. Post ids: `YYYY-MM-DD-yearreview-<platform>`. All other posts keep the white card.
The scheduled runs do not make these posts themselves; the owner asks for them.
