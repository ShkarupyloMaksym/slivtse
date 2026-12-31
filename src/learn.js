/* ---------- раунд ---------- */
let ses = null, query = '', sort = '', listTopic = 'all', editing = null;
// з якого боку починає вправа: a – з німецької, b – з української, g – артикль, h – на слух
const SIDE = { cards: 'a', pick: 'a', write: 'b', gap: 'a', sent: 'b', art: 'g', hear: 'h' };
const FREE = d => d === 'g' || d === 'h';      // артиклі й диктант відсотків не змінюють
const TYPED = k => k === 'write' || k === 'hear' || k === 'sent';
// Черга нових слів (менше – раніше): власні, незнайомі з тесту, далі важливі для людини теми, потім решта.
const topicOrder = new Map(GROUPS.map((g, i) => [g[0], i]));
function turnOf() {
  const aim = aims();
  // на A0 теми йдуть по черзі: спершу привітання, фрази й цифри
  const step = lvl() ? () => 0 : t => topicOrder.get(t) * .25;
  return w => { const t = topicOf(w); return t === 'mine' ? -3 : chosen(w) ? -2 : (aim.size && !aim.has(t) ? .7 : 0) + step(t); };
}
const newbies = pool => mix(pool.filter(w => !w.n), turnOf());
function start(kind = 'cards') {
  if (!S.words.length) return openForm();
  const size = opt('round'), pool = words4(topic()).filter(kind === 'art' ? w => w.art : kind === 'gap' ? hole : kind === 'sent' ? sentable : kind === 'pick' ? w => PICK.has(w.id) : kind === 'hear' ? w => !letter(w) : () => true);
  if (!pool.length) return toast(kind === 'art' ? 'У цій темі немає іменників.' : kind === 'pick' ? 'У цій темі немає слів для цієї вправи. Спробуй іншу тему.' : 'У цій темі немає слів із прикладами.');
  const weak = w => w.bad && pct(w) < 60 ? -.5 : 0, turn = turnOf();
  const due = mix(pool.filter(isDue), weak), neu = newbies(pool), rest = mix(pool.filter(w => w.n && !isDue(w)), w => pct(w) / 25);
  const done = w => w['u' + SIDE[kind]] === day();   // сьогодні в цьому напрямку вже було
  // картки: повторення й нові разом (хоча б третина нових); вправи: спершу вже знайомі слова
  const few = Math.min(neu.length, Math.max(Math.ceil(size * .3), size - due.length));
  let pick = (kind === 'art' ? mix(pool, w => (w.g || 0) * .8 + (w.n ? 0 : 1 + Math.max(0, turn(w)))) : kind === 'cards' ? [...due.slice(0, size - few), ...neu.slice(0, few), ...rest]
    : (l => [...l.filter(w => !done(w)), ...neu, ...l.filter(done)])([...due, ...rest])).slice(0, size);
  if (!pick.length) pick = neu.slice(0, size);
  begin(kind, pick);
}
// link – раунд сполучників, після нього кличемо до речень
function begin(kind, pick, link) {
  enter(() => {
    conj = null; les = null; quiz = null;
    ses = { kind, ...(link && { link }), q: shuffle(pick).map(w => ({ id: w.id, d: SIDE[kind] })), ids: pick.map(w => w.id), was: Object.fromEntries(pick.map(w => [w.id, pct(w)])),
      ok: [], miss: [], tries: {}, seen: [], steps: 0, t: 0, open: false, mood: '' };
    render(); focusWord(); rise(); voice();
  });
}
// Картка в черзі: d – напрямок. Відкладена має min (раніше не показувати) і at (коли показати); again – промах; x – підмішане пройдене слово.
function next() {
  const { q, t } = ses, soon = l => l.sort((a, b) => a.at - b.at)[0];
  if (!q.length) return;
  let c = q.find(c => c.again && c.at <= t) || soon(q.filter(c => c.at <= t)) || q.find(c => !c.at) || soon(q.filter(c => c.min <= t));
  // інших карток ще замало: беремо найближчу відкладену, аби не те саме слово двічі поспіль
  c ||= soon(q.filter(c => c.id !== ses.seen.at(-1)));
  if (!c) {
    // лишилося тільки щойно побачене слово: між його картками показуємо одне пройдене, яке не бачили найдовше
    const id = ses.ok.filter(id => find(id) && id !== ses.seen.at(-1) && !q.some(c => c.id === id)).sort((a, b) => ses.seen.lastIndexOf(a) - ses.seen.lastIndexOf(b))[0];
    c = id ? { id, d: ses.kind === 'cards' ? 'ab'[rnd(2)] : SIDE[ses.kind], x: true } : soon([...q]);
  }
  ses.q = [c, ...q.filter(o => o !== c)];
}
const tryNo = c => (ses.tries[c.id + c.d] || 0) + 1;
function rate(easy, dx) {
  if (!ses?.open) return;
  fly(easy, dx); buzz(easy);
  const date = day(), prev = structuredClone({ ses: { ...ses, prev: null }, w: { ...find(ses.q[0].id), img: undefined }, date, log: S.log[date] });
  const c = ses.q.shift(), { id, d, x } = c, w = find(id), key = id + d, t = ++ses.t, free = FREE(d), l = today(), near = ses.result === 'near';   // near – головне слово правильне, помилка в решті речення
  ses.seen.push(id);
  S.log[date] = { ...l, r: l.r + 1, ...(!free && !w.n && { f: (l.f || 0) + 1 }) };
  if (!free) w.n++;
  if (!easy) {
    if (!ses.miss.includes(key)) { ses.miss.push(key); if (d === 'g') w.g = Math.max(0, (w.g || 0) - 1); }
    ses.tries[key] = (ses.tries[key] || 0) + 1;
    if (!free) { if (!near) { slip(w, d); w.bad++; } w.due = date; w.s = 0; }
    // ще раз через 3–9 інших карток, у кожного промаху свій момент
    const gaps = [3, 4, 5, 6, 7, 8, 9].filter(g => !ses.q.some(c => c.again && c.at === t + g));
    ses.q.push({ id, d, x, again: true, min: t + 3, at: t + (gaps[rnd(gaps.length)] || 9) });
  } else if (x) {
    if (!free && ses.miss.includes(key)) w.due = day(1);
  } else {
    if (d === 'g') w.g = Math.min(3, (w.g || 0) + 1);
    if (!free) grow(w, d, tryNo(c) + (c.hint ? 1 : 0));
    ses.steps++;
    if (ses.kind === 'cards' && d === 'a') ses.q.push({ id, d: 'b', min: t + 3, at: t + 3 + rnd(5) });  // те саме слово у зворотному напрямку
    else {
      ses.ok.push(id);
      if (!free) plan(w, missed(id));
    }
  }
  ses.open = false; ses.mood = easy ? 'yes' : 'no'; ses.prev = prev;
  next(); save(); render(); focusWord();
  if (ses.q.length) { rise(); voice(); }
}
// коли слово прийде наступного разу: після помилки – завтра, інакше що вищий відсоток, то пізніше
function plan(w, bad) {
  if (bad) w.due = day(1);
  else if (w.due <= day()) { const p = pct(w); w.due = day(p >= 100 ? LONG[Math.min(w.s || 0, 3)] : GAP[Math.floor(p / 20)]); if (p >= 100) w.s = (w.s || 0) + 1; }
}
const missed = id => ses.miss.some(k => k.slice(0, -1) === id);
// виправити останню відповідь: слово, лічильник дня й раунд стають такими, як до неї
function back() {
  const p = ses?.prev, w = p && find(p.w.id);
  if (!w) return;
  FIELDS.forEach(k => w[k] = p.w[k]);
  if (p.log) S.log[p.date] = p.log; else delete S.log[p.date];
  ses = p.ses;
  save(); render(); focusWord();
}
// торкнулися картки чи посунули її в будь-який бік: показуємо переклад, оцінка буде потім
// картки є в раунді й у знайомстві з новими словами
const deckNow = () => ses?.kind === 'cards' && ses.q.length ? ses : les?.q[0]?.k === 'meet' ? les : null;
function reveal(dx, dy) {
  const s = deckNow();
  if (!s || s.open) return;
  s.open = true; if (s === les) keepLes();
  render(); turn(dx, dy); if (s === ses && ses.q[0].d === 'b') voice(); $('.ans')?.focus({ preventScroll: true }); whole();
}
const answerCard = (know, dx) => ses ? rate(know, dx) : know ? lesKnew(dx) : lesNext(dx);
// довгий приклад на малому екрані: підсуваємо сторінку, щоб переклад було видно повністю
const whole = () => { const o = $('.ans').getBoundingClientRect().bottom - $('.acts').getBoundingClientRect().top + 10; if (o > 0) scrollBy(0, o); };
const focusWord = () => { ($('#t-word') || $('#focus'))?.focus({ preventScroll: true }); scrollTo(0, 0); };

