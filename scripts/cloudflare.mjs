// Викладає public/ на Cloudflare Pages одним файлом _worker.js, у якому лежать усі файли сторінки.
// Запуск: CLOUDFLARE_ACCOUNT_ID=… CLOUDFLARE_API_TOKEN=… node scripts/cloudflare.mjs (потрібен дозвіл Pages: Edit)
import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';

const dir = new URL('../public/', import.meta.url);
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', svg: 'image/svg+xml', png: 'image/png', webmanifest: 'application/manifest+json' };
const files = {};
for (const name of await readdir(dir)) {
  const type = TYPES[name.split('.').at(-1)], body = await readFile(new URL(name, dir));
  if (!type) throw Error('Невідомий тип файлу: ' + name);
  const text = !type.startsWith('image/png');
  files['/' + name] = { type, text, etag: `"${createHash('sha256').update(body).digest('hex').slice(0, 20)}"`, body: body.toString(text ? 'utf8' : 'base64') };
}
const worker = `const files = ${JSON.stringify(files)};
export default {
  fetch(req) {
    const { pathname } = new URL(req.url), f = Object.hasOwn(files, pathname) ? files[pathname] : pathname === '/' && files['/index.html'];
    if (!f) return new Response('Not found', { status: 404 });
    if (req.method !== 'GET' && req.method !== 'HEAD') return new Response(null, { status: 405 });
    const headers = { 'content-type': f.type, 'cache-control': 'no-cache', etag: f.etag, 'x-content-type-options': 'nosniff', 'referrer-policy': 'strict-origin-when-cross-origin' };
    if ((req.headers.get('if-none-match') || '').includes(f.etag)) return new Response(null, { status: 304, headers });
    return new Response(req.method === 'HEAD' ? null : f.text ? f.body : Uint8Array.from(atob(f.body), c => c.charCodeAt(0)), { headers });
  }
};
`;
if (process.argv.includes('--print')) { console.log(worker); process.exit(); }   // подивитися, що буде викладено
const { CLOUDFLARE_ACCOUNT_ID: account, CLOUDFLARE_API_TOKEN: token } = process.env;
const form = new FormData();
form.append('manifest', '{}');
form.append('branch', 'main');
form.append('_worker.js', new Blob([worker], { type: 'application/javascript+module' }), '_worker.js');
const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${account}/pages/projects/slivtse/deployments`, { method: 'POST', headers: { authorization: `Bearer ${token}` }, body: form });
const { success, errors, result } = await res.json();
if (!success) { console.error(res.status, errors); process.exit(1); }
console.log(result.url, result.latest_stage?.name, result.latest_stage?.status);
