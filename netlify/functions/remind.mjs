// Вмикає й вимикає щоденне нагадування та запам’ятовує, що сьогодні вже було навчання.
// Хто питає, видно з підпису Telegram (initData), тож кожен керує лише своїм нагадуванням.
import { createHmac, timingSafeEqual } from 'node:crypto';
import { getStore } from '@netlify/blobs';

const PEOPLE = 30; // більше нагадувань не вмикаємо: це особистий бот
// запити приходять і з іншої адреси застосунку; cookie тут немає, захищає підпис
const HEAD = { 'cache-control': 'no-store', 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type' };
const reply = (status, body) => Response.json(body, { status, headers: HEAD });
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
export const kyivDay = (d = new Date()) => d.toLocaleDateString('sv', { timeZone: 'Europe/Kiev' });
const appUrl = u => { try { const { origin, protocol, hostname } = new URL(u); return protocol === 'https:' && /\.(netlify\.app|pages\.dev|workers\.dev)$/.test(hostname) ? origin + '/' : null; } catch { return null; } };

export default async req => {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: HEAD });
  const token = Netlify.env.get('BOT_TOKEN');
  if (!token) return reply(503, { error: 'setup' });
  const body = await req.json().catch(() => null), id = whoIs(body?.initData, token);
  if (!id) return reply(401, { error: 'who' });
  const store = getStore('reminders');
  if (body.done === true) await store.set(`done-${id}`, kyivDay());
  if (body.on === true) {
    const { blobs } = await store.list({ prefix: 'on-' });
    if (blobs.length >= PEOPLE && !blobs.some(b => b.key === `on-${id}`)) return reply(429, { error: 'full' });
    await store.set(`on-${id}`, appUrl(body.url) ?? 'https://slivtse.netlify.app/');
  }
  if (body.on === false) await store.delete(`on-${id}`);
  return reply(200, { ok: true });
};

export const config = {
  path: '/api/remind',
  method: ['POST', 'OPTIONS'],
  rateLimit: { action: 'rate_limit', aggregateBy: 'ip', windowSize: 60, windowLimit: 20 },
};
