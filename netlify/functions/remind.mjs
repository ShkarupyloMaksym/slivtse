// Вмикає й вимикає щоденне нагадування та запам’ятовує, що сьогодні вже було навчання.
// Хто питає, видно з підпису Telegram (initData), тож кожен керує лише своїм нагадуванням.
import { createHmac, timingSafeEqual } from 'node:crypto';
import { getStore } from '@netlify/blobs';
import { allowed, APP, preflight, reply } from '../lib/common.mjs';

const PEOPLE = 30; // більше нагадувань не вмикаємо: це особистий бот
const hmac = (key, text) => createHmac('sha256', key).update(text).digest();

// https://core.telegram.org/bots/webapps#validating-data-received-via-the-mini-app
export function whoIs(initData, token, now = Date.now()) {
  const p = new URLSearchParams(String(initData ?? '')), hash = Buffer.from(p.get('hash') ?? '', 'hex');
  p.delete('hash');
  const text = [...p].map(([k, v]) => `${k}=${v}`).sort().join('\n'), want = hmac(hmac('WebAppData', token), text);
  if (hash.length !== want.length || !timingSafeEqual(hash, want)) return null;
  if (now / 1000 - Number(p.get('auth_date')) > 3 * 86400) return null;
  try { const { id } = JSON.parse(p.get('user')); return Number.isSafeInteger(id) ? id : null; } catch { return null; }
}

// Запис on-<id>: куди веде кнопка, о котрій і в якому часовому поясі нагадати. У старих записах була лише адреса.
const KYIV = 'Europe/Kiev';
const appUrl = u => { try { const { origin, protocol, hostname } = new URL(u); return protocol === 'https:' && /\.(netlify\.app|pages\.dev|workers\.dev)$/.test(hostname) ? origin + '/' : APP; } catch { return APP; } };
const zone = tz => { try { new Intl.DateTimeFormat('en', { timeZone: String(tz) }); return String(tz); } catch { return KYIV; } };
export const plan = ({ url, hour, tz } = {}) => ({ url: appUrl(url), hour: Number.isInteger(hour) && hour >= 0 && hour < 24 ? hour : 19, tz: zone(tz ?? KYIV) });
export const readPlan = raw => { if (!raw) return null; try { return plan(JSON.parse(raw)); } catch { return plan({ url: raw }); } };
export const localDay = (tz, d = new Date()) => d.toLocaleDateString('sv', { timeZone: tz });

export default async req => {
  const pre = preflight(req);
  if (pre) return pre;
  const token = Netlify.env.get('BOT_TOKEN');
  if (!token) return reply(503, { error: 'setup' });
  const body = await req.json().catch(() => null), id = whoIs(body?.initData, token);
  if (!id) return reply(401, { error: 'who' });
  const store = getStore('reminders'), key = `on-${id}`, next = plan(body);
  if (body.code && allowed(body.code)) await store.set(`own-${id}`, '1');   // власник: йому пише /api/notify
  if (body.done === true) {
    await store.set(`done-${id}`, localDay(next.tz));
    if (body.on === undefined && body.hour !== undefined && await store.get(key)) await store.set(key, JSON.stringify(next));   // людина могла змінити пояс
  }
  if (body.on === true) {
    const { blobs } = await store.list({ prefix: 'on-' });
    if (blobs.length >= PEOPLE && !blobs.some(b => b.key === key)) return reply(429, { error: 'full' });
    await store.set(key, JSON.stringify(next));
  }
  if (body.on === false) await store.delete(key);
  return reply(200, { ok: true });
};

export const config = {
  path: '/api/remind',
  method: ['POST', 'OPTIONS'],
  rateLimit: { action: 'rate_limit', aggregateBy: 'ip', windowSize: 60, windowLimit: 20 },
};
