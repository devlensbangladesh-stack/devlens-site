# Devlens project docs

Scheduled daily runs start with `daily-run-card.md` (condensed steps). The other files are detailed reference.


Rules for the one scheduled Devlens news update each morning (the "DEVLENS BANGLADESH AUTOMATED UPDATE" task, 8:00am Dhaka) and for manual updates. There is no afternoon run.

Runs started by a GitHub pull-request webhook, or outside the scheduled windows, must not publish: see section 0 of `publish-workflow.md`.

| File | What it covers |
|---|---|
| `devlens-writing-standard.md` | How to write and source stories, analysis and research summaries |
| `devlens-needs-images.md` | Image rules and the list of stories still waiting for a photo |
| `devlens-specials-pipeline.md` | Devlens Special reports |
| `devlens-job-sources.md` | Where to find jobs and how to list them |
| `homepage-rules.md` | Lead story, Also today, key numbers, funding box |
| `publish-workflow.md` | Validate, build, push, fallbacks, run log |
| `devlens-site-care.md` | Weekly site care and growth run: checks, fixes, Search Console, Analytics, report |
| `devlens-social.md` | Daily LinkedIn and Facebook posts (queued in `src/data/social.json`, published by Make.com) |
| `site-care-log.md` | Log for the weekly site-care run (social posts are logged in `src/data/social.json`) |
| `devlens-run-log.md` | One line when a run starts and one with the result (latest 60) |
| `pending/` | Patches saved when a push fails, applied by the next run |

These files were rebuilt on 24 November 2026 from the scheduled task prompt, the site code and the practice in recent commits. The original owner documents were never in this repository. Where the owner's rules differ, edit these files: the scheduled runs read them from here.
