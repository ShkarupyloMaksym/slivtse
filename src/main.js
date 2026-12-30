/* ---------- дії ---------- */
const act = {
  start: () => start(ses?.kind || 'cards'), write: () => start('write'), art: () => start('art'), gap: () => start('gap'), hear: () => start('hear'), pick: () => start('pick'),
  hardest() { S.topic = 'hard'; save(); start('cards'); },
  reveal: () => reveal(), choose, back, easy: () => rate(true), hard: () => rate(false), giveup: () => check(''),
  // з карток сполучників повертаємося до їхньої сторінки
  stop() { conj = ses?.link ? { hub: true } : null; ses = null; if (TTS) speechSynthesis.cancel(); render(); scrollTo(0, 0); },
  conjSay: () => say(whole1(CONJ[conj.q[0].i])),
  say: id => say(spoken(find(id || (ses || les).q[0].id))), slow: id => say(spoken(find(id || (ses || les).q[0].id)), false, true),
  lesson, lesDo, lesNext, lesStop, lesFix, lesKnew, lesTile, lesMore, gloss, lineSay, lesGive: () => lesDo(''),
  phrase: openPhrase, phraseSay, phraseShare, phraseLearn,
  festSay() { const [art, de] = fest() || []; if (de) say(full({ art, de })); },
  demo: () => say('Guten Tag! Schön, dass du da bist.'),
  mute() { mute = !mute; device('-mute', mute ? '1' : '0'); if (mute && TTS) speechSynthesis.cancel(); const b = $('[data-act=mute]'); b.innerHTML = mute ? MUTED : SOUND; b.setAttribute('aria-pressed', !mute); if (!mute) les ? lesVoice() : voice(); },
  topic(id) { const x = $('.topics').scrollLeft; S.topic = id; save(); render(); $('.topics').scrollLeft = x; $(`.topics [data-id="${id}"]`).focus({ preventScroll: true }); },
  info: openInfo, 'close-info': () => $('#info').close(),
  add: () => openForm(), close: () => $('#dlg').close(), noimg() { img = ''; preview(); },
  edit(id) { $('#info').close(); openForm(find(id)); },
  del(id) {
    $('#info').close();
    const i = S.words.findIndex(w => w.id === id), [w] = S.words.splice(i, 1);
    save(); refresh(); toast(`«${full(w)}» видалено.`, () => { S.words.splice(i, 0, w); save(); refresh(); });
  },
  manual() { const v = $('#q-word').value.trim(); mode(false); if (v) { $(/[а-яіїєґ]/i.test(v) ? '#f-uk' : '#f-de').value = v; preview(); } $('#f-de').focus(); },
  undo() { const f = undo; undo = null; $('#toast').hidden = true; f?.(); },
  hello() { S.hi = true; save(); render(); scrollTo(0, 0); },
  level(i) { pickLevel(+i); render(); scrollTo(0, 0); }, test, answer, take, conj: conjHub, conjLearn, conjSent, conjPick, conjNext, conjStop() { conj = conj && !conj.hub ? { hub: true } : null; if (TTS) speechSynthesis.cancel(); render(); scrollTo(0, 0); }, quit() { quiz = null; render(); scrollTo(0, 0); },
  knew, knewInfo, bug: openBug, 'close-bug': () => $('#bug').close(),
  icon() { try { TGA.addToHomeScreen(); } catch { toast('Ця версія Telegram не вміє додавати іконку.'); } },
  sync: () => sync(true), copy: copyCode, paste: () => openCode(), 'close-x': () => $('#xfer').close(),
  reset: () => toast('Скинути весь прогрес? Слова залишаться.', wipe, 'Скинути'),
  restart: () => toast('Стерти прогрес, налаштування й власні слова та почати з вибору рівня?', restart, 'Стерти все')
};
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) act[b.dataset.act](b.dataset.id || b.closest('[data-id]')?.dataset.id); });
// друге натискання на налаштування повертає на головну
document.addEventListener('click', e => { if (e.target.closest('.gear') && view() === 'settings') { e.preventDefault(); location.hash = '#learn'; } });
// «Навчання» зі сторінки сполучників веде на головну
document.addEventListener('click', e => { if (conj?.hub && view() === 'learn' && e.target.closest('a[href="#learn"]')) act.conjStop(); });
// рядок тем довший за вузьке вікно: коліщатко миші гортає його вбік
app.addEventListener('wheel', e => {
  const l = e.target.closest('.topics');
  if (!l || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
  const x = l.scrollLeft; l.scrollLeft += e.deltaY;
  if (l.scrollLeft !== x) e.preventDefault();
}, { passive: false });
document.addEventListener('change', e => {
  const t = e.target, on = t.checked, v = t.value;
  if (t.id === 'ltopic') { listTopic = v; showRows(); }
  else if (t.id === 'sort') { sort = v; showRows(); }
  else if (t.dataset.opt === 'lvl') { pickLevel(LEVELS.indexOf(v)); render(); $('#' + t.id).focus({ preventScroll: true }); }
  else if (t.dataset.opt === 'lang') { save(); langNow(v); goLang(v); }
  else if ('low' in t.dataset) setOpt('low', on ? 'on' : 'off');
  else if (t.dataset.aim) { const a = opt('aim').filter(k => k !== t.dataset.aim); setOpt('aim', on ? [...a, t.dataset.aim] : a); }
  else if (t.dataset.opt) { setOpt(t.dataset.opt, t.type === 'checkbox' ? on : isNaN(v) ? v : +v); if (t.dataset.opt === 'look') applyLook(); if (t.dataset.opt === 'conj') conjHub(); }
  else if (t.dataset.topic) {
    const id = t.dataset.topic;
    if (!on && !S.words.some(w => topicOf(w) !== id && fits(w) && !hidden(topicOf(w)))) { t.checked = true; return toast('Залиш хоча б одну тему.'); }
    setOpt('hide', on ? opt('hide').filter(x => x !== id) : [...opt('hide'), id]); if (hidden(listTopic)) listTopic = 'all';
  }
  else if (t.id === 's-voice') { mute = !on; device('-mute', mute ? '1' : '0'); }
  else if (t.id === 's-who') { device('-voice', v); act.demo(); }
});
document.addEventListener('input', e => { if (e.target.id === 'search') { query = e.target.value; showRows(); } });
document.addEventListener('submit', e => { if (e.target.id === 'typing') { e.preventDefault(); const v = $('#t-word').value; if (v.trim()) les ? lesDo(v) : check(v); else $('#t-word').focus(); } });
// підказки der/die/das та ä ö ü ß: не забираємо фокус, щоб клавіатура не ховалася
document.addEventListener('pointerdown', e => { if (e.target.closest('[data-chip]')) e.preventDefault(); });
document.addEventListener('click', e => {
  const c = e.target.closest('[data-chip]')?.dataset.chip, i = $('#t-word');
  if (!c || !i) return;
  if (c.length > 1) i.value = c + ' ' + i.value.replace(/^(der|die|das)( |$)/i, '');
  else { const a = i.selectionStart ?? i.value.length, b = i.selectionEnd ?? a; i.setRangeText(c, a, b, 'end'); }
  i.focus();
});
document.addEventListener('keydown', e => {
  if (!ses || view() !== 'learn' || $('dialog[open]') || ses.kind !== 'cards' || !ses.q.length || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === ' ' && !ses.open && !e.target.closest('button,a')) { e.preventDefault(); reveal(); }
  else if (e.key === 'ArrowLeft') ses.open ? rate(true) : reveal();
  else if (e.key === 'ArrowRight') ses.open ? rate(false) : reveal();
});
addEventListener('hashchange', () => { if (starting) return; render(); scrollTo(0, 0); });
addEventListener('storage', e => { if (e.key === KEY && e.newValue) { S = load(); applyLook(); if (!$('dialog[open]')) render(); } });
document.addEventListener('visibilitychange', () => { if (!document.hidden && view() === 'learn' && !ses && !les && !starting) render(); });
// повернулися до застосунку: забираємо з хмари те, що змінилося на іншому пристрої
const again = async () => {
  if (!box || document.hidden && !dirty()) return;
  const was = S.base;
  await sync();
  if (S.base !== was && !document.hidden && !ses && !les && !['words', 'settings'].includes(view()) && !$('dialog[open]')) render();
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