/* ---------- «напиши слово» й диктант ---------- */
const plain = s => s.toLowerCase().trim().replace(/[.,!?]+$/, '').replace(/[’'`]/g, '').replace(/\s*(…|\.\.\.)\s*/g, ' ').replace(/\s+/g, ' ').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
function judge(typed, w) {
  const t = plain(typed), word = plain(w.de);
  if (t === plain(full(w))) return 'ok';
  return w.art && (t === word || /^(der|die|das) /.test(t) && t.slice(4) === word) ? 'art' : 'no';
}
// підкреслюємо літери, яких бракувало або які були іншими (найдовша спільна послідовність)
function marks(typed, w) {
  const x = [...typed.trim().replace(/^(der|die|das) /i, '').toLowerCase()], y = [...w.de], n = x.length, m = y.length;
  const L = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
  for (let i = n; i--;) for (let j = m; j--;) L[i][j] = x[i] === y[j].toLowerCase() ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  if (L[0][0] < m / 2) return '';   // зовсім інше слово: підкреслювати нічого
  let out = '';
  for (let i = 0, j = 0; j < m; j++) {
    while (i < n && x[i] !== y[j].toLowerCase() && L[i + 1][j] >= L[i][j + 1]) i++;
    if (i < n && x[i] === y[j].toLowerCase()) { out += esc(y[j]); i++; } else out += `<u>${esc(y[j])}</u>`;
  }
  return out;
}
function check(typed) {
  if (!ses || !TYPED(ses.kind) || ses.open) return;
  const c = ses.q[0], w = find(c.id);
  ses.typed = typed.trim().slice(0, 200);
  if (ses.kind === 'sent') { c.typed = ses.typed; const { r } = compare(ses.typed, w); ses.result = wellSaid(r) ? 'ok' : r === 'no' ? 'no' : 'near'; }
  else ses.result = judge(typed, w);
  ses.open = true;
  reseat(render); voice(); $('#go')?.focus({ preventScroll: true });
}

/* ---------- вправи «артиклі» та «речення» ---------- */
// де в прикладі стоїть слово (з урахуванням форми); null – не знайшли, тоді для «Речень» слово не беремо
function hole(w) {
  if (!w.ex || letter(w)) return null;
  const words = [...w.ex.matchAll(/[\p{L}-]+/gu)], prep = prepOf(w);
  if (prep) { const m = words.find(m => prepForm(m[0], prep)); if (m) return { at: m.index, len: m[0].length, prep }; }
  // сталий вираз пропускаємо цілком, а у виразі з дієсловом – лише головне слово: Kauf у «in Kauf nehmen»
  if (phrase(w) && !doing(w)) { const at = w.ex.toLowerCase().indexOf(tidyDe(w).toLowerCase()); if (at >= 0) return { at, len: tidyDe(w).length }; }
  const goal = plain(phrase(w) ? keyOf(w) : bare(w));
  let best = null;
  for (const m of words) {
    const k = plain(m[0]);
    for (const x of [k, k.replace(/^ge/, '')]) {
      let c = 0; while (c < x.length && x[c] === goal[c]) c++;
      if ((x === goal || c >= Math.max(3, Math.ceil(goal.length * .6)) && x.length - c < 4) && (!best || c > best.c)) best = { c, at: m.index, len: m[0].length };
    }
  }
  return best;
}
const tidyDe = w => bare(w).replace(/[?!.]+$/, '');
const phrase = w => / /.test(bare(w)) && !/ … /.test(w.de);
const doing = w => / (\p{Ll}*(en|[rl]n)|sein)$/u.test(w.de) && w.de !== 'von wegen';
const keyOf = w => { const l = tidyDe(w).split(' '); return l.find(x => /^\p{Lu}/u.test(x)) || l.reduce((a, b) => b.length > a.length ? b : a); };
// тема «Дієслова з прийменниками»: пропуск – сам прийменник, зокрема всередині «vom» чи «darauf»
const PREPS = ['auf', 'an', 'mit', 'von', 'zu', 'nach', 'für', 'gegen', 'über', 'aus'], MELT = { von: 'vom', zu: 'zum', an: 'am', bei: 'beim', in: 'im' };
const da = p => (/^[aeiouäöü]/.test(p) ? 'dar' : 'da') + p;
const prepOf = w => topicOf(w) === 'c1prep' && w.uk.match(/(\p{Ll}+) \+ (?:Akk|Dat)/u)?.[1];
const prepForm = (t, p) => { t = t.toLowerCase(); return t === p ? x => x : t === MELT[p] ? x => MELT[x] : t === da(p) ? da : null; };
// частки часто замінюють одна одну, тому хибні варіанти дібрано вручну
const TRAPS = { 'infrage stellen': 'beiseite bereit sicher', halt: 'denn etwa immerhin', eben: 'denn etwa überhaupt', doch: 'denn etwa mal', mal: 'denn wohl etwa', schon: 'denn etwa mal', wohl: 'denn mal bloß', denn: 'halt etwa immerhin', 'bloß': 'denn etwa wohl', etwa: 'halt bloß eben', sowieso: 'etwa denn immerhin', eh: 'etwa denn kaum', immerhin: 'etwa denn bloß' };
const TWINS = ['obwohl wenngleich', 'bevor ehe', 'folglich infolgedessen', 'dennoch trotzdem nichtsdestotrotz', 'sofern vorausgesetzt', 'während hingegen wohingegen', 'deshalb insofern'].map(s => s.split(' '));
// у цих темах варіанти беремо лише зі своєї теми: вітання проти вітань, сполучник проти сполучників
const CLOSED = /^(a0hi|a0say|b1conj|b2conj|c1conj|c1part)$/;
// три схожі слова (іменник до іменника, дієслово до дієслова), щоб не вгадувати за формою
const sort3 = w => w.art ? 'n' : /[a-zäöüß](en|ern|eln)$/.test(w.de) && !PLAINEN.test(w.de) ? 'v' : 'x';
function options(w) {
  // усі варіанти стоять у тій самій формі, що й слово в реченні: «überweist», а не «überweisen»
  const h = hole(w), form = w.ex.slice(h.at, h.at + h.len), base = bare(w), up = !w.art && /^\p{Lu}/u.test(form) && /(^|[.?!] )$/.test(w.ex.slice(0, h.at)), twins = TWINS.find(l => l.includes(w.de)) || [];
  const cap = t => up ? t[0].toUpperCase() + t.slice(1) : t;
  const fixed = l => shuffle([[w.id, form], ...[...new Set(l.filter(Boolean).map(cap))].filter(t => plain(t) !== plain(form)).slice(0, 3).map(t => ['x' + t, t])]);
  if (h.prep) { const as = prepForm(form, h.prep); return fixed(shuffle([...PREPS, 'bei', 'in']).map(as)); }
  if (TRAPS[w.de]) return fixed(TRAPS[w.de].split(' '));
  if (phrase(w) || CLOSED.test(topicOf(w))) {
    // вираз – проти інших виразів, головне слово (іменник) – проти головних слів
    const key = phrase(w) && doing(w), l = shuffle(S.words.filter(o => o.id !== w.id && !twins.includes(o.de) && !o.de.includes(' … ') && !letter(o))), of = f => l.filter(f);
    const own = o => topicOf(o) === topicOf(w), same = o => phrase(o) === phrase(w) && (phrase(o) && doing(o)) === key;
    const text = o => key ? phrase(o) ? doing(o) && /^\p{Lu}/u.test(keyOf(o)) && keyOf(o) : o.art && o.de : !o.art && tidyDe(o);
    const small = t => !up && / /.test(t) && !/^\p{Lu}\p{Ll}+ \p{Lu}/u.test(t) ? t[0].toLowerCase() + t.slice(1) : t;
    return fixed([...of(o => own(o) && same(o)), ...of(o => own(o) && !same(o)), ...of(o => !own(o) && rankOf(o) === rankOf(w) && same(o))].map(text).filter(Boolean).map(small));
  }
  const like = shape(w, form);
  const near = mix(S.words.filter(o => o.id !== w.id && plain(o.de) !== plain(w.de) && !o.de.includes(' … ') && !phrase(o) && !letter(o) && !twins.includes(o.de)), o => (topicOf(o) === topicOf(w) ? 0 : fits(o) ? .6 : 2) + (/^sich /.test(o.de) !== /^sich /.test(w.de) ? 1.5 : 0) + (/^(t|part)$/.test(like) && FIXED.test(bare(o)) !== FIXED.test(base) ? 1 : 0));
  const out = [[w.id, form]], seen = new Set([plain(form)]);
  for (const o of near) {
    const t = like ? shaped(o, like) : sort3(o) === sort3(w) && bare(o);
    if (!t || seen.has(plain(t))) continue;
    seen.add(plain(t)); out.push([o.id, up ? t[0].toUpperCase() + t.slice(1) : t]);
    if (out.length === 4) break;
  }
  return shuffle(out);
}
const bare = w => w.de.replace(/^sich /, '');
// прикметники й прислівники, схожі на дієслова
const PLAINEN = /^(verschieden|angemessen|trocken|offen|selten|bescheiden|geschlossen|gestern|morgen|sieben|gelassen|zufrieden|nüchtern|verdorben|geschwollen|abgelegen|verlegen|inzwischen|modern|schüchtern|unbeholfen|vorhanden|umstritten|hingegen|aufgeschlossen|sondern|sofern|zugunsten|wohingegen|infolgedessen|insofern|eben|angewiesen|sozusagen)$/;
const FIXED = /^(be|emp|ent|er|ge|ver|wider|zer|miss|über|unter)/;                       // невідокремлювані префікси: дієприкметник без ge-
const SPLIT = /^(ab|an|auf|aus|bei|dar|schief|durch|ein|fern|fest|her|hin|kennen|los|mit|nach|statt|teil|um|vor|weg|weh|weiter|zu|zurück|zusammen)/;
// у «er»-формі змінюють корінь, тож звичайне правило для них хибне
const SHIFT = /(geben|nehmen|sprechen|brechen|stechen|helfen|essen|fressen|messen|gessen|lesen|sehen|fahren|schlafen|tragen|schlagen|laden|lassen|halten|fallen|fehlen|stehlen|treffen|werfen|werben|sterben|gelten|braten|raten|backen|waschen|wachsen|laufen|treten|graben|fangen|geschehen|schelten|wissen|mögen|können|müssen|wollen|sollen|dürfen|werden|haben|sein|tun|schmelzen|stoßen)$/;
const WEAK = /^(arbeiten|kochen|lachen|suchen|machen|träumen|sammeln|putzen|lernen|spielen|warten|tanzen|feiern|malen|weinen|üben|sparen)$/;
// сильні дієслова: їхній дієприкметник не на -t
const STRONG = /(heben|schieben|gleichen|verlieren|frieren|schreiben|winden|scheiden|stehen|bieten|zeihen|lingen|ginnen|winnen|weisen|deihen|kommen|rufen|schweigen|gehen|meiden)$/;
// слова, які в множині майже не вживають
const ONLY1 = /^(Hitze|Liebe|Bevölkerung|Kindheit|Gleichberechtigung|Einwanderung|Mülltrennung|Obdachlosigkeit|Auslastung|Verschmutzung|Erschöpfung|Dämmerung|Zuneigung|Umgebung|Einarbeitung|Tragweite|Teilhabe|Ausbeutung|Einsamkeit|Einbürgerung|Nachfrage|Gesundheit)$/;
const NOTADJ = /^(hoffentlich|endlich|eigentlich|wenig|lediglich|hinsichtlich|letztendlich)$/;
const isVerb = w => sort3(w) === 'v' && /^\p{Ll}/u.test(w.de);
// у якій формі слово стоїть у реченні: '' – у словниковій
function shape(w, form) {
  const b = bare(w), f = form.toLowerCase();
  if (f === b.toLowerCase()) return '';
  if (w.art) return / (einen|einem|den|dem) $/.test(w.ex.slice(0, hole(w).at)) ? '' : 'pl';
  if (!isVerb(w)) return f.startsWith(b.toLowerCase()) ? '+' + f.slice(b.length) : f.match(/e[rsnm]?$/) ? '+' + f.match(/e[rsnm]?$/)[0] : '';
  return /^ge/.test(f) && !/^ge/.test(b) ? 'ge' : /st$/.test(f) && / du /.test(w.ex) ? 'st' : /t$/.test(f) ? /\b(ist|hat|haben|werden)\b/.test(w.ex) ? 'part' : 't' : /e$/.test(f) ? 'e' : 'stem';
}
// інше слово в такій самій формі; null – якщо за правилом її не утворити
function shaped(o, like) {
  const b = bare(o);
  if (like === 'pl') return o.art === 'die' && /(ung|heit|keit|schaft|ion|[^eiaou]e)$/.test(b) && !ONLY1.test(b) ? b + (b.endsWith('e') ? 'n' : 'en') : null;
  if (like[0] === '+') return !o.art && /(ig|lich|isch|bar|sam|los|voll|haft|iv)$/.test(b) && !NOTADJ.test(b) ? b + like.slice(1) : null;
  if (!isVerb(o) || / /.test(b) || SPLIT.test(b)) return null;
  const soft = /(eln|ern)$/.test(b), stem = b.slice(0, soft ? -1 : -2), e = !soft && /([td]|[^aeiouäöülrhmn][mn]|chn)$/.test(stem) ? 'e' : '';
  if (like === 'stem') return soft ? stem : null;
  if (like === 'e') return /(wissen|mögen|können|müssen|wollen|sollen|dürfen|sein|tun)$/.test(b) ? null : b.endsWith('eln') ? stem.slice(0, -2) + 'le' : stem + 'e';
  if (like === 'ge') return WEAK.test(b) ? 'ge' + stem + e + 't' : null;
  if (SHIFT.test(b) || like === 'part' && (STRONG.test(b) || !FIXED.test(b))) return null;
  return stem + e + (like === 'st' && !/[sßzx]$/.test(stem) ? 'st' : 't');
}
// «Картинка»: чотири різні малюнки, найперше з тієї самої теми
function pictures(w) {
  const seen = new Set([pic(w)]), out = [w.id];
  for (const o of mix(S.words.filter(o => PICK.has(o.id)), o => topicOf(o) === topicOf(w) ? 0 : 2)) {
    if (out.length === 4) break;
    if (!seen.has(pic(o))) { seen.add(pic(o)); out.push(o.id); }
  }
  return shuffle(out);
}
// надійні підказки роду за закінченням
const RULES = [['die', /(ung|heit|keit|schaft|tion|sion|tät)$/], ['das', /(chen|lein)$/], ['der', /(ismus|ling)$/]];
function why(w) {
  const m = RULES.map(([a, x]) => a === w.art && w.de.match(x)).find(Boolean);
  return m ? `Підказка: слова на <b lang="de">-${m[1]}</b> майже завжди <b lang="de">${w.art}</b>.` : 'Правила тут немає, тож запам’ятовуй разом із кольором.';
}
function choose(id) {
  if (!ses || ses.open) return;
  const w = find(ses.q[0].id), art = ses.kind === 'art', ok = art ? id === w.art : id === w.id;
  ses.typed = art ? id : (ses.kind === 'gap' && ses.q[0].opts?.find(([i]) => i === id)?.[1]) || find(id)?.de || ''; ses.typedId = id; ses.result = ok ? 'ok' : 'no'; ses.open = true;
  if (ok && ses.kind !== 'gap') {                  // правильний артикль чи картинка: мить зеленого – і далі
    const c = ses.q[0];
    if (art && TTS && !mute) say(full(w), true);
    render(); return setTimeout(() => { if (ses?.open && ses.q[0] === c) rate(true); }, 420);
  }
  reseat(render); if (TTS && !mute) say(art || ses.kind === 'pick' ? full(w) : w.ex, true);
  $('#go')?.focus({ preventScroll: true });
}

/* ---------- рух карток ---------- */
const still = matchMedia('(prefers-reduced-motion: reduce)');
const SPRING = 'cubic-bezier(.32,.72,0,1)';
const turn = (dx = 0, dy = 0) => { if (!still.matches && (dx || dy)) $('.deck .card')?.animate([{ transform: `translate(${dx}px,${dy}px) rotate(${dx / 22}deg)` }, { transform: 'none' }], { duration: 380, easing: SPRING }); };
// копія картки відлітає вбік, а справжня наступна вже на екрані: рух нічого не затримує
function fly(easy, dx = 0, text = easy ? 'Знаю' : 'Не знаю') {
  const c = $('.deck .card');
  if (!c || still.matches) return;
  c.style.transform = '';
  const b = c.getBoundingClientRect(), g = c.cloneNode(true), to = (easy ? -1 : 1) * (innerWidth * .6 + b.width);
  g.removeAttribute('data-act'); g.querySelectorAll('[data-act],[id]').forEach(e => { e.removeAttribute('data-act'); e.removeAttribute('id'); });
  g.classList.add('ghost'); g.setAttribute('aria-hidden', 'true'); g.inert = true;
  const st = g.querySelector(easy ? '.know' : '.again'); if (st && text) { st.textContent = text; st.style.opacity = 1; }
  Object.assign(g.style, { left: b.left + 'px', top: b.top + 'px', width: b.width + 'px', height: b.height + 'px' });
  document.body.append(g);
  const end = () => g.remove();
  g.animate([{ transform: `translateX(${dx}px) rotate(${dx / 22}deg)` }, { transform: `translate(${to}px,24px) rotate(${easy ? -18 : 18}deg)` }], { duration: 420, easing: 'cubic-bezier(.3,.3,.6,1)' }).onfinish = end;
  setTimeout(end, 600);
}
// наступна картка піднімається зі стосу
const rise = () => { if (!still.matches) $('.deck .card')?.animate([{ transform: 'translateY(12px) scale(.955)' }, { transform: 'none' }], { duration: 420, easing: SPRING }); };
let drag = null, eatClick = false;
const SURE = 56;   // стільки пікселів убік – і відповідь зараховано; тоді ж напис на картці стає повністю видимим
// якщо сторінка вміщається на екран, прокручувати нічого: браузер не перехоплює рух, і навскісний жест теж рахується
const fit = () => document.body.classList.toggle('fit', document.documentElement.scrollHeight <= innerHeight + 1);
addEventListener('resize', fit); document.fonts?.ready.then(fit);
// пальцем картку можна тягнути з будь-якого місця екрана, навіть із кнопок унизу; мишкою – лише саму картку
document.addEventListener('pointerdown', e => {
  eatClick = false;
  const c = $('.deck .card'), from = e.target.closest(e.pointerType === 'mouse' ? '.deck .card' : '#app');
  if (c && from && deckNow() && e.isPrimary && !e.button) drag = { c, id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, dx: 0, dy: 0, on: false, min: e.target.closest('button') ? 16 : 8 };
});
document.addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id) return;
  const { c, min } = drag, free = document.body.classList.contains('fit'), dx = e.clientX - drag.x, dy = !deckNow()?.open && free ? e.clientY - drag.y : 0;
  if (!drag.on) {
    if (!free && Math.abs(e.clientY - drag.y) > Math.max(12, Math.abs(dx))) { drag = null; return; }
    if (Math.hypot(dx, dy) < min) return;
    drag.on = true; c.getAnimations().forEach(a => a.cancel()); try { c.setPointerCapture(drag.id); } catch {}
  }
  drag.dx = dx; drag.dy = dy;
  c.style.transform = `translate(${dx}px,${dy}px) rotate(${dx / 22}deg)`;
  if (!deckNow()?.open) return;
  const k = Math.min(1, Math.abs(dx) / SURE);
  c.querySelector('.know').style.opacity = dx < 0 ? k : 0; c.querySelector('.again').style.opacity = dx > 0 ? k : 0;
});
const drop = e => {
  if (!drag || e.pointerId !== drag.id) return;
  const { c, dx, dy, on, t } = drag, up = e.type === 'pointerup'; drag = null;
  if (!on) return;
  eatClick = true;
  // закрита картка від будь-якого руху показує переклад; відкрита: вліво – знаю, вправо – не знаю
  if (up && !deckNow()?.open) return reveal(dx, dy);
  if (up && (Math.abs(dx) >= SURE || Math.abs(dx) > 24 && Math.abs(dx) / (e.timeStamp - t) > .35)) return answerCard(dx < 0, dx);
  c.style.transform = ''; c.querySelectorAll('.stamp').forEach(s => s.style.opacity = 0);
  if (!still.matches) c.animate([{ transform: `translate(${dx}px,${dy}px) rotate(${dx / 22}deg)` }, { transform: 'none' }], { duration: 380, easing: SPRING });
};
document.addEventListener('pointerup', drop); document.addEventListener('pointercancel', drop);
document.addEventListener('click', e => { if (eatClick) { eatClick = false; e.stopPropagation(); e.preventDefault(); } }, true);

