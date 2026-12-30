/* ---------- урок дня ---------- */
// Одна кнопка на 5 хвилин: знайомить із новими словами, перевіряє їх і ті, що час повторити, щоразу іншим завданням, а наприкінці сцена з котом.
// Крок: k – вид, id – слово, d – напрямок (a – з німецької, b – з української). Види: meet – знайомство, pick – вибери переклад, tile – вибери малюнок,
// word – вибери німецьке слово, gap – встав у речення, build – склади речення, type – напиши, scene – сцена
let les = null;
// незакінчений урок лишається на цьому пристрої до кінця дня
const keepLes = () => device('-les', les?.q.length ? JSON.stringify(les) : '');
const kept = () => { try { const d = JSON.parse(device('-les') || 'null'); return d && d.day === day() && d.lv === lvl() && d.q.length && d.q.every(s => !s.id || find(s.id)) ? d : null; } catch { return null; } };

/* ---------- сцени ---------- */
const scenes = l => SCENES.filter(s => s.lv === LEVELS[l]);
const scDone = l => S.sc?.[LEVELS[l]] || 0;        // скільки сцен рівня вже пройдено
const sceneAt = (n = scDone(lvl()), l = scenes(lvl())) => l.length ? { ...l[n % l.length], no: n % l.length + 1, of: l.length } : null;

/* ---------- які слова беремо ---------- */
function choice() {
  const size = opt('round'), pool = visible(), sc = sceneAt();
  // повторюємо спершу ті, що чекають найдовше: на моделі 60 днів так пам’ятаєш на 14% більше слів, ніж у випадковому порядку
  const due = shuffle(pool.filter(isDue)).sort((x, y) => x.due < y.due ? -1 : x.due > y.due ? 1 : 0);
  // нових – третина уроку, а поки повторювати нічого – половина
  const few = Math.ceil(size * .3), n = Math.min(due.length >= size - few ? few : Math.min(Math.ceil(size / 2), size - due.length), quota());
  // спершу власне чи незнайоме з тесту, далі слова майбутньої сцени, решта – з тієї самої теми
  const want = newbies(pool), own = want.filter(w => !meta(w) || chosen(w)).slice(0, Math.ceil(n / 3)), key = want.filter(w => rankOf(w) === lvl() && sc?.words.includes(w.de));
  const t = topicOf(key[0] || own[0] || want[0] || {}), neu = [...new Set([...own, ...key, ...want.filter(w => topicOf(w) === t), ...want])].slice(0, n);
  const old = [...due, ...mix(pool.filter(w => w.n && !isDue(w)), w => pct(w) / 25)].slice(0, size - neu.length);
  return { neu, old, sc };
}
const minutes = ({ neu, old }) => Math.max(2, Math.round((neu.length * 3 + old.length + 1) * .3));

