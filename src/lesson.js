/* ---------- урок, контрольна й повторення ---------- */
// Урок: нові слова, вправи з ними й зі словами, які час повторити, а наприкінці розділу ще й діалог. Контрольна: кожне питання один раз, без повторів.
// Крок: k – вид, id – слово, d – напрямок (a – з німецької, b – з української). Види: meet – знайомство, pick – вибери переклад, tile – вибери малюнок,
// word – вибери німецьке слово, gap – встав у речення, fill – впиши в речення сам, build – склади речення, type – напиши слово, sent – напиши речення, scene – діалог. chk – перевірка слова, про яке сказали «вже знаю».
// На слух: ear – вибери, що почув, dict – напиши почуте слово, echo – склади почуте речення, copy – напиши його
let les = null;
// незакінчене лишається на цьому пристрої до кінця дня
const keepLes = () => device('-les', les?.q.length ? JSON.stringify(les) : '');
const kept = () => { try { const d = JSON.parse(device('-les') || 'null'); return d && d.v === 2 && d.day === day() && d.lv === lvl() && d.q.length && d.q.every(s => !s.id || find(s.id)) ? d : null; } catch { return null; } };

/* ---------- які слова беремо ---------- */
// step – крок шляху; без нього – саме повторення
function choice(step) {
  const size = opt('round'), pool = visible();
  // спершу ті, що чекають найдовше: на моделі 60 днів так пам’ятаєш на 14% більше слів, ніж у випадковому порядку
  const wait = shuffle(pool.filter(isDue)).sort((x, y) => x.due < y.due ? -1 : x.due > y.due ? 1 : 0);
  if (step?.key === TEXT) return { neu: step.w, old: wait.slice(0, 5) };
  if (!step) return { neu: [], old: (wait.length ? wait : mix(pool.filter(w => w.n), w => pct(w) / 25)).slice(0, size) };
  const neu = step.w.filter(w => !w.n), mine = step.w.filter(w => w.n);
  if (neu.length) {
    // нових лишилося одне-два: беремо й слова наступних уроків, щоб урок не вийшов порожнім
    if (neu.length < 3) { const { steps } = path(); for (const s of steps.slice(steps.findIndex(s => s.key === step.key) + 1)) if (s.k === 'les' && neu.length < PER) neu.push(...s.w.filter(w => !w.n).slice(0, PER - neu.length)); }
    // власні слова й незнайомі з тесту приєднуються до найближчого уроку, по два
    neu.push(...newbies(pool.filter(w => (!meta(w) || chosen(w)) && !neu.includes(w))).slice(0, 2));
  }
  // повторюємо спершу слова цього ж розділу: на моделі так складено 9 контрольних із 10, а без цього – 6
  return { neu, old: [...new Set([...mine, ...wait.filter(w => topicOf(w) === step.t), ...wait])].slice(0, Math.max(size, mine.length)) };
}

