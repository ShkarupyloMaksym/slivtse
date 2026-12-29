// Щогодини перевіряє, кому саме час нагадати, і пише тим, хто сьогодні ще не вчився.
import { getStore } from '@netlify/blobs';
import { tell } from '../lib/common.mjs';
import { localDay, readPlan } from './remind.mjs';

const TEXTS = [
  'Кіт уже на підвіконні. Повторимо кілька слів?',
  'Один раунд займає кілька хвилин. Почнемо?',
  'Слово дня: die Gewohnheit – звичка. Саме час її підтримати.',
  'Твій сад чекає на полив. Кілька карток, і слова ростимуть далі.',
  'Слово дня: der Fortschritt – прогрес. Зробімо ще крок.',
  'Чай, книжка й кілька німецьких слів – гарний план на сьогодні.',
  'Слово дня: die Geduld – терпіння. Потроху, але щодня.',
];

export default async () => {
  if (!Netlify.env.get('BOT_TOKEN')) return;
  const now = new Date(), store = getStore('reminders'), text = TEXTS[Math.floor(now / 864e5) % TEXTS.length];
  const { blobs } = await store.list({ prefix: 'on-' });
  await Promise.all(blobs.map(async ({ key }) => {
    const id = key.slice(3), p = readPlan(await store.get(key));
    if (!p || Number(now.toLocaleString('en-GB', { timeZone: p.tz, hour: '2-digit', hour12: false })) % 24 !== p.hour) return;
    if (await store.get(`done-${id}`) === localDay(p.tz, now)) return;
    const status = await tell(id, text, p.url);
    if (status === 403) await store.delete(key);   // бота заблоковано
    else if (status !== 200) console.error('nudge failed', status);
  }));
};

export const config = { schedule: '0 * * * *' };
