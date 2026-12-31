/* ---------- дії ---------- */
const act = {
  start: () => start(ses?.kind || 'cards'), write: () => start('write'), sent: () => start('sent'), hint, art: () => start('art'), gap: () => start('gap'), hear: () => start('hear'), pick: () => start('pick'),
  hardest() { S.topic = 'hard'; save(); start('cards'); },
  reveal: () => reveal(), choose, back: () => les ? lesBack() : back(), easy: () => rate(true), hard: () => rate(false), giveup: () => check(''),
  // з карток сполучників повертаємося до їхньої сторінки
  stop() { if (ses?.link) { conj = { hub: true }; ses = null; return conjHub(); } leave(() => { ses = null; }); },
  conjSay: () => conjTell(conj.q[0].i),
  say: (id, slow) => { const s = !id && (ses || les)?.q[0], w = find(id || s?.id); if (w) /^(echo|copy)$/.test(s?.k) ? sayEx(w, false, slow) : sayWord(w, false, slow); }, slow: id => act.say(id, true),
  deaf: () => deaf(), lesson, lesDo, lesNext, lesStop, lesFix, lesKnew, lesTile, lesMore, gloss, lineSay, lesGive: () => lesDo(''),
  why: askWhy, letter: openLetter, letterUk() { shownUk = true; render(); }, letterAgain, letterWords, textMore, textNew, textStart, textGloss, textSay, code: () => askCode(),
  siftStart, siftYes: () => siftDo(true), siftNo: () => siftDo(false), siftFlip, siftStop, siftMore,
  step: openStep, levels: openLevels, week: openWeek, topics: openTopics, toNow: () => toNow(),
  phrase: openPhrase, phraseSay, phraseShare, phraseLearn,
  demo: () => say('Guten Tag! Schön, dass du da bist.', false, false, 'w0'),
  mute() { mute = !mute; device('-mute', mute ? '1' : '0'); if (mute) quiet(); const b = $('[data-act=mute]'); b.innerHTML = mute ? MUTED : SOUND; b.setAttribute('aria-pressed', !mute); if (!mute) les ? lesVoice() : voice(); },
  topic(id) { S.topic = id; save(); $('#info').close(); render(); },
  info: openInfo, 'close-info': () => $('#info').close(),
  add: () => openForm(), close: () => $('#dlg').close(), noimg() { img = ''; preview(); },
  edit(id) { $('#info').close(); if (find(id)) openForm(find(id)); },
  del(id) {
    $('#info').close();
    const i = S.words.findIndex(w => w.id === id);
    if (i < 0) return;                             // друге натискання, поки вікно зачиняється
    const [w] = S.words.splice(i, 1);
    save(); refresh(); toast(`«${full(w)}» видалено.`, () => { S.words.splice(i, 0, w); save(); refresh(); });
  },
  manual() { const v = $('#q-word').value.trim(); mode(false); if (v) { $(/[а-яіїєґ]/i.test(v) ? '#f-uk' : '#f-de').value = v; preview(); } $('#f-de').focus(); },
  undo() { const f = undo; undo = null; $('#toast').hidden = true; f?.(); },
  level: i => chooseLevel(+i), test, answer, skip: () => answer(''), take, conj: conjHub, conjLearn, conjSent, conjPick, conjNext, conjStop() { if (conj && !conj.hub) return conjHub(); leave(() => { conj = null; }); }, quit: () => leave(() => { quiz = null; }),
  knew, knewInfo, bug: openBug, 'close-bug': () => $('#bug').close(),
  icon() { try { TGA.addToHomeScreen(); } catch { toast('Ця версія Telegram не вміє додавати іконку.'); } },
  sync: () => sync(true), copy: copyCode, paste: () => openCode(), 'close-x': () => $('#xfer').close(),
  reset: () => toast('Скинути весь прогрес? Слова залишаться.', wipe, 'Скинути'),
  restart: () => toast('Стерти прогрес, налаштування й власні слова та почати з вибору рівня?', restart, 'Стерти все')
};
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) { pressed = b; act[b.dataset.act](b.dataset.id ?? b.closest('[data-id]')?.dataset.id); } });
// вкладка, яка вже відкрита: гортаємо нагору, а «Навчання» веде до поточного уроку; зі сторінки сполучників – на саму вкладку
document.addEventListener('click', e => {
  const a = e.target.closest('nav a'), v = a?.hash.slice(1);
  if (!a || e.ctrlKey || e.metaKey) return;
  if (inside() && view() === 'learn') { e.preventDefault(); quiet(); ses = null; les = null; quiz = null; conj = null; sift = null; shownView = ''; go(v); render(); if (v !== 'learn') scrollTo(0, 0); }
  else if (v === view()) { e.preventDefault(); v === 'learn' ? toNow() : scrollTo({ top: 0, behavior: still.matches ? 'instant' : 'smooth' }); }
});
document.addEventListener('change', e => {
  const t = e.target, on = t.checked, v = t.value;
  if (t.id === 'ltopic') { listTopic = v; showRows(); }
  else if (t.id === 'sort') { sort = v; showRows(); }
  else if (t.dataset.opt === 'lang') { save(); langNow(v); goLang(v); }
  else if ('low' in t.dataset) setOpt('low', on ? 'on' : 'off');
  else if (t.dataset.aim) { const a = opt('aim').filter(k => k !== t.dataset.aim); setOpt('aim', on ? [...a, t.dataset.aim] : a); }
  else if (t.dataset.opt) { setOpt(t.dataset.opt, t.type === 'checkbox' ? on : isNaN(v) ? v : +v); if (/look|acc/.test(t.dataset.opt)) applyLook(); if (/^(voice|rate)$/.test(t.dataset.opt)) act.demo(); if (t.dataset.opt === 'conj') conjHub(); if (t.dataset.opt === 'pace') { render(); $('#' + t.id)?.focus({ preventScroll: true }); } }
  else if (t.dataset.topic) {
    const id = t.dataset.topic;
    if (!on && !S.words.some(w => topicOf(w) !== id && fits(w) && !hidden(topicOf(w)))) { t.checked = true; return toast('Залиш хоча б одну тему.'); }
    setOpt('hide', on ? opt('hide').filter(x => x !== id) : [...opt('hide'), id]); if (hidden(listTopic)) listTopic = 'all';
  }
  else if (t.id === 's-voice') { mute = !on; device('-mute', mute ? '1' : '0'); }
});
document.addEventListener('input', e => { if (e.target.id === 'search') { query = e.target.value; showRows(); } });
document.addEventListener('submit', e => { if (e.target.id === 'typing') { e.preventDefault(); const v = $('#t-word').value; if (v.trim()) quiz ? answer(v) : les ? lesDo(v) : check(v); else $('#t-word').focus(); } });
// у полі для речення Enter надсилає відповідь
document.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && e.target.matches?.('textarea#t-word')) { e.preventDefault(); $('#typing').requestSubmit(); } });
// підказки der/die/das та ä ö ü ß: не забираємо фокус, щоб клавіатура не ховалася
document.addEventListener('pointerdown', e => { if (e.target.closest('[data-chip]')) e.preventDefault(); });
document.addEventListener('click', e => {
  const c = e.target.closest('[data-chip]')?.dataset.chip, i = $('#t-word') || $('#l-text');
  if (!c || !i) return;
  if (c.length > 1) i.value = c + ' ' + i.value.replace(/^(der|die|das)( |$)/i, '');
  else { const a = i.selectionStart ?? i.value.length, b = i.selectionEnd ?? a; i.setRangeText(c, a, b, 'end'); }
  i.focus(); if (i.id === 'l-text') i.dispatchEvent(new Event('input', { bubbles: true }));
});
document.addEventListener('keydown', e => {
  if (view() !== 'learn' || !inside() || $('dialog[open]') || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
  // варіанти відповіді – цифрами
  if (/^[1-9]$/.test(e.key) && !e.target.closest('input,textarea')) return $('.ops')?.querySelectorAll('button:enabled')[e.key - 1]?.click();
  const tile = /^Arrow(Left|Right)$/.test(e.key) && e.target.closest('.slots .tl');
  if (tile) { e.preventDefault(); return nudge(+tile.dataset.id, e.key === 'ArrowLeft' ? -1 : 1); }
  const c = deckNow();
  if (!c) return;
  if (e.key === ' ' && !c.open && !e.target.closest('button,a')) { e.preventDefault(); reveal(); }
  else if (e.key === 'ArrowLeft') decides() ? answerCard(true) : reveal();
  else if (e.key === 'ArrowRight') decides() ? answerCard(false) : reveal();
});
addEventListener('hashchange', () => {
  if (skipHash) { skipHash = false; return; }
  quiet();
  if (starting) return;
  const v = view(), was = shownView, dir = UP[v] === was ? 'push' : UP[was] === v ? 'pop' : '';
  const draw = () => { render(); if (v !== 'learn' || inside()) scrollTo(0, 0); };
  dir ? shift(dir, draw) : draw();
});
addEventListener('storage', e => { if (e.key === KEY && e.newValue) { S = load(); applyLook(); if (!$('dialog[open]')) render(); } });
document.addEventListener('visibilitychange', () => { if (!document.hidden && view() === 'learn' && !inside() && !starting) render(); });
// повернулися до застосунку: забираємо з хмари те, що змінилося на іншому пристрої
const again = async () => {
  if (!box || document.hidden && !dirty()) return;
  const was = S.base;
  await sync();
  if (S.base !== was && !document.hidden && !inside() && !['words', 'topics', 'look', 'sound', 'letter', 'text'].includes(view()) && !$('dialog[open]')) render();
};
document.addEventListener('visibilitychange', again); addEventListener('focus', again);
// безкоштовний хостинг показує внизу свою плашку: піднімаємо меню й кнопки над нею, доки її не закрито
const lift = new ResizeObserver(([e]) => document.documentElement.style.setProperty('--lift', (e.target.isConnected ? e.target.offsetHeight : 0) + 'px'));
const badge = new MutationObserver(() => { const f = $('#nl-badge-frame'); if (f) lift.observe(f); });
badge.observe(document.documentElement, { childList: true }); badge.observe(document.body, { childList: true });

/* ---------- початок ---------- */
$('#logo').innerHTML = LOGO;
applyLook();
if (!leaving) store();
let starting = inTG;
if (leaving) app.innerHTML = '';
else if (inTG) telegram().finally(() => { starting = false; }); else render();
// у звичайному браузері сторінка відкривається й без інтернету
if (!inTG && 'serviceWorker' in navigator && /\.(pages\.dev|netlify\.app)$/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => {});
