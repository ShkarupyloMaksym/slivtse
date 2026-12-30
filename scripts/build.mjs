// Складає src/ в одну сторінку public/index.html: node scripts/build.mjs
import { readFile, writeFile } from 'node:fs/promises';
const read = f => readFile(new URL('../src/' + f, import.meta.url), 'utf8');
const [page, style, ...js] = await Promise.all(['index.html', 'style.css', 'words.js', 'packs.js', 'core.js', 'learn.js', 'art.js', 'fest.js', 'pics.js', 'views.js', 'level.js', 'conj.js', 'dialogs.js', 'telegram.js', 'main.js'].map(read));
const out = page.replace('/*style*/', () => style.trim()).replace('/*script*/', () => js.map(s => s.trim()).join('\n\n'));
await writeFile(new URL('../public/index.html', import.meta.url), out);
console.log(`public/index.html: ${(Buffer.byteLength(out) / 1024).toFixed(0)} КБ`);
