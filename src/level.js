/* ---------- рівень слів ---------- */
function pickLevel(i) {
  const was = LEVELS.indexOf(opt('lvl'));
  if (S.words.some(w => w.n)) S.hi = true;      // уже вчиться: знайомитися не треба
  if (i === was + 1 && was >= 0 && ready()) S.opt = { ...S.opt, low: 'on' };   // пройшли рівень і перейшли вище: вивчене повторюємо далі
  setOpt('lvl', LEVELS[i]);
}
// усі слова рівня вже почато: час запропонувати наступний
const ready = () => { const l = S.words.filter(w => rankOf(w) === lvl() && !hidden(topicOf(w))); return lvl() < 3 && l.length > 0 && l.every(w => w.n); };
const grown = i => average(S.words.filter(w => rankOf(w) === i));
const levelTabs = () => `<div class="lvls" role="group" aria-label="Рівень слів">${LEVELS.map((l, i) => `<button data-act="tab" data-id="${i}" aria-pressed="${i === lvl()}"><b>${l}</b><small>${grown(i)}%</small></button>`).join('')}</div>`;

// слово є в наборі, але сховане через рівень або вимкнену тему: додаємо його до навчання
function bring(w) {
  setOpt('add', [...opt('add').filter(id => id !== w.id), w.id]);
  $('#dlg').close(); render(); scrollTo(0, 0);
  toast(`«${full(w)}» уже є в наборі. Додано до твого навчання.`);
}

/* ---------- «вже знаю» ---------- */
// слово вважаємо вивченим, але за два тижні показуємо раз для перевірки: помилка поверне його в навчання
const learned = w => Object.assign(w, { a: MAX, b: MAX, n: Math.max(1, w.n), due: day(LONG[0]), s: 1, ua: '', ub: '' });
// у раунді на місце знайомого слова приходить інше нове
function knew() {
  const c = ses?.kind === 'cards' && ses.q[0], w = c && find(c.id);
  if (!w || w.n) return;
  const date = day(), prev = structuredClone({ ses: { ...ses, prev: null }, w: { ...w, img: undefined }, date, log: S.log[date] });
  fly(true); buzz(true); learned(w);
  const other = newbies(words4(topic())).find(o => !ses.ids.includes(o.id));
  ses.q = ses.q.filter(o => o.id !== w.id); ses.ids = ses.ids.flatMap(id => id !== w.id ? id : other ? other.id : []);
  if (other) { ses.q.push({ id: other.id, d: 'a' }); ses.was[other.id] = pct(other); }
  save();
  if (!ses.ids.length) { act.stop(); return toast('Тут усі слова тобі вже знайомі.'); }
  Object.assign(ses, { open: false, mood: 'yes', prev });
  next(); render(); focusWord();
  if (ses.q.length) { rise(); voice(); }
}
// те саме з вікна слова
function knewInfo(id) {
  const w = find(id), old = Object.fromEntries(FIELDS.map(k => [k, w[k]]));
  $('#info').close(); learned(w); save(); refresh();
  toast(`«${full(w)}» – уже знайоме.`, () => { Object.assign(w, old); save(); refresh(); });
}

