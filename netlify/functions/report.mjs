// «Помилка в слові»: людина показує на неточність, а бот пише про неї власнику.
// Коду доступу тут немає, тому є дві межі: кілька повідомлень на хвилину з однієї адреси й DAY_LIMIT на день для всіх разом.
import { owner, preflight, reply, takeSlot, tell } from '../lib/common.mjs';

const DAY_LIMIT = 30;
const KINDS = { uk: 'переклад', ex: 'приклад', art: 'артикль', other: 'інше' };
const line = (s, n) => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, n);

export default async req => {
  const pre = preflight(req);
  if (pre) return pre;
  if (!Netlify.env.get('BOT_TOKEN')) return reply(503, { error: 'setup' });
  const body = await req.json().catch(() => null), kind = Object.hasOwn(KINDS, body?.kind) && KINDS[body.kind];
  const de = line(body?.de, 90), note = line(body?.note, 200);
  // лише слова з набору: власні слова людина виправляє сама
  if (!kind || !de || !/^b\d{1,4}$/.test(body.id)) return reply(400, { error: 'report' });
  const to = await owner();
  if (!to) return reply(503, { error: 'nobody' });
  if (await takeSlot('report-uses', new Date().toISOString().slice(0, 10), DAY_LIMIT) < 0) return reply(429, { error: 'limit' });
  const status = await tell(to, `Помилка в слові: ${de} – ${line(body.uk, 130)} (${body.id})\nЩо не так: ${kind}${note ? `\n«${note}»` : ''}`);
  return status === 200 ? reply(200, { sent: 1 }) : reply(502, { error: 'telegram' });
};

export const config = {
  path: '/api/report',
  method: ['POST', 'OPTIONS'],
  rateLimit: { action: 'rate_limit', aggregateBy: 'ip', windowSize: 60, windowLimit: 5 },
};
