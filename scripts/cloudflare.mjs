// Викладає public/index.html на Cloudflare Pages одним файлом _worker.js, який віддає сторінку.
// Запуск: CLOUDFLARE_ACCOUNT_ID=… CLOUDFLARE_API_TOKEN=… node scripts/cloudflare.mjs (потрібен дозвіл Pages: Edit)
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../public/index.html', import.meta.url), 'utf8');
const etag = `"${createHash('sha256').update(html).digest('hex').slice(0, 20)}"`;
const worker = `const html = ${JSON.stringify(html)}, etag = ${JSON.stringify(etag)};
const headers = { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache', etag, 'x-content-type-options': 'nosniff', 'referrer-policy': 'strict-origin-when-cross-origin' };
export default {
  fetch(req) {
    const { pathname } = new URL(req.url);
    if (pathname !== '/' && pathname !== '/index.html') return new Response('Not found', { status: 404 });
    if (req.method !== 'GET' && req.method !== 'HEAD') return new Response(null, { status: 405 });
    if ((req.headers.get('if-none-match') || '').includes(etag)) return new Response(null, { status: 304, headers });
    return new Response(req.method === 'HEAD' ? null : html, { headers });
  }
};
`;
const { CLOUDFLARE_ACCOUNT_ID: account, CLOUDFLARE_API_TOKEN: token } = process.env;
const form = new FormData();
form.append('manifest', '{}');
form.append('branch', 'main');
form.append('_worker.js', new Blob([worker], { type: 'application/javascript+module' }), '_worker.js');
const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${account}/pages/projects/slivtse/deployments`, { method: 'POST', headers: { authorization: `Bearer ${token}` }, body: form });
const { success, errors, result } = await res.json();
if (!success) { console.error(res.status, errors); process.exit(1); }
console.log(result.url, result.latest_stage?.name, result.latest_stage?.status);
