// Builds the weekly Devlens Brief from the site's own data and sends it
// through the MailerLite API. Runs from GitHub Actions every Sunday morning
// (see .github/workflows/devlens-brief.yml), so no computer needs to be on.
//
// Usage:
//   node scripts/send-brief.mjs --dry-run   writes brief.html, sends nothing
//   node scripts/send-brief.mjs             builds and sends (needs MAILERLITE_API_TOKEN)
//
// Facts come only from this repository: src/data/posts, src/data/home.json
// and src/data/jobs.json. Nothing is written from memory or other sites.

import { readFileSync, readdirSync, writeFileSync, appendFileSync } from 'node:fs';
import { join } from 'node:path';

const SITE = 'https://devlensbd.org';
const GROUP_NAME = 'Devlens Brief';
const FROM = 'brief@devlensbd.org';
const FROM_NAME = 'Devlens Bangladesh';
// Devlens social pages, shown as icons at the foot of the Brief (same links as src/components/SocialLinks.astro).
const SOCIAL = [
  ['Facebook', 'https://www.facebook.com/DevLensbd', 'facebook'],
  ['LinkedIn', 'https://www.linkedin.com/company/144052802/', 'linkedin'],
  ['YouTube', 'https://www.youtube.com/@DevLensBangladesh', 'youtube'],
];
const REPLY_TO = 'devlensbangladesh@gmail.com';
const API = 'https://connect.mailerlite.com/api';
const DRY = process.argv.includes('--dry-run');
const FORCE = process.argv.includes('--force'); // skip the once-a-week guard

const summary = (line) => {
  console.log(line);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, line + '\n');
};

// ---- dates (Dhaka) ----
const DAY = 86400000;
const nowDhaka = new Date(Date.now() + 6 * 3600000); // shift so getUTC* gives Dhaka wall time
const todayISO = nowDhaka.toISOString().slice(0, 10);
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const shortDate = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${MONTHS[m - 1]} ${y}`; };
const longDate = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${MONTHS_LONG[m - 1]}`; };
const weekday = DAYS[nowDhaka.getUTCDay()];
const addDays = (iso, n) => new Date(Date.parse(iso + 'T00:00:00Z') + n * DAY).toISOString().slice(0, 10);
const weekAgo = addDays(todayISO, -7);
const weekAhead = addDays(todayISO, 7);

// ---- content from the repo ----
const read = (p) => JSON.parse(readFileSync(p, 'utf8'));
const postsDir = 'src/data/posts';
const posts = readdirSync(postsDir)
  .filter((f) => f.endsWith('.json'))
  .map((f) => read(join(postsDir, f)))
  .filter((p) => p.date && p.slug && p.title)
  .sort((a, b) => b.date.localeCompare(a.date));
const postUrl = (p) => { const [y, m, d] = p.date.slice(0, 10).split('-'); return `${SITE}/${y}/${m}/${d}/${p.slug}/`; };
const week = posts.filter((p) => p.date.slice(0, 10) > weekAgo && p.date.slice(0, 10) <= todayISO);

const isFeature = (p) => /^Devlens (Analysis|Research Summary|Explainer|Special)/i.test(p.title);
// Crime-detail stories are left out of the email (they stay on the site).
const unsuitable = (p) => /\b(rape|raped|murder|killed|suicide)\b/i.test(p.title + ' ' + (p.excerpt || ''));

const home = read('src/data/home.json');
let lead = home.lead?.slug && week.find((p) => p.slug === home.lead.slug);
if (!lead) lead = week.find((p) => !isFeature(p) && !unsuitable(p));
// Devlens Specials published this week get their own section.
const isSpecial = (p) => (p.categories || []).includes('devlens-special') || /^Devlens Special/i.test(p.title);
const specials = week.filter((p) => isSpecial(p) && p !== lead);
const feature = week.find((p) => isFeature(p) && !isSpecial(p) && p !== lead);
const top = week.filter((p) => p !== lead && p !== feature && !isSpecial(p) && !isFeature(p) && !unsuitable(p)).slice(0, 6);

const jobsData = read('src/data/jobs.json');
const jobs = (jobsData.jobs || []).filter((j) => j.deadline && j.deadline >= todayISO);
const closing = jobs.filter((j) => j.deadline > todayISO && j.deadline <= weekAhead).sort((a, b) => a.deadline.localeCompare(b.deadline));
const funding = (home.funding || []).filter((f) => !f.deadline || f.deadline >= todayISO).slice(0, 4);

if (!lead) {
  summary('No stories were published on devlensbd.org in the last 7 days. The Brief was not sent.');
  process.exit(1);
}

