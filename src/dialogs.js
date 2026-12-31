/* ---------- повідомлення ---------- */
let timer, undo;
function toast(text, back, label = 'Повернути') {
  const t = $('#toast'); undo = back; t.textContent = text; t.hidden = false;
  if (back) { t.insertAdjacentHTML('beforeend', '<button data-act="undo"></button>'); t.lastChild.textContent = label; }
  try { t.hidePopover(); t.showPopover(); } catch {}   // поверх відкритого вікна
  clearTimeout(timer); timer = setTimeout(() => t.hidden = true, back ? 7000 : 4000);
}

/* ---------- картка слова ---------- */
function openInfo(id) {
  const w = find(id);
  if (!w) return;
  sheet(infoHtml(w), w.id);
}
// клац повз вікно закриває його
for (const d of document.querySelectorAll('dialog')) {
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  // за верхній край вікно можна стягнути вниз
  let y0 = null, dy = 0;
  d.addEventListener('pointerdown', e => { if (e.target.closest('.grab')) { y0 = e.clientY; dy = 0; d.setPointerCapture(e.pointerId); d.style.transition = 'none'; } });
  d.addEventListener('pointermove', e => { if (y0 !== null) { dy = Math.max(0, e.clientY - y0); d.style.translate = `0 ${dy}px`; } });
  const drop = () => { if (y0 === null) return; y0 = null; d.style.transition = ''; d.style.translate = ''; if (dy > 70) d.close(); };
  d.addEventListener('pointerup', drop); d.addEventListener('pointercancel', drop);
}
document.querySelectorAll('dialog .x').forEach(b => { b.innerHTML = CROSS; });

/* ---------- форма ---------- */
let img = '';
const preview = () => { $('#prev').innerHTML = pic({ img, emo: editing && find(editing)?.emo, de: $('#f-de').value.trim().replace(/^(der|die|das) /i, '') }); $('#noimg').hidden = !img; };
// зменшуємо фото до 480 px, щоб у браузері вистачило місця
function pick(file) {
  const url = URL.createObjectURL(file), i = new Image();
  i.onload = () => {
    const k = Math.min(1, 480 / Math.max(i.width, i.height)), cv = document.createElement('canvas');
    cv.width = Math.max(1, i.width * k); cv.height = Math.max(1, i.height * k);
    const x = cv.getContext('2d'); x.fillStyle = '#ffffff'; x.fillRect(0, 0, cv.width, cv.height); x.drawImage(i, 0, 0, cv.width, cv.height);
    img = cv.toDataURL('image/jpeg', .8); URL.revokeObjectURL(url); preview();
  };
  i.onerror = () => { URL.revokeObjectURL(url); $('#err').textContent = 'Не вдалося відкрити картинку. Спробуй JPG або PNG.'; };
  i.src = url;
}
$('#f-img').addEventListener('change', e => { const f = e.target.files[0]; e.target.value = ''; if (f) pick(f); });
$('#f-de').addEventListener('input', preview);
const newId = () => 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const added = w => { S.words.unshift(w); query = ''; sort = ''; listTopic = 'all'; if (hidden('mine')) setOpt('hide', opt('hide').filter(t => t !== 'mine')); };

