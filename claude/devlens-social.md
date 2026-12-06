# Social posting (daily run)

The owner asked for Devlens to be promoted on its own LinkedIn and Facebook pages every day, automatically, without waiting for review and without depending on any of his devices. Posts share what Devlens has already published. They bring readers to devlensbd.org.

## How posting works (no browser, no device)
1. The daily social run (a cloud session) writes the day's posts into `src/data/social.json` and pushes to `main`.
2. Cloudflare rebuilds the site. `/social/linkedin.xml` and `/social/facebook.xml` then list the new posts (`src/pages/social/[platform].xml.js`).
3. Make.com (free plan, owner's Devlens account) watches those two feeds and publishes each new item to the Devlens page on that platform, using the item text as the post and the item link as the link.

Each post in `social.json`: `{"id": "YYYY-MM-DD-linkedin", "date": "YYYY-MM-DD", "platform": "linkedin" or "facebook", "url": "https://devlensbd.org/...", "text": "full post text"}`. One post per platform per date. Never change or reuse an `id` once pushed: Make treats each id as a new post. Keep only the latest 60 posts in the file (delete the oldest). To schedule ahead, give a future `date`; the item appears in the feed on that day's next build.

The run never opens Facebook or LinkedIn and never uses a browser.

## The only two places to post
- Facebook Page "DevLens Bangladesh": https://www.facebook.com/61596271460489
- LinkedIn Page "Devlens Bangladesh": https://www.linkedin.com/company/144052802/ (post from the admin view: https://www.linkedin.com/company/144052802/admin/page-posts/published/)

The owner also manages other pages, including **Islamic Relief Bangladesh**. The Make.com connections point only at the two Devlens pages. If anyone ever changes them, they must keep pointing only at these two pages.

## What to post
Only items published on devlensbd.org. Every fact must come from the Devlens page you link to. Never add facts, figures or claims from memory or from other sites.

One post per page per day, at most. Weekly rhythm (Dhaka time):

| Day | Post |
|---|---|
| Monday | Jobs: "This week's NGO, INGO and UN jobs" with 4 to 5 roles from /jobs/, link to /jobs/ |
| Tuesday | The most useful story of the last 2 days |
| Wednesday | Funding: 2 to 4 open calls from /funding/, link to /funding/ |
| Thursday | The newest Devlens Analysis, Explainer, Research Summary or Special (else the top story) |
| Friday | Jobs closing in the next 7 days, link to /jobs/#closing-soon |
| Saturday | A data or research story (a figure from an official source), else the top story |
| Sunday | No post (the Devlens Brief newsletter goes out) |

Choosing a story: prefer NGO, humanitarian and development news that is useful to people working in the sector (new data, new funding, policy changes that affect NGOs, research findings). Skip politics-only stories, crime stories, and anything not clearly verified on the page.

Do not post about suicide, self-harm, sexual violence cases, or the deaths of named individuals, even when Devlens covered them. Choose another item.

## How it reads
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
The queue itself is the log: `src/data/social.json` keeps the latest 60 posts. Before writing, check it so no devlensbd.org URL is shared twice on the same platform within 30 days (the jobs and funding hub pages are the exception: they may be shared every week).

After pushing, wait for Cloudflare to publish and open https://devlensbd.org/social/linkedin.xml and /social/facebook.xml to confirm today's items are listed. Report in one push notification: the first line of each post and its link, or why a platform was skipped.

If devlensbd.org is down, do not queue posts that link to pages that do not load.
