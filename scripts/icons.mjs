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
await browser.close();
