/* ---------- рівень слів ---------- */
function pickLevel(i) {
  const was = LEVELS.indexOf(opt('lvl'));
  if (S.words.some(w => w.n)) S.hi = true;      // уже вчиться: знайомитися не треба
  if (i === was + 1 && was >= 0 && (ready() || S.ts?.['x' + was] >= PASS)) S.opt = { ...S.opt, low: 'on' };   // пройшли рівень і перейшли вище: вивчене повторюємо далі
  setOpt('lvl', LEVELS[i]);
}
// усі слова рівня вже почато
const ready = () => { const l = S.words.filter(w => rankOf(w) === lvl() && !hidden(topicOf(w))); return READY[lvl() + 1] && l.length > 0 && l.every(w => w.n); };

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
  const other = !ses.link && newbies(words4(topic())).find(o => !ses.ids.includes(o.id));
  ses.q = ses.q.filter(o => o.id !== w.id); ses.ids = ses.ids.flatMap(id => id !== w.id ? id : other ? other.id : []);
  if (other) { ses.q.push({ id: other.id, d: 'a' }); ses.was[other.id] = pct(other); }
  save();
  if (!ses.ids.length) { const { link } = ses; act.stop(); return link || toast('Тут усі слова тобі вже знайомі.'); }
  Object.assign(ses, { open: false, mood: 'yes', prev });
  next(); render(); focusWord();
  if (ses.q.length) { rise(); voice(); }
}
// те саме з вікна слова
function knewInfo(id) {
  const w = find(id);
  if (!w) return;
  const old = Object.fromEntries(FIELDS.map(k => [k, w[k]]));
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
  enter(() => {
    ses = null; conj = null; les = null; quiz = { at: opt('lvl') ? lvl() : 3, got: LEVELS.map(() => [0, 0]), used: [], right: [], miss: [], done: false };
    askNext(); render(); scrollTo(0, 0);
  });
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
  if (bad < 0) to = top < 5 ? top + 1 : -1;                 // досі все знає: вище
  else if (bad > 0 && !got[bad - 1][1]) to = bad - (got[bad][0] || bad < 2 || got[bad - 2][1] ? 1 : 2);   // забагато незнайомих: нижче, а якщо не знає жодного – одразу на два
  else if (bad > 0) to = [bad - 1, bad].filter(i => got[i][1] < 2 * BLOCK && part(i) > .5 && part(i) < 1).sort((x, y) => Math.abs(part(x) - .8) - Math.abs(part(y) - .8))[0] ?? -1;
  if (to >= 0 && used.length + BLOCK <= LIMIT) quiz.at = to;
  else Object.assign(quiz, { done: true, level: bad >= 0 ? bad : Math.min(5, top + 1) });
}
// знайомі слова одразу стають на 80% і за тиждень прийдуть на перевірку, незнайомі підуть у перші раунди
function take() {
  const { right, miss, level } = quiz, id = i => 'b' + i, fresh = i => { const w = find(id(i)); return w && !w.n ? w : null; }, seen = i => { const w = fresh(i); return w && !hidden(topicOf(w)); };
  if (!S.hi && !S.words.some(w => w.n)) S.opt = { ...S.opt, low: 'on' };   // новачок: прогалини з попереднього рівня теж важливі
  pickLevel(level);
  setOpt('first', miss.filter(seen).map(id));
  right.forEach(i => { const w = fresh(i); if (w) Object.assign(w, { a: 4, b: 4, n: 1, due: day(7) }); });
  quiz = null; from = 'learn'; shownView = ''; if (!S.hi) return firstLesson();
  save(); render();
}
function quizView() {
  if (quiz.done) return quizEnd();
  const { i, opts, used } = quiz, [art, de] = START[i], n = used.length;
  return stage({ cls: 'quiz', top: topRow(n / LIMIT * 100, '', 'quit', { mic: false }), label: `Слово ${n + 1} – усього до ${LIMIT}`, ask: 'Що означає це слово?', body: wordP(de, 'lang="de"', deHtml({ art, de })),
    acts: `<div class="ops">${opts.map(j => optBtn('answer', String(j), esc(short(START[j][2])))).join('')}<button class="btn quiet" data-act="answer" data-id="">Не знаю</button></div>` });
}
function quizEnd() {
  const { got, level } = quiz, below1 = level > 3 || opt('low') === 'on' || !S.hi && !S.words.some(w => w.n), mine = l => l.filter(i => META[i].l === level || META[i].l === level - 1 && below1), right = mine(quiz.right), miss = mine(quiz.miss), below = level > 0 && got[level - 1][1] > 0, top = level === 5 && got[5][1] && got[5][0] / got[5][1] >= .8;
  const lead = top ? 'Ти знаєш майже все, що ми спитали. Лишаються рідкісні слова.' : below ? `Слова ${LEVELS[level - 1]} ти вже добре знаєш.` : level ? 'Саме тут починаються незнайомі слова.' : 'Візьмемо найпотрібніші слова й від них підемо далі.';
  return `<section class="end quizend"><h1 id="focus" tabindex="-1">Починаємо зі слів ${LEVELS[level]}</h1><p class="lead">${lead}</p>
<div class="grp">${got.map(([ok, all], i) => all ? `<div class="li"><strong>${LEVELS[i]}</strong>${meter(ok / all * 100)}<span class="val">${ok} з ${all}</span></div>` : '').join('')}</div>
<p class="note">${[right.length && `Знайомі слова (${right.length}) не вчитимемо з нуля: вони прийдуть за тиждень на перевірку.`, miss.length && `Незнайомі (${miss.length}) підуть у перші уроки.`].filter(Boolean).join(' ')} Оцінка приблизна: тест перевіряє лише словник, а не граматику й розмову.</p>
<div class="acts"><button class="btn" data-act="take">Почати з ${LEVELS[level]}</button><button class="btn quiet" data-act="quit">Обрати рівень самостійно</button></div></section>`;
}

