// Спільне для всього, що робить Claude: код доступу, тижневий запас і сам запит.
// Ключ підставляє Netlify AI Gateway, код доступу лежить у змінній ACCESS_CODE.
import Anthropic from '@anthropic-ai/sdk';
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod';
import { getStore } from '@netlify/blobs';
import { allowed, preflight, reply } from './common.mjs';

const MODEL = 'claude-opus-5-6', IN = 4, OUT = 20;   // ціна за мільйон токенів, у доларах
const CREDITS = 180;                             // стільки кредитів Netlify бере за долар
// Кредитів 300 на місяць, а без них зупиняється весь сайт. 40 на тиждень – це щонайбільше 200, хоч би з якого дня рахували місяць; решта лишається на викладання (15 за раз) і голос
const WEEK = 40;

const cost = u => Math.max(.1, Math.round((u.input_tokens * IN + u.output_tokens * OUT) * CREDITS / 1e5) / 10);
const monday = () => { const d = new Date(); d.setUTCDate(d.getUTCDate() - (d.getUTCDay() + 6) % 7); return d.toISOString().slice(0, 10); };
// Кожен запит – один запис, а його ціна стоїть у назві: щоб порахувати витрачене, досить списку.
// Спершу записуємо приблизну ціну, а після відповіді – справжню; якщо функція обірветься, лишиться приблизна.
async function reserve(guess) {
  const store = getStore({ name: 'claude-spent', consistency: 'strong' }), week = monday();
  const { blobs } = await store.list({ prefix: week + '/' }), used = blobs.reduce((s, b) => s + (+b.key.split('~')[1] || 0), 0);
  if (used + guess > WEEK) return null;
  const id = `${week}/${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
  await store.set(`${id}~${guess}`, 'x');
  return async real => {
    if (real !== guess) { await store.set(`${id}~${real}`, 'x'); await store.delete(`${id}~${guess}`); }
    return Math.max(0, Math.round((1 - (used + real) / WEEK) * 100));   // скільки відсотків запасу лишилося
  };
}

export const cut = (s, n) => String(s ?? '').trim().replace(/\s+/g, ' ').replace(/—/g, '–').slice(0, n);
// речення, яке застосунок може розкласти на слова: 3–9 слів, одне речення
export const short = s => /^\S+( \S+){2,8}[.!?]$/.test(s) && !/[.?!…:;–„“"]/.test(s.slice(0, -1));

// make(body) повертає завдання { name, system, user, schema, guess, max, effort, done } або назву помилки;
// done(data) – що віддати застосункові, { error } – якщо відповісти нічого
export async function claude(req, make) {
  const pre = preflight(req);
  if (pre) return pre;
  if (!Netlify.env.get('ACCESS_CODE')) return reply(503, { error: 'setup' });
  const body = await req.json().catch(() => null);
  if (!allowed(body?.code)) return reply(401, { error: 'code' });
  const job = make(body);
  if (typeof job === 'string') return reply(400, { error: job });
  const settle = await reserve(job.guess);
  if (!settle) return reply(429, { error: 'limit' });
  try {
    const res = await new Anthropic().messages.parse({
      model: MODEL,
      max_tokens: job.max,
      output_config: { effort: job.effort, format: zodOutputFormat(job.schema) },
      system: job.system,
      messages: [{ role: 'user', content: job.user }],
    }, { timeout: 50_000, maxRetries: 0 });
    const real = cost(res.usage), left = await settle(real);
    console.log('usage', job.name, res.stop_reason, res.usage.input_tokens, res.usage.output_tokens, real);
    const out = res.stop_reason === 'end_turn' && res.parsed_output && job.done(res.parsed_output);
    if (!out) return reply(502, { error: 'claude' });
    return reply(out.error ? 422 : 200, { ...out, left });
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) return reply(503, { error: 'busy' });
    console.error(job.name, e instanceof Anthropic.APIError ? `Claude ${e.status} ${e.message}` : e);
    return reply(502, { error: 'claude' });
  }
}
