// Question of the week: records one anonymous vote. Stores only the poll id, the option and the date.
// No names, emails, IP addresses or cookies. Storage: D1 database bound as POLL_DB (table `votes`).
import poll from '../../src/data/poll.json';
const reply = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const dhakaDay = () => new Date(Date.now() + 6 * 3600000).toISOString().slice(0, 10);

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('origin');
  if (origin && new URL(origin).host !== new URL(request.url).host) return reply(403, { ok: false });
  let body;
  try { body = await request.json(); } catch { return reply(400, { ok: false }); }
  const option = body && body.option;
  if (!body || body.poll !== poll.id || !Number.isInteger(option) || option < 0 || option >= poll.options.length) return reply(400, { ok: false });
  if (dhakaDay() > poll.until) return reply(410, { ok: false, closed: true });
  if (!env.POLL_DB) return reply(503, { ok: false });
  try {
    await env.POLL_DB.prepare('INSERT INTO votes (poll, option, day) VALUES (?, ?, ?)').bind(poll.id, option, dhakaDay()).run();
  } catch { return reply(500, { ok: false }); }
  return reply(200, { ok: true });
}
