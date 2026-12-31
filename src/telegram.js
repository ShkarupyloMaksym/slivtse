/* ---------- Telegram: у міні-застосунку прогрес іде ще й у хмару Telegram, тож спільний для телефона й комп’ютера ---------- */
const inTG = (() => { try { return /tgWebApp/.test(location.hash) || !!sessionStorage.getItem('__telegram__initParams'); } catch { return false; } })();
let TGA = null, icon = false, box = null, cloud = null, slot = 'a', timerC, busy = false, fails = 0, told = false, note = '';
const can = v => { try { return !!TGA?.isVersionAtLeast(v); } catch { return false; } };
// у кожної мови в хмарі свої комірки
const CELL = LANG === 'uk' ? '' : LANG + '_';
const call = (m, ...a) => new Promise((ok, no) => { const t = setTimeout(() => no(Error('TIMEOUT')), 15000); cloud[m](...a, (e, v) => { clearTimeout(t); e ? no(Error(e.message || e)) : ok(v); }); });
const dirty = () => (S.at || 0) > (S.base || 0);   // base – час копії, з якою пристрій востаннє звірявся

// У хмару йде лише потрібне: слово з набору – це номер і цифри прогресу, повний текст – тільки для власних і змінених слів. Фото лишаються на пристрої.
const same = (w, i) => START[i] && [w.art, w.de, w.uk, w.ex, w.exUk].every((x, k) => x === START[i][k]);
function pack() {
  const t = day();
  return JSON.stringify({ v: 2, ...(LANG !== 'uk' && { lang: LANG }), set: S.set, log: S.log, topic: S.topic, opt: S.opt, optAt: S.optAt, hi: S.hi, ...(S.cj && { cj: S.cj }), ...(S.ts && { ts: S.ts }), ...(S.lt && { lt: S.lt }), ...(S.rules && { rules: S.rules }), words: S.words.map(({ img, ...w }) => {
    const i = /^b\d+$/.test(w.id) ? +w.id.slice(1) : -1, a = w.ua === t, b = w.ub === t;
    if (!same(w, i)) return w;
    if (!w.n && !w.g && !w.k) return i;
    const x = [i, w.a, w.b, w.n, w.due, w.bad, a ? t : '', b ? t : '', w.s, w.g, a ? w.sa : 0, b ? w.sb : 0, w.k];
    while (!x.at(-1)) x.pop();
    return x.length > 1 ? x : i;
  }) });
}
// Копія приходить із хмари або з вставленого коду, тому беремо лише поля, які знаємо, і потрібного типу.
const num = (x, max = 1e6) => Math.min(max, Math.max(0, +x || 0)), str = (x, n) => String(x ?? '').slice(0, n), dayStr = x => /^\d{4}-\d\d-\d\d$/.test(x) ? x : '';
const cleanFields = w => ({ a: num(w.a, MAX), b: num(w.b, MAX), n: num(w.n), due: dayStr(w.due), bad: num(w.bad), ua: dayStr(w.ua), ub: dayStr(w.ub), s: num(w.s, 99), g: num(w.g, 3), sa: num(w.sa, MAX), sb: num(w.sb, MAX), k: num(w.k, 2) });
function unpack(d) {
  if ((d.lang || 'uk') !== LANG || !Array.isArray(d.words) || !d.log || typeof d.log !== 'object') throw Error('BAD_COPY');
  const list = d.words.map(x => {
    if (typeof x === 'object' && !Array.isArray(x)) {
      if (!x.id || !x.de) throw Error('BAD_COPY');
      return { id: str(x.id, 40), art: /^(der|die|das)$/.test(x.art) ? x.art : '', de: str(x.de, 120), uk: str(x.uk, 200), ex: str(x.ex, 300), exUk: str(x.exUk, 300), ...(x.emo && { emo: str(x.emo, 16) }), ...(x.fm && { fm: str(x.fm, 40) }), ...('box' in x && { box: num(x.box, MAX) }), ...cleanFields(x) };
    }
    const [i, ...v] = [].concat(x), f = {};
    if (!START[i]) throw Error('BAD_COPY');
    FIELDS.forEach((k, j) => { f[k] = v[j]; });
    // у старій копії під цим номером було інше слово: якщо його вже вчили, лишаємо його
    const was = LANG === 'uk' && d.set !== SET && num(f.n) && RARE[i], [art, de, uk, ex, exUk] = was || [];
    return { ...builtin(i), ...(was && { art, de, uk, ex, exUk }), ...cleanFields(f) };
  });
  const log = Object.fromEntries(Object.entries(d.log).filter(([k]) => dayStr(k)).map(([k, v]) => [k, { r: num(v?.r), ...(v?.f && { f: num(v.f) }), ...(v?.l && { l: num(v.l, 99) }) }]));
  const o = Object.fromEntries(Object.entries(d.opt || {}).filter(([k, v]) => k in OPT && typeof v === typeof OPT[k]));
  ['hide', 'aim', 'first', 'add'].forEach(k => { if (k in o && !Array.isArray(o[k])) delete o[k]; });
  if (!o.hide && Array.isArray(d.opt?.off)) o.hide = tidy({ opt: { off: d.opt.off } }).opt.hide;
  const cj = Object.fromEntries(Object.entries(d.cj && typeof d.cj === 'object' ? d.cj : {}).filter(([k]) => CONJ[k]).map(([k, v]) => [k, num(v, 3)]));
  const ts = Object.fromEntries(Object.entries(d.ts && typeof d.ts === 'object' ? d.ts : {}).filter(([k]) => /^x[0-5]$/.test(k) || GROUPS.some(g => g[0] === k)).map(([k, v]) => [k, num(v, 100)]));
  const lt = Object.fromEntries(Object.entries(d.lt && typeof d.lt === 'object' ? d.lt : {}).filter(([k]) => LETTERS.some(t => t.id === k)).map(([k, v]) => [k, num(v, 100)]));
  const rules = (Array.isArray(d.rules) ? d.rules : []).filter(r => r?.id && r.ex && r.exUk).slice(-20).map(r => ({ id: 'r' + str(r.id, 20).slice(1), t: str(r.t, 60), x: str(r.x, 300), ex: str(r.ex, 120), exUk: str(r.exUk, 160), s: num(r.s, 3), due: dayStr(r.due) }));
  const y = { ...(Object.keys(cj).length && { cj }), ...(Object.keys(ts).length && { ts }), ...(Object.keys(lt).length && { lt }), ...(rules.length && { rules }), set: d.set, log, topic: str(d.topic, 12), hi: !!d.hi, opt: o, optAt: num(d.optAt, 1e15), words: list };
  return d.set === SET ? y : upgrade(y, '');
}
// ділимо за байтами: кирилиця займає по два
function split(text, max = 3000) {
  const out = ['']; let size = 0;
  for (const c of text) { const n = c < '\x80' ? 1 : c < '\u0800' ? 2 : c.length > 1 ? 4 : 3; if (size + n > max) { out.push(''); size = 0; } out[out.length - 1] += c; size += n; }
  return out;
}
// обидві копії змінилися: для кожного слова лишаємо ту, де більше відповідей, а налаштування – новіші
function merge(d) {
  const mine = new Map(S.words.map(w => [w.id, w])), log = { ...S.log };
  d.words.forEach(w => { const m = mine.get(w.id); if (!m) mine.set(w.id, w); else if (w.n > m.n) mine.set(w.id, { ...m, ...Object.fromEntries(FIELDS.map(k => [k, w[k]])) }); });
  Object.entries(d.log).forEach(([k, v]) => { if (!log[k] || v.r > log[k].r) log[k] = v; });
  const o = (d.optAt || 0) > (S.optAt || 0) ? { opt: d.opt, optAt: d.optAt } : {};
  const cj = { ...S.cj }; Object.entries(d.cj || {}).forEach(([k, v]) => { cj[k] = Math.max(cj[k] || 0, v); });
  const ts = { ...S.ts }; Object.entries(d.ts || {}).forEach(([k, v]) => { ts[k] = Math.max(ts[k] || 0, v); });
  const lt = { ...S.lt }; Object.entries(d.lt || {}).forEach(([k, v]) => { lt[k] = Math.max(lt[k] || 0, v); });
  const rules = [...new Map([...(d.rules || []), ...(S.rules || [])].map(r => [r.id, r])).values()].slice(-20);
  S = { ...S, ...o, ...(Object.keys(cj).length && { cj }), ...(Object.keys(ts).length && { ts }), ...(Object.keys(lt).length && { lt }), ...(rules.length && { rules }), hi: S.hi || d.hi, words: [...mine.values()], log, at: Date.now() };
}
async function pull() {
  const m = await call('getItem', CELL + 'meta');
  if (!m) return;
  const { at, n, slot: from } = JSON.parse(m);
  slot = from;
  if (at === S.base) return;
  const keys = Array.from({ length: n }, (_, i) => CELL + from + i), got = await call('getItems', keys), d = unpack(JSON.parse(keys.map(k => got[k]).join('')));
  if (dirty()) merge(d);
  else {
    const img = Object.fromEntries(S.words.filter(w => w.img).map(w => [w.id, w.img]));
    d.words.forEach(w => { if (img[w.id]) w.img = img[w.id]; });
    S = { ...d, at };
  }
  S.base = at; store(); applyLook();
}
// запис: частини у вільну «комірку» a або b, і лише потім вказівник meta, щоб збій не зіпсував попередню копію
async function sync(manual) {
  clearTimeout(timerC);
  if (!box || busy) return;
  busy = true; status('Зберігаю…');
  try {
    cloud = box;
    await pull();
    if (dirty()) {
      const at = S.at, part = split(pack()), to = slot === 'a' ? 'b' : 'a';
      if (part.length > 400) throw Error('TOO_BIG');
      for (let i = 0; i < part.length; i++) await call('setItem', CELL + to + i, part[i]);
      await call('setItem', CELL + 'meta', JSON.stringify({ at, n: part.length, slot: to }));
      slot = to; S.base = at; store();
    }
    fails = 0; status('Збережено о ' + new Date().toLocaleTimeString('uk', { hour: '2-digit', minute: '2-digit' }));
  } catch (e) {
    status(`Не вдалося зберегти (${e.message}). Прогрес є на цьому пристрої.`);
    if (++fails > 2 && !told || manual) { told = true; toast('Хмара Telegram не відповідає. Прогрес збережено на цьому пристрої.'); }
    if (fails < 6) timerC = setTimeout(sync, [3, 10, 30, 60, 120][fails - 1] * 1000);
  }
  busy = false;
  if (!fails && dirty()) later();
}
const later = () => { if (busy) return; clearTimeout(timerC); timerC = setTimeout(sync, 1500); };
const status = t => { note = t; const e = $('#sync'); if (e) e.textContent = t; };