// швидке додавання: слово йде до Claude через /api/word і повертається готовою карткою
let code = device('-code');
const twinOf = d => S.words.find(w => full(w).toLowerCase() === full(d).toLowerCase());
const exists = (w, say) => visible().includes(w) ? say(`«${full(w)}» вже є у списку.`) : bring(w);
const saveCode = c => { code = c; device('-code', c); };
const say2 = (t, bad) => { $('#q-msg').textContent = t; $('#q-msg').classList.toggle('bad', !!bad); };
const WHY = { unknown: 'Не впізнаю такого слова. Перевір написання.', limit: 'Запас перекладів на цей тиждень вичерпано. Слово можна додати вручну.', busy: 'Зараз забагато запитів. Спробуй за хвилину.', word: 'Напиши одне слово або коротку фразу.' };
let asking = 0;
$('#quick').addEventListener('submit', async e => {
  e.preventDefault();
  const word = $('#q-word').value.trim(), typed = $('#q-code').value.trim();
  if ($('#q-go').disabled) return;
  if (!word) { say2(WHY.word, true); return $('#q-word').focus(); }
  const there = S.words.find(w => w.de.toLowerCase() === word.replace(/^(der|die|das) /i, '').toLowerCase());
  if (there) return exists(there, t => say2(t, true));
  if (!code && !typed) { $('#q-key').hidden = false; say2('Введи код доступу.', true); return $('#q-code').focus(); }
  const me = ++asking, use = typed || code;
  $('#q-go').disabled = true; say2('Перекладаю…');
  let res = null, d = null;
  try {
    res = await fetch(API + '/api/word', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ word, code: use, lang: LANG }), signal: AbortSignal.timeout(55000) });
    d = await res.json();
  } catch {}
  if (me !== asking) return;                       // вікно вже закрили
  $('#q-go').disabled = false;
  if (res && res.status !== 401 && typed && d) { saveCode(typed); if (box) call('setItem', 'code', typed).catch(() => {}); }
  if (res?.status === 401) { saveCode(''); $('#q-key').hidden = false; $('#q-code').value = ''; $('#q-code').focus(); return say2('Код не підходить. Перевір його.', true); }
  if (!res?.ok || !d?.card) return say2(WHY[d?.error] || (res?.status === 429 ? WHY.busy : 'Не вдалося перекласти. Перевір інтернет і спробуй ще раз.'), true);
  const { art, de, uk, ex, exUk, emo, fm } = d.card;
  const twin = twinOf({ art, de });
  if (twin) return exists(twin, t => say2(t, true));
  const w = { id: newId(), art, de, uk, ex, exUk, emo, ...(fm && { fm }), img: '', ...blank() };
  added(w); save();
  $('#dlg').close(); render();
  toast(`Додано: ${full(w)} – ${w.uk}`, () => openForm(find(w.id)), 'Змінити');
});
$('#dlg').addEventListener('close', () => { asking++; $('#q-go').disabled = false; });
const mode = quick => { $('#quick').hidden = !quick; $('#form').hidden = quick; };
function openForm(w) {
  if (typeof w === 'string') w = null;
  editing = w?.id || null;
  $('#dt').textContent = w ? 'Редагувати слово' : 'Нове слово';
  $('#a-' + (w?.art || 'none')).checked = true;
  $('#f-de').value = w?.de || ''; $('#f-uk').value = w?.uk || ''; $('#f-ex').value = w?.ex || ''; $('#f-exuk').value = w?.exUk || '';
  $('#err').textContent = ''; img = w?.img || ''; preview();
  mode(!w); $('#q-word').value = ''; $('#q-code').value = ''; $('#q-key').hidden = !!code; say2('');
  $('#dlg').showModal(); $(w ? '#f-de' : '#q-word').focus();
}
$('#form').addEventListener('input', () => { $('#err').textContent = ''; });
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const val = id => $(id).value.trim().replace(/\s+/g, ' ');
  let de = val('#f-de'), art = $('#form').elements.art.value;
  const m = de.match(/^(der|die|das) (\S+)$/i); if (m) { art = m[1].toLowerCase(); de = m[2]; }
  const d = { art, de, uk: val('#f-uk'), ex: val('#f-ex'), exUk: val('#f-exuk'), img };
  const fail = (t, id) => { $('#err').textContent = t; $(id).focus(); };
  if (!d.de) return fail('Впиши німецьке слово.', '#f-de');
  if (!d.uk) return fail('Впиши переклад.', '#f-uk');
  const twin = S.words.find(w => w.id !== editing && full(w) === full(d));
  if (twin) return editing ? fail('Таке слово вже є у списку.', '#f-de') : exists(twin, t => fail(t, '#f-de'));
  const old = editing && find(editing), back = JSON.stringify(S.words);
  if (old) { if (old.de !== d.de || old.art !== d.art) delete old.fm; Object.assign(old, d); }
  else added({ id: newId(), ...d, ...blank() });
  if (!save() && img) {
    S.words = JSON.parse(back); save();
    return fail('У браузері не вистачає місця для цієї картинки. Прибери її або вибери іншу.', '#f-img');
  }
  $('#dlg').close(); render(); toast(old ? 'Зміни збережено.' : 'Слово додано.');
});

