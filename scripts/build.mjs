// Складає src/ у дві сторінки: public/index.html (з української) і public/en.html (з англійської). Запуск: node scripts/build.mjs
import { readFile, writeFile } from 'node:fs/promises';
import { aims, fix, links, runs, topics } from '../src/en/ui.mjs';
const read = f => readFile(new URL('../src/' + f, import.meta.url), 'utf8');
const NAMES = ['words.js', 'packs.js', 'core.js', 'voice.js', 'forms.js', 'path.js', 'learn.js', 'write.js', 'art.js', 'pics.js', 'views.js', 'level.js', 'conj.js', 'idioms.js', 'scenes.js', 'lesson.js', 'sift.js', 'letters.js', 'teacher.js', 'reader.js', 'dialogs.js', 'telegram.js', 'main.js'];
const [page, style, ...js] = await Promise.all(['index.html', 'style.css', ...NAMES].map(read));
const put = async (name, page, parts, css = style) => {
  const out = page.replace('/*style*/', () => css.trim()).replace('/*script*/', () => parts.map(s => s.trim()).join('\n\n'));
  await writeFile(new URL('../public/' + name, import.meta.url), out);
  console.log(`public/${name}: ${(Buffer.byteLength(out) / 1024).toFixed(0)} КБ`);
};
// записаний голос: відбитки пакунків складає scripts/voice/pack.mjs
const voice = `const VOICE = ${await readFile(new URL('../voice/index.json', import.meta.url), 'utf8').then(s => s.trim(), () => '{}')};`;
await put('index.html', page, [js[0], js[1], voice, ...js.slice(2)]);

/* ---------- англійська сторінка: той самий код, інші написи й переклади ---------- */
const lines = async f => (await read('en/' + f)).trim().split('\n');
const words = new Map((await lines('words.txt')).map(l => { const [de, en, ex] = l.split('|'); return [de, [en, ex]]; }));
const data = new Function(js[0] + '\n' + js[1] + '\nreturn { START, BASE, LEVELS, META, GROUPS, AIMS, HERE, PICK, TEST, RARE };')();
// номери слів ті самі, що й в українській версії; неперекладені слова лишаються порожніми й не показуються
data.START = data.START.map(([art, de, , ex, , emo], i) => { const t = data.META[i].l === 3 && words.get(de); return t ? [art, de, t[0], ex, t[1], ...(emo ? [emo] : [])] : [art, de, '', '', '']; });
data.RARE = Object.fromEntries(Object.entries(data.RARE).filter(([i]) => data.META[i].l === 3).map(([i, w]) => [i, w.slice(0, 2)]));
data.GROUPS = data.GROUPS.filter(g => topics[g[0]]).map(([t]) => [t, topics[t]]);
data.AIMS = data.AIMS.map(([k, , l]) => [k, aims[k], l]);
const gaps = data.START.filter((w, i) => data.META[i].l === 3 && !w[2]).map(w => w[1]);
if (gaps.length) { console.error('Немає англійського перекладу слів B1: ' + gaps.join(', ')); process.exit(1); }
const lit = v => v instanceof Set ? `new Set(${JSON.stringify([...v])})` : v[0] instanceof Set ? `[${v.map(lit)}]` : JSON.stringify(v);
// B1-речення йдуть першими, тож їхні номери теж збігаються
const say = await lines('conj.txt');
// список у зворотних лапках: міняємо лише його рядки
const redo = (file, name, f) => js[NAMES.indexOf(file)].replace(new RegExp('(const ' + name + ' = `\\n)([\\s\\S]*?)(\\n`\\.trim)'), (_, a, list, z) => a + f(list) + z);
const idioms = await lines('idioms.txt'), scenes = await lines('scenes.txt');
const idiomJs = redo('idioms.js', 'IDIOMS', list => list.split('\n').map((l, i) => {
  const [de, , , ex, , art] = l.split('|'), [lit, en, exEn] = (idioms[i] || '').split('|');
  if (!exEn) { console.error('Немає англійського перекладу фрази: ' + de); process.exit(1); }
  return [de, lit, en, ex, exEn, art].join('|');
}).join('\n'));
const sceneJs = redo('scenes.js', 'SCENES', list => list.split(/^# /m).filter(s => s.startsWith('B1 ')).map((s, i) => {
  const [title, words, ...ask] = (scenes[i] || '').split('|'), l = s.trim().split('\n'), g = (words || '').split(';');
  const text = l.slice(1, -1).join('\n').replace(/\[([^|\]]+)\|[^\]]+\]/g, (_, de) => `[${de}|${g.shift()}]`);
  if (ask.length !== 4 || g.length || text.includes('|undefined')) { console.error('Сцена B1 без англійського перекладу: ' + l[0]); process.exit(1); }
  return `# B1 | ${title} | ${l[0].split(' | ')[2]}\n${text}\n? ${ask.join(' | ')}`;
}).join('\n'));
const mails = await lines('letters.txt');
const letterJs = redo('letters.js', 'LETTERS', list => list.split('\n').filter(l => l.startsWith('B1|')).map((l, i) => {
  const [lv, n, , de, points] = l.split('|'), [name, en] = (mails[i] || '').split('|');
  if (!en) { console.error('Немає англійського перекладу листа: ' + de); process.exit(1); }
  return [lv, n, name, de, points, en].join('|');
}).join('\n'));
const conj = redo('conj.js', 'CONJ', list => list.split('\n').filter(l => l.startsWith('B1|')).map((l, i) => l.slice(0, l.lastIndexOf('|') + 1) + say[i]).join('\n'))
  .replace(/const END = [\s\S]*?\n};/, () => `const LINKS = ${JSON.stringify(links)};`);
