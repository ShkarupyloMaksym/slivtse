/* ---------- учитель: «Чому?», листи й власний текст ---------- */
// Відповідає Claude через /api/teacher. Коштує грошей, тому потрібен код доступу, а на тиждень є спільний запас.
const TEACH = { limit: 'Запас учителя на цей тиждень вичерпано. У понеділок буде новий.', busy: 'Зараз забагато запитів. Спробуй за хвилину.', german: 'Тут поки немає відповіді німецькою на це завдання.' };
let stock = null;                                // скільки відсотків тижневого запасу лишилося, каже кожна відповідь
async function teach(kind, data) {
  let res = null, d = null;
  try {
    res = await fetch(API + '/api/teacher', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ kind, code, lang: LANG, lvl: LEVELS[lvl()], ...data }), signal: AbortSignal.timeout(58000) });
    d = await res.json();
  } catch {}
  if (d?.left !== undefined) stock = d.left;
  if (res?.ok && d) return d;
  if (res?.status === 401) saveCode('');
  return { err: res?.status === 401 ? 'code' : TEACH[d?.error] || (res?.status === 429 ? TEACH.busy : 'Учитель не відповів. Перевір інтернет і спробуй ще раз.') };
}
// код питаємо один раз; then – що зробити, коли його введено
let afterCode = null;
function askCode(then, bad) {
  afterCode = then;
  sheet(`<h2 id="it">Код доступу</h2><p class="lead">Учитель пояснює помилки, перевіряє листи й перекладає слова. Він працює на платному штучному інтелекті, тому потрібен код: його дає власник застосунку.</p>
<form id="c-form" novalidate autocomplete="off"><input class="field" id="c-code" maxlength="60" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Код доступу" value="${bad ? '' : esc(code)}"><p class="err" id="c-err" role="alert">${bad ? 'Код не підходить. Перевір його.' : ''}</p><button class="btn">Продовжити</button></form>`);
  $('#c-code').focus();
}
const withCode = then => code ? then() : askCode(then);
document.addEventListener('submit', e => {
  if (e.target.id !== 'c-form') return;
  e.preventDefault();
  const v = $('#c-code').value.trim(), then = afterCode;
  if (!v) { $('#c-err').textContent = 'Введи код доступу.'; return $('#c-code').focus(); }
  saveCode(v); device('-nocode', ''); if (box) call('setItem', 'code', v).catch(() => {});
  afterCode = null; $('#info').close(); then ? then() : render();
});
// хто закрив вікно без коду, тому «Чому?» більше не пропонуємо; листи й текст лишаються у «Вправах»
$('#info').addEventListener('close', () => { if (afterCode && !code) { device('-nocode', '1'); if (inside()) render(); } afterCode = null; });

/* ---------- правила з помилок ---------- */
// Кожне вертається реченням в уроці: завтра, за три дні, за два тижні. Помилка починає лік спочатку.
const RULE_GAP = [1, 3, 14];
const ruleWord = id => { const r = S.rules?.find(r => r.id === id); return r && { ...blank(), n: 1, id, art: '', de: r.t, uk: r.x, ex: r.ex, exUk: r.exUk, rule: true }; };
const about = w => w.rule ? `<p><b>${esc(w.de)}.</b> ${esc(w.uk)}</p>` : `<p>${deHtml(w, true)} – ${esc(w.uk)}</p>`;
function keepRules(l = []) {
  const have = new Set((S.rules || []).map(r => r.ex)), neu = l.filter(r => !have.has(r.de)).map((r, i) => ({ id: 'r' + Date.now().toString(36) + i, t: r.name, x: r.note, ex: r.de, exUk: r.uk, s: 0, due: day(1) }));
  if (neu.length) { S.rules = [...(S.rules || []).filter(r => r.s < RULE_GAP.length), ...neu].slice(-20); save(); }
  return neu.length;
}
const dueRules = () => (S.rules || []).filter(r => r.s < RULE_GAP.length && r.due <= day() && chunks(ruleWord(r.id))).slice(0, 2);
function ruled(id, good, missed) {
  const r = S.rules?.find(r => r.id === id);
  if (!r) return;
  r.s = good === false || missed ? 0 : r.s + 1; r.due = day(RULE_GAP[Math.min(r.s, RULE_GAP.length - 1)]);
}

