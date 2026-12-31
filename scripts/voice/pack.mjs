// Складає готові mp3 у пакунки й пише voice/index.json з їхніми відбитками (його читає scripts/build.mjs).
// Запуск: node scripts/voice/pack.mjs <list.json> <тека з mp3> <куди класти пакунки>. Файл mp3 зветься за sha1 від «текст|голос».
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
const [, , listFile, clips, dir] = process.argv, list = JSON.parse(readFileSync(listFile, 'utf8'));
export const speaker = v => v === 'S' ? 5 : v === 'M' ? 1 : v.startsWith('👦') ? 3 : ['👩', '👵', '👮‍♀️', '📞 Mama', '🐈 Mama', '📢', '🎤'].some(x => v.startsWith(x)) ? 2 : 6;
const mark = s => { let h = 2166136261; for (const b of Buffer.from(s)) h = Math.imul(h ^ b, 16777619); return (h >>> 0).toString(36); };
const file = (text, v) => `${clips}/${createHash('sha1').update(`${text}|${v}`).digest('hex').slice(0, 16)}.mp3`;
mkdirSync(dir, { recursive: true });
const index = {}, made = new Set(); let missing = 0, size = 0;
for (const [who, voice] of [['f', 1], ['m', 5], ['s', 0]]) {
  const packs = new Map();
  for (const o of list) if ((o.voice === 'x') === (who !== 's')) (packs.get(o.pack) || packs.set(o.pack, []).get(o.pack)).push([o.text, file(o.text, voice || speaker(o.voice))]);
  for (const [name, items] of packs) {
    const toc = {}, body = []; let at = 0;
    for (const [text, f] of items) {
      if (toc[mark(text)]) continue;
      if (!existsSync(f)) { missing++; continue; }
      const b = readFileSync(f); toc[mark(text)] = [at, b.length]; at += b.length; body.push(b);
    }
    if (!body.length) continue;
    const head = Buffer.from(JSON.stringify(toc)), n = Buffer.alloc(4); n.writeUInt32BE(head.length);
    const pack = Buffer.concat([n, head, ...body]), hash = BigInt('0x' + createHash('sha256').update(pack).digest('hex')).toString(36).slice(0, 6), out = `${who}-${name}.${hash}`;
    writeFileSync(`${dir}/${out}`, pack); made.add(out); size += pack.length;
    ((index[who] ??= {})[name[0]] ??= [])[+name.slice(1)] = hash;
  }
}
for (const f of readdirSync(dir)) if (!made.has(f)) unlinkSync(`${dir}/${f}`);
for (const l of Object.values(index)) for (const k in l) l[k] = Array.from(l[k], h => h || '------').join('');
writeFileSync(new URL('../../voice/index.json', import.meta.url), JSON.stringify(index) + '\n');
console.log(`пакунків: ${made.size}, ${(size / 1e6).toFixed(1)} МБ, бракує записів: ${missing}`);