// у словах між //<лише українською і //> англійській сторінці потреби немає
const bare = s => s.replace(/\/\/<лише українською[\s\S]*?\n\/\/>/g, '').replace(/<!--[\s\S]*?-->/g, '').replace(/\/\*[^*]*[А-яіїєґ][^*]*\*\//g, '').replace(/^\s*\/\/.*$/gm, '').replace(/\s+\/\/ [^\n]*[а-яіїєґ][^\n'"`]*$/gm, '');
const used = new Set(), missing = new Set();
const translate = s => {
  s = bare(s);
  for (const [a, b] of fix) if (s.includes(a)) { used.add(a); s = s.replaceAll(a, () => b); }
  return s.replace(/[А-Яа-яІіЇїЄєҐґ](?:[^<>`"'$\\{}\n]*[А-Яа-яІіЇїЄєҐґ])?/g, t => { if (!(t in runs)) missing.add(t); return runs[t]; }).replaceAll('«', '“').replaceAll('»', '”');
};
const code = NAMES.slice(2).map((n, i) => translate({ 'conj.js': conj, 'idioms.js': idiomJs, 'scenes.js': sceneJs, 'letters.js': letterJs }[n] || js[i + 2])).map(s => s.replace("const LANG = 'uk'", "const LANG = 'en'"));
const enPage = translate(page);
for (const [a, , maybe] of fix) if (!used.has(a) && !maybe) missing.add('fix: ' + a);
if (missing.size) { console.error('Немає англійського тексту:\n' + [...missing].join('\n')); process.exit(1); }
await put('en.html', enPage, [Object.entries(data).map(([k, v]) => `const ${k} = ${lit(v)};`).join('\n'), voice, ...code], bare(style));
const mani = JSON.parse(await readFile(new URL('../public/manifest.webmanifest', import.meta.url), 'utf8'));
await writeFile(new URL('../public/manifest-en.webmanifest', import.meta.url), JSON.stringify({ ...mani, name: 'Slivtse – German words', short_name: 'Slivtse', description: 'German words for every day', lang: 'en', start_url: './en.html' }, null, 2) + '\n');