/* ---------- завдання ---------- */
// речення по словах; null – задовге, закоротке або з кількох речень
function chunks(w) {
  if (!w.ex || !w.exUk || letter(w)) return null;
  const s = w.ex.trim().replace(/[.!?]+$/, ''), l = s.split(' ');
  return /[.?!…:;–„“"]/.test(s) || l.length < 3 || l.length > 9 ? null : l;
}
// вид, якого в цьому уроці було найменше
function task(w, d, used, fresh) {
  const l = lvl(), can = [];
  if (d === 'a') {
    if (l < 2 && PICK.has(w.id)) can.push('tile');
    if (!can.length || !fresh) can.push('pick');
    if (!fresh && hole(w)) can.push('gap');
  } else {
    if (chunks(w)) can.push('build');
    if (l && !letter(w) && !w.de.includes(' … ') && tidyDe(w).length < 17 && (l > 1 || w.b >= 1)) can.push('type');
    if (!can.length || l < 2) can.push('word');
  }
  const k = mix(can, k => (used[k] || 0) * 2)[0];
  used[k] = (used[k] || 0) + 1;
  return { k, id: w.id, d };
}
function compose() {
  const { neu, old, sc } = choice();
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
  if (sc) q.push({ k: 'scene', n: scDone(lvl()), shown: 1 });
  return { day: day(), lv: lvl(), q, n: q.length, done: 0, used, neu: neu.map(w => w.id), old: old.map(w => w.id), tries: {}, miss: [], first: 0, asked: 0, was: remembered(), open: false, mood: '' };
}
function lesson() {
  const l = kept() || compose();
  if (!l) return S.words.length ? toast('Тут немає слів для уроку. Увімкни теми в налаштуваннях.') : openForm();
  ses = null; conj = null; quiz = null; les = l;
  if (view() !== 'learn') location.hash = '#learn';
  show();
}
let hush = 0;   // щоб слово-відповідь встигло прозвучати перед наступним
function show() {
  keepLes(); render(); focusWord(); rise();
  const s = les.q[0], t = hush; hush = 0;
  if (t) setTimeout(() => { if (s && les?.q[0] === s && !les.open) lesVoice(); }, t); else lesVoice();
}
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
  const s = les.q[0], w = find(s.id), date = day(), l = today(), key = s.id + s.d, k = (les.tries[key] || 0) + 1;
  S.log[date] = { ...l, r: l.r + 1, ...(!w.n && { f: (l.f || 0) + 1 }) };
  w.n++; les.mood = good === false ? 'no' : 'yes'; s.good = good; if (k === 1) les.asked++;
  if (good === false) {
    slip(w, s.d); w.bad++; w.due = date; w.s = 0; les.tries[key] = k;
    if (!les.miss.includes(s.id)) les.miss.push(s.id);
  } else {
    // слово щойно показали, тож перша відповідь важить як друга спроба
    if (good) { grow(w, s.d, les.neu.includes(s.id) && !w['u' + s.d] ? k + 1 : k); if (s.k === 'type' && w.a < w.b) grow(w, 'a', 1); }   // хто написав слово сам, той упізнає його й у тексті
    if (k === 1 && good) les.first++;
  }
  // останнє завдання з цим словом: вирішуємо, коли воно повернеться
  if ((good !== false || k > 2) && !les.q.slice(1).some(o => o.id === s.id)) plan(w, good === null || les.miss.includes(s.id));
  buzz(good !== false); save();
}
const lesDone = () => { const l = today(), lv = LEVELS[les.lv]; S.log[day()] = { ...l, l: (l.l || 0) + 1 }; if (les.scene) S.sc = { ...S.sc, [lv]: scDone(les.lv) + 1 }; save(); };
// наступний крок; помилку питаємо ще раз за три кроки, але не більш як тричі
function lesNext() {
  if (!les?.q.length) return;
  const s = les.q[0], good = s.good;
  if (s.k !== 'scene' && s.k !== 'meet' && good === undefined) return;
  fly(good !== false, 0, s.k === 'meet' ? '' : good ? 'Правильно!' : good === null ? 'Майже' : 'Ще раз');
  les.q.shift();
  if (good === false && les.tries[s.id + s.d] < 3) les.q.splice(Math.min(3, les.q.length - (les.q.at(-1)?.k === 'scene' ? 1 : 0)), 0, { k: s.k, id: s.id, d: s.d });
  else les.done++;
  les.open = false;
  if (!les.q.length) lesDone();
  show();
}
// v – номер варіанта, слово чи написане
function lesDo(v) {
  const s = les?.q[0];
  if (!s || les.open) return;
  const w = s.id && find(s.id);
  if (s.k === 'scene') { s.pick = +v; les.scene = true; les.open = true; les.mood = +v ? 'no' : 'yes'; buzz(!+v); }
  else if (s.k === 'type') { s.typed = v.trim().slice(0, 80); s.result = judge(s.typed, w); mark(s.result === 'ok'); les.open = true; }
  else if (s.k === 'build') {
    const l = chunks(w), mine = s.put.map(i => s.bank[i]);
    s.result = mine.join(' ') === l.join(' ') ? 'ok' : close(mine, l) ? 'order' : 'no';
    mark(s.result === 'ok' ? true : s.result === 'order' ? null : false); les.open = true;
  } else {
    s.typedId = v; mark(v === s.id);
    if (s.good && s.k !== 'gap') {                 // правильний вибір: одразу далі
      if (s.k === 'word' && TTS && !mute) { say(spoken(w), true); hush = 1100; }
      return lesNext();
    }
    les.open = true;
  }
  keepLes(); render(); turn(); if (s.k !== 'scene') { lesVoice(); whole(); }
  $('#go')?.focus({ preventScroll: true });
}
// «Зарахувати»: людина написала інше, але теж правильне слово
function lesFix() {
  const s = les?.q[0], w = s && find(s.id);
  if (!w || s.good !== false) return;
  const key = s.id + s.d;
  w.bad = Math.max(0, w.bad - 1); les.tries[key]--; if (!les.tries[key]) { delete les.tries[key]; les.miss = les.miss.filter(id => id !== s.id); les.first++; }
  w[s.d] = w['s' + s.d]; w['u' + s.d] = ''; grow(w, s.d, 1); s.good = true; les.mood = 'yes';
  if (!les.q.slice(1).some(o => o.id === s.id)) plan(w, false);
  save(); lesNext();
}
// «Вже знаю» під час знайомства: на місце слова приходить інше нове
function lesKnew() {
  const s = les?.q[0], w = s?.k === 'meet' && find(s.id);
  if (!w) return;
  learned(w); fly(true); buzz(true);
  const ids = [...les.neu, ...les.old], other = newbies(visible()).find(o => !ids.includes(o.id));
  const n = les.q.length;
  les.q = les.q.flatMap(x => x.id !== w.id ? x : !other ? [] : x.k === 'meet' ? { k: 'meet', id: other.id } : task(other, x.d, les.used, true));
  les.n -= n - les.q.length; les.neu = les.neu.flatMap(id => id !== w.id ? id : other ? other.id : []);
  save();
  if (!les.q.length || les.q.length === 1 && les.q[0].k === 'scene' && !les.neu.length && !les.old.length) return lesStop();
  show();
}
const lesStop = () => { keepLes(); les = null; if (TTS) speechSynthesis.cancel(); render(); scrollTo(0, 0); };
// плитка: поставити в речення або прибрати
function lesTile(i) {
  const s = les?.q[0];
  if (s?.k !== 'build' || les.open) return;
  i = +i; s.put = s.put.includes(i) ? s.put.filter(x => x !== i) : [...s.put, i];
  keepLes(); render(); ($(`.bank [data-id="${i}"]:not(:disabled)`) || $('.bank :not(:disabled)') || $('#go'))?.focus({ preventScroll: true });
}
function lesMore() {
  const s = les?.q[0], l = s && sceneAt(s.n).lines;
  if (s?.k !== 'scene' || s.shown >= l.length) return;
  s.shown++; keepLes(); render(); lesVoice();
  scrollTo({ top: document.documentElement.scrollHeight, behavior: still.matches ? 'auto' : 'smooth' }); $('#go')?.focus({ preventScroll: true });
}
const clean = t => t.replace(/\[([^|\]]+)\|[^\]]+\]/g, '$1');
// торкнулися підкресленого слова в сцені
function gloss(id) {
  const [i, k] = id.split('.'), t = [...sceneAt(les.q[0].n).lines[i].de.matchAll(/\[([^|\]]+)\|([^\]]+)\]/g)][k];
  const b = $(`.gl[data-id="${id}"]`), on = b.classList.contains('on');
  document.querySelectorAll('.gt').forEach(e => e.remove()); document.querySelectorAll('.gl.on').forEach(e => e.classList.remove('on'));
  if (on) return;                                  // друге торкання ховає переклад
  b.classList.add('on'); b.closest('p').insertAdjacentHTML('afterend', `<span class="gt" role="status"><b lang="de">${esc(t[1])}</b> – ${esc(t[2])}</span>`);
  if (TTS && !mute) say(t[1], true);
}
const lineSay = i => say(clean(sceneAt(les.q[0].n).lines[i].de));
function lesVoice() {
  const s = les?.q[0];
  if (!s || !TTS || mute) return;
  const w = s.id && find(s.id);
  if (s.k === 'scene') { if (!les.open) say(clean(sceneAt(s.n).lines[s.shown - 1].de), true); }
  else if (les.open ? s.k === 'gap' || s.k === 'build' : false) say(w.ex, true);
  else if (les.open || s.k === 'meet' || s.k === 'pick' || s.k === 'tile') say(spoken(w), true);
}