/* ---------- завдання ---------- */
// речення по словах; null – задовге, закоротке або з кількох речень
function chunks(w) {
  if (!w.ex || !w.exUk || letter(w)) return null;
  const s = w.ex.trim().replace(/[.!?]+$/, ''), l = s.split(' ');
  return /[.?!…:;–„“"]/.test(s) || l.length < 3 || l.length > 9 ? null : l;
}
// слово, яке зручно написати з пам’яті
const typable = w => !letter(w) && !w.de.includes(' … ') && tidyDe(w).length < 17;
const BY_EAR = k => /^(ear|dict|echo|copy)$/.test(k);
// вид, якого в цьому уроці було найменше; fresh – слово щойно показали, exam – завдання контрольної.
// Що краще людина знає слово, то менше вибору й більше письма; на C1 речення пишемо одразу
function task(w, d, used, fresh, exam) {
  const l = lvl(), firm = l > 3 ? 1.7 : 2.7, ears = LOUD && !mute && !letter(w) && canHear(w); let can = [];
  if (d === 'a') {
    if (l < 2 && PICK.has(w.id)) can.push('tile');
    if (!can.length || !fresh) can.push('pick');
    if (!fresh && hole(w)) can.push('gap');
    if (l > 1 && !fresh && hole(w) && w.a >= firm) can = w.a >= 3.5 ? ['fill'] : ['gap', 'fill'];
    if (ears && !(fresh && !l)) {
      can.push('ear');
      if (l && !fresh && typable(w)) can.push('dict');
      if (!fresh && !exam && chunks(w)) can.push(l > 2 && w.a >= 3 && opt('sent') && sentable(w) ? 'copy' : 'echo');
    }
  } else {
    if (chunks(w) && !exam) can.push('build');
    if (l && typable(w) && (l > 1 || w.b >= 1)) can.push('type');
    if (l > 2 && !exam && opt('sent') && sentable(w) && (l === 5 || w.b >= firm)) { can.push('sent'); if (w.b >= firm) can = can.filter(k => k !== 'build'); }
    if (!can.length || l < 2 || exam) can.push('word');
  }
  const k = mix(can, k => (used[k] || 0) * 2)[0];
  used[k] = (used[k] || 0) + 1;
  return { k, id: w.id, d };
}
function compose(step) {
  const { neu, old } = choice(step);
  if (!neu.length && !old.length) return null;
  const used = {}, q = [], ask = (w, d, f) => q.push(task(w, d, used, f)), side = w => w.a < w.b ? 'a' : w.b < w.a ? 'b' : 'ab'[rnd(2)], rest = [...old];
  for (let i = 0; i < neu.length; i += 3) {
    const part = neu.slice(i, i + 3);
    part.forEach(w => q.push({ k: 'meet', id: w.id })); shuffle([...part]).forEach(w => ask(w, 'a', true));
    rest.splice(0, 2).forEach(w => ask(w, side(w)));
  }
  // нові слова вдруге, вже німецькою, – між повтореннями
  neu.forEach((w, i) => { ask(w, 'b', true); rest.splice(0, Math.ceil(rest.length / (neu.length - i))).forEach(o => ask(o, side(o))); });
  rest.forEach(w => ask(w, side(w)));
  // те саме слово не йде двічі поспіль
  for (let i = 1; i < q.length - 1; i++) if (q[i].id === q[i - 1].id && q[i + 1].k !== 'meet') [q[i], q[i + 1]] = [q[i + 1], q[i]];
  // правила з недавніх помилок – по одному реченню, після перших вправ
  dueRules().forEach((r, i) => q.splice(Math.min(q.length, Math.ceil(q.length * (i + 1) / 3)), 0, { k: lvl() > 2 && opt('sent') ? 'sent' : 'build', id: r.id, d: 'b' }));
  const n = q.filter(s => s.k !== 'meet').length;
  if (step?.story) q.push({ k: 'scene', t: step.t, shown: 1 });
  return { kind: step ? 'les' : 'rev', key: step?.key || '', q, n, neu: neu.map(w => w.id), meets: neu.length };
}
// контрольна: усі ще не початі слова розділу, решта – впереміш, слабші частіше
function examOf(step) {
  const n = asksIn(step), used = {}, neu = step.w.filter(w => !w.n);
  const l = step.k === 'exam' ? shuffle([...step.w]).slice(0, n) : shuffle([...neu, ...mix(step.w.filter(w => w.n), w => pct(w) / 60)].slice(0, n));
  // наприкінці – цілі речення: з B1 їх пишемо, до того складаємо зі слів
  const write = lvl() > 2 && opt('sent'), can = write ? sentable : chunks, last = mix(l.filter(can), w => w.n ? 0 : .5).slice(0, step.k === 'exam' ? 8 : Math.min(5, Math.max(3, Math.round(n / 4))));
  const q = l.filter(w => !last.includes(w)).map((w, i) => task(w, 'ab'[i % 2], used, !w.n, true));
  return { kind: 'test', key: step.key, q: [...q, ...last.map(w => ({ k: write ? 'sent' : 'build', id: w.id, d: 'b' }))], n, neu: [], meets: 0 };
}
// key – крок шляху, без нього – повторення
function lesson(key) {
  const step = key && stepOf(key), old = key && kept();
  const l = old?.key === key ? old : step && step.k !== 'les' ? examOf(step) : compose(step);
  l ? openLes(l) : toast('Повторювати поки нічого. Спершу пройди урок.');
}
// урок зі слів, які людина вибрала у своєму тексті
const TEXT = 'text', lessonOf = l => openLes(compose({ k: 'les', key: TEXT, t: 'mine', w: l }));
function openLes(l) {
  enter(() => {
    ses = null; conj = null; quiz = null;
    les = l.v ? l : { v: 2, day: day(), lv: lvl(), ...l, all: l.q.length, done: 0, met: 0, tries: {}, miss: [], first: 0, asked: 0, open: false };
    warm(les.q.map(s => s.k === 'scene' ? scenePack(tale(s)) : packOf(find(s.id))));
    lastP = les.done / les.all * 100; show();
  });
}
function show() { keepLes(); render(); focusWord(); lesVoice(); rise(); }
// чотири слова на вибір: правильне, сусіди з уроку й слова тієї самої частини мови з інших тем, без спільних коренів у перекладі
const CLEAR = /^a0|^a1(furn|food|wear|body|nature|city)$/;   // у цих темах значення не перетинаються, тому варіанти беремо звідти ж
function picks(w) {
  const t = topicOf(w), rank = rankOf(w) < 0 ? lvl() : rankOf(w), out = [w.id], taken = new Set(stems(w.uk)), seen = new Set([short(w.uk)]);
  const pool = S.words.filter(o => o.id !== w.id && letter(o) === letter(w) && sort3(o) === sort3(w) && plain(o.de) !== plain(w.de) && (rankOf(o) < 0 || Math.abs(rankOf(o) - rank) < 2));
  const far = o => (les?.neu.includes(o.id) ? 0 : CLEAR.test(t) ? topicOf(o) === t ? .4 : 4 : topicOf(o) === t ? 3 : 1) + (phrase(o) === phrase(w) && doing(o) === doing(w) ? 0 : 1.2) + (rankOf(o) === rank ? 0 : .5);
  for (const o of mix(pool, far)) {
    const s = stems(o.uk), k = short(o.uk);
    if (!k || seen.has(k) || s.some(x => taken.has(x))) continue;
    seen.add(k); s.forEach(x => taken.add(x)); out.push(o.id);
    if (out.length === 4) break;
  }
  return shuffle(out);
}
// плитки: слова речення й одне-два зайвих
function bank(w) {
  const l = chunks(w), has = new Set(l.map(plain)), n = Math.min(2, Math.max(0, lvl() - 1));
  const extra = shuffle(visible()).slice(0, 60).flatMap(o => chunks(o) || []).filter(x => /^\p{Ll}{2,9}$/u.test(x) && !has.has(plain(x)));
  return shuffle([...l, ...[...new Set(shuffle(extra))].slice(0, n)]);
}

// ті самі слова, той самий початок, а не на місці одне-два: у німецькій так теж часто можна сказати, тож це не помилка
function close(a, b) {
  if (a[0] !== b[0] || [...a].sort().join(' ') !== [...b].sort().join(' ')) return false;
  const n = a.length, L = Array.from({ length: n + 1 }, () => Array(n + 1).fill(0));
  for (let i = n; i--;) for (let j = n; j--;) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  return L[0][0] >= n - (n > 5 ? 2 : 1);
}

/* ---------- відповіді ---------- */
// good: true – правильно, false – ні, null – слова ті самі, але порядок інший (слово не винне)
function mark(good) {
  const s = les.q[0], w = find(s.id), date = day(), l = today(), key = s.id + s.d, k = (les.tries[key] || 0) + 1, test = les.kind === 'test';
  s.was = structuredClone({ w: Object.fromEntries(FIELDS.map(f => [f, w[f]])), log: S.log[date] || null, les: { tries: les.tries, miss: les.miss, first: les.first, asked: les.asked } });   // для «Зарахувати»
  s.good = good; if (k === 1) { les.asked++; if (good || test && s.result === 'order') les.first++; }   // інший порядок слів контрольну не псує
  if (good === false && !les.miss.includes(s.id)) les.miss.push(s.id);
  // незнайоме слово в контрольній лишається новим, його навчить урок; знайоме прийде за тиждень на перевірку
  const skip = test && !w.n;
  S.log[date] = { ...l, r: l.r + 1, ...(!w.n && !(skip && !good) && { f: (l.f || 0) + 1 }) };
  if (w.rule) { ruled(w.id, good, les.miss.includes(s.id)); if (good === false) les.tries[key] = k; }
  else if (skip) { if (good) Object.assign(w, { a: 4, b: 4, n: 1, due: day(7) }); }
  else if (s.chk && good && k === 1) learned(w);
  else {
    w.n++;
    if (good === false) { slip(w, s.d); w.bad++; w.due = date; w.s = 0; les.tries[key] = k; }
    else if (good) {
      // слово щойно показали, тож перша відповідь важить як друга спроба
      grow(w, s.d, (les.neu.includes(s.id) && !w['u' + s.d] ? k + 1 : k) + (s.hint ? 1 : 0));
      if (s.k === 'type' && w.a < w.b) grow(w, 'a', 1);   // хто написав слово сам, той упізнає його й у тексті
    }
    // останнє завдання з цим словом: вирішуємо, коли воно повернеться
    if ((good !== false || k > 2 || test) && !les.q.slice(1).some(o => o.id === s.id)) plan(w, good === null || les.miss.includes(s.id));
  }
  buzz(good !== false); save();
}
function lesDone() {
  const l = today();
  S.log[day()] = { ...l, l: (l.l || 0) + 1 };
  if (les.kind === 'test') { les.res = Math.round(les.first / Math.max(1, les.asked) * 100); S.ts = { ...S.ts, [les.key]: Math.max(S.ts?.[les.key] || 0, les.res) }; }
  save();
}
// Стрілка вгорі вертає на один крок, доки на нове завдання ще не відповіли: нове слово можна вирішити інакше,
// а вправу – лише передивитися разом із поясненням, бо відповідь на неї вже зараховано
const remember = () => { les.prev = structuredClone({ ...les, prev: null }); };
const canBack = () => !!les?.prev && les.q.length > 0 && (!les.open || les.q[0].k === 'meet');
function lesBack() {
  if (!canBack()) return;
  les = les.prev; quiet();
  keepLes(); render(); ($('#go') || $('#focus'))?.focus({ preventScroll: true }); scrollTo(0, 0);
  if (!still.matches) ($('.deck .card') || $('.qst'))?.animate([{ transform: 'translateX(-32px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: SPRING });
}
// наступний крок; помилку в уроці питаємо ще раз за три кроки, але не більш як тричі
function lesNext(dx) {
  if (!les?.q.length) return;
  const s = les.q[0], { good } = s;
  if (s.k === 'meet' && !les.open) return reveal();
  if (s.k !== 'meet' && s.k !== 'scene' && good === undefined) return;
  remember();
  if (s.k === 'meet') { fly(false, +dx || 0, 'Вчити'); les.met++; }
  les.q.shift();
  if (good === false && les.kind !== 'test' && les.tries[s.id + s.d] < 3) les.q.splice(Math.min(3, les.q.length - (les.q.at(-1)?.k === 'scene' ? 1 : 0)), 0, { k: s.k, id: s.id, d: s.d, again: true });
  else les.done++;
  les.open = false;
  if (!les.q.length) lesDone();
  show();
}
// v – номер варіанта, слово чи написане
function lesDo(v) {
  const s = les?.q[0];
  if (!s || les.open || s.k === 'meet') return;
  const w = s.id && find(s.id);
  if (s.k === 'scene') { s.pick = +v; buzz(!+v); }
  else if (s.k === 'type' || s.k === 'dict') { s.typed = v.trim().slice(0, 80); s.result = judge(s.typed, w); mark(s.result === 'ok'); }
  else if (s.k === 'fill') { s.typed = v.trim().slice(0, 80); s.result = judgeForm(s.typed, w); mark({ ok: true, form: null, no: false }[s.result]); }
  else if (s.k === 'sent' || s.k === 'copy') { s.typed = v.trim().slice(0, 200); s.result = compare(s.typed, w).r; mark(wellSaid(s.result) ? true : s.result === 'no' ? false : null); }
  else if (s.k === 'build' || s.k === 'echo') {
    const l = chunks(w), mine = s.put.map(i => s.bank[i]);
    s.result = mine.join(' ') === l.join(' ') ? 'ok' : close(mine, l) ? 'order' : 'no';
    mark(s.result === 'ok' ? true : s.result === 'order' ? null : false);
  } else { s.typedId = v; mark(v === s.id); }
  les.open = true; keepLes(); reseat(render); if (s.k !== 'scene') lesVoice();
  $('#go')?.focus({ preventScroll: true });
}
// людина написала інше, але теж правильне: так вирішила вона сама («Зарахувати») або вчитель («Чому?»)
function recount() {
  const s = les?.q[0], w = s && find(s.id);
  if (!w || s.good === true || !s.was) return false;
  Object.assign(w, s.was.w); if (s.was.log) S.log[day()] = s.was.log; else delete S.log[day()];
  Object.assign(les, s.was.les); s.result = 'ok'; s.fixed = true; mark(true);
  return true;
}
const lesFix = () => { if (recount()) lesNext(); };
// «Вже знаю» під час знайомства: лишаємо одну перевірку німецькою, і якщо відповідь правильна, слово вивчене
function lesKnew(dx) {
  const s = les?.q[0], w = s?.k === 'meet' && find(s.id);
  if (!w) return;
  remember(); fly(true, +dx || 0, 'Вже знаю'); buzz(true);
  const n = les.q.length, keep = les.q.find(x => x.id === w.id && x.d === 'b');
  les.q = les.q.filter(x => x.id !== w.id || x === keep);
  if (keep) Object.assign(keep, { k: lvl() && typable(w) ? 'type' : 'word', chk: true });
  les.n -= n - 1 - les.q.length; les.all -= n - 1 - les.q.length; les.done++; les.met++; les.open = false;
  show();
}
const lesStop = () => { keepLes(); if (les && !les.q.length && les.kind !== 'rev') fresh1 = les.key; leave(() => { les = null; }); };

/* ---------- речення з плиток ---------- */
// s.put – номери плиток у реченні по порядку. Дотик ставить слово в кінець або прибирає, а перетягнути його можна в будь-яке місце
const building = () => { const s = les && !les.open && les.q[0]; return s && (s.k === 'build' || s.k === 'echo') ? s : null; };
const tileOf = i => $(`.slots .tl[data-id="${i}"]`) || $(`.bank .tl[data-id="${i}"]`);
// новий порядок: кожна плитка сама переїжджає зі старого місця на нове; at – звідки летить та, яку відпустили
function arrange(put, id, at) {
  const s = building(), was = s.bank.map((_, i) => i === id && at || tileOf(i).getBoundingClientRect());
  s.put = put; keepLes(); render();
  if (!still.matches) was.forEach((a, i) => {
    const e = tileOf(i), b = e.getBoundingClientRect(), dx = a.left - b.left + (a.width - b.width) / 2, dy = a.top - b.top + (a.height - b.height) / 2;
    if (Math.abs(dx) + Math.abs(dy) > 1) e.animate([{ transform: `translate(${dx}px,${dy}px) scale(${a.width / b.width})`, zIndex: 1 }, { transform: 'none', zIndex: 1 }], { duration: 300, easing: SPRING });
  });
}
function lesTile(i) {
  const s = building();
  if (!s) return;
  i = +i; arrange(s.put.includes(i) ? s.put.filter(x => x !== i) : [...s.put, i], i);
  ($(`.bank [data-id="${i}"]:not(:disabled)`) || $('.bank :not(:disabled)') || $('#go'))?.focus({ preventScroll: true });
}
// стрілками на клавіатурі слово переходить на сусіднє місце
function nudge(i, by) {
  const s = building(), at = s ? s.put.indexOf(i) : -1, to = at + by;
  if (at < 0 || to < 0 || to >= s.put.length) return;
  const put = s.put.filter(x => x !== i); put.splice(to, 0, i);
  arrange(put, i); $(`.slots [data-id="${i}"]`).focus({ preventScroll: true });
}
let held = null;                                 // плитка під пальцем: g – її копія, gap – порожнє місце в реченні, at – його номер (-1 – поза реченням)
document.addEventListener('pointerdown', e => {
  const t = building() && e.isPrimary && !e.button && e.target.closest('.build .tl:enabled');
  if (t) held = { t, id: +t.dataset.id, pid: e.pointerId, x: e.clientX, y: e.clientY, up: e.pointerType === 'mouse' ? 0 : 34, g: null, at: -1 };
});
function pickUp() {
  const { t, pid, up } = held, r = t.getBoundingClientRect(), g = held.g = t.cloneNode(true), gap = held.gap = document.createElement('span');
  Object.assign(held, { cx: r.left + r.width / 2, cy: r.top + r.height / 2 - up });
  g.className = 'tl held'; g.removeAttribute('data-act'); g.setAttribute('aria-hidden', 'true');
  Object.assign(g.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
  gap.className = 'tl gap'; Object.assign(gap.style, { width: r.width + 'px', height: r.height + 'px' });
  if (t.closest('.slots')) { held.at = [...t.parentElement.children].indexOf(t); t.before(gap); }
  t.classList.add('away'); held.spots = spots(); document.body.append(g);
  g.getBoundingClientRect(); g.style.translate = `0 ${-up}px`; g.style.scale = '1.06';   // над пальцем, щоб слово було видно
  try { document.documentElement.setPointerCapture(pid); } catch {}
  tap();
}
const others = () => [...document.querySelectorAll('.slots .tl:not(.gap,.away)')];
// для кожного номера – де в реченні буде порожнє місце (центр, від кута речення); рахуємо раз, коли слово піднято
function spots() {
  const { gap, at } = held, box = $('.slots'), l = others();
  const out = [...l, null].map(t => { box.insertBefore(gap, t); return [gap.offsetLeft + gap.offsetWidth / 2, gap.offsetTop + gap.offsetHeight / 2]; });
  if (at < 0) gap.remove(); else box.insertBefore(gap, l[at] || null);
  return out;
}
// слово стане туди, де порожнє місце найближче до нього; -1 – воно поза реченням
function placeAt(cx, cy) {
  const r = $('.slots').getBoundingClientRect(), b = $('.bank').getBoundingClientRect(), more = held.at < 0 ? 0 : 10;
  if (cy < r.top - 80 - more || cy > Math.max(r.bottom + 4, (r.bottom + b.top) / 2) + more) return -1;
  const far = held.spots.map(([x, y]) => Math.hypot(cx - r.left - x, (cy - r.top - y) * 2.5));
  return far.indexOf(Math.min(...far));
}
// сусіди розсуваються
function openGap(at) {
  const l = others(), was = l.map(t => t.getBoundingClientRect());
  l.forEach(t => t.getAnimations().forEach(a => a.cancel()));
  if (at < 0) held.gap.remove(); else $('.slots').insertBefore(held.gap, l[at] || null);
  held.at = at; tap();
  if (!still.matches) l.forEach((t, i) => { const b = t.getBoundingClientRect(), dx = was[i].left - b.left, dy = was[i].top - b.top; if (dx || dy) t.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 220, easing: SPRING }); });
}
document.addEventListener('pointermove', e => {
  if (!held || e.pointerId !== held.pid) return;
  const dx = e.clientX - held.x, dy = e.clientY - held.y;
  if (!held.g) { if (Math.hypot(dx, dy) < 7) return; if (!building() || !held.t.isConnected) { held = null; return; } pickUp(); }
  held.g.style.transform = `translate(${dx}px,${dy}px)`;
  const at = building() ? placeAt(held.cx + dx, held.cy + dy) : -1;
  if (building() && at !== held.at) openGap(at);
});
const letGo = e => {
  if (!held || e.pointerId !== held.pid) return;
  const { g, id, at } = held, s = building(); held = null;
  if (!g) return;                                // просто дотик: спрацює звичайне натискання
  const r = g.getBoundingClientRect(); g.remove();
  eatClick = true; setTimeout(() => { eatClick = false; }, 60);
  if (!s) return;
  const put = s.put.filter(x => x !== id);
  if (e.type === 'pointercancel') return arrange(s.put, id, r);
  if (at >= 0) put.splice(at, 0, id);
  arrange(put, id, r);
};
document.addEventListener('pointerup', letGo); document.addEventListener('pointercancel', letGo);
// які слова стоять на своїх місцях: найдовший спільний порядок відповіді й правильного речення
function inPlace(a, b) {
  const n = a.length, m = b.length, L = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0)), mine = new Set(), good = new Set();
  for (let i = n; i--;) for (let j = m; j--;) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  for (let i = 0, j = 0; i < n && j < m;) if (a[i] === b[j]) { mine.add(i++); good.add(j++); } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
  return { mine, good };
}

const tale = s => storyOf(s.t, les.lv);
function lesMore() {
  const s = les?.q[0];
  if (s?.k !== 'scene' || s.shown >= tale(s).lines.length) return;
  s.shown++; keepLes(); render(); lesVoice();
  scrollTo({ top: document.documentElement.scrollHeight, behavior: still.matches ? 'auto' : 'smooth' }); $('#go')?.focus({ preventScroll: true });
}
const clean = t => t.replace(/\[([^|\]]+)\|[^\]]+\]/g, '$1');
// торкнулися підкресленого слова в сцені
function gloss(id) {
  const [i, k] = id.split('.'), t = [...tale(les.q[0]).lines[i].de.matchAll(/\[([^|\]]+)\|([^\]]+)\]/g)][k];
  const b = $(`.gl[data-id="${id}"]`), on = b.classList.contains('on');
  document.querySelectorAll('.gt').forEach(e => e.remove()); document.querySelectorAll('.gl.on').forEach(e => e.classList.remove('on'));
  if (on) return;                                  // друге торкання ховає переклад
  b.classList.add('on'); b.closest('p').insertAdjacentHTML('afterend', `<span class="gt" role="status"><b lang="de">${esc(t[1])}</b> – ${esc(t[2])}</span>`);
}
// діалоги пронумеровано за рівнями, по десять на рівень
const scenePack = c => { const l = SCENES.filter(s => s.lv === c.lv); return 's' + (LEVELS.indexOf(c.lv) * 10 + l.indexOf(c)); };
const lineSay = (i, auto) => { const c = tale(les.q[0]); return say(clean(c.lines[i].de), auto, false, scenePack(c)); };
// «Зараз не можу слухати»: решта вправ на слух у цьому уроці стає звичайними
function deaf(gone) {
  if (!les?.q.length) return;
  quiet();
  les.q = les.q.map((s, i) => !BY_EAR(s.k) || !i && les.open ? s : { k: s.k !== 'ear' && hole(find(s.id)) ? 'gap' : 'pick', id: s.id, d: s.d, ...(s.again && { again: true }) });
  if (gone) toast('Голос зараз недоступний, тож замість слуху – звичайні вправи.');
  show();
}
function lesVoice() {
  const s = les?.q[0];
  if (!s || !LOUD || mute && (les.open || !BY_EAR(s.k))) return;
  const w = s.id && find(s.id);
  if (s.id && !w) return;
  if (s.k === 'scene') { if (!les.open) lineSay(s.shown - 1, true); }
  else if (!les.open && BY_EAR(s.k)) (/^(echo|copy)$/.test(s.k) ? sayEx(w, true) : sayWord(w, true)).then(ok => { if (ok === false && les?.q[0] === s && !les.open) deaf(true); });
  else if (les.open && ['gap', 'build', 'fill', 'sent', 'echo', 'copy'].includes(s.k)) sayEx(w, true);
  else if (les.open ? s.k !== 'meet' : ['meet', 'pick', 'tile'].includes(s.k)) sayWord(w, true);
}

