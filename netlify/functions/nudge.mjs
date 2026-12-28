// Щовечора о 19:00 за Києвом пише тим, хто ввімкнув нагадування й сьогодні ще не вчився.
import { getStore } from '@netlify/blobs';
import { kyivDay } from './remind.mjs';

const TEXTS = [
  'Кіт уже на підвіконні. Повторимо кілька слів?',
  'Один раунд – це 10 слів і кілька хвилин. Почнемо?',
  'Слово дня: die Gewohnheit – звичка. Саме час її підтримати.',
  'Твій сад чекає на полив. Кілька карток, і слова ростимуть далі.',
  'Слово дня: der Fortschritt – прогрес. Зробімо ще крок.',
  'Чай, книжка й 10 німецьких слів – гарний план на вечір.',
  'Слово дня: die Geduld – терпіння. Потроху, але щодня.',
];

export default async () => {
  // розклад у UTC, тож функція стартує двічі, а працює лише тоді, коли в Києві 19-та (літній і зимовий час)
  const now = new Date(), hour = now.toLocaleString('en-GB', { timeZone: 'Europe/Kiev', hour: '2-digit', hour12: false });
  const token = Netlify.env.get('BOT_TOKEN');
  if (Number(hour) !== 19 || !token) return;
  const store = getStore('reminders'), today = kyivDay(now), text = TEXTS[Math.floor(now / 864e5) % TEXTS.length];
  const { blobs } = await store.list({ prefix: 'on-' });
  await Promise.all(blobs.map(async ({ key }) => {
    const id = key.slice(3);
    if (await store.get(`done-${id}`) === today) return;
    const url = await store.get(key);
    if (!url) return;
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST', headers: { 'content-type': 'application/json' }, signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({ chat_id: Number(id), text, reply_markup: { inline_keyboard: [[{ text: 'Вчити слова', web_app: { url } }]] } }),
    }).catch(() => null);                      // текст помилки міг би містити адресу з токеном, тож у журнал його не пишемо
    if (res?.status === 403) await store.delete(key);   // бота заблоковано
    else if (!res?.ok) console.error('nudge failed', res?.status ?? 'network');
  }));
};

export const config = { schedule: '0 16,17 * * *' };
