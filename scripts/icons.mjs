// Малює іконки з LOGO (src/art.js): node scripts/icons.mjs (потрібен Playwright)
import { createRequire } from 'node:module';
import { readFile, writeFile } from 'node:fs/promises';
const { chromium } = createRequire(import.meta.url)('playwright');
const src = f => readFile(new URL('../src/' + f, import.meta.url), 'utf8'), to = f => new URL('../public/' + f, import.meta.url);
const logo = new Function(`${await src('art.js')}; return LOGO`)();
// як файл: обличчя кота «радіє», решта облич схована
const svg = logo.replace('<svg class="logo"', '<svg xmlns="http://www.w3.org/2000/svg" class="logo"').replace('<defs>', '<style>.m{opacity:0}.m.yes{opacity:1}</style><defs>').replace(' aria-hidden="true"', '');
await writeFile(to('icon.svg'), svg);
const browser = await chromium.launch(), page = await browser.newPage();
// PNG без заокруглення: iOS, Android і Telegram самі обрізають кути
const full = svg.replace('rx="16"', 'rx="0"');
for (const size of [180, 512]) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<style>body{margin:0}svg{display:block;width:100vw;height:100vh}</style>${full}`);
  await page.screenshot({ path: to(`icon-${size}.png`).pathname });
}
// картка посилання в месенджерах
const dot = (t, s) => `<i style="${s}">${t}</i>`, row = (d, a, b) => `<li>${d}<span><b>${a}</b>${b}</span></li>`, tick = '<svg viewBox="0 0 24 24" width="34" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>';
await page.setViewportSize({ width: 1200, height: 630 });
await page.setContent(`<style>*{box-sizing:border-box;margin:0}body{display:flex;align-items:center;gap:80px;height:630px;padding:0 90px;background:#fff;color:#101113;font:32px/1.3 -apple-system,Inter,"Segoe UI",Roboto,sans-serif}h1{font-size:104px;letter-spacing:-.045em;line-height:1;margin:34px 0 18px}p{color:#65676e;font-size:38px;max-width:500px}.logo{width:128px;display:block}.logo .m{opacity:0}.logo .m.yes{opacity:1}
ul{list-style:none;padding:44px 46px;width:470px;border-radius:44px;background:#f3f3f6}li{position:relative;display:flex;align-items:center;gap:26px;height:116px}li+li::before{content:"";position:absolute;left:33px;top:-26px;width:4px;height:52px;background:#d6d7dc}i{display:grid;place-items:center;width:70px;height:70px;border-radius:50%;font-style:normal;font-weight:600}span{color:#65676e;font-size:27px}b{display:block;color:#101113;font-size:33px;font-weight:600}</style>
<div>${svg}<h1>Слівце</h1><p>Німецькі слова щодня, від A0 до C1</p></div><ul>${row(dot(tick, 'background:#15724a'), 'Урок 1', 'der Nachweis')}${row(dot(tick, 'background:#15724a'), 'Урок 2', 'einreichen')}${row(dot('3', 'background:#fff;box-shadow:inset 0 0 0 5px #15724a;color:#15724a'), 'Урок 3', 'die Frist')}${row(dot('<svg viewBox="0 0 24 24" width="36" fill="none" stroke="#9a6212" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 21V4M7 5h11l-2.500 4 2.500 4H7"/></svg>', 'background:#fbf2df;border-radius:22px'), 'Контрольна', '12 питань')}</ul>`);
await page.screenshot({ path: to('og.png').pathname });
await browser.close();