/* ---------- тест на рівень ---------- */
// Сходинки по п’ять слів. Чотири правильні – піднімаємося, менше – спускаємося. Коли межу знайдено, ще раз питаємо той рівень, де результат на грані.
// Починаємо вчити з першого рівня, який не подолано.
let quiz = null;
const BLOCK = 5, LIMIT = 20;
const short = uk => uk.replace(/\s*\([^)]*\)/g, '').split(/[;,]\s*/).slice(0, 2).join(', ');
const stems = uk => short(uk).toLowerCase().split(/[^а-яіїєґ’]+/).filter(x => x.length > 3).map(x => x.slice(0, 5));
// частина мови за перекладом: іменник, дієслово, прикметник чи решта
const kindOf = i => { const s = short(START[i][2]); return START[i][0] ? 'n' : /ти(ся)?(?=[\s,]|$)/.test(s) ? 'v' : /(ий|ій|на)(,|$)/.test(s) ? 'a' : 'x'; };
// чотири переклади: правильний і три тієї самої частини мови з інших тем, без спільних коренів
function variants(i) {
  const taken = new Set(stems(START[i][2])), out = [i];
  for (const j of shuffle([...START.keys()])) {
    const s = stems(START[j][2]);
    if (j === i || kindOf(j) !== kindOf(i) || META[j].t === META[i].t || Math.abs(META[j].l - META[i].l) > 1 || !s.length || s.some(x => taken.has(x))) continue;
    s.forEach(x => taken.add(x)); out.push(j);
    if (out.length === 4) break;
  }
  return shuffle(out);
}
function askNext() {
  const { at, used } = quiz, i = shuffle(TEST[at].filter(i => !used.includes(i)))[0];
  Object.assign(quiz, { i, opts: variants(i) });
}
function test() {
  ses = null; quiz = { at: lvl(), got: LEVELS.map(() => [0, 0]), used: [], right: [], miss: [], done: false };
  if (!opt('lvl')) quiz.at = 1;
  askNext();
  if (view() !== 'learn') location.hash = '#learn';
  render(); scrollTo(0, 0);
}
function answer(j) {
  if (!quiz || quiz.done) return;
  const { i, at, got, used } = quiz, ok = +j === i && j !== '';
  used.push(i); (ok ? quiz.right : quiz.miss).push(i);
  got[at][1]++; if (ok) got[at][0]++;
  if (got[at][1] % BLOCK === 0) step();
  if (!quiz.done) askNext();
  render(); $('#focus')?.focus({ preventScroll: true }); scrollTo(0, 0);
}
function step() {
  const { got, used } = quiz, part = i => got[i][0] / got[i][1], ok = i => got[i][1] > 0 && part(i) >= .8;
  const bad = LEVELS.findIndex((_, i) => got[i][1] > 0 && !ok(i)), top = LEVELS.findLastIndex((_, i) => ok(i));
  let to = -1;
  if (bad < 0) to = top < 3 ? top + 1 : -1;                 // досі все знає: вище
  else if (bad > 0 && !got[bad - 1][1]) to = bad - 1;       // забагато незнайомих: нижче
  else if (bad > 0) to = [bad - 1, bad].filter(i => got[i][1] < 2 * BLOCK && part(i) > .5 && part(i) < 1).sort((x, y) => Math.abs(part(x) - .8) - Math.abs(part(y) - .8))[0] ?? -1;
  if (to >= 0 && used.length + BLOCK <= LIMIT) quiz.at = to;
  else Object.assign(quiz, { done: true, level: bad >= 0 ? bad : Math.min(3, top + 1) });
}
// знайомі слова одразу стають на 80% і за тиждень прийдуть на перевірку, незнайомі підуть у перші раунди
function take() {
  const { right, miss, level } = quiz, id = i => 'b' + i, fresh = i => { const w = find(id(i)); return w && !w.n ? w : null; }, seen = i => { const w = fresh(i); return w && !hidden(topicOf(w)); };
  if (!S.hi && !S.words.some(w => w.n)) S.opt = { ...S.opt, low: 'on' };   // новачок: прогалини з попереднього рівня теж важливі
  pickLevel(level);
  setOpt('first', miss.filter(seen).map(id));
  right.forEach(i => { const w = fresh(i); if (w) Object.assign(w, { a: 4, b: 4, n: 1, due: day(7) }); });
  quiz = null; save(); render(); scrollTo(0, 0);
}
function quizView() {
  if (quiz.done) return quizEnd();
  const { i, opts, used } = quiz, [art, de] = START[i], n = used.length;
  return `<section class="study drill quiz"><div class="top"><div class="track" role="progressbar" aria-label="Тест" aria-valuemin="0" aria-valuemax="${LIMIT}" aria-valuenow="${n}"><i style="width:${n / LIMIT * 100}%"></i></div><span>${n + 1} / до ${LIMIT}</span><button class="ic" data-act="quit" aria-label="Завершити тест" title="Завершити тест">${CROSS}</button></div>
${deck('card', `<div id="focus" tabindex="-1"><p class="ask">Що означає це слово?</p>${wordP(de, 'lang="de"', deHtml({ art, de }))}</div>`)}
<div class="acts by-gap">${opts.map(j => `<button class="btn quiet" data-act="answer" data-id="${j}">${esc(short(START[j][2]))}</button>`).join('')}<button class="btn hard one" data-act="answer" data-id="">Не знаю</button></div></section>`;
}
function quizEnd() {
  const { got, level } = quiz, below1 = level > 1 || opt('low') === 'on' || !S.hi && !S.words.some(w => w.n), mine = l => l.filter(i => META[i].l === level || META[i].l === level - 1 && below1), right = mine(quiz.right), miss = mine(quiz.miss), below = level > 0 && got[level - 1][1] > 0, top = level === 3 && got[3][1] && got[3][0] / got[3][1] >= .8;
  const lead = top ? 'Ти знаєш майже все, що ми спитали. Лишаються рідкісні слова.' : below ? `Слова ${LEVELS[level - 1]} ти вже добре знаєш.` : level ? 'Саме тут починаються незнайомі слова.' : 'Візьмемо найпотрібніші слова й від них підемо далі.';
  return `<section class="end quizend">${catSit()}<h1 id="focus" tabindex="-1">Починаємо зі слів ${LEVELS[level]}</h1><p class="lead soft">${lead}</p>
<ul class="gains">${got.map(([ok, all], i) => all ? `<li><span>Слова ${LEVELS[i]}</span><i><b style="width:${ok / all * 100}%"></b></i><strong>${ok} з ${all}</strong></li>` : '').join('')}</ul>
<p class="note">${[right.length && `Знайомі слова (${right.length}) не вчитимемо з нуля: вони прийдуть за тиждень на перевірку.`, miss.length && `Незнайомі (${miss.length}) підуть у перші раунди.`].filter(Boolean).join(' ')} Оцінка приблизна: тест перевіряє лише словник, а не граматику й розмову.</p>
<div class="row"><button class="btn" data-act="take">Почати з ${LEVELS[level]}</button><button class="btn quiet" data-act="quit">Обрати рівень самостійно</button></div></section>`;
}