/* ---------- перший запуск ---------- */
// людина каже, який рівень уже має, а вчить слова наступного
const ASK = [['З нуля', 'ще нічого не знаю'], ['A0', 'вітаюся, знаю цифри й кольори'], ['A1', 'знаю основи'], ['A2', 'розумію прості фрази'], ['B1', 'порозуміюся в щоденних справах'], ['B2 і вище', 'говорю вільно, але бракує слів']];
// новій людині – вітання й одразу перші слова, а тим, хто вчився ще до поділу на рівні, – лише питання про рівень
const hello = () => {
  const old = S.hi || S.words.some(w => w.n);
  return `<section class="page welcome">${old ? '' : langSeg()}<h1>${old ? 'Який у тебе рівень?' : READY[0] ? 'Який у тебе рівень німецької?' : 'Німецькі слова щодня'}</h1><p class="lead">${old ? 'Нові слова будуть саме для нього. Твій прогрес лишається.' : 'Обери рівень, і перші слова будуть уже за мить.'}</p>
${READY[0] ? `<div class="grp">${ASK.map(([l, t], i) => line(l, { act: 'level', id: i, sub: t, val: `слова ${LEVELS[i]}` })).join('')}</div><button class="btn quiet" data-act="test">Не знаю – пройти тест на 2&nbsp;хвилини</button>` : `<button class="btn" data-act="level" data-id="${READY.indexOf(true)}">Почати з ${LEVELS[READY.indexOf(true)]}</button>`}</section>`;
};
function firstLesson() { S.hi = true; save(); lesson(path().now.key); }
function chooseLevel(i) {
  const newcomer = !S.hi && !S.words.some(w => w.n);
  $('#info').close(); pickLevel(i); ses = null; les = null; quiz = null; conj = null; from = 'learn'; shownView = '';
  if (newcomer) return firstLesson();
  go('learn'); render();
}
const aimChips = () => `<div class="seg aims">${AIMS.map(([k, t]) => `<label><input type="checkbox" data-aim="${k}" id="aim-${k}" ${opt('aim').includes(k) ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>`;
