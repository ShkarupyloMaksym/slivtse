/* ---------- письмо: ціле речення або слово в реченні ---------- */
// слова без розділових знаків; «geht’s» – це «geht es»
const tokens = s => s.replace(/(\p{L})[’'`]s(?!\p{L})/gu, '$1 es').split(/\s+/).map(t => t.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '')).filter(Boolean);
// речення, яке зручно писати: 3–9 слів, без скорочень
const sentable = w => !!chunks(w) && !/[’'`]/.test(w.ex);
let vocab;                                       // усі слова з набору й прикладів: справжнє слово описка не вибачає
const real = t => (vocab ||= new Set(START.flatMap(x => tokens(x[1] + ' ' + x[3]).map(plain)))).has(plain(t));
// Описка: одна літера зайва, пропущена чи інша або дві переставлені. Закінчення не вибачаємо: «einen» замість «einem» – це помилка
const fold = s => s.toLowerCase().normalize('NFD').replace(/\u0308/g, '').replace(/ß/g, 's');   // без крапок над літерами
function slipped(x, y) {
  if (y.length < 5 || Math.abs(x.length - y.length) > 1) return false;
  let i = 0; while (i < y.length && x[i] === y[i]) i++;
  const p = x.slice(i), q = y.slice(i);
  if (p[0] === q[1] && p[1] === q[0] && p.slice(2) === q.slice(2)) return true;
  return x.slice(-2) === y.slice(-2) && (p.slice(1) === q.slice(1) || p.slice(1) === q || p === q.slice(1));
}
const typo = (a, b) => !real(a) && (fold(a) === fold(b) || slipped(plain(a), plain(b)) || slipped(fold(a), fold(b)));
// Інший правильний порядок: на перше місце винесено іншу частину, дієслово лишилося другим. «Heute gehe ich …» замість «Ich gehe heute …»
function fronted(a, b) {
  const s = l => l.join(' '), mine = s(a);
  for (let v = 1; v < b.length - 1; v++) {
    const first = b.slice(0, v), rest = b.slice(v + 1);
    for (let i = 0; i < rest.length; i++) for (let j = i + 1; j <= rest.length; j++)
      if (mine === s([...rest.slice(i, j), b[v], ...first, ...rest.slice(0, i), ...rest.slice(j)])) return true;
  }
  return false;
}
// r: ok – правильно, also – правильно, але в іншому порядку, order – ті самі слова, порядок незвичний, near – головне слово правильне, решта ні, no – ні.
// mine і good – номери слів відповіді й речення, що на своїх місцях; notes – дрібниці: велика літера, кома, описка
function compare(typed, w) {
  const ex = w.ex.trim(), a = tokens(typed), b = tokens(ex), same = (i, j) => plain(a[i]) === plain(b[j]) || typo(a[i], b[j]);
  // кожному слову відповіді – його пара в реченні, щоб далі порівнювати вже без описок
  const left = [...b.keys()], pair = a.map((_, i) => { const k = left.findIndex(j => same(i, j)); return k < 0 ? -1 : left.splice(k, 1)[0]; });
  const A = a.map((t, i) => pair[i] < 0 ? '?' + t : plain(b[pair[i]])), B = b.map(plain), { mine, good } = inPlace(A, B), bag = !left.length && !pair.includes(-1);
  const h = hole(w), from = h ? tokens(ex.slice(0, h.at)).length : 0, key = h ? tokens(ex.slice(h.at, h.at + h.len)).map((_, k) => from + k) : [];
  const r = bag && good.size === b.length ? 'ok' : bag && !/\?$/.test(ex) && fronted(A, B) ? 'also' : bag && close(A, B) ? 'order' : key.length && key.every(k => good.has(k)) && good.size >= b.length / 2 ? 'near' : 'no';
  const raw = typed.trim().split(/\s+/).filter(t => /[\p{L}\p{N}]/u.test(t)), notes = new Set();
  if (r === 'ok') b.forEach((t, j) => { if (a[j] !== t && !(j === 0 && a[0].toLowerCase() === t.toLowerCase()) || raw.length === b.length && /,$/.test(ex.split(' ')[j]) && !/,$/.test(raw[j])) notes.add(j); });
  return { r, mine, good, notes, a, share: good.size / b.length };
}
const wellSaid = r => r === 'ok' || r === 'also';
// слово в реченні: ok – правильно, form – слово те, а форма інша
function judgeForm(typed, w) {
  const h = hole(w), form = w.ex.slice(h.at, h.at + h.len), t = plain(typed).replace(/^(der|die|das|den|dem|des|ein|eine|einen|einem|einer) (?=.)/, m => / /.test(form) ? m : '');
  return t === plain(form) || typo(t, form) ? 'ok' : t === plain(bare(w)) || t === plain(w.de) ? 'form' : 'no';
}

/* ---------- екрани письма ---------- */
const chipRow = l => `<div class="chips">${l.map(c => `<button type="button" class="${c}" data-chip="${c}" lang="de">${c}</button>`).join('')}</div>`;
const writeActs = skip => `<div class="acts"><button class="btn quiet" data-act="${skip}">Не знаю</button><button class="btn" form="typing">Перевірити</button></div>`;
const countBtn = fix => `<button class="btn quiet" data-act="${fix}">Зарахувати</button>`;
const pairOf = (a, b) => a ? `<div class="pair">${a}${b}</div>` : b;
// s – стан завдання: typed – написане, hint – підказку відкрито, draft – недописане
function sentStage({ s, w, o, top, label, yes, no, fix, skip, flag, hint = true, ear }) {
  const c = o && compare(s.typed || '', w);
  if (c && s.fixed) { c.r = 'ok'; c.notes.clear(); }   // людина натиснула «Зарахувати»
  const good = o && wellSaid(c.r), words = w.ex.trim().split(' ');
  const line = has => words.map((t, j) => has(j) ? `<u>${esc(t)}</u>` : esc(t)).join(' '), right = has => `<p class="right" lang="de">${line(has)}</p>`;
  s.mix ||= shuffle([...chunks(w)]);
  const input = `<form id="typing" novalidate autocomplete="off"><textarea class="field" id="t-word" lang="de" rows="2" maxlength="200" autocapitalize="sentences" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="Речення німецькою" placeholder="речення німецькою">${esc(s.draft || '')}</textarea>${chipRow(['ä', 'ö', 'ü', 'ß'])}</form>
${!hint ? '' : s.hint ? `<p class="mix" lang="de">${s.mix.map(esc).join(' · ')}</p>` : '<button class="say" data-act="hint">Показати слова</button>'}`;
  const said = o && s.typed ? `<p class="said" lang="de">${c.a.map((t, i) => c.mine.has(i) || good ? esc(t) : `<b>${esc(t)}</b>`).join(' ')}</p>` : '';
  const title = o && { ok: 'Правильно', also: 'Правильно', order: 'Майже! Звичний порядок такий', near: 'Є неточність', no: 'Правильно так' }[c.r];
  const html = o && (c.r === 'ok' ? c.notes.size ? `${right(j => c.notes.has(j))}<p class="soft">Дрібниця: зверни увагу на підкреслене.</p>` : '' : c.r === 'also' ? `<p class="soft">Можна й так:</p>${right(() => false)}` : right(j => !c.good.has(j)));
  return stage({ cls: 'write sentence', top, label, ask: ear ? 'Напиши речення, яке чуєш' : 'Напиши речення німецькою', body: `${ear && !o ? EARS : `<p class="line">${esc(w.exUk)}</p>`}${o ? said : input}`, acts: o ? '' : writeActs(skip) + (ear ? DEAF : ''),
    fb: o ? feedback(good, title, `${html}${about(w)}${whyHtml(s)}`, good ? yes : no, good || !s.typed ? '' : pairOf(ear ? '' : whyBtn(s), countBtn(fix)), flag) : '' });
}
function formStage({ s, w, o, top, label, yes, no, fix, skip, flag }) {
  const h = hole(w), form = w.ex.slice(h.at, h.at + h.len), good = s.result === 'ok';
  const input = `<form id="typing" novalidate autocomplete="off"><input class="field" id="t-word" lang="de" maxlength="80" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="Пропущене слово" placeholder="слово в потрібній формі">${chipRow(['ä', 'ö', 'ü', 'ß'])}</form>`;
  return stage({ cls: 'write', top, label, ask: 'Впиши слово', body: `${gapLine(w, o)}<p class="soft">${esc(w.exUk)}</p>${o ? `<p class="typed ${good ? 'ok' : 'no'}" lang="de">${esc(s.typed || '…')}</p>` : input}`, acts: o ? '' : writeActs(skip),
    fb: o ? feedback(good, good ? 'Правильно' : s.result === 'form' ? 'Слово те, а форма інша' : 'Запам’ятай', `<p class="right" lang="de">${esc(form)}</p>${about(w)}${whyHtml(s)}`, good ? yes : no, good || !s.typed ? '' : pairOf(whyBtn(s), countBtn(fix)), flag) : '' });
}
// підказка показує слова речення впереміш; відповідь тоді важить як друга спроба
function hint() {
  const s = les ? les.q[0] : ses?.q[0];
  if (!s) return;
  s.draft = $('#t-word')?.value || ''; s.hint = true; if (les) keepLes(); render(); $('#t-word')?.focus({ preventScroll: true });
}