// ---- email html ----
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const A = 'color:#0b7a5a';
const P = 'margin:0 0 14px';
const H2 = 'font-size:16px;margin:24px 0 10px;color:#0e1116;border-bottom:2px solid #10ad6d;padding-bottom:4px';
let n = 0;
const story = (p) => `<p style="${P}"><strong>${++n}. <a href="${postUrl(p)}" style="${A}">${esc(p.title)}</a></strong><br>${esc(p.excerpt || '')}</p>`;
const plural = (k, one, many) => `${k} ${k === 1 ? one : many}`;

let html = `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head><body bgcolor="#f4f4ef" style="margin:0;background:#f4f4ef"><div style="max-width:620px;margin:0 auto;background:#ffffff;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.55;color:#222">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse">
<tr><td bgcolor="#10ad6d" style="background:#10ad6d;background-color:#10ad6d;height:6px;line-height:6px;font-size:0">&nbsp;</td></tr>
<tr><td style="padding:20px 24px 16px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td valign="middle"><a href="${SITE}/" style="text-decoration:none"><img src="${SITE}/media/2026/12/devlens-logo.png" width="180" height="39" alt="Devlens Bangladesh" style="display:block;border:0;width:180px;height:39px"></a></td>
<td valign="middle" align="right" style="font-size:12px;line-height:1.4;color:#6b6f76">${weekday}<br>${longDate(todayISO)} ${todayISO.slice(0, 4)}</td>
</tr></table></td></tr>
<tr><td bgcolor="#0e1116" style="background:#0e1116;background-color:#0e1116;padding:22px 24px 20px">
<p style="margin:0 0 6px;font-size:11px;letter-spacing:2px;font-weight:bold;color:#10ad6d">WEEKLY BRIEF</p>
<p style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:28px;line-height:1.2;font-weight:bold;color:#ffffff">The Devlens Brief</p>
<p style="margin:8px 0 0;font-size:14px;color:#c9ccd1">Development intelligence for Bangladesh</p>
</td></tr>
<tr><td bgcolor="#10ad6d" style="background:#10ad6d;background-color:#10ad6d;height:3px;line-height:3px;font-size:0">&nbsp;</td></tr>
</table>
<div style="padding:24px 24px 8px">
<p style="${P}">Good morning,</p>
<p style="${P}">This week in Bangladesh's development sector: ${plural(week.length, 'new story', 'new stories')} on Devlens, ${plural(closing.length, 'job', 'jobs')} closing in the next seven days and ${plural(funding.length, 'funding call', 'funding calls')} open now.</p>
<h2 style="${H2}">LEAD STORY</h2>
${story(lead)}`;
// Paid sponsor message (always labelled). Runs only between `from` and `until` in src/data/brief-sponsor.json.
const sponsor = read('src/data/brief-sponsor.json');
if (sponsor.name && sponsor.text && /^https:\/\//.test(sponsor.url || '') && sponsor.from <= todayISO && sponsor.until >= todayISO) {
  html += `\n<div style="margin:22px 0;padding:14px 16px;border:1px solid #d9d9d2;background:#f4f4ef"><p style="margin:0 0 6px;font-size:11px;letter-spacing:1px;font-weight:bold;color:#6b6f76">SPONSORED</p><p style="margin:0"><strong>${esc(sponsor.name)}</strong><br>${esc(sponsor.text)} <a href="${esc(sponsor.url)}" rel="sponsored" style="${A}">Read more</a></p></div>`;
}
if (specials.length) html += `\n<h2 style="${H2}">DEVLENS SPECIAL</h2>\n${specials.map(story).join('\n')}`;
if (top.length) html += `\n<h2 style="${H2}">THIS WEEK'S TOP STORIES</h2>\n${top.map(story).join('\n')}`;
if (feature) html += `\n<h2 style="${H2}">DEVLENS ANALYSIS</h2>\n${story(feature)}`;
if (closing.length) {
  const list = closing.slice(0, 6).map((j) => `- ${esc(j.title)}, ${esc(j.org)}, ${esc(j.location || j.city || '')}. Closes ${longDate(j.deadline)}.`).join('<br>');
  html += `\n<h2 style="${H2}">JOBS CLOSING SOON</h2>\n<p style="${P}">${plural(closing.length, 'role closes', 'roles close')} by ${longDate(weekAhead)}. A few of them:<br>${list}</p>`;
}
html += `\n<p style="${P}">See all ${jobs.length} open jobs: <a href="${SITE}/jobs/" style="${A}">devlensbd.org/jobs</a></p>`;
if (funding.length) {
  const list = funding.map((f) => `- <a href="${esc(f.url)}" style="${A}">${esc(f.title)}</a>, ${esc(f.funder)}.${f.deadline ? ` Closes ${longDate(f.deadline)}.` : ' Rolling.'}`).join('<br>');
  html += `\n<h2 style="${H2}">FUNDING OPEN NOW</h2>\n<p style="${P}">${list}</p>`;
}
html += `\n<p style="${P}">See all open calls: <a href="${SITE}/funding/" style="${A}">devlensbd.org/funding</a></p>
<p style="${P}">Have news, research or a vacancy to share? Send it to us: <a href="${SITE}/submit/" style="${A}">devlensbd.org/submit</a></p>
<p style="${P}">Devlens Bangladesh<br><a href="${SITE}/" style="${A}">devlensbd.org</a> · <a href="${SITE}/how-to-use/" style="${A}">How to use Devlens</a></p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:22px 0 4px"><tr>
<td style="font-size:13px;color:#3b4450;padding-right:12px">Follow Devlens</td>
${SOCIAL.map(([n, u, f]) => `<td style="padding-right:10px"><a href="${u}" style="text-decoration:none"><img src="${SITE}/media/brand/email/${f}.png" width="32" height="32" alt="Devlens on ${n}" style="display:block;border:0;width:32px;height:32px"></a></td>`).join('')}
</tr></table>
<p style="font-size:12px;color:#777;margin-top:30px">You are receiving this because you subscribed to the Devlens Brief. <a href="{$unsubscribe}" style="color:#777">Unsubscribe</a></p>
</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="#10ad6d" style="background:#10ad6d;background-color:#10ad6d;height:4px;line-height:4px;font-size:0">&nbsp;</td></tr></table>
</div></body></html>`;