/* ---------- перший запуск ---------- */
// людина каже, який рівень уже має, а вчить слова наступного
const ASK = [['A1', 'починаю або знаю основи'], ['A2', 'розумію прості фрази'], ['B1', 'порозуміюся в щоденних справах'], ['B2 і вище', 'говорю вільно, але бракує слів']];
// новій людині – вітання, а тим, хто вже вчиться, – коротке пояснення, що змінилося
const askLevel = () => {
  const old = S.hi || S.words.some(w => w.n);
  return `<section class="welcome"><div class="hello">${catSit()}<p class="bubble" lang="de">${old ? 'Neu!' : 'Hallo!'}</p></div>
<h1>${old ? 'Який у тебе рівень?' : 'Привіт! Який у тебе рівень німецької?'}</h1><p class="lead soft">${old ? `Слів стало ${START.length}, від A2 до C1. Вкажи рівень, і нові слова будуть саме для тебе. Твій прогрес лишається.` : 'Це «Слівце»: німецькі слова на кожен день. Під твій рівень підберемо, з чого почати.'}</p>
<div class="levels">${ASK.map(([l, t], i) => `<button data-act="level" data-id="${i}"><b>${l}</b><span>${t}<em>вчитимеш слова ${LEVELS[i]}</em></span></button>`).join('')}</div>
<button class="btn big quiet" data-act="test">Не знаю – пройти тест на 2&nbsp;хвилини</button>${old ? '<button class="say" data-act="level" data-id="1">Пізніше</button>' : ''}</section>`;
};
const aimChips = () => `<div class="seg aims">${AIMS.map(([k, t]) => `<label><input type="checkbox" data-aim="${k}" id="aim-${k}" ${opt('aim').includes(k) ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>`;
const welcome = () => `<section class="welcome"><div class="hello">${catSit()}<p class="bubble" lang="de">Super!</p></div>
<h1>Навіщо тобі німецька?</h1><p class="lead soft">Ці теми підуть першими. Можна вибрати кілька або пропустити, а змінити будь-коли в налаштуваннях.</p>
${aimChips()}
<h2>Скільки карток на день?</h2>${seg('goal', opt('goal'), [[10, '10'], [20, '20'], [30, '30'], [50, '50']])}
<button class="btn big" data-act="hello">Почати</button></section>`;
