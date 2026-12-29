// Пише власнику коротке повідомлення від бота, наприклад «нову версію викладено». Захищає ACCESS_CODE.
import { allowed, owner, preflight, reply, tell } from '../lib/common.mjs';

export default async req => {
  const pre = preflight(req);
  if (pre) return pre;
  if (!Netlify.env.get('BOT_TOKEN') || !Netlify.env.get('ACCESS_CODE')) return reply(503, { error: 'setup' });
  const body = await req.json().catch(() => null), text = String(body?.text ?? '').trim().slice(0, 900);
  if (!allowed(body?.code)) return reply(401, { error: 'code' });
  if (!text) return reply(400, { error: 'text' });
  const to = await owner();
  if (!to) return reply(404, { error: 'nobody' });
  const status = await tell(to, text);
  return status === 200 ? reply(200, { sent: 1 }) : reply(502, { error: 'telegram', status });
};

export const config = {
  path: '/api/notify',
  method: ['POST', 'OPTIONS'],
  rateLimit: { action: 'rate_limit', aggregateBy: 'ip', windowSize: 60, windowLimit: 5 },
};