const name = `Devlens Brief ${shortDate(todayISO)}`;
let subject = `${name}: ${lead.title}`;
if (subject.length > 140) subject = subject.slice(0, 137) + '...';

writeFileSync('brief.html', html);
summary(`**${subject}**`);
summary(`Lead: ${lead.title} | top stories: ${top.length} | specials: ${specials.length} | analysis: ${feature ? 'yes' : 'no'} | jobs closing: ${closing.length} | funding: ${funding.length}`);
// ---- MailerLite ----
const token = process.env.MAILERLITE_API_TOKEN;
if (!token) {
  summary(DRY ? 'Dry run: nothing sent. MAILERLITE_API_TOKEN is not set, so the MailerLite connection was not checked.'
              : 'MAILERLITE_API_TOKEN is not set in the repository secrets. The Brief was not sent.');
  process.exit(DRY ? 0 : 1);
}
async function ml(method, path, body) {
  const r = await fetch(API + path, {
    method,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', Accept: 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await r.text();
  if (!r.ok) throw new Error(`MailerLite ${method} ${path} failed (${r.status}): ${text.slice(0, 600)}`);
  return text ? JSON.parse(text) : {};
}

const groups = await ml('GET', `/groups?filter[name]=${encodeURIComponent(GROUP_NAME)}&limit=10`);
const group = (groups.data || []).find((g) => g.name === GROUP_NAME);
if (!group) throw new Error(`MailerLite group "${GROUP_NAME}" not found.`);

// Dry run stops here: the token and group are checked (read-only), nothing is created or sent.
if (DRY) {
  summary(`Dry run: nothing sent. MailerLite token works; "${GROUP_NAME}" group has ${group.active_count ?? '?'} active subscribers. See brief.html.`);
  process.exit(0);
}

// Never send twice in a week: stop if a Brief went out or is queued in the last 6 days.
if (!FORCE) {
  for (const status of ['sent', 'ready']) {
    const res = await ml('GET', `/campaigns?filter[status]=${status}&limit=25`);
    const recent = (res.data || []).find((c) => /^Devlens Brief/i.test(c.name) &&
      Date.parse(c.finished_at || c.scheduled_for || c.queued_at || c.created_at) > Date.now() - 6 * DAY);
    if (recent) { summary(`"${recent.name}" was already ${status === 'sent' ? 'sent' : 'queued'} this week. Not sending again.`); process.exit(0); }
  }
}

const created = await ml('POST', '/campaigns', {
  name,
  type: 'regular',
  emails: [{ subject, from_name: FROM_NAME, from: FROM, reply_to: REPLY_TO, content: html }],
  groups: [group.id],
});
const id = created.data.id;
await ml('POST', `/campaigns/${id}/schedule`, { delivery: 'instant' });
summary(`Sent "${name}" to the "${GROUP_NAME}" group (${group.active_count ?? '?'} active subscribers). Campaign id ${id}.`);
