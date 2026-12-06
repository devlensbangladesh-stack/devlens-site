# Social posting (daily run)

The owner asked for Devlens to be promoted on its own LinkedIn and Facebook pages every day, automatically, without waiting for review. Posts share what Devlens has already published. They bring readers to devlensbd.org.

## The only two places to post
- Facebook Page "DevLens Bangladesh": https://www.facebook.com/61596271460489
- LinkedIn Page "Devlens Bangladesh": https://www.linkedin.com/company/144052802/ (post from the admin view: https://www.linkedin.com/company/144052802/admin/page-posts/published/)

The owner's Chrome is also an admin of other pages, including **Islamic Relief Bangladesh**, and is signed in to his personal profiles. Never post anywhere except the two pages above. Before pressing Post, check on screen that the author shown is "DevLens Bangladesh" / "Devlens Bangladesh". If it is anything else, or you cannot tell, stop and report. Do not post from a personal profile, a group, or another page.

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

## Never
- Reply to comments or messages, react, follow, invite, tag people or pages, or join groups.
- Boost, promote or pay for anything; accept any terms; change page settings.
- Post the same devlensbd.org URL twice on the same page within 30 days. Check `claude/social-log.md` first.
- Post if devlensbd.org is down or the linked page does not load.

## Log and report
Append to `claude/social-log.md`: `YYYY-MM-DD | Facebook/LinkedIn | URL shared | link to the post (if shown) | ok/failed: reason`. Keep the latest 120 lines. Push the log change following `publish-workflow.md` (branch `auto/YYYY-MM-DD-social` if a direct push is rejected).

If Chrome is not reachable, a sign-in or checkpoint appears, or the page shown is not the Devlens page, do not work around it. Post nothing on that platform and report the exact reason in a push notification.