const buzz = ok => { if (opt('buzz') && can('6.1')) try { TGA.HapticFeedback.notificationOccurred(ok ? 'success' : 'warning'); } catch {} };

// легенький відгук, коли береш слово й коли воно змінює місце
const tap = () => { if (opt('buzz') && can('6.1')) try { TGA.HapticFeedback.selectionChanged(); } catch {} };

/* ---------- світлий і темний вигляд ---------- */
const darkQ = matchMedia('(prefers-color-scheme: dark)');
function applyLook() {
  const l = opt('look'), dark = l === 'dark' || l === 'auto' && (TGA ? TGA.colorScheme === 'dark' : darkQ.matches), bg = dark ? '#000000' : '#ffffff';
  document.documentElement.dataset.look = dark ? 'dark' : 'light'; document.documentElement.dataset.acc = opt('acc');
  $('meta[name=theme-color]').content = bg;
  if (can('6.1')) try { TGA.setHeaderColor(bg); TGA.setBackgroundColor(bg); } catch {}
}
darkQ.addEventListener('change', applyLook);
let backOn = false;
function backButton(on) {
  if (on === backOn || !can('6.1')) return;
  backOn = on; try { TGA.BackButton[on ? 'show' : 'hide'](); } catch {}
}

document.body.classList.toggle('tg', inTG);
async function telegram() {
  app.innerHTML = '<p class="empty" role="status">Завантажую твій прогрес…</p>';
  try {
    await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://telegram.org/js/telegram-web-app.js'; s.onload = ok; s.onerror = no; setTimeout(no, 8000); document.head.append(s); });
    const T = TGA = window.Telegram.WebApp;
    T.ready(); T.expand(); applyLook();
    if (can('6.1')) try { T.BackButton.onClick(() => { const d = $('dialog[open]'); if (d) d.close(); else if (sift && view() === 'learn') siftStop(); else if (quiz && view() === 'learn') act.quit(); else if (conj && view() === 'learn') act.conjStop(); else if (les && view() === 'learn') lesStop(); else if (ses && view() === 'learn') act.stop(); else location.hash = '#' + (UP[view()] || 'me'); }); T.onEvent('themeChanged', applyLook); } catch {}
    if (can('7.0')) try { T.SettingsButton.onClick(() => { location.hash = '#me'; }); T.SettingsButton.show(); } catch {}
    if (can('7.7')) T.disableVerticalSwipes();
    if (can('8.0')) try { T.checkHomeScreenStatus(s => { icon = s === 'missed' || s === 'unknown'; }); } catch {}
    if (can('6.9')) { box = T.CloudStorage; await Promise.race([sync(), new Promise(r => setTimeout(r, 5000))]); if (!code) call('getItem', 'code').then(c => { if (c && !code) saveCode(c); }).catch(() => {}); }
    else status('Ця версія Telegram не підтримує хмару. Прогрес є на цьому пристрої.');
  } catch { status('Telegram не відповів. Прогрес є на цьому пристрої.'); }
  render();
}