/* ---------- озвучення ---------- */
const TTS = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
let utter; if (TTS) speechSynthesis.getVoices();
const device = (k, v) => { try { if (v === undefined) return localStorage.getItem(KEY + k) || ''; localStorage.setItem(KEY + k, v); } catch {} return ''; };   // те, що стосується лише цього пристрою
let mute = device('-mute') === '1';
const voices = () => TTS ? speechSynthesis.getVoices().filter(v => /^de/i.test(v.lang)) : [];
let pressed = null, waitVoice = 0;                // кнопка, якою ввімкнули голос: поки він звучить, вона підсвічена
const voiceBtn = on => { document.querySelectorAll('.talking').forEach(b => b.classList.remove('talking')); if (on) pressed?.classList.add('talking'); };
function say(text, auto, slow, again) {
  const all = speechSynthesis.getVoices(), de = voices(), v = de.find(x => x.name === device('-voice')) || de.find(x => /^de[-_]DE/i.test(x.lang)) || de[0];
  if (all.length && !v) return auto || toast('На цьому пристрої немає німецького голосу. Його можна додати в налаштуваннях системи.');
  if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
  if (auto) pressed = null;
  const u = utter = new SpeechSynthesisUtterance(text); u.lang = 'de-DE'; u.rate = slow ? .5 : opt('rate'); if (v) u.voice = v;
  clearTimeout(waitVoice);
  u.onstart = () => { clearTimeout(waitVoice); voiceBtn(true); };
  u.onend = () => { if (utter === u) voiceBtn(false); };
  u.onerror = e => { clearTimeout(waitVoice); if (utter === u) voiceBtn(false); if (!auto && !/cancel|interrupt/.test(e.error)) toast('Не вдалося озвучити слово.'); };
  speechSynthesis.speak(u);
  // буває, що браузер мовчки пропускає перше слово: пробуємо ще раз, а потім кажемо про це
  if (!auto) waitVoice = setTimeout(() => { if (utter !== u || speechSynthesis.speaking) return; speechSynthesis.cancel(); again ? toast('Голос не відповідає. Перевір звук на пристрої або спробуй інший браузер.') : say(text, false, slow, true); }, 1500);
}
// автоматично звучить лише те, що вже видно: німецький бік одразу, український – після відповіді; диктант звучить завжди
function voice() {
  const c = TTS && ses?.q[0];
  if (!c) return;
  if (ses.kind === 'hear') { if (!ses.open) say(full(find(c.id)), true); return; }
  if (ses.kind === 'sent') { if (ses.open && !mute) say(find(c.id).ex, true); return; }
  if (ses.kind === 'pick') { if (!ses.open && (c.ear || !mute)) say(full(find(c.id)), true); return; }
  if (!mute && ['cards', 'write'].includes(ses.kind) && (c.d === 'a' || ses.open)) say(spoken(find(c.id)), true);
}
const deHtml = w => `<span lang="de">${w.art ? `<span class="art ${w.art}">${w.art}</span> ` : ''}${esc(w.de)}</span>`;