/* ---------- «Чому?» ---------- */
const whyBtn = s => !s.why || s.why.err ? code || device('-nocode') !== '1' ? '<button class="btn quiet" data-act="why">Чому?</button>' : '' : '';
const whyHtml = s => {
  const y = s.why;
  return !y ? '' : y.wait ? '<p class="why wait" role="status">Дивлюся на твою відповідь…</p>' : y.err ? `<p class="why" role="status">${y.err}</p>`
    : `<div class="why" role="status"><p>${esc(y.why)}</p>${y.fixed ? `<p>Твоє речення без помилки: <b lang="de">${esc(y.fixed)}</b></p>` : ''}${y.kept ? '<p class="soft">Завтра це правило повернеться в уроці.</p>' : ''}</div>`;
};
// що написала людина, цілим реченням
const mineOf = (s, w) => { if (s.k === 'build') return s.put.map(i => s.bank[i]).join(' ') + w.ex.trim().match(/[.!?]*$/)[0]; if (s.k !== 'fill') return s.typed; const h = hole(w); return w.ex.slice(0, h.at) + s.typed + w.ex.slice(h.at + h.len); };
function askWhy() {
  const now = () => les ? les.q[0] : ses?.q[0], s = now(), w = s && find(s.id);
  if (!w || !(les || ses).open || s.why?.wait) return;
  withCode(async () => {
    s.why = { wait: true }; render();
    const d = await teach('why', { task: w.exUk, model: w.ex, mine: mineOf(s, w) });
    s.why = d.err ? d.err === 'code' ? null : { err: d.err } : { why: d.why, fixed: !d.right && plain(d.fixed) !== plain(w.ex) ? d.fixed : '', kept: keepRules(d.rules) > 0 };
    if (now() !== s) return;                       // людина вже пішла далі
    if (d.right) { if (les) recount(); else { s.fixed = true; ses.result = 'ok'; } }
    if (les) keepLes();
    render(); if (d.err === 'code') askCode(askWhy, true); else $('.why')?.scrollIntoView({ block: 'nearest' });
  });
}

