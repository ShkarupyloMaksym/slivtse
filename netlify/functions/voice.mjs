// Записаний голос: пакунки mp3, які складає scripts/voice/pack.mjs. Лежать у Netlify Blobs, а не в самій сторінці: їх понад сто мегабайтів.
// GET /v/f-w12.ab3x9k віддає пакунок. Його назва містить відбиток вмісту, тож він ніколи не змінюється й може лежати в пам’яті пристрою вічно.
// PUT туди ж, із кодом доступу в заголовку x-code, додає новий; уже наявний не перезаписується.
import { createHash } from 'node:crypto';
import { getStore } from '@netlify/blobs';
import { allowed, HEAD, reply } from '../lib/common.mjs';

const NAME = /^[fms]-[wsic]\d{1,3}\.([0-9a-z]{6})$/, MAX = 5e6;
const mark = b => BigInt('0x' + createHash('sha256').update(b).digest('hex')).toString(36).slice(0, 6);

export default async req => {
  const name = new URL(req.url).pathname.slice(3), hash = name.match(NAME)?.[1], store = getStore('voice');
  if (!hash) return reply(404, { error: 'name' });
  if (req.method === 'PUT') {
    if (!allowed(req.headers.get('x-code'))) return reply(401, { error: 'code' });
    const body = Buffer.from(await req.arrayBuffer());
    if (!body.length || body.length > MAX || mark(body) !== hash) return reply(400, { error: 'body' });
    const { modified } = await store.set(name, new Blob([body]), { onlyIfNew: true });
    return reply(200, { added: modified ? 1 : 0 });
  }
  const pack = await store.get(name, { type: 'stream' });
  if (!pack) return new Response(null, { status: 404, headers: HEAD });
  return new Response(pack, { headers: {
    'content-type': 'application/octet-stream', 'access-control-allow-origin': '*', 'x-content-type-options': 'nosniff',
    'cache-control': 'public, max-age=31536000, immutable', 'netlify-cdn-cache-control': 'public, durable, max-age=31536000, immutable',
  } });
};

export const config = { path: '/v/*', method: ['GET', 'PUT'] };
