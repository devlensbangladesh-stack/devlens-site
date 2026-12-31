# Social posting (daily run)

The owner asked for Devlens to be promoted on its own LinkedIn and Facebook pages every day, automatically, including the day's lead story and important news, without waiting for review and without depending on any of his devices. Posts share what Devlens has already published. They bring readers to devlensbd.org.

## How posting works (no browser, no device)
1. The daily social run (a cloud session) writes the day's posts into `src/data/social.json` and pushes to `main`.
2. Cloudflare rebuilds the site. `/social/linkedin.xml` and `/social/facebook.xml` then list the new posts (`src/pages/social/[platform].xml.js`).
3. Make.com (free plan, owner's Devlens account) watches those two feeds and publishes each new item to the Devlens page on that platform, using the item text as the post and the item link as the link.
   Schedule (owner's instruction, 14 Dec 2026: spread the day's posts at standard intervals, never all at once): the morning update ("DEVLENS BANGLADESH AUTOMATED UPDATE") runs at 8:00 Dhaka and picks the lead; the daily social task runs at 8:27, waits for the morning update to publish, and queues the posts. Each Make.com scenario then takes ONE new item per run, at fixed slots only (Facebook 09:00, 13:00, 17:00, 21:00; LinkedIn 09:00, 12:00, 15:00, 18:00 Dhaka). Make posts the oldest unposted item at each slot, so the feed times set the ORDER; the actual time is the next slot after the item is live. On a day with 2 posts they go out at 09:00 and 13:00 (Facebook) or 09:00 and 12:00 (LinkedIn). The feed gives each post its own time, oldest first in posting order: Facebook lead 09:00, important news 13:00, rhythm post 17:00, Friday funding or Saturday research 21:00; LinkedIn lead 09:00, news 12:00, rhythm 15:00, funding or research 18:00. A post can set `"time": "HH:MM"` (Dhaka) to choose its own slot; keep times distinct within a platform and day. Queue and push the day's posts by about 8:45 am so Cloudflare has rebuilt the feeds before the first run. A post queued later goes out at the next run. (Before 14 Dec 2026 both scenarios ran once at 9:00 and took up to 4 items, so everything went out together.)

Make.com budget (owner's instruction, 14 Dec 2026: the Free plan only, never buy extra credits). The plan gives 1,000 credits and 512 MB data transfer a month, resetting on the 6th; automatic credit purchase is off, so Make stops rather than charges when credits run out. Measured 15 Dec 2026: a slot run with nothing new costs nothing; a Facebook post cost 3 credits (feed check, photo post, first comment) and a LinkedIn post 2; since 20 Dec 2026 the Facebook comment is gone, so about 2 credits each. At about 18 posts a week on each page that is about 390 credits a month. Both scenarios post the card by URL, so data transfer is tiny. Do not add slots, scenarios, modules or more posts per day without checking this budget; keep at most 4 posts per platform per day. If usage passes 800 credits before the reset, tell the owner.

Each post in `social.json`: `{"id": "YYYY-MM-DD-linkedin", "date": "YYYY-MM-DD", "platform": "linkedin" or "facebook", "url": "https://devlensbd.org/...", "text": "full post text"}`. Ids: `YYYY-MM-DD-<platform>` for the weekly-rhythm post, `YYYY-MM-DD-lead-<platform>` for the lead story post, `YYYY-MM-DD-news-<platform>` for an important-news post. At most 3 posts per platform per date (one of each kind), except Friday, which also gets a funding post (`YYYY-MM-DD-funding-<platform>`), and Saturday, which also gets a research page post (`YYYY-MM-DD-research-<platform>`), so up to 4 on those days. Never change or reuse an `id` once pushed: Make treats each id as a new post. Keep only the latest 120 posts in the file (delete the oldest). To schedule ahead, give a future `date`; the item appears in the feed on that day's next build.

The run never opens Facebook or LinkedIn and never uses a browser.

## Every post carries a Devlens card (owner's instruction, 7 Dec 2026; current style 13 Dec 2026)
Current style (owner's instruction, 14 Dec 2026): white card, bold sans headline top-left with lines alternating green and dark grey, a short body with key phrases in bold (`**...**` in `card.summary`), the photo in a green-ringed circle cut off by the right edge, and the latest full-colour logo with the date and devlensbd.org bottom-left. Full rules: claude/devlens-card-design.md; where they differ from anything below, they win. Previous style (13 Dec 2026, from a news-outlet reference card): dark green grain background, white Devlens logo centred at the top, the kind pill, a large centred white serif headline (first word or `card.highlight` in gold), a short green rule, the photo in a light sand mat, and a bottom line with devlensbd.org and the date on the left and the photo credit on the right. No summary on the card. The 9 Dec description below is kept for history; where it differs, this paragraph wins. Full design rules: claude/devlens-card-design.md.
Every post goes out with the Devlens photo card in the current style set out in `claude/devlens-card-design.md` (owner's instruction 15 Dec 2026: square white card from the "Big floods could hit Ganges-Brahmaputra basin" reference, alternating green and grey headline, short summary with bold key facts, photo in a green-ringed circle, logo, date and www.devlensbd.org bottom left). The build makes the cards; the run writes nothing extra.
- `src/lib/social-card.js` draws two cards per post: landscape 1200x628 at `/social/cards/<id>.png` (photo on the right; this is the link-preview card the feeds use) and portrait 1080x1350 at `/social/cards/portrait/<id>.png` (photo under the panel; for photo posts and Instagram). A story post uses the story's own photo (with its credit), title, excerpt and tags. Jobs and funding posts use the post's first line as headline and up to 3 "Closes" lines.
- `/s/<id>/` is a share page (not indexed) whose link preview is the landscape card; it sends readers on to the story with utm tags. The feeds link to it, put it in the text in place of the story URL, and give the card as the item's image (enclosure and media:content).
- To change what a card says, add `"card": {"headline": "...", "summary": "...", "label": "...", "highlight": "..."}` to the post. `highlight` is the opening word or words shown in gold (default: the first word). Keep card headlines short: under about 45 characters reads best. Never put facts there that are not on the linked Devlens page.
- Every card carries a photo (owner's instruction, 13 Dec 2026). A post with no story photo (jobs, funding, research, or a story with `image` null) gets a fallback from the FALLBACK list in `src/lib/social-card.js`: only photos Devlens has already published with a credit, picked by date. To choose one for a post, set `card.image` (a /media/ path already on the site) and `card.credit`. Never add stock photos or photos from elsewhere.
- Make.com posts the PORTRAIT card (`/social/cards/portrait/<id>.png`, square 1080x1080 since 15 Dec 2026) as a photo post on both Facebook and LinkedIn, with the post text as the caption.
- No link in Facebook comments (owner's instruction, 20 Dec 2026, replacing the 15 Dec first-comment rule): the Facebook feed keeps the link line in the caption, as LinkedIn does, with the /s/<id>/ share page in place of the story URL. The Make.com Facebook scenario must not post a comment. Never add a link, or anything else, as a comment on Facebook. The landscape card stays the link preview on the /s/<id>/ share page. Do not put other organisations' logos or seals on a card.
- Hand-made cards for one-off posts follow the same style. Save the PNG under `public/media/` and set `card.file` to its path: the photo post then uses it as it is (31 Dec 2026).
- On 1 January 2027 the BBS older people post (ids `2026-12-31-linkedin` and `-facebook`) takes the 12:00 LinkedIn and 13:00 Facebook slots, moved from 31 December: do not add an important-news post that day (4-post limit).

## The only two places to post
- Facebook Page "DevLens Bangladesh": https://www.facebook.com/61596271460489
- LinkedIn Page "Devlens Bangladesh": https://www.linkedin.com/company/144052802/ (post from the admin view: https://www.linkedin.com/company/144052802/admin/page-posts/published/)

The owner also manages other pages, including **Islamic Relief Bangladesh**. The Make.com connections point only at the two Devlens pages. If anyone ever changes them, they must keep pointing only at these two pages.

## What to post
Only items published on devlensbd.org. Every fact must come from the Devlens page you link to. Never add facts, figures or claims from memory or from other sites.

Up to three posts per page per day: the weekly-rhythm post (Monday to Saturday), the lead story post, and, only when there is one, an important-news post.

### 1. Weekly rhythm (Dhaka time)

| Day | Post |
|---|---|
| Monday | Jobs: "This week's NGO, INGO and UN jobs" with 4 to 5 roles from /jobs/, link to /jobs/ |
| Tuesday | The most useful story of the last 2 days |
| Wednesday | Funding: 2 to 4 open calls from /funding/, link to /funding/ |
| Thursday | The newest Devlens Analysis, Explainer, Research Summary or Special (else the top story) |
| Friday | Two posts (owner's instruction, 11 Dec 2026): jobs closing in the next 7 days, link to /jobs/#closing-soon (id `YYYY-MM-DD-<platform>`), and 2 to 5 open funding calls from /funding/, link to /funding/ (id `YYYY-MM-DD-funding-<platform>`) |
| Saturday | Two posts: a data or research story (a figure from an official source), else the top story (id `YYYY-MM-DD-<platform>`); and the Research & Evidence page (owner's instruction, 12 Dec 2026), link to /research-evidence/ (id `YYYY-MM-DD-research-<platform>`), using the counts and recent additions shown on that page (for example how many reports and studies it covers and how many were added in the last 7 days). Saturday only. |
| Sunday | No rhythm post (the Devlens Brief newsletter goes out). The lead story and important-news posts below still run. |

### 2. Lead story (every day)
The lead is `lead` in `src/data/home.json` (the morning news run sets it). Post it every day, Sunday included, as long as:
- its slug has not already been posted on that platform (any kind of post) in the last 30 days, and
- it passes the "Do not post about" rule below.
If the lead is unchanged since yesterday or fails a rule, skip the lead post for that day; do not swap in another story under the lead id. On Tuesday, Thursday and Saturday, if the rhythm post would be the same story as the lead, choose the next best story for the rhythm post.

The story URL is `https://devlensbd.org/YYYY/MM/DD/<slug>/`, using the date in the story's own file (`src/data/posts/<slug>.json`, field `date`). Open it to check it loads before queueing.

### 3. Important news (only when it happens)
Add one important-news post on a day when a story published on devlensbd.org in the last 24 hours, other than the lead, is clearly major for people in the sector. Examples: an official confirmation of a new disease outbreak or a sharp rise in one; a cyclone, flood or other disaster warning or impact with official figures; a government decision that changes rules for NGOs (NGO Affairs Bureau, FD forms, foreign donations); new donor or UN funding of US$100 million or more for Bangladesh; a major official data release (BBS poverty, inflation, labour force); a major Rohingya response decision. Most days have none: when in doubt, skip. Never more than one per platform per day.

Choosing a story: prefer NGO, humanitarian and development news that is useful to people working in the sector (new data, new funding, policy changes that affect NGOs, research findings). Skip politics-only stories, crime stories, and anything not clearly verified on the page.

Do not post about suicide, self-harm, sexual violence cases, or the deaths of named individuals, even when Devlens covered them. Choose another item.

## How it reads
- Lead and important-news posts follow the same format as story posts. Start with the news itself, not with "Breaking" or "Important".
- LinkedIn: 3 to 6 short lines. First line says what happened, with the key number. One line on why it matters for people in the sector. Then the link. 2 or 3 hashtags at the end from: #Bangladesh #NGO #Development #Humanitarian #Jobs #Funding #ClimateChange #PublicHealth #Rohingya.
- Facebook: 2 to 4 short lines, plainer, then the link. 1 or 2 hashtags at most. Jobs and funding posts list items as short lines ("BRAC: Senior Officer, MEAL. Closes 19 Dec").
- Plain, neutral English. No em dashes. No hype words ("game-changer", "exciting", "don't miss"). No emojis except one at the start of jobs and funding posts (💼 jobs, 💰 funding). No opinions on parties or politicians.
- Always link to the devlensbd.org page, not to the original source. Let the platform build the link preview; do not upload images.
- Never write as the owner ("I"). Write as Devlens ("Devlens" or no subject).
- Put the devlensbd.org link inside the text as well as in `url` (Facebook and LinkedIn show the preview from it).

## Never
- Reply to comments or messages, react, follow, invite, tag people or pages, or join groups.
- Boost, promote or pay for anything; accept any terms; change page settings.
- Post the same devlensbd.org URL twice on the same page within 30 days (hub pages excepted, see below).
- Post if devlensbd.org is down or the linked page does not load.

## Log and report
The queue itself is the log: `src/data/social.json` keeps the latest 60 posts. Before writing, check it so no devlensbd.org URL is shared twice on the same platform within 30 days, whatever the kind of post (the jobs, funding and research hub pages are the exception: they may be shared every week).

After pushing, wait for Cloudflare to publish and open https://devlensbd.org/social/linkedin.xml and /social/facebook.xml to confirm today's items are listed. Report in one push notification: the first line of each post and its link, or why a platform was skipped.

If devlensbd.org is down, do not queue posts that link to pages that do not load.
