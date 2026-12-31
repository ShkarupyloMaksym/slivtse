// Усе, що застосунок озвучує, з розподілом на пакунки: слова й приклади (по 8 карток), діалоги, фрази дня (по 10), речення зі сполучниками (по 12).
// Запуск: node scripts/voice/list.mjs <куди записати list.json>. voice: x – обраний людиною голос, інакше – хто говорить у діалозі.
import { readFileSync, writeFileSync } from 'node:fs';
const rd = f => readFileSync(new URL('../../src/' + f, import.meta.url), 'utf8');
const { START, META, RARE } = new Function(rd('words.js') + '\n' + rd('packs.js') + '\nreturn { START, META, RARE };')();
const out = [], add = (pack, text, voice = 'x') => { if (text) out.push({ pack, text, voice }); };
const block = (s, name) => { const a = s.indexOf(name + ' = `\n') + name.length + 5; return s.slice(a, s.indexOf('\n`.trim', a)); };
const full = (art, de) => (art ? art + ' ' : '') + de;
START.forEach(([art, de, , ex], i) => {
  const p = 'w' + (i >> 3), rare = RARE[i];
  if (META[i].t !== 'a0abc') add(p, full(art, de));   // у літер звучить слово-приклад
  add(p, ex);
  if (rare) { add(p, full(rare[0], rare[1])); add(p, rare[3]); }
});
const clean = t => t.replace(/\[([^|\]]+)\|[^\]]+\]/g, '$1');
block(rd('scenes.js'), 'SCENES').split(/^# /m).filter(Boolean).forEach((s, k) => s.trim().split('\n').slice(1, -1).forEach(l => { const [, who, text] = l.match(/^(.+?): (.*)$/); add('s' + k, clean(text), who); }));
block(rd('idioms.js'), 'IDIOMS').split('\n').forEach((l, i) => { const p = l.split('|'); add('i' + Math.floor(i / 10), p[0]); add('i' + Math.floor(i / 10), p[3]); });
const cj = rd('conj.js'), low1 = new Function(cj.match(/const low1 = .*/)[0] + '; return low1;')();
block(cj, 'CONJ').split('\n').forEach((l, i) => { const [, de, word] = l.split('|'), p = word.split(' … '); let k = 0; add('c' + Math.floor(i / 12), de.replace(/___/g, () => low1(p[k] ?? '', k++ ? '' : de))); });
add('w0', 'Guten Tag! Schön, dass du da bist.');
writeFileSync(process.argv[2], JSON.stringify(out));
console.log(`записів: ${out.length}, пакунків: ${new Set(out.map(o => o.pack)).size}`);