/* ---------- «помилка в слові» ---------- */
const BUGS = { uk: 'переклад', ex: 'приклад', art: 'артикль', other: 'інше' };
// c12 – речення зі сполучником, решта – слова з набору; власник отримує номер b9012
const bugged = id => { const c = /^c\d+$/.test(id) && CONJ[id.slice(1)]; return c ? { id: 'b' + (9000 + +id.slice(1)), art: '', de: whole1(c), uk: c.word } : find(id); };
function openBug(id) {
  const w = bugged(id);
  if (!w) return;
  $('#info').close(); $('#bug').dataset.id = id;
  $('#b-word').innerHTML = `${deHtml(w)} – ${esc(w.uk)}${w.ex ? `<br><span lang="de">${esc(w.ex)}</span>` : ''}`;
  $('#b-uk').checked = true; $('#b-note').value = ''; $('#b-err').textContent = ''; $('#b-go').disabled = false;
  $('#bug').showModal();
}
$('#bform').addEventListener('submit', async e => {
  e.preventDefault();
  const w = bugged($('#bug').dataset.id), kind = $('#bform').elements.kind.value, note = $('#b-note').value.trim(), id = $('#bug').dataset.id;
  if (!w || $('#b-go').disabled) return;
  if (kind === 'other' && !note) { $('#b-err').textContent = 'Напиши, що не так.'; return $('#b-note').focus(); }
  $('#b-go').disabled = true; $('#b-err').textContent = '';
  let res = null;
  try { res = await fetch(API + '/api/report', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: w.id, de: full(w), uk: w.uk, kind, note }), signal: AbortSignal.timeout(15000) }); } catch {}
  if ($('#bug').dataset.id !== id || !$('#bug').open) return;
  $('#b-go').disabled = false;
  if (res?.ok) { $('#bug').close(); return toast(`Дякуємо! Перевіримо ${id[0] === 'c' ? 'це речення' : 'це слово'}.`); }
  $('#b-err').textContent = res?.status === 429 ? 'Сьогодні вже багато повідомлень. Спробуй завтра.' : 'Не вдалося надіслати. Перевір інтернет і спробуй ще раз.';
});

/* ---------- перенесення прогресу ---------- */
const TAG = 'SLIVTSE:';
async function copyCode() {
  const text = TAG + pack();
  try { await navigator.clipboard.writeText(text); toast('Код скопійовано. Збережи його в нотатках або встав в іншому браузері.'); }
  catch { openCode(text); }                        // буфер недоступний: показуємо код, щоб скопіювати вручну
}
function openCode(text = '') {
  $('#x-code').value = text; $('#x-err').textContent = '';
  $('#xfer').showModal(); $('#x-code').focus(); if (text) $('#x-code').select();
}
// замінити весь стан із можливістю повернути
function swap(next, text, photos = true) {
  const old = S, img = Object.fromEntries(S.words.filter(w => w.img).map(w => [w.id, w.img]));
  if (photos) next.words.forEach(w => { if (img[w.id] && !w.img) w.img = img[w.id]; });
  S = { ...next, base: old.base }; ses = null; conj = null; les = null; quiz = null; sift = null; device('-les', ''); save(); applyLook(); render();
  toast(text, () => { S = { ...old, base: S.base }; save(); applyLook(); render(); });
}
$('#xform').addEventListener('submit', e => {
  e.preventDefault();
  try {
    const t = $('#x-code').value.trim(), d = unpack(JSON.parse(t.slice(t.indexOf('{'))));
    if (!d.words.length) throw 0;
    $('#xfer').close(); swap({ ...d, hi: true }, 'Прогрес замінено.');
  } catch { $('#x-err').textContent = 'Це не схоже на код прогресу. Скопіюй його повністю.'; }
});
const wipe = () => swap({ ...S, log: {}, cj: {}, ts: {}, lt: {}, rules: [], words: S.words.map(w => ({ ...w, ...blank() })) }, 'Прогрес скинуто.');
// зовсім з початку: набір як у нової людини, знову вітання кота й питання про рівень
function restart() {
  query = ''; sort = ''; listTopic = 'all'; go('learn'); shownView = '';
  swap(fresh(), 'Усе стерто, починаємо з початку.', false);
}