/* ---------- листи ---------- */
// чернетки й відповіді вчителя лишаються на цьому пристрої, а найкращий відсоток (S.lt) іде разом із прогресом
const papers = () => { try { return JSON.parse(device('-letters') || '{}'); } catch { return {}; } };
const keepPaper = (id, v) => { const all = papers(); device('-letters', JSON.stringify({ ...all, [id]: { ...all[id], ...v } })); };
const CRIT = ['Завдання виконано', 'Побудова тексту', 'Слова', 'Граматика й правопис'], LETTER_OK = 60;
const totalOf = m => m.reduce((s, x) => s + x, 0) * 5;
const lettersHere = () => LETTERS.filter(t => t.lv === LEVELS[lvl()]), letterNow = () => lettersHere().find(t => t.id === paper) || lettersHere()[0];
let paper = device('-paper'), reading = '', shownUk = false;   // paper – відкрите завдання, reading – яке зараз читає вчитель
function letters() {
  const all = papers();
  return sub('Листи', `<p class="lead">Завдання такі, як на іспитах Goethe, telc і DTZ. Учитель поставить бали, пояснить помилки й порадить слова.</p>
${group(lettersHere().map(t => line(t.name, { act: 'letter', id: t.id, sub: `приблизно ${words(t.n)}`, val: S.lt?.[t.id] !== undefined ? `${S.lt[t.id]}%` : all[t.id]?.t ? 'чернетка' : '' })).join(''))}
<p class="note">Залік – від ${LETTER_OK}%. Оцінка приблизна: штучний інтелект може помилятися.${stock === null ? '' : ` Запас учителя на цей тиждень: ${stock}%.`}</p>`, 'practice');
}
function openLetter(id) { paper = id; device('-paper', id); shownUk = false; location.hash = '#letter'; }
const enough = (n, t) => `${n} з ${words(t.n)}`;
function letterPage() {
  const t = letterNow();
  if (!t) return letters();
  const { t: text = '', r } = papers()[t.id] || {}, busy = reading === t.id;
  return sub(t.name, `<div class="cur task"><p lang="de">${esc(t.de)}</p><ul lang="de">${t.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>${shownUk ? `<p class="soft">${esc(t.uk)}</p>` : '<button class="say" data-act="letterUk">Переклад завдання</button>'}</div>
${r ? letterResult(t, r) : `<form id="l-form" novalidate><textarea class="field" id="l-text" lang="de" rows="9" maxlength="3000" autocorrect="off" spellcheck="false" aria-label="Твій лист німецькою" placeholder="${/ie[nr]? |Ihr/.test(t.de) ? 'Sehr geehrte Damen und Herren, …' : 'Hallo, …'}" ${busy ? 'readonly' : ''}>${esc(text)}</textarea>${chipRow(['ä', 'ö', 'ü', 'ß'])}
<p class="note" id="l-n" role="status">${busy ? 'Учитель читає. Це триває до хвилини.' : enough(tokens(text).length, t)}</p><p class="err" id="l-err" role="alert"></p><button class="btn" ${busy ? 'disabled' : ''}>${busy ? 'Перевіряю…' : 'Перевірити'}</button></form><p class="note">Лист прочитає штучний інтелект, тож не пиши справжніх адрес і номерів.</p>`}`, 'letters');
}
// неправильні місця підкреслюємо просто в тексті
function marked(text, fixes) {
  let at = 0, out = '';
  for (const f of fixes) { const i = text.indexOf(f.was, at); if (i < 0) continue; out += esc(text.slice(at, i)) + `<mark>${esc(f.was)}</mark>`; at = i + f.was.length; }
  return out + esc(text.slice(at));
}
function letterResult(t, r) {
  const p = totalOf(r.marks), pass = p >= LETTER_OK;
  return `<section class="graded">${ring(p)}<h2 id="focus" tabindex="-1">${pass ? 'На іспиті це був би залік' : 'До заліку ще трохи'}</h2><p class="lead">${esc(r.good)}</p>
<div class="grp">${CRIT.map((c, i) => `<div class="li"><span class="txt"><strong>${c}</strong></span>${meter(r.marks[i] * 20)}<span class="val">${r.marks[i]} з 5</span></div>`).join('')}</div>
<h2 class="cap">Що додасть найбільше балів</h2><p class="para">${esc(r.next)}</p>
<h2 class="cap">Твій лист</h2><p class="mail" lang="de">${marked(r.of, r.fixes)}</p>
${r.fixes.length ? `<h2 class="cap">Виправлення</h2><ul class="fixes">${r.fixes.map(f => `<li><p lang="de"><s>${esc(f.was)}</s> <b>${esc(f.now)}</b></p><p class="soft">${esc(f.why)}</p></li>`).join('')}</ul>` : ''}
${r.kept ? `<p class="note">${r.kept > 1 ? 'Два правила з цього листа повернуться' : 'Одне правило з цього листа повернеться'} в найближчих уроках.</p>` : ''}
${r.words.length ? `<h2 class="cap">Слова для цієї теми</h2><div class="grp">${r.words.map(w => `<div class="li"><span class="txt"><strong>${deHtml(w)}${w.fm ? ` <span class="fm" lang="de">(${esc(w.fm)})</span>` : ''}</strong><span>${esc(w.uk)}</span></span></div>`).join('')}</div>${r.added ? '' : '<button class="btn" data-act="letterWords">Додати до моїх уроків</button>'}` : ''}
<button class="btn quiet" data-act="letterAgain">Виправити й перевірити ще раз</button></section>`;
}
async function sendLetter() {
  const t = letterNow(), text = $('#l-text').value.trim(), n = tokens(text).length, no = m => { $('#l-err').textContent = m; $('#l-text').focus(); };
  if (!t || reading) return;
  if (n < t.n / 3) return no(`Напиши ще трохи: треба приблизно ${words(t.n)}.`);
  keepPaper(t.id, { t: text });
  withCode(async () => {
    reading = t.id; render();
    const d = await teach('letter', { task: `${t.de}\n${t.points.join('\n')}`, words: t.n, text });
    reading = '';
    if (!d.err) {
      const { left, rules, ...r } = d, p = totalOf(r.marks), l = today();
      keepPaper(t.id, { r: { ...r, of: text, kept: keepRules(rules) } });
      S.lt = { ...S.lt, [t.id]: Math.max(S.lt?.[t.id] || 0, p) }; S.log[day()] = { ...l, r: l.r + 1 }; save();
    }
    if (view() !== 'letter' || letterNow() !== t) return !d.err && toast('Лист перевірено. Відповідь чекає в «Листах».');
    render();
    if (d.err === 'code') return askCode(sendLetter, true);
    if (d.err) $('#l-err').textContent = d.err; else { const e = $('.graded'); scrollTo({ top: e.getBoundingClientRect().top + scrollY - 70, behavior: still.matches ? 'instant' : 'smooth' }); }
  });
}
document.addEventListener('submit', e => { if (e.target.id === 'l-form') { e.preventDefault(); sendLetter(); } });
document.addEventListener('input', e => {
  if (e.target.id !== 'l-text') return;
  const t = letterNow();
  keepPaper(t.id, { t: e.target.value }); $('#l-n').textContent = enough(tokens(e.target.value).length, t); $('#l-err').textContent = '';
});
const letterAgain = () => { keepPaper(letterNow().id, { r: null }); render(); $('#l-text')?.focus({ preventScroll: true }); };
function letterWords() {
  const { id } = letterNow(), { r } = papers()[id] || {};
  if (!r) return;
  const n = addCards(r.words).length;
  keepPaper(id, { r: { ...r, added: true } }); save(); render();
  toast(`${words(n)} додано. Вони прийдуть у найближчих уроках.`);
}
// картки від учителя стають власними словами, а слова з набору просто вмикаємо; повертає всі ці слова
function addCards(l) {
  return l.map(c => {
    const have = twinOf(c);
    if (have) { if (!visible().includes(have)) setOpt('add', [...opt('add'), have.id]); return have; }
    const w = { id: newId(), art: c.art, de: c.de, uk: c.uk, ex: c.ex, exUk: c.exUk, emo: c.emo, ...(c.fm && { fm: c.fm }), img: '', ...blank() };
    added(w); return w;
  });
}