/* ---------- екрани уроку ---------- */
// що зараз: знайомство, вправа, питання контрольної чи діалог – кожне зі своїм лічильником
const lesLabel = s => find(s.id)?.rule ? `Правило з твоєї помилки: ${esc(find(s.id).de)}` : s.k === 'meet' ? `Нове слово ${les.met + 1} з ${les.meets}` : s.k === 'scene' ? 'Діалог' : s.again ? 'Ще раз те, що не вийшло' : `${les.kind === 'test' ? 'Питання' : 'Вправа'} ${les.asked + (les.open ? 0 : 1)} з ${les.n}`;
function lesView() {
  les.q = les.q.filter(s => !s.id || find(s.id));   // слово могли видалити, наприклад, у другій вкладці
  if (!les.q.length) return lesEnd();
  const s = les.q[0], o = les.open, top = topRow(les.done / les.all * 100, '', 'lesStop', { back: canBack() }), label = lesLabel(s);
  if (s.k === 'scene') return sceneView(s, top, label);
  const w = find(s.id), good = s.good !== false, flag = meta(w) ? flagBtn(w.id) : '';
  if (s.k === 'meet') return `<section class="study cards">${top}<p class="lab">${label}</p>${wordCard(w, 'a', o, { corner: o ? flag : '', more: les.q.filter(x => x.k === 'meet').length - 1, know: 'Вже знаю', again: 'Вчити' })}
<div class="acts">${o ? '<button class="btn quiet" data-act="lesKnew">Вже знаю</button><button class="btn" data-act="lesNext" id="go">Вчити</button>' : '<button class="btn quiet one" data-act="reveal">Показати переклад</button>'}</div></section>`;
  const done = o && { pick: s.typedId, right: s.id }, known = about(w), title = good ? 'Правильно' : 'Запам’ятай', fb = o ? feedback(good, title, known + (s.k === 'gap' || good ? '' : exHtml(w)), 'lesNext', '', flag) : '';
  const de = wordP(w.de, 'lang="de"', deHtml(w, true)) + listenBtn(false);
  if (s.k === 'pick') {
    s.opts ||= picks(w);
    return stage({ top, label, ask: letter(w) ? 'Як це читається?' : 'Що це означає?', body: de, acts: `<div class="ops">${s.opts.map(id => optBtn('lesDo', id, esc(short(find(id).uk) || find(id).uk), '', done)).join('')}</div>`, fb });
  }
  if (s.k === 'ear') {
    // на A0 і A1 слово з малюнком вибираємо за картинкою
    const pics = lvl() < 2 && PICK.has(w.id); s.opts ||= pics ? pictures(w) : picks(w);
    return stage({ cls: 'hark', top, label, ask: o ? '' : pics ? 'Послухай і вибери картинку' : 'Послухай. Що це означає?', body: o ? de : EARS,
      acts: `<div class="ops ${pics ? 'two' : ''}">${s.opts.map(id => pics ? tileBtn('lesDo', find(id), done) : optBtn('lesDo', id, esc(short(find(id).uk) || find(id).uk), '', done)).join('')}</div>${o ? '' : DEAF}`, fb });
  }
  if (s.k === 'tile') {
    s.opts ||= pictures(w);
    return stage({ top, label, ask: 'Вибери картинку', body: de, acts: `<div class="ops two">${s.opts.map(find).filter(Boolean).map(x => tileBtn('lesDo', x, done)).join('')}</div>`, fb });
  }
  if (s.k === 'word') {
    s.opts ||= picks(w);
    return stage({ top, label, ask: letter(w) ? 'Які це букви?' : 'Як це німецькою?', body: `${photo(w)}${wordP(w.uk)}`, acts: `<div class="ops">${s.opts.map(id => optBtn('lesDo', id, deHtml(find(id)), '', done)).join('')}</div>`, fb });
  }
  if (s.k === 'gap') {
    s.opts ||= options(w);
    return stage({ top, label, ask: 'Встав слово', body: `${gapLine(w, o)}<p class="soft">${esc(w.exUk)}</p>`, acts: `<div class="ops">${s.opts.map(([id, t]) => optBtn('lesDo', id, esc(t), 'lang="de"', done)).join('')}</div>`, fb });
  }
  if (s.k === 'build' || s.k === 'echo') return buildStage({ s, w, o, top, label, flag, ear: s.k === 'echo' });
  const send = { w, o, top, label, yes: 'lesNext', no: 'lesNext', fix: 'lesFix', skip: 'lesGive', flag };
  if (s.k === 'fill') return formStage({ s, ...send });
  if (s.k === 'sent' || s.k === 'copy') return sentStage({ s, ...send, hint: les.kind !== 'test' && s.k === 'sent', ear: s.k === 'copy' });
  return typeStage({ ...send, typed: s.typed, result: s.result, hear: s.k === 'dict', deaf: s.k === 'dict' });
}
function buildStage({ s, w, o, top, label, flag, ear }) {
  s.bank ||= bank(w); s.put ||= [];
  // після відповіді зелені ті слова, що на місці, а в правильному реченні підкреслено решту
  const ok = o && (s.fixed ? { mine: new Set(s.put.keys()), good: new Set(chunks(w).keys()) } : inPlace(s.put.map(i => s.bank[i]), chunks(w))), right = o && w.ex.trim().split(' ').map((t, i) => ok.good.has(i) ? esc(t) : `<u>${esc(t)}</u>`).join(' ');
  const slots = `<div class="slots" role="group" aria-label="Твоє речення">${s.put.map((i, k) => `<button class="tl ${o ? ok.mine.has(k) ? 'fine' : 'bad' : ''}" lang="de" data-act="lesTile" data-id="${i}" ${o ? 'disabled' : ''}>${esc(s.bank[i])}${o && !ok.mine.has(k) ? `<span class="hid" lang="${LANG}">, не на місці</span>` : ''}</button>`).join('')}${s.put.length ? '' : '<p class="tip">Торкайся слів або тягни їх сюди</p>'}</div>`;
  return stage({ cls: 'build', top, label, ask: ear ? 'Склади речення, яке чуєш' : 'Склади речення німецькою', body: `${ear && !o ? EARS : `<p class="line">${esc(w.exUk)}</p>`}${slots}`,
    acts: o ? '' : `<div class="bank" lang="de">${s.bank.map((t, i) => `<button class="tl" data-act="lesTile" data-id="${i}" ${s.put.includes(i) ? 'disabled' : ''}>${esc(t)}</button>`).join('')}</div><div class="acts"><button class="btn one" data-act="lesDo" data-id="." id="go" ${s.put.length >= Math.min(chunks(w).length, 2) ? '' : 'disabled'}>Перевірити</button></div>${ear ? DEAF : ''}`,
    fb: o ? feedback(s.result === 'ok', { ok: 'Правильно', order: 'Майже! Звичний порядок такий', no: 'Правильно так' }[s.result], `${s.result === 'ok' ? '' : `<p class="right" lang="de">${right}</p>`}${about(w)}${whyHtml(s)}`, 'lesNext', s.result === 'no' ? whyBtn(s) : '', flag) : '' });
}
function sceneView(s, top, label) {
  const c = tale(s), all = s.shown >= c.lines.length, o = les.open;
  s.opts ||= shuffle([0, 1, 2]);
  const line = (l, i) => {
    const name = { S: 'Slivko', M: 'Mila' }[l.who] || l.name; let k = 0;
    return `<li class="${l.who === 'S' ? 'me' : ''} ${i === s.shown - 1 && !o ? 'now' : ''}"><div><small lang="de">${esc(name)}</small><p lang="de">${l.de.split(/(\[[^\]]+\][^\s[]*)/).map(t => t[0] === '[' ? `<span class="nb"><button class="gl" data-act="gloss" data-id="${i}.${k++}">${esc(t.slice(1, t.indexOf('|')))}</button>${esc(t.slice(t.indexOf(']') + 1))}</span>` : esc(t)).join('')}</p></div>${LOUD ? `<button class="ic" data-act="lineSay" data-id="${i}" aria-label="Послухати репліку" title="Послухати">${SOUND}</button>` : ''}</li>`;
  };
  return `<section class="study scn">${top}<p class="lab">${label}</p>
<div class="chat"><h1 id="focus" tabindex="-1">${esc(c.title)}</h1><ul class="talk">${c.lines.slice(0, s.shown).map(line).join('')}</ul>${s.shown === 1 ? '<p class="tip">Торкнися підкресленого слова, щоб побачити переклад</p>' : ''}</div>
${!all ? '<div class="acts"><button class="btn one" data-act="lesMore" id="go">Далі</button></div>'
    : `<div class="ops"><p class="ask">${esc(c.q)}</p>${s.opts.map(i => optBtn('lesDo', String(i), esc(c.opts[i]), '', o && { pick: String(s.pick), right: '0' })).join('')}</div>${o ? '<div class="acts"><button class="btn one" data-act="lesNext" id="go">Завершити урок</button></div>' : ''}`}</section>`;
}
function lesEnd() {
  const { kind, key, neu, first, asked, n, miss, res } = les, bad = miss.map(find).filter(w => w && !w.rule), step = key && stepOf(key), ok = `${first} з ${asked}`;
  if (kind === 'test') {
    const pass = res >= PASS, exam = step?.k === 'exam', l = LEVELS[les.lv];
    return endView({ p: res, cat: pass, title: pass ? exam ? `Рівень ${l} складено!` : 'Розділ зараховано' : 'Ще трохи', lead: pass ? exam ? 'Вивчене приходитиме на повторення й далі.' : `«${secName(step)}» позаду.` : `Для заліку треба ${PASS}%. Помилки прийдуть у найближчих уроках, а контрольну можна перескласти будь-коли.`,
      nums: [[asked, pl(asked, 'питання', 'питання', 'питань')], [ok, 'правильно'], dayFact()], list: bad, acts: `${pass && exam && READY[les.lv + 1] ? next1() : ''}<button class="btn ${pass && exam && READY[les.lv + 1] ? 'quiet' : ''}" data-act="lesStop">Готово</button>` });
  }
  const more = kind === 'rev' && waiting(), ahead = kind === 'les' && path().now;
  return endView({ p: asked ? Math.round(first / asked * 100) : 100, title: kind === 'rev' ? 'Повторено' : 'Урок пройдено', lead: !ahead ? more ? `Ще ${words(more)} ${pl(more, 'чекає', 'чекають', 'чекають')} на повторення.` : 'На сьогодні повторювати більше нічого.' : ahead.k === 'les' ? 'Завтра ці слова повернуться на повторення.' : `Далі – ${ahead.k === 'exam' ? 'іспит' : 'контрольна за розділом'}.`,
    nums: [kind === 'rev' ? [n, pl(n, 'вправа', 'вправи', 'вправ')] : [neu.length, pl(neu.length, 'нове слово', 'нові слова', 'нових слів')], [ok, 'з першої спроби'], dayFact()], list: bad,
    acts: `<button class="btn" data-act="lesStop">Готово</button>${more ? '<button class="btn quiet" data-act="lesson">Повторити ще</button>' : ''}` });
}
