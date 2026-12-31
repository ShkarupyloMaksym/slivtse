/* ---------- основа ---------- */
// мова перекладів і написів; для англійської сторінки (public/en.html) збірка підставляє 'en'. Прогрес у кожної мови свій
const LANG = 'uk';
const KEY = 'slivtse-v1' + (LANG === 'uk' ? '' : '-' + LANG), SET = LANG === 'uk' ? 'lv-3592' : 'en-3592';
// обрана мова спільна для обох сторінок: головна адреса сама переходить на англійську
const langNow = v => { try { if (v) localStorage.setItem('slivtse-lang', v); return localStorage.getItem('slivtse-lang') || 'uk'; } catch { return LANG; } };
const goLang = v => { const u = new URL(v === 'uk' ? './' : 'en.html', location.href); u.search = location.search; if (/tgWebApp/.test(location.hash)) u.hash = location.hash; location.replace(u); };
const leaving = LANG === 'uk' && langNow() !== 'uk';
if (leaving) goLang(langNow());
const MAX = 5;                      // рівень 5 в обох напрямках – це 100%
const GAIN = [1, .7, .5, .3, .1];   // рівень за правильну відповідь: з першої спроби +10%, з другої 7, далі 5, 3 і 1%
const GAP = [1, 1, 2, 3, 7, 14];    // пауза в днях для 0, 20, 40, 60, 80 і 100%
const LONG = [14, 30, 60, 120];     // паузи для вивчених слів: після кожного вдалого повторення довша
// переклад працює на Netlify, навіть якщо сама сторінка відкрита з іншого хостингу
const API = /\.(pages|workers)\.dev$/.test(location.hostname) ? 'https://slivtse.netlify.app' : '';
const $ = s => document.querySelector(s), app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const pl = (n, a, b, c) => n % 10 === 1 && n % 100 !== 11 ? a : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? b : c;
const words = n => `${n} ${pl(n, 'слово', 'слова', 'слів')}`;
const days = n => `${n} ${pl(n, 'день', 'дні', 'днів')}`;
const date = (add = 0) => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate() + add); };
const day = add => { const d = date(add); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, 0)}-${String(d.getDate()).padStart(2, 0)}`; };
const shuffle = a => { for (let i = a.length; i-- > 1;) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rnd = n => Math.floor(Math.random() * n);
const mix = (l, k) => l.map(w => [Math.random() + k(w), w]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
const r1 = x => Math.round(x * 10) / 10;
const ico = d => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const SOUND = ico('<path d="M4 10v4h4l5 4V6L8 10zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>');
const MUTED = ico('<path d="M4 10v4h4l5 4V6L8 10zM17 10l4 4M21 10l-4 4"/>');
const EDIT = ico('<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/>');
const BIN = ico('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>');
const FLAG = ico('<path d="M6 21V4M6 5c5-3 7 3 12 0v9c-5 3-7-3-12 0"/>');
const BACK = ico('<path d="M9 7L4 12l5 5M4 12h10a6 6 0 0 1 6 6"/>');
const PLUS = ico('<path d="M12 5v14M5 12h14"/>');
const CROSS = ico('<path d="M6 6l12 12M18 6L6 18"/>');
const TICK = ico('<path d="M5 12.5l5 5 9-11"/>');

/* ---------- дані ---------- */
const full = w => (w.art ? w.art + ' ' : '') + w.de;
// слово: a – рівень «з німецької», b – «з української» (0..5, крок 0.1), n – скільки відповідей, due – день повторення, bad – скільки було помилок,
// ua/ub – останній день, коли рівень змінювався, sa/sb – яким він був на початку того дня, s – скільки разів повторено вже вивченим, g – артикль (0..3),
// k – що людина сказала про ще не почате слово: 1 – знаю (в уроках його немає), 2 – не знаю. Нові поля додаємо лише в кінець: на порядку тримається копія в хмарі
const blank = () => ({ a: 0, b: 0, n: 0, due: '', bad: 0, ua: '', ub: '', s: 0, g: 0, sa: 0, sb: 0, k: 0 });
const FIELDS = Object.keys(blank());
const builtin = i => { const [art, de, uk, ex, exUk, emo] = START[i]; return { id: 'b' + i, art, de, uk, ex, exUk, ...(emo && { emo }) }; };
const fresh = () => ({ set: SET, words: START.map((_, i) => ({ ...builtin(i), ...blank() })).filter(w => w.uk), log: {} });   // англійською перекладено ще не всі слова
// перехід зі старіших версій: власні слова, історія й прогрес лишаються, нові теми додаються
const meta0 = w => /^b\d+$/.test(w.id);
const ZEROS = new Set(START.flatMap((x, i) => i < 1071 && META[i].l === 0 ? ['b' + i] : []));
function upgrade(d, raw) {
  let own = d.words, from = { b2: 30, 'b2-50': BASE, 'b2-170': 170, 'b2-c1-215': 215, 'lv-851': 851, 'lv-a1': 1071, 'lv-a0': 1325, 'lv-own': 1424, 'lv-conj': 1438, 'lv-c1': 1638, 'lv-2118': 2118, 'lv-3356': 3356, 'en-conj': 280, 'en-2118': 400, 'en-3356': 982 }[d.set] ?? 0;
  if (!d.set) {                     // перший набір (id s0…s29) замінюємо, його дані лишаємо в копії
    try { localStorage.setItem(KEY + '-a1', raw); } catch {}
    own = own.filter(w => !/^s\d+$/.test(w.id));
  }
  // чотири слова перейшли з A1 в A0: хто їх уже вчить на A1, бачитиме їх і далі
  // так само «deshalb», що перейшло з A2 до сполучників B1
  const went = { A1: w => d.set === 'lv-a1' && ZEROS.has(w.id), A2: w => w.de === 'deshalb' }[d.opt?.lvl];
  const moved = went ? own.filter(w => w.n && meta0(w) && went(w)).map(w => w.id) : [];
  if (moved.length) d = { ...d, opt: { ...d.opt, add: [...new Set([...d.opt.add || [], ...moved])] } };
  own = own.map(({ box, ...w }) => box === undefined ? w : { ...w, a: Math.min(MAX, box), b: 0 });
  // рідкісне слово, якого ще не починали, поступається місцем поширеному
  const all = fresh().words, by = new Map(all.map(w => [w.id, w])), mine = new Set(own.map(full));
  own = own.map(w => { const x = !w.n && RARE[w.id.slice(1)]?.[1] === w.de && by.get(w.id); return x && !mine.has(full(x)) ? x : w; });
  return { ...d, set: SET, words: [...own, ...all.slice(from).filter(w => !mine.has(full(w)))] };
}
// раніше тем було більше: спільну тему ховаємо, лише якщо вимкнено всі її частини
function tidy(d) {
  if (d.opt && !d.opt.hide) {
    const off = Array.isArray(d.opt.off) ? d.opt.off : [], parts = { work: ['work', 'study', 'tech'], health: ['health', 'docs'], home: ['home'], food: ['food', 'shop'], trip: ['trip', 'nature'], people: ['people', 'feel', 'free'], news: ['news'], mine: ['mine'] };
    d.opt = { ...d.opt, hide: Object.keys(parts).filter(k => parts[k].every(t => off.includes(t))) };
  }
  if (d.opt?.hide?.some(t => WAS[t])) d.opt = { ...d.opt, hide: [...new Set(d.opt.hide.flatMap(t => WAS[t] || t))] };
  const sent = d.words?.find(w => w.de === 'überweisen' && w.uk === 'переказувати (гроші); направляти (до лікаря)');
  const je = d.words?.find(w => w.de === 'je … desto' && w.uk === 'що …, то …');
  if (je) je.uk = 'що …, то …; чим …, тим …';
  if (sent) sent.uk = 'переказувати (гроші)';   // виправлений переклад для тих, у кого слово вже збережено
  return d;
}
function load() {
  let raw = null;
  try { raw = localStorage.getItem(KEY); } catch { $('#warn').hidden = false; }
  if (!raw) return fresh();
  try {
    const d = JSON.parse(raw);
    if (Array.isArray(d.words) && d.log) { const u = d.set === SET ? d : upgrade(d, raw); u.words = u.words.map(w => ({ ...blank(), ...w })); return tidy(u); }
  } catch {}
  try { localStorage.setItem(KEY + '-broken', raw); } catch {}
  return fresh();
}
let S = load();
// at – час останньої зміни, за ним Telegram обирає новішу копію
function save() { S.at = Date.now(); if (box) later(); return store(); }
function store() { try { localStorage.setItem(KEY, JSON.stringify(S)); $('#warn').hidden = true; return true; } catch { $('#warn').hidden = false; return false; } }
const find = id => id?.[0] === 'r' ? ruleWord(id) : S.words.find(w => w.id === id);   // r… – правило з помилки, його теж питаємо як картку
const pct = w => Math.round((w.a + w.b) * 100 / (2 * MAX));
const level = w => !w.n ? 0 : firm(w) ? 2 : 1;       // 0 – нове, 1 – вчу, 2 – міцно
const average = l => l.length ? Math.round(l.reduce((s, w) => s + pct(w), 0) / l.length) : 0;
const today = () => S.log[day()] || { r: 0 };
const isDue = w => w.n && w.due <= day();
const ago = s => { const [y, m, d] = s.split('-').map(Number); return Math.round((date() - new Date(y, m - 1, d)) / 864e5); };   // скільки днів минуло від дати
// днів поспіль; один пропуск на тиждень серію не обриває
const streak = () => {
  let n = 0, skip = 9;
  for (let i = S.log[day()] ? 0 : -1; ; i--) {
    if (S.log[day(i)]) n++;
    else if (skip - i >= 7 && S.log[day(i - 1)]) skip = i;
    else return n;
  }
};

/* ---------- чесний прогрес ---------- */
// Скільки слів людина справді пам’ятає – оцінка за кривою забування FSRS (на ній працює Anki): пам’ять слабшає з кожним днем, а що вищий рівень слова, то повільніше.
// Міцність за рівнем підібрано на моделі 90 днів навчання, число збігається з точністю до 5%.
const stab = v => .7 * Math.exp(.88 * v);        // за скільки днів шанс згадати слово падає до 90%
const lastSeen = (w, d) => w['u' + d] ? ago(w['u' + d]) : w.due ? Math.max(0, ago(w.due) + (pct(w) >= 100 ? LONG[Math.min(Math.max(1, w.s) - 1, 3)] : GAP[Math.floor(pct(w) / 20)])) : 0;
const recall = w => w.n ? ['a', 'b'].reduce((s, d) => s + (w[d] ? (1 + 19 / 81 * lastSeen(w, d) / stab(w[d])) ** -.5 : 0), 0) / 2 : 0;
const remembered = () => Math.round(S.words.reduce((s, w) => s + recall(w), 0));
const firm = w => w.n > 0 && stab(Math.min(w.a, w.b)) >= 7;   // міцно: і за тиждень без повторень слово ще майже напевно згадається

/* ---------- налаштування ---------- */
// round – слів у раунді вправ і повторень в уроці, pace – скільки кроків шляху на день, sent – чи просити писати цілі речення,
// rate – швидкість голосу, voice – чий голос: f – жіночий, m – чоловічий, look – світла, темна чи як у системі, acc – колір, hide – приховані теми,
// lvl – слова якого рівня вчимо ('' – ще не питали), aim – навіщо людині німецька, first – незнайомі слова з тесту, вони йдуть першими,
// conj – сполучники якого рівня питати на B2 і C1: 'B1', 'B2', 'C1' чи 'all' ('' – свого рівня), add – слова з набору, які людина додала сама, low – чи повторювати вивчене з попереднього рівня: 'on', 'off' або '' (типово: так, починаючи з рівня B2)
const OPT = { round: 10, pace: 1, sent: true, rate: .9, voice: 'f', buzz: true, look: 'auto', acc: 'green', hide: [], lvl: LANG === 'uk' ? '' : 'B1', aim: [], first: [], add: [], low: '', conj: '' };
const opt = k => S.opt?.[k] ?? OPT[k];
// optAt – коли налаштування міняли востаннє: з двох пристроїв діють новіші
const setOpt = (k, v) => { S.opt = { ...S.opt, [k]: v }; S.optAt = Date.now(); save(); };

/* ---------- рівень слова ---------- */
// Рівень, який слово матиме після правильної відповіді з k-ї спроби. З першої спроби він росте на 1 (10%),
// а після помилок спершу падає на 1 і повертається тим менше, чим більше було спроб. У межах дня лишається найкращий результат.
function after(w, d, k) {
  const again = w['u' + d] === day(), from = again ? w['s' + d] : w[d];
  const v = r1(Math.min(MAX, k === 1 ? from + 1 : Math.max(0, from - 1) + GAIN[Math.min(k, GAIN.length) - 1]));
  return again ? Math.max(w[d], v) : v;
}
const touch = (w, d) => { if (w['u' + d] === day()) return false; w['s' + d] = w[d]; w['u' + d] = day(); return true; };
const grow = (w, d, k) => { const v = after(w, d, k); touch(w, d); w[d] = v; };
const slip = (w, d) => { if (touch(w, d)) w[d] = r1(Math.max(0, w[d] - 1)); };

/* ---------- теми й рівні ---------- */
// у літер вголос читаємо слово-приклад, а не саму літеру
const letter = w => topicOf(w) === 'a0abc';
const spoken = w => letter(w) ? w.ex : full(w);
// рівні, слова яких перекладено обраною мовою
const READY = LEVELS.map((_, l) => META.some((m, i) => m.l === l && START[i][2]));
const metas = new Map(META.map((m, i) => ['b' + i, m]));
const meta = w => metas.get(w.id);
const topicOf = w => meta(w)?.t || 'mine';
const rankOf = w => meta(w)?.l ?? -1;           // номер рівня, -1 – власне слово
const lvl = () => { const i = LEVELS.indexOf(opt('lvl')); return i < 0 ? 3 : i; };
const low = () => lvl() > 0 && (opt('low') ? opt('low') === 'on' : lvl() > 3);
// Видно слова обраного рівня, а з попереднього – лише вже почате (і пропущене в тесті), щоб не забувалося. Інші рівні чекають, їхній прогрес цілий.
const near = w => { const r = rankOf(w) - lvl(); return r === 0 || r === -1 && low(); };
const chosen = w => opt('add').includes(w.id) || opt('first').includes(w.id) && near(w);
const fits = w => !meta(w) || rankOf(w) === lvl() || chosen(w) || w.n > 0 && near(w);
const TOPICS = [['all', 'Усі теми'], ['hard', 'Складні'], ['mine', 'Мої слова'], ...GROUPS, ['other', 'З інших рівнів']];
const here = t => HERE[lvl()].has(t);          // тема є на обраному рівні
const topicName = t => TOPICS.find(x => x[0] === t)[1];
const hidden = t => opt('hide').includes(t);
const visible = () => S.words.filter(w => chosen(w) || !hidden(topicOf(w)) && fits(w));
const isHard = w => w.bad > 1 && pct(w) < 70;
const words4 = t => t === 'all' ? visible() : t === 'hard' ? visible().filter(isHard) : t === 'other' ? visible().filter(w => meta(w) && !here(topicOf(w))) : t !== 'mine' && !here(t) ? [] : S.words.filter(w => topicOf(w) === t && fits(w));
const aims = () => new Set(AIMS.filter(([k]) => opt('aim').includes(k)).flatMap(a => a[2]));
// після «Усі разом» ідуть важливі для людини теми, далі решта
const topics = () => {
  const l = TOPICS.filter(([t]) => t === 'all' || !hidden(t) && words4(t).length > (t === 'hard' ? 2 : 0)), a = aims(), at = ([t]) => t === 'all' ? 0 : a.has(t) ? 1 : 2;
  return l.sort((x, y) => at(x) - at(y));
};
const topic = () => topics().some(([t]) => t === S.topic) ? S.topic : 'all';