/* ---------- екрани уроку ---------- */
const optBtn = (id, html, x = '') => `<button class="btn quiet" data-act="lesDo" data-id="${esc(id)}" ${x}>${html}</button>`;
function lesView() {
  if (!les.q.length) return lesEnd();
  const s = les.q[0], o = les.open;
  const top = `<div class="top"><div class="track" role="progressbar" aria-label="Урок" aria-valuemin="0" aria-valuemax="${les.n}" aria-valuenow="${les.done}"><i style="width:${les.done / les.n * 100}%"></i></div><span>${les.done} з ${les.n}</span>${TTS ? `<button class="ic" data-act="mute" aria-pressed="${!mute}" aria-label="Автоматичне озвучення" title="${mute ? 'Озвучення вимкнено' : 'Озвучення ввімкнено'}">${mute ? MUTED : SOUND}</button>` : ''}<button class="ic" data-act="lesStop" aria-label="Вийти з уроку" title="Вийти">${CROSS}</button></div>`;
  if (s.k === 'scene') return sceneView(s, top);
  const w = find(s.id), bad = o && s.good === false, next = `<button class="btn one" data-act="lesNext" id="go">Далі</button>`;
  const flag = meta(w) && (o || s.k === 'meet') ? `<button class="ic flag" data-act="bug" data-id="${esc(w.id)}" aria-label="Помилка в слові" title="Помилка в слові">${FLAG}</button>` : '';
  const german = () => wordP(w.de, 'lang="de"', deHtml(w)), mine = t => `<p class="verdict bad" role="status">Твоя відповідь: ${t}</p>`;
  const full3 = `${letter(w) ? '' : pic(w)}<p class="uk">${esc(w.uk)}</p>${exHtml(w)}`;
  let body, acts, corner = flag, cls = 'by-gap';
  if (s.k === 'meet') {
    corner = `<button class="knew" data-act="lesKnew">${TICK}Вже знаю</button>${flag}`;
    body = `<div id="focus" tabindex="-1"><p class="ask">${phrase(w) ? 'Новий вираз' : letter(w) ? 'Нові букви' : 'Нове слово'}</p>${letter(w) ? '' : pic(w)}${german()}<p class="uk">${esc(w.uk)}</p>${listenBtn()}${verb(w)}${exHtml(w)}</div>`;
    acts = '<button class="btn one" data-act="lesNext" id="go">Запам’ятаю</button>';
  } else if (s.k === 'pick') {
    s.opts ||= picks(w);
    body = `<div id="focus" tabindex="-1"><p class="ask">${letter(w) ? 'Як це читається?' : 'Що це означає?'}</p>${german()}${listenBtn(false)}</div>${bad ? `<div class="ans" tabindex="-1">${mine(esc(short(find(s.typedId)?.uk || '')))}${full3}</div>` : ''}`;
    acts = o ? next : s.opts.map(id => optBtn(id, esc(short(find(id).uk) || find(id).uk))).join('');
  } else if (s.k === 'tile') {
    s.opts ||= pictures(w); cls = 'by-pick';
    body = `<div id="focus" tabindex="-1"><p class="ask">Вибери картинку</p>${german()}${listenBtn(false)}</div>${bad ? `<div class="ans" tabindex="-1">${mine(esc(find(s.typedId)?.uk || ''))}${full3}</div>` : ''}`;
    acts = o ? next : s.opts.map(find).filter(Boolean).map(x => `<button class="tile" data-act="lesDo" data-id="${esc(x.id)}" aria-label="${esc(x.uk)}">${pic(x)}</button>`).join('');
  } else if (s.k === 'word') {
    s.opts ||= picks(w);
    body = `<div id="focus" tabindex="-1"><p class="ask">${letter(w) ? 'Які це букви?' : 'Як це німецькою?'}</p>${letter(w) || bad ? '' : pic(w)}${wordP(w.uk)}</div>${bad ? `<div class="ans" tabindex="-1">${mine(`<s lang="de">${esc(full(find(s.typedId) || w))}</s>`)}${german()}${listenBtn(false)}${exHtml(w)}</div>` : ''}`;
    acts = o ? next : s.opts.map(id => optBtn(id, deHtml(find(id)))).join('');
  } else if (s.k === 'gap') {
    const h = hole(w), form = w.ex.slice(h.at, h.at + h.len);
    s.opts ||= options(w);
    body = `<div id="focus" tabindex="-1"><p class="ask">Встав слово</p>${o ? pic(w) : ''}<p class="line" lang="de">${esc(w.ex.slice(0, h.at))}<span class="hole ${o ? 'on' : ''}">${o ? esc(form) : '&nbsp;'.repeat(9)}</span>${esc(w.ex.slice(h.at + h.len))}</p><p class="soft">${esc(w.exUk)}</p></div>${o ? `<div class="ans" tabindex="-1">${bad ? mine(`<s lang="de">${esc(s.opts.find(([id]) => id === s.typedId)?.[1] || '')}</s>`) : '<p class="verdict" role="status">Правильно!</p>'}<p class="uk">${deHtml(w)} – ${esc(w.uk)}</p></div>` : ''}`;
    acts = o ? next : s.opts.map(([id, t]) => optBtn(id, esc(t), 'lang="de"')).join('');
  } else if (s.k === 'build') {
    s.bank ||= bank(w); s.put ||= []; cls = 'by-build';
    const good = chunks(w);
    body = `<div id="focus" tabindex="-1"><p class="ask">Склади речення німецькою</p><p class="line">${esc(w.exUk)}</p></div><div class="slots ${o ? s.result : ''}" lang="de" aria-label="Твоє речення">${s.put.map(i => `<button class="tl" data-act="lesTile" data-id="${i}" ${o ? 'disabled' : ''}>${esc(s.bank[i])}</button>`).join('')}</div>${o ? `<div class="ans" tabindex="-1"><p class="verdict ${s.result === 'ok' ? '' : 'bad'}" role="status">${{ ok: 'Правильно!', order: 'Майже! Слова ті самі, звичний порядок такий:', no: 'Правильно так:' }[s.result]}</p>${s.result === 'ok' ? '' : `<p class="ex" lang="de">${esc(w.ex)}</p>`}<p class="uk">${deHtml(w)} – ${esc(w.uk)}</p></div>` : ''}`;
    acts = o ? next : `<div class="bank" lang="de">${s.bank.map((t, i) => `<button class="tl" data-act="lesTile" data-id="${i}" ${s.put.includes(i) ? 'disabled' : ''}>${esc(t)}</button>`).join('')}</div><button class="btn one" data-act="lesDo" data-id="." id="go" ${s.put.length >= Math.min(good.length, 2) ? '' : 'disabled'}>Перевірити</button>`;
  } else {
    const chips = [...(w.art ? ['der', 'die', 'das'] : []), 'ä', 'ö', 'ü', 'ß'];
    body = `<div id="focus" tabindex="-1" class="${o ? 'side' : ''}"><p class="ask">Напиши німецькою</p>${pic(w)}${wordP(w.uk)}</div>${o ? `<div class="ans" tabindex="-1"><p class="verdict ${bad ? 'bad' : ''}" role="status">${{ ok: 'Правильно!', art: `Слово правильне, а артикль – ${w.art}`, no: s.typed ? `Твоя відповідь: <s lang="de">${esc(s.typed)}</s>` : 'Запам’ятай:' }[s.result]}</p>${w.art ? `<span class="art ${w.art}" lang="de">${w.art}</span>` : ''}${wordP(w.de, 'lang="de"', bad && s.typed && marks(s.typed, w))}${listenBtn(false)}${exHtml(w)}</div>`
      : `<form id="typing" novalidate autocomplete="off"><input class="field" id="t-word" lang="de" maxlength="80" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="Німецьке слово" placeholder="${w.art ? 'слово з артиклем' : 'німецьке слово'}"><div class="chips">${chips.map(c => `<button type="button" class="${c}" data-chip="${c}" lang="de">${c}</button>`).join('')}</div></form>`}`;
    acts = o ? bad ? `<button class="btn" data-act="lesNext" id="go">Далі</button><button class="btn quiet" data-act="lesFix">Зарахувати<small>це теж правильно</small></button>` : next : '<button class="btn" form="typing">Перевірити</button><button class="btn hard" data-act="lesGive">Не знаю</button>';
    cls = 'by-type';
  }
  return `<section class="study lesson ${s.k === 'type' ? 'write' : 'drill'}">${top}
${deck(`card k-${s.k} ${s.k === 'type' ? 'back' : ''}`, `<div class="corner">${corner}</div><span class="stamp know" aria-hidden="true"></span><span class="stamp again" aria-hidden="true"></span>${body}`)}
<div class="acts ${o ? '' : cls}">${acts}</div></section>`;
}
const CATS = { S: ['Slivko', () => catPeek('idle')], M: ['Mila', () => GRAY(catPeek('idle'))] };
function sceneView(s, top) {
  const c = sceneAt(s.n), all = s.shown >= c.lines.length, o = les.open;
  s.opts ||= shuffle([0, 1, 2]);
  const line = (l, i) => {
    const cat = CATS[l.who]; let k = 0;
    return `<li class="${l.who === 'S' ? 'me' : ''} ${i === s.shown - 1 && !o ? 'now' : ''}"><span class="face">${cat ? cat[1]() : l.who}</span><div><small lang="de">${cat ? cat[0] : esc(l.name)}</small><p lang="de">${l.de.split(/(\[[^\]]+\][^\s[]*)/).map(t => t[0] === '[' ? `<span class="nb"><button class="gl" data-act="gloss" data-id="${i}.${k++}">${esc(t.slice(1, t.indexOf('|')))}</button>${esc(t.slice(t.indexOf(']') + 1))}</span>` : esc(t)).join('')}</p></div>${TTS ? `<button class="ic" data-act="lineSay" data-id="${i}" aria-label="Послухати репліку" title="Послухати">${SOUND}</button>` : ''}</li>`;
  };
  return `<section class="study lesson scn">${top}
<div class="chat"><p class="ask">Історія кота Слівка · ${c.no} з ${c.of}</p><h1 id="focus" tabindex="-1">${esc(c.title)}</h1><ul class="talk">${c.lines.slice(0, s.shown).map(line).join('')}</ul></div>
<div class="acts one-col ${all ? 'ask4' : ''}">${s.shown === 1 ? '<p class="hint">Торкнися підкресленого слова, щоб побачити переклад</p>' : ''}${!all ? '<button class="btn" data-act="lesMore" id="go">Далі</button>'
    : `<p class="q">${esc(c.q)}</p>${s.opts.map(i => o ? i && i !== s.pick ? '' : `<p class="btn quiet pickd ${i ? 'no' : 'ok'}" ${i ? '' : 'role="status"'}>${i ? CROSS : TICK}${esc(c.opts[i])}</p>` : optBtn(i, esc(c.opts[i]))).join('')}${o ? '<button class="btn" data-act="lesNext" id="go">Завершити урок</button>' : ''}`}</div></section>`;
}
function lesEnd() {
  const { neu, old, first, asked, was, miss } = les, now = remembered(), gain = now - was, good = asked ? first / asked : 1, sc = sceneAt(), l = neu.map(find).filter(Boolean), hard = miss.filter(id => !neu.includes(id)).map(find).filter(Boolean);
  const [de, uk] = good >= .8 ? ['Super gemacht!', 'Урок пройдено!'] : good >= .5 ? ['Gut gemacht!', 'Урок пройдено!'] : ['Nicht aufgeben!', 'Урок пройдено, далі буде легше'];
  return `<section class="end lesend">${party()}
<div class="hello">${catSit()}<p class="bubble" lang="de">${de}</p></div>
<h1 id="focus" tabindex="-1">${uk}</h1><p class="lead soft">${[l.length && `${l.length} ${pl(l.length, 'нове слово', 'нові слова', 'нових слів')}`, old.length && `повторено: ${old.length}`, les.scene && 'одна сцена'].filter(Boolean).join(', ')}.${asked ? ` З першої спроби – ${first} з ${asked}.` : ''}</p>
${mind(gain)}
${l.length ? `<h2>Нові слова</h2><ul class="tough">${l.map(w => `<li>${rowBtn(w)}</li>`).join('')}</ul>` : ''}${hard.length ? `<h2>Варто повторити</h2><ul class="tough">${hard.map(w => `<li>${rowBtn(w)}</li>`).join('')}</ul>` : ''}
<p class="note">${sc ? `Далі в історії: «${esc(sc.title)}».` : ''}</p>
<div class="row"><button class="btn" data-act="lesStop">На головну</button><button class="btn quiet" data-act="lesson">Ще один урок</button></div></section>`;
}
