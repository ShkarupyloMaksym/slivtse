// Докладає пакунки голосу на Netlify (функція voice.mjs). Уже наявні пропускає.
// Запуск: ACCESS_CODE=… node scripts/voice/upload.mjs <тека з пакунками> [адреса сайту]
import { readdirSync, readFileSync } from 'node:fs';
const [, , dir, site = 'https://slivtse.netlify.app'] = process.argv, left = readdirSync(dir), total = left.length;
let added = 0, had = 0; const bad = [];
const lane = async () => {
  while (left.length) {
    const name = left.shift(), url = `${site}/v/${name}`;
    for (let go = 1; ; go++) {
      const res = await fetch(url, { method: 'PUT', headers: { 'x-code': process.env.ACCESS_CODE, 'content-type': 'application/octet-stream' }, body: readFileSync(`${dir}/${name}`), signal: AbortSignal.timeout(60000) }).catch(e => ({ status: e.name }));
      if (res.ok) { (await res.json()).added ? added++ : had++; break; }
      if (res.status === 401 || go === 4) { bad.push(`${name}: ${res.status}`); break; }
      await new Promise(r => setTimeout(r, 1000 * 2 ** go));
    }
    if ((added + had) % 100 === 0) console.log(`${added + had} з ${total}`);
  }
};
await Promise.all(Array.from({ length: 6 }, lane));
console.log(`додано ${added}, уже були ${had}, не вдалося ${bad.length}`); if (bad.length) { console.error(bad.slice(0, 20).join('\n')); process.exit(1); }
