// Спільне для функцій: відповіді, код доступу й повідомлення від бота.
import { createHash, timingSafeEqual } from 'node:crypto';

// застосунок може відкриватися й з іншої адреси; cookie тут немає, захищають код доступу або підпис Telegram
export const HEAD = { 'cache-control': 'no-store', 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type' };
export const reply = (status, body) => Response.json(body, { status, headers: HEAD });
export const preflight = req => req.method === 'OPTIONS' && new Response(null, { status: 204, headers: HEAD });

const hash = s => createHash('sha256').update(String(s)).digest();
export function allowed(code) {
  const want = Netlify.env.get('ACCESS_CODE');
  return !!want && timingSafeEqual(hash(code ?? ''), hash(want));
}

export const APP = 'https://slivtse.pages.dev/';
// текст помилки міг би містити адресу з токеном, тож назовні віддаємо лише код відповіді (0 – мережа)
export const tell = (id, text, url = APP) => fetch(`https://api.telegram.org/bot${Netlify.env.get('BOT_TOKEN')}/sendMessage`, {
  method: 'POST', headers: { 'content-type': 'application/json' }, signal: AbortSignal.timeout(10_000),
  body: JSON.stringify({ chat_id: Number(id), text, reply_markup: { inline_keyboard: [[{ text: 'Вчити слова', web_app: { url } }]] } }),
}).then(r => r.status, () => 0);
