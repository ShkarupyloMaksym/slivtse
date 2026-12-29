// Пише власнику коротке повідомлення від бота, наприклад «нову версію викладено». Захищає ACCESS_CODE.
// Власник – той, хто вмикав нагадування з кодом доступу; доки такого запису немає – єдина людина з нагадуванням.
import { getStore } from '@netlify/blobs';
import { allowed, preflight, reply, tell } from '../lib/common.mjs';

export default async req => {
  const pre = preflight(req);
  if (pre) return pre;
  if (!Netlify.env.get('BOT_TOKEN') || !Netlify.env.get('ACCESS_CODE')) return reply(503, { error: 'setup' });
  const body = await req.json().catch(() => null), text = String(body?.text ?? '').trim().slice(0, 900);
  if (!allowed(body?.code)) return reply(401, { error: 'code' });
  if (!text) return reply(400, { error: 'text' });
  const store = getStore('reminders'), ids = async prefix => (await store.list({ prefix })).blobs.map(b => b.key.slice(prefix.length));
  let to = await ids('own-');
  if (!to.length) { to = await ids('on-'); if (to.length !== 1) return reply(404, { error: to.length ? 'many' : 'nobody' }); }
  const got = await Promise.all(to.map(id => tell(id, text)));
  return got.every(s => s === 200) ? reply(200, { sent: got.length }) : reply(502, { error: 'telegram', status: got });
};

export const config = {
  path: '/api/notify',
  method: ['POST', 'OPTIONS'],
  rateLimit: { action: 'rate_limit', aggregateBy: 'ip', windowSize: 60, windowLimit: 5 },
};
