/* ---------- новорічний вигляд: з 27 грудня до 3 січня включно, потім зникає сам ---------- */
const FEST = {   // слово дня: лише на головній, до навчання не додається
  '12-27': ['der', 'Schneemann', 'сніговик', 'Die Kinder bauen einen Schneemann.', 'Діти ліплять сніговика.', '⛄'],
  '12-28': ['die', 'Kerze', 'свічка', 'Am Abend zünden wir eine Kerze an.', 'Увечері ми запалюємо свічку.', '🕯️'],
  '12-29': ['der', 'Vorsatz', 'обіцянка собі (на новий рік)', 'Mein Vorsatz: jeden Tag zehn Wörter lernen.', 'Моя обіцянка собі: щодня вчити десять слів.', '📝'],
  '12-30': ['die', 'Luftschlange', 'серпантин', 'Im Zimmer hängen bunte Luftschlangen.', 'У кімнаті висить різнокольоровий серпантин.', '🎊'],
  '12-31': ['das', 'Feuerwerk', 'салют, феєрверк', 'Um Mitternacht beginnt das Feuerwerk.', 'Опівночі починається салют.', '🎆'],
  '01-01': ['', 'anstoßen', 'цокатися, піднімати келихи (auf + Akk.)', 'Wir stoßen auf das neue Jahr an.', 'Ми піднімаємо келихи за новий рік.', '🥂'],
  '01-02': ['der', 'Glücksbringer', 'талісман, символ удачі', 'Das Schwein ist ein Glücksbringer.', 'Свинка – символ удачі.', '🐷'],
  '01-03': ['der', 'Neuanfang', 'новий початок', 'Das neue Jahr ist ein Neuanfang.', 'Новий рік – це новий початок.', '🌅']
};
const mmdd = () => { const d = new Date(); return `${String(d.getMonth() + 1).padStart(2, 0)}-${String(d.getDate()).padStart(2, 0)}`; };
const fest = () => FEST[mmdd()];
const FLAKE = '<svg viewBox="0 0 24 24"><path d="M12 2v20M3.300 7l17.400 10M20.700 7L3.300 17M9 3.500l3 3 3-3M9 20.500l3-3 3 3M3.800 11l4-1-1-4M20.200 13l-4 1 1 4M20.200 11l-4-1 1-4M3.800 13l4 1-1 4" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/></svg>';
// шапка для кота, поле голови 74×40
const hat = () => fest() ? '<path d="M20 8C22-6 36-14 50-10c8 2 12 8 13 15-4-3-8-3-11-1l2 5z" fill="#c8403b"/><path d="M50-10c8 2 12 8 13 15-4-3-8-3-11-1-1-6-1-10-2-14z" fill="#000" opacity=".12"/><rect x="16" y="4" width="42" height="8" rx="4" fill="#fffaf0"/><circle cx="63" cy="7" r="5" fill="#fffaf0"/>' : '';
const BULBS = ['#ffd977', '#ff8f7a', '#8fd0f5', '#a6e08a'];
const twinkle = (x, y, i, r = 4.6) => `<g class="tw" style="animation-delay:${-i * 430 % 2400}ms"><circle cx="${x}" cy="${y}" r="${r * 3}" fill="url(#glow)"/><circle cx="${x}" cy="${y}" r="${r}" fill="${BULBS[i % 4]}"/></g>`;
// ялинка на підвіконні
const xmas = () => `<path d="M354 238h16v24h-16z" fill="#7a4a2c"/>${[[242, 62, 60], [206, 50, 54], [172, 37, 50]].map(([y, w, h]) => `<path d="M${362 - w} ${y}q${w} 14 ${2 * w} 0L362 ${y - h}z" fill="#2f7048"/><path d="M362 ${y + 7}q${w * .6}-1 ${w}-7L362 ${y - h}z" fill="#1f4d3a" opacity=".35"/>`).join('')}
<path d="M326 196q34 18 66-4M314 230q50 24 98-4M338 163q22 12 44-3" fill="none" stroke="#f6c65b" stroke-width="2.600" stroke-linecap="round"/>
${[[340, 220, '#d2605a'], [380, 214, '#f6c65b'], [362, 184, '#8fc1e4'], [330, 241, '#f6c65b'], [366, 243, '#d2605a'], [398, 240, '#8fc1e4'], [352, 157, '#d2605a']].map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="6" fill="${f}"/><circle cx="${x - 2}" cy="${y - 2}" r="1.700" fill="#fff" opacity=".8"/>`).join('')}
${[[352, 204], [378, 192], [346, 236], [386, 232], [366, 150], [348, 178]].map(([x, y], i) => twinkle(x, y, i, 2.8)).join('')}
<circle cx="362" cy="118" r="26" fill="url(#glow)"/><path d="M362 103l4.500 10 11 1-8 7.500 2.500 11-10-6-10 6 2.500-11-8-7.500 11-1z" fill="#f6c65b"/>`;
// салют: увечері 31 грудня й 1 січня
const boom = () => [[128, 96, '#ffd977', 30], [300, 82, '#ff8f7a', 36], [372, 124, '#8fd0f5', 25], [196, 72, '#a6e08a', 22]].map(([x, y, f, r], i) => `<g transform="translate(${x} ${y})"><g class="boom" style="animation-delay:${i * 700}ms" stroke="${f}" stroke-width="3" stroke-linecap="round">${Array.from({ length: 12 }, (_, k) => `<path transform="rotate(${k * 30})" d="M0 ${-r * .45}V${-r}"/>`).join('')}</g></g>`).join('');
const wish = () => !fest() ? '' : `<p class="wish">${mmdd() > '12' ? '<b lang="de">Guten Rutsch!</b> Гарно зустріти Новий рік!' : '<b lang="de">Frohes neues Jahr!</b> З Новим роком!'}</p>`;
function festWord() {
  const [art, de, uk, ex, exUk, emo] = fest(), w = { art, de, uk, ex, emo };
  return `<div class="wod">${cover(pic(w))}<span><small>Новорічне слово дня</small><strong>${deHtml(w)}</strong><span>${esc(uk)}</span><em lang="de">${esc(ex)}</em><span class="soft">${esc(exUk)}</span>${TTS ? `<button class="say" data-act="festSay">${SOUND}Послухати</button>` : ''}</span></div>`;
}
// сніг по всій головній: один шар поза сторінкою, щоб не починався знову після кожного натискання
function snowfall() {
  let s = $('#snow');
  if (!fest()) return s?.remove();
  if (s) return;
  s = document.createElement('div'); s.id = 'snow'; s.setAttribute('aria-hidden', 'true');
  s.innerHTML = Array.from({ length: 30 }, (_, i) => `<i style="left:${(i * 37 + 3) % 100}%;--w:${9 + i * 7 % 13}px;--t:${11 + i * 5 % 10}s;--x:${(i % 2 ? 1 : -1) * (14 + i * 11 % 40)}px;animation-delay:-${i * 83 % 21}s">${FLAKE}</i>`).join('');
  document.body.append(s);
}
