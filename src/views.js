/* ---------- складники екранів ---------- */
const bar = w => `<span class="lvl" title="Вивчено на ${pct(w)}%"><i><b style="width:${pct(w)}%"></b></i>${pct(w)}%</span>`;
// рядок зі словом, який відкриває все про нього
const rowBtn = (w, right = bar(w)) => `<button class="open" data-act="info" data-id="${esc(w.id)}"><span class="thumb">${pic(w)}</span><span class="txt"><strong>${deHtml(w)}</strong><span class="uk">${esc(w.uk)}</span></span>${right}</button>`;
const cover = (html, c = '') => `<span class="cover ${c}">${html}</span>`;
const topicBar = more => {
  const l = topics(), now = topic();
  return `<div class="topics" role="group" aria-label="Тема" style="--cols:${Math.min(8, Math.ceil((l.length + !!more) / 2))}">${l.map(([t, name, pic]) => { const p = average(t === 'all' ? opened() : words4(t)); return `<button data-act="topic" data-id="${t}" aria-pressed="${t === now}">${cover(drawn(pic))}<span class="tn"><strong>${name}</strong><span class="tb"><i><b style="width:${p}%"></b></i><small>${p}%</small></span></span></button>`; }).join('')}${more ? `<a class="more" href="#settings"><span>${PLUS}</span>Вибрати теми</a>` : ''}</div>`;
};
const MODES = [
  ['start', 'Картки', 'слово й переклад', '<rect x="12" y="5" width="22" height="28" rx="4" fill="#ec8a3c" transform="rotate(8 23 19)"/><rect x="6" y="7" width="22" height="28" rx="4" fill="#fffdf8" stroke="#1f4d3a" stroke-width="2.400"/><path d="M11 16h12M11 22h8" stroke="#5c9a68" stroke-width="3"/>'],
  ['pick', 'Картинка', 'знайди малюнок', '<rect x="4" y="5" width="32" height="30" rx="5" fill="#5c9a68"/><rect x="8" y="9" width="24" height="22" rx="2" fill="#fffdf8"/><circle cx="26" cy="15" r="3.500" fill="#f6c65b"/><path d="M8 29l8-11 6 7 4-4 6 7v3H8z" fill="#ec8a3c"/>'],
  ['write', 'Напиши', 'слово німецькою', '<path d="M8 32h24" stroke="#1f4d3a" stroke-width="3"/><path d="M11 27l2-7L27 6l6 6-14 14z" fill="#ec8a3c"/><path d="M27 6l6 6-3 3-6-6z" fill="#b23f3b"/><path d="M11 27l2-7 6 6z" fill="#fdeccb"/>'],
  ['art', 'Артиклі', 'der, die чи das', '<circle cx="13" cy="14" r="8" fill="#2b6596"/><circle cx="27" cy="14" r="8" fill="#b23f3b"/><circle cx="20" cy="26" r="8" fill="#3b7a45"/>'],
  ['gap', 'Речення', 'встав слово', '<path d="M5 8h30a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H18l-8 7v-7H5a3 3 0 0 1-3-3V11a3 3 0 0 1 3-3z" fill="#5c9a68"/><path d="M8 15h8M26 15h6M8 21h14" stroke="#fff" stroke-width="2.600"/><path d="M18 16h6" stroke="#f6c65b" stroke-width="3.400"/>'],
  ['hear', 'Диктант', 'почуй і напиши', '<path d="M7 24v-5a13 13 0 0 1 26 0v5" fill="none" stroke="#1f4d3a" stroke-width="3.600"/><rect x="4" y="21" width="9" height="14" rx="4.500" fill="#ec8a3c"/><rect x="27" y="21" width="9" height="14" rx="4.500" fill="#ec8a3c"/><path d="M17 26q3-3 0-6M22 28q5-5 0-10" fill="none" stroke="#5c9a68" stroke-width="2.600"/>']];
const seg = (name, val, list) => `<div class="seg" style="--n:${list.length}" role="radiogroup">${list.map(([v, t]) => `<label><input type="radio" name="o-${name}" id="o-${name}-${v}" data-opt="${name}" value="${v}" ${String(v) === String(val) ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>`;
const langSeg = () => seg('lang', LANG, [['uk', 'Українська'], ['en', 'English']]);
const flip = (attr, on, title, sub = '', pre = '') => `<label class="sw">${pre}<span><strong>${title}</strong>${sub ? `<small>${sub}</small>` : ''}</span><input type="checkbox" role="switch" ${attr} ${on ? 'checked' : ''}><i aria-hidden="true"></i></label>`;
const topicFlips = () => TOPICS.filter(([t]) => !['all', 'hard', 'other'].includes(t) && words4(t).length).map(([t, name, p]) => flip(`data-topic="${t}" id="t-${t}"`, !hidden(t), name, `${words(words4(t).length)}, ${average(words4(t))}%`, cover(drawn(p)))).join('');

/* ---------- головна ---------- */
function wordOfDay() {
  if (fest()) return festWord();
  const l = visible().filter(w => w.ex && (PICS[w.de] || w.img || w.emo)), d = date();
  if (!l.length) return '';
  const w = l[(d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate()) * 37 % l.length];
  return `<button class="wod" data-act="info" data-id="${esc(w.id)}">${cover(pic(w))}<span><small>Слово дня</small><strong>${deHtml(w)}</strong><span>${esc(w.uk)}</span><em lang="de">${esc(w.ex)}</em></span></button>`;
}
// скільки нових слів людина бере за день: середнє за останні два тижні; 0 – ще рано судити
function pace() {
  const l = Array.from({ length: 14 }, (_, i) => S.log[day(-i)]), first = l.findLastIndex(Boolean);
  return first < 2 ? 0 : l.reduce((s, x) => s + (x?.f || 0), 0) / (first + 1);
}
const about = n => n <= 10 ? days(Math.max(1, Math.ceil(n))) : n <= 59 ? (k => `${k} ${pl(k, 'тиждень', 'тижні', 'тижнів')}`)(Math.round(n / 7)) : n < 700 ? (k => `${k} ${pl(k, 'місяць', 'місяці', 'місяців')}`)(Math.round(n / 30)) : 'два роки';
function forecast(left) {
  const lv = LEVELS[lvl()], p = pace(), idle = Object.keys(S.log).length && !S.log[day()] ? ago(Object.keys(S.log).sort().at(-1)) : 0;
  if (idle > 3) return 'Без занять пам’ять слабшає. Один урок – і слова почнуть повертатися.';
  if (!left) return `Усі слова ${lv} уже почато. Тепер уроки їх закріплюють.`;
  return p >= .3 ? `За такого темпу всі слова ${lv} пройдеш приблизно за ${about(left / p)}.` : `Один урок на день, і всі слова ${lv} пройдеш приблизно за ${about(left / Math.max(1, Math.ceil(opt('round') * .3)))}.`;
}
// скільки слів людина вже пам’ятає; gain – приріст за урок
function mind(gain = 0) {
  const l = visible(), c = [0, 0, 0]; l.forEach(w => c[level(w)]++);
  const n = remembered(), all = n - l.reduce((s, w) => s + recall(w), 0) > 2, kinds = [['m2', 'міцно', c[2]], ['m1', 'вчу', c[1]], ['m0', pl(c[0], 'нове', 'нові', 'нових'), c[0]]];
  return `<a class="mind" href="#progress">${n ? `<span class="soft">${all ? 'На всіх рівнях ти пам’ятаєш приблизно' : 'Ти вже пам’ятаєш приблизно'}</span><b class="big">${words(n)}${gain > 0 ? ` <em>+${gain}</em>` : ''}</b>` : `<span class="soft">Попереду рівень ${LEVELS[lvl()]}</span><b class="big">${words(c[0])}</b>`}
<span class="mb" aria-hidden="true">${kinds.map(([k, , v]) => v ? `<i class="${k}" style="flex-grow:${v}"></i>` : '').join('')}</span>${n ? `<span class="ml">${kinds.map(([k, t, v]) => `<span class="${k}">${t} ${v}</span>`).join('')}</span>` : ''}
<span class="soft">${forecast(c[0])}</span></a>`;
}
// головна кнопка: сьогоднішній урок, незакінчений або ще один
function lessonBtn() {
  const on = kept(), done = today().l || 0, cat = `<span class="lc">${catPeek(done && !on ? 'yes' : 'idle')}</span>`;
  if (on) return `<button class="lesson-go" data-act="lesson">${cat}<span><strong>Продовжити урок</strong><small>пройдено ${on.done} з ${on.n}</small></span></button>`;
  const ch = choice(), n = ch.neu.length, m = ch.old.length;
  if (!n && !m) return '';
  const what = [n && `${n} ${pl(n, 'нове слово', 'нові слова', 'нових слів')}`, m && `${m} на повторення`, ch.sc && `сцена «${ch.sc.title}»`].filter(Boolean).join(', ');
  return `<button class="lesson-go ${done ? 'extra' : ''}" data-act="lesson">${cat}<span><strong>${done ? 'Ще один урок' : 'Урок дня'}</strong><small>≈ ${minutes(ch)} ${pl(minutes(ch), 'хвилина', 'хвилини', 'хвилин')}: ${what}</small></span></button>`;
}
function home() {
  if (!opt('lvl')) return askLevel();
  if (!S.hi) return welcome();
  const h = new Date().getHours(), r = today().r, goal = opt('goal'), done = today().l > 0 || r >= goal, st = streak();
  const [uk, de] = h >= 5 && h < 11 ? ['Доброго ранку!', 'Guten Morgen'] : h >= 11 && h < 18 ? ['Доброго дня!', 'Guten Tag'] : ['Доброго вечора!', 'Guten Abend'];
  const text = st > 1 ? `${days(st)} поспіль. ${st > 6 ? 'Це вже звичка.' : 'Так тримати!'}` : `Вчиш слова ${LEVELS[lvl()]}.`;
  const wd = (new Date().getDay() + 6) % 7, week = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'нд'].map((n, i) => { const k = S.log[day(i - wd)]; return `<li class="${k ? 'on' : ''} ${i === wd ? 'now' : ''}" aria-label="${n}${k ? ', навчання було' : ''}"><i>${k ? TICK : ''}</i>${n}</li>`; }).join('');
  const modes = MODES.filter(([k]) => k === 'pick' ? lvl() < 2 : k !== 'hear' || TTS);
  return `<section class="home"><div class="pic">${scene()}</div>
<div class="hi"><h1>${uk}</h1><p class="lead soft"><span lang="de">${de}!</span> ${text}</p>${wish()}${S.words.length ? mind() : ''}</div>
<div class="do">${S.words.length ? lessonBtn() : '<button class="btn big" data-act="add">Додати слово</button>'}${ready() ? `<a class="btn quiet up" href="#settings">Усі слова ${LEVELS[lvl()]} вже почато. Обрати новий рівень</a>` : ''}</div>
${phraseCard()}
${S.words.length ? `<div class="tops"><h2>Вправи за темою</h2>${topicBar(true)}<div class="modes ${modes.length === 5 ? 'five' : ''}" style="--n:${modes.length > 5 ? 3 : modes.length}" role="group" aria-label="Вправи">${modes.map(([k, t, s, i]) => `<button data-act="${k}"><svg viewBox="0 0 40 40" stroke-linecap="round" aria-hidden="true">${i}</svg><strong>${t}</strong><small>${s}</small></button>`).join('')}${conjOn() ? `<button class="wide" data-act="conj"><svg viewBox="0 0 40 40" stroke-linecap="round" aria-hidden="true"><rect x="3" y="13" width="20" height="14" rx="7" fill="none" stroke="#2b6596" stroke-width="4.500"/><rect x="17" y="13" width="20" height="14" rx="7" fill="none" stroke="#ec8a3c" stroke-width="4.500"/></svg><span><strong>Сполучники</strong><small lang="de">${['obwohl, deshalb, trotzdem…', 'dennoch, sofern, je … desto…', 'zumal, wenngleich, es sei denn…'][lvl() - 3]}</small></span></button>` : ''}</div></div>` : ''}
<div class="low"><div class="wk"><div class="wh"><h2>Твій тиждень</h2><span class="${done ? 'ok' : ''}">${done ? `${TICK}на сьогодні все` : `сьогодні ${r} з ${goal}`}</span></div><ul class="week">${week}</ul></div>${wordOfDay()}</div></section>`;
}

/* ---------- навчання ---------- */
// рахуємо правильні відповіді: у картках кожне слово питаємо двічі, з німецької й з української (k = 50)
const topRow = (total, k) => { const all = total * 100 / k; return `<div class="top"><div class="track" role="progressbar" aria-label="Правильних відповідей" aria-valuemin="0" aria-valuemax="${all}" aria-valuenow="${ses.steps}"><i style="width:${Math.min(100, ses.steps / all * 100)}%"></i></div><span>${ses.steps} з ${all}</span>${TTS && ses.kind !== 'hear' ? `<button class="ic" data-act="mute" aria-pressed="${!mute}" aria-label="Автоматичне озвучення" title="${mute ? 'Озвучення вимкнено' : 'Озвучення ввімкнено'}">${mute ? MUTED : SOUND}</button>` : ''}${ses.prev ? `<button class="ic" data-act="back" aria-label="Виправити останню відповідь" title="Виправити останню відповідь">${BACK}</button>` : ''}<button class="ic" data-act="stop" aria-label="Завершити навчання" title="Завершити">${CROSS}</button></div>`; };
const wordP = (t, x = '', html) => `<p class="word ${t.length > 17 ? 'long xl' : t.length > 11 ? 'long' : ''}" ${x}>${html || esc(t)}</p>`;
const listenBtn = (slow = true) => TTS ? `<div class="says"><button class="say" data-act="say">${SOUND}Послухати</button>${slow ? '<button class="say" data-act="slow">Повільно</button>' : ''}</div>` : '';
// у сполучників одразу кажемо, де стоїть дієслово
const verb = w => meta(w) && Object.hasOwn(LINKS, w.de) ? `<p class="verb">${LINKS[w.de][1]}</p>` : '';
const exHtml = w => (w.ex ? `<p class="ex" lang="de">${esc(w.ex)}</p>` : '') + (w.exUk ? `<p class="soft">${esc(w.exUk)}</p>` : '');
const deck = (c, body, attr = '') => `<div class="deck ${opt('cat') ? 'with-cat' : ''}">${opt('cat') ? catPeek(ses?.mood || '') : ''}<div class="${c}" ${attr}>${body}</div></div>`;
const EAR = '<button class="ear" data-act="say" aria-label="Послухати ще раз"><svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6L8 10zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg></button>';
// «Артиклі»: слово й три кнопки. «Речення»: приклад із пропуском і чотири слова.
function drill(c, w, o, total) {
  const art = ses.kind === 'art', bad = o && ses.result !== 'ok';
  let body, acts;
  if (art) {
    body = `<div id="focus" tabindex="-1"><p class="ask">Який артикль?</p>${pic(w)}${o ? `<span class="art ${w.art}" lang="de">${w.art}</span>` : ''}${wordP(w.de, 'lang="de"')}<p class="soft">${esc(w.uk)}</p></div>${o ? `<div class="ans" tabindex="-1"><p class="verdict bad" role="status">Не ${esc(ses.typed)}, а ${w.art}</p>${listenBtn(false)}<p class="soft">${why(w)}</p></div>` : ''}`;
    acts = o ? '<button class="btn one" data-act="hard" id="go">Далі</button>' : ['der', 'die', 'das'].map(a => `<button class="btn ${a}" data-act="choose" data-id="${a}" lang="de">${a}</button>`).join('');
  } else if (ses.kind === 'pick') {
    c.opts ||= pictures(w); c.ear ??= TTS && voices().length > 0 && rnd(2) === 1;   // половина карток – на слух
    const ear = c.ear && !o;
    body = `<div id="focus" tabindex="-1"><p class="ask">${ear ? 'Послухай і вибери картинку' : 'Вибери картинку'}</p>${ear ? EAR : wordP(w.de, 'lang="de"', deHtml(w)) + listenBtn(false)}</div>${o ? `<div class="ans" tabindex="-1"><p class="verdict bad" role="status">Твоя відповідь: ${esc(find(ses.typedId)?.uk || '')}</p>${pic(w)}<p class="uk">${esc(w.uk)}</p></div>` : ''}`;
    acts = o ? '<button class="btn one" data-act="hard" id="go">Далі</button>' : c.opts.map(find).filter(Boolean).map(x => `<button class="tile" data-act="choose" data-id="${esc(x.id)}" aria-label="${esc(x.uk)}">${pic(x)}</button>`).join('');
  } else {
    const h = hole(w), form = w.ex.slice(h.at, h.at + h.len);
    c.opts ||= options(w);
    body = `<div id="focus" tabindex="-1"><p class="ask">Встав слово</p>${o ? pic(w) : ''}<p class="line" lang="de">${esc(w.ex.slice(0, h.at))}<span class="hole ${o ? 'on' : ''}">${o ? esc(form) : '&nbsp;'.repeat(9)}</span>${esc(w.ex.slice(h.at + h.len))}</p><p class="soft">${esc(w.exUk)}</p></div>${o ? `<div class="ans" tabindex="-1"><p class="verdict ${bad ? 'bad' : ''}" role="status">${bad ? `Твоя відповідь: <s lang="de">${esc(ses.typed)}</s>` : 'Правильно!'}</p><p class="uk">${deHtml(w)} – ${esc(w.uk)}</p>${listenBtn(false)}</div>` : ''}`;
    acts = o ? `<button class="btn one" data-act="${bad ? 'hard' : 'easy'}" id="go">Далі</button>` : c.opts.map(([id, t]) => `<button class="btn quiet" data-act="choose" data-id="${esc(id)}" lang="de">${esc(t)}</button>`).join('');
  }
  return `<section class="study drill">${topRow(total, 100)}
${deck('card', `<span class="stamp know" aria-hidden="true"></span><span class="stamp again" aria-hidden="true"></span>${body}`)}
<div class="acts ${o ? '' : 'by-' + ses.kind}">${acts}</div></section>`;
}
function study() {
  ses.q = ses.q.filter(c => find(c.id)); ses.ids = ses.ids.filter(find); ses.ok = ses.ok.filter(find);
  if (!ses.q.length) return finish();
  const card = ses.q[0], { id, d } = card, w = find(id), o = ses.open, total = ses.ids.length, k = tryNo(card);
  if (['art', 'gap', 'pick'].includes(ses.kind)) return drill(card, w, o, total);
  const a = d === 'a', wr = TYPED(ses.kind), hear = ses.kind === 'hear', bad = wr && o && ses.result !== 'ok';
  const plus = card.x || FREE(d) ? 0 : Math.round((after(w, d, k) - w[d]) * 10);   // скільки відсотків дасть правильна відповідь
  const tab = w.art && (a || o) ? `<span class="art ${w.art}" lang="de">${w.art}</span> ` : '';
  const verdict = wr && o ? `<p class="verdict ${bad ? 'bad' : ''}" role="status">${{ ok: 'Правильно!', art: `Слово правильне, а артикль – ${w.art}`, no: ses.typed ? `Твоя відповідь: <s lang="de">${esc(ses.typed)}</s>` : 'Запам’ятай:' }[ses.result]}</p>`
    : '';
  const typing = wr && !o ? `<form id="typing" novalidate autocomplete="off"><input class="field" id="t-word" lang="de" maxlength="80" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="Німецьке слово" placeholder="${w.art ? 'слово з артиклем' : 'німецьке слово'}"><div class="chips">${[...(w.art ? ['der', 'die', 'das'] : []), 'ä', 'ö', 'ü', 'ß'].map(c => `<button type="button" class="${c}" data-chip="${c}" lang="de">${c}</button>`).join('')}</div></form>` : '';
  const face = hear ? (o ? pic(w) : EAR + '<button class="say" data-act="slow">Повільно</button>') : a ? tab + wordP(w.de, 'lang="de"') : `${letter(w) ? '' : pic(w)}${wordP(w.uk)}`;
  const answer = a ? `<div class="side">${pic(w)}<div>${verdict}<p class="uk">${esc(w.uk)}</p>${verb(w)}${exHtml(w)}</div></div>` : `${verdict}${tab}${wordP(w.de, 'lang="de"', bad && ses.typed && marks(ses.typed, w))}${hear ? `<p class="uk">${esc(w.uk)}</p>` : ''}${listenBtn()}${verb(w)}${exHtml(w)}`;
  const gain = plus > 0 ? `+${plus}%` : 'правильно';
  const acts = wr ? (o ? `<button class="btn ${bad ? '' : 'one'}" data-act="${bad ? 'hard' : 'easy'}" id="go">Далі</button>${bad ? '<button class="btn quiet" data-act="easy">Зарахувати<small>це теж правильно</small></button>' : ''}` : '<button class="btn" form="typing">Перевірити</button><button class="btn hard" data-act="giveup">Не знаю</button>')
    : o ? `<button class="btn" data-act="easy"><span>← Знаю</span><small>${gain}</small></button><button class="btn hard" data-act="hard"><span>Не знаю →</span><small>покажу ще раз</small></button>`
    : '<button class="btn one" data-act="reveal">Показати переклад</button>';
  return `<section class="study ${wr ? 'write' : ''}">${topRow(total, ses.kind === 'cards' ? 50 : 100)}
${deck(`card ${a ? '' : 'back'} ${o || wr ? '' : 'shut'}`, `<div class="corner">${ses.kind === 'cards' && !w.n ? `<button class="knew" data-act="knew">${TICK}Вже знаю</button>` : card.x ? '<span class="pct">повторення</span>' : `<span class="pct">${pct(w)}%${k > 1 ? ` · спроба ${k}` : ''}</span>`}${o && meta(w) ? `<button class="ic flag" data-act="bug" data-id="${esc(id)}" aria-label="Помилка в слові" title="Помилка в слові">${FLAG}</button>` : ''}</div>
${wr ? '' : '<span class="stamp know" aria-hidden="true">Знаю</span><span class="stamp again" aria-hidden="true">Не знаю</span>'}
<div id="focus" tabindex="-1" class="${o && !a ? 'side' : ''}"><p class="ask">${hear ? 'Напиши, що чуєш' : letter(w) ? (a ? 'Як це читається?' : 'Які це букви?') : a ? 'Як це українською?' : wr ? 'Напиши німецькою' : 'Як це німецькою?'}</p>${face}</div>
${a ? listenBtn(!o) : ''}${typing}${o ? `<div class="ans" tabindex="-1">${answer}</div>` : wr ? '' : '<p class="tip">Торкнися або змахни в будь-який бік</p>'}`, o || wr ? '' : 'data-act="reveal"')}
<div class="acts">${acts}</div>
<p class="keys">${wr ? 'Клавіша: Enter' : o ? 'Клавіші: ← знаю, → не знаю' : 'Клавіша: пробіл – переклад'}</p></section>`;
}
// листочки, а на Новий рік сніжинки
const party = () => `<div class="party" aria-hidden="true">${Array.from({ length: 18 }, (_, i) => `<i style="left:${(i * 37 + 5) % 100}%;background:${['#ec8a3c', '#5c9a68', '#4a8cc4', '#d2605a', '#f6c65b'][i % 5]};animation-delay:${i * 73 % 900}ms;--r:${i * 67 % 360}deg${fest() && i % 3 ? ';background:none' : ''}">${fest() && i % 3 ? FLAKE : ''}</i>`).join('')}</div>`;
function finish() {
  const kind = ses.kind, free = kind === 'art' || kind === 'hear', l = ses.ids.map(find), bad = l.filter(w => missed(w.id)), n = l.length - bad.length;
  const tries = w => 1 + Math.max(0, ...['a', 'b', 'g', 'h'].map(d => ses.tries[w.id + d] || 0));
  const [de, uk] = n >= l.length * .8 ? ['Super gemacht!', 'Чудово!'] : n >= l.length * .5 ? ['Gut gemacht!', 'Добре!'] : ['Nicht aufgeben!', 'Не здавайся!'];
  return `<section class="end">${party()}
<div class="plot"><div class="hello">${catSit()}<p class="bubble" lang="de">${de}</p></div><div class="beds">${l.map((w, i) => `<button data-act="info" data-id="${esc(w.id)}" style="--i:${i}" aria-label="${esc(full(w))}, ${pct(w)}%">${sprout(w)}</button>`).join('')}</div></div>
<h1 id="focus" tabindex="-1">${uk}</h1><p class="lead soft">З першої спроби – ${n} з ${l.length}.${bad.length ? free ? ' Слова з помилками траплятимуться частіше.' : ' Слова з помилками повернуться вже завтра.' : !free && l.every(w => pct(w) <= ses.was[w.id] && pct(w) < 100) ? ' Відсотки цих слів сьогодні вже зросли, далі – завтра: вони додаються раз на день.' : ''}</p>
<ul class="tough">${l.map(w => `<li>${rowBtn(w, `<span class="diff">${free ? '' : `<b>${pct(w)}%</b>${pct(w) === ses.was[w.id] ? '' : ` <em>${pct(w) > ses.was[w.id] ? '+' : '−'}${Math.abs(pct(w) - ses.was[w.id])}</em>`}`}<small>${tries(w) === 1 ? 'з 1-ї спроби' : `спроб: ${tries(w)}`}</small></span>`)}</li>`).join('')}</ul>
<div class="row">${ses.link ? '<button class="btn" data-act="conjSent">Вставити в речення</button><button class="btn quiet" data-act="stop">До сполучників</button>' : `<button class="btn" data-act="${kind === 'cards' ? 'start' : kind}">Наступний раунд</button><button class="btn quiet" data-act="stop">На головну</button>`}</div>${ses.prev ? `<button class="say" data-act="back">${BACK}Виправити останню відповідь</button>` : ''}</section>`;
}

/* ---------- мої слова ---------- */
const PAGE = 60;                                 // довгий список показуємо частинами, поки його гортають
let shown = PAGE;
function found() {
  const q = query.trim().toLowerCase(), l = (q && listTopic === 'all' ? S.words : words4(listTopic)).filter(w => (full(w) + ' ' + w.uk).toLowerCase().includes(q));   // пошук бачить і слова інших рівнів
  return sort ? l.sort((a, b) => (pct(a) - pct(b)) * (sort === 'weak' ? 1 : -1)) : l;
}
const rowLi = w => `<li>${rowBtn(w)}${TTS ? `<button class="ic" data-act="say" data-id="${esc(w.id)}" aria-label="Послухати ${esc(full(w))}" title="Послухати">${SOUND}</button>` : ''}</li>`;
function rows() {
  const l = found(); shown = PAGE;
  return l.length ? `<ul class="list">${l.slice(0, PAGE).map(rowLi).join('')}</ul>${l.length > PAGE ? '<div id="more"></div>' : ''}`
    : `<div class="empty">${catSit('no')}<p>${S.words.length ? 'Нічого не знайдено.' : 'Тут поки порожньо. Додай перше слово.'}</p></div>`;
}
const moreRows = new IntersectionObserver(([e]) => {
  if (!e.isIntersecting) return;
  const l = found();
  $('.list').insertAdjacentHTML('beforeend', l.slice(shown, shown += PAGE).map(rowLi).join(''));
  if (shown >= l.length) e.target.remove(); else { moreRows.unobserve(e.target); moreRows.observe(e.target); }
}, { rootMargin: '600px' });
const watchRows = () => { moreRows.disconnect(); if ($('#more')) moreRows.observe($('#more')); };
const showRows = () => { $('#rows').innerHTML = rows(); watchRows(); };
const list = () => `<div class="head"><div><h1>Мої слова</h1><p class="soft" id="count">${words(visible().length)}</p></div><button class="btn" data-act="add">${PLUS}Додати слово</button></div>
<div class="filters"><input class="field" type="search" id="search" aria-label="Пошук слова" placeholder="Знайти слово або переклад" value="${esc(query)}"><label class="sort"><span>Тема:</span><select class="field" id="ltopic">${topics().map(([t, n]) => `<option value="${t}" ${t === listTopic ? 'selected' : ''}>${n}</option>`).join('')}</select></label><label class="sort"><span>Порядок:</span><select class="field" id="sort">${[['', 'як додано'], ['weak', 'спершу найслабші'], ['best', 'спершу найкращі']].map(([v, t]) => `<option value="${v}" ${v === sort ? 'selected' : ''}>${t}</option>`).join('')}</select></label></div><div id="rows">${rows()}</div>`;
// усе про одне слово
const nextTime = w => {
  if (!w.n) return 'Нове слово, ще не вчили';
  if (w.due <= day()) return 'Повторення сьогодні';
  const n = -ago(w.due);
  return n === 1 ? 'Повторення завтра' : `Повторення через ${days(n)}`;
};
const infoHtml = w => `<button class="ic x" data-act="close-info" aria-label="Закрити">${CROSS}</button>${cover(pic(w), 'wide')}
${meta(w) ? `<p class="soft where">${LEVELS[rankOf(w)]} · ${topicName(topicOf(w))}</p>` : ''}<h2 id="it">${deHtml(w)}</h2><p class="uk">${esc(w.uk)}</p>${listenBtn()}${verb(w)}${exHtml(w)}
<dl><dt>З німецької</dt><dd><i><b style="width:${w.a * 20}%"></b></i>${Math.round(w.a * 20)}%</dd><dt>З української</dt><dd><i><b style="width:${w.b * 20}%"></b></i>${Math.round(w.b * 20)}%</dd></dl>
<p class="note">${nextTime(w)}.${w.n ? ` Відповідей: ${w.n}, помилок: ${w.bad}.` : ''}</p>
${pct(w) < 100 ? `<button class="btn quiet one" data-act="knewInfo" data-id="${esc(w.id)}">${TICK}Вже знаю це слово</button>` : ''}<div class="row"><button class="btn quiet" data-act="edit" data-id="${esc(w.id)}">${EDIT}Змінити</button><button class="btn hard" data-act="del" data-id="${esc(w.id)}">${BIN}Видалити</button></div>${meta(w) ? `<button class="say" data-act="bug" data-id="${esc(w.id)}">${FLAG}Помилка в слові</button>` : ''}`;

/* ---------- прогрес ---------- */
function progress() {
  const l = words4(topic()), c = [0, 0, 0]; l.forEach(w => c[level(w)]++);
  const st = streak();
  const d = [-6, -5, -4, -3, -2, -1, 0].map(i => ({ i, r: S.log[day(i)]?.r || 0, n: ['нд', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'][date(i).getDay()] }));
  const max = Math.max(1, ...d.map(x => x.r)), tough = visible().filter(w => w.bad && pct(w) < 100).sort((a, b) => pct(a) - pct(b) || b.bad - a.bad).slice(0, 5);
  const wd = (date().getDay() + 6) % 7, goal = opt('goal'), heat = Array.from({ length: 84 }, (_, i) => { const o = i - 77 - wd, r = S.log[day(o)]?.r || 0; return `<i class="${o > 0 ? 'off' : r >= goal ? 'h3' : r >= goal / 2 ? 'h2' : r ? 'h1' : ''} ${o ? '' : 'now'}" title="${date(o).toLocaleDateString('uk', { day: 'numeric', month: 'long' })}: ${r}"></i>`; }).join('');
  return `<h1>Прогрес</h1><div class="figs">${[['Erfahrung', remembered(), `${pl(remembered(), 'слово', 'слова', 'слів')} пам’ятаєш`], ['Entwicklung', visible().filter(firm).length, 'слів знаєш міцно'], ['', st, pl(st, 'день', 'дні', 'днів') + ' поспіль']].map(([k, b, t]) => `<div>${cover(k ? drawn(k) : FLAME)}<p><b>${b}</b><span>${t}</span></p></div>`).join('')}</div>
<p class="note about">Скільки слів ти пам’ятаєш – це оцінка: вона зважає на твої відповіді й на те, скільки днів минуло відтоді. «Міцно» означає, що слово не забудеться щонайменше тиждень.</p>
${topicBar()}<section class="garden"><div class="gh"><div><h2>Твій сад: ${topicName(topic()).toLowerCase()}</h2><p class="soft">Кожна рослина – це слово: від насінини до квітки. Торкнися, щоб побачити яке.</p></div>${gardener()}</div><div class="beds ${l.length > 60 ? 'many' : ''}">${l.map(w => `<button data-act="info" data-id="${esc(w.id)}" aria-label="${esc(full(w))}, ${pct(w)}%">${sprout(w)}</button>`).join('')}</div>
<p class="legend"><span>Нові: ${c[0]}</span><span>Вчу: ${c[1]}</span><span>Міцні: ${c[2]}</span></p></section>
<div class="two"><section class="box"><h2>Відповіді за тиждень</h2><div class="days">${d.map(x => `<div class="${x.r ? '' : 'zero'} ${x.i ? '' : 'now'}"><div class="col">${x.r || ''}<i style="height:${x.r / max * 82}%"></i></div>${x.n}</div>`).join('')}</div></section>
<section class="box"><h2>Як ростуть відсотки</h2><ul class="gains">${[['1-ша', 10], ['2-га', 7], ['3-тя', 5], ['4-та', 3], ['5-та й далі', 1]].map(([t, v]) => `<li><span>${t} спроба</span><i><b style="width:${v * 10}%"></b></i><strong>+${v}%</strong></li>`).join('')}</ul><p class="note">Якщо забути вже знайоме слово, воно спершу втрачає 10%. За день слово може додати до 10% у кожному напрямку. Слова на 100% повертаються через 2 тижні, а потім через 1, 2 і 4 місяці.</p></section>
<section class="box"><h2>Останні 12 тижнів</h2><div class="heat" role="img" aria-label="Календар навчання за 12 тижнів">${heat}</div><p class="note">Темніша клітинка – більше карток за день.</p></section>
<section class="box"><h2>Найскладніші слова</h2>${tough.length ? `<ul class="tough">${tough.map(w => `<li>${rowBtn(w)}</li>`).join('')}</ul>` : '<p class="soft">Поки немає. Тут з’являться слова, у яких були помилки.</p>'}${topics().some(([t]) => t === 'hard') ? '<button class="btn quiet" data-act="hardest">Повторити складні</button>' : ''}</section></div>`;
}

/* ---------- налаштування ---------- */
const boxHead = (art, t) => `<div class="bh">${cover(art)}<h2>${t}</h2></div>`;
function settings() {
  const v = voices();
  return `<div class="sets"><h1>Налаштування</h1>
<section class="box">${boxHead(drawn('Kenntnisse'), 'Рівень')}${READY[0] ? `<p class="soft">Обери рівень, слова якого хочеш учити: зазвичай це наступний після твого. Прогрес інших рівнів зберігається й чекає.</p>
${seg('lvl', LEVELS[lvl()], LEVELS.map(l => [l, l]))}<button class="btn quiet" data-act="test">Пройти тест на рівень</button>` : '<p class="soft">Поки доступний лише рівень B1. Інші додамо згодом.</p>'}
${READY[lvl() - 1] ? flip('data-low id="s-low"', low(), `Повторювати вивчене з ${LEVELS[lvl() - 1]}`, `нові слова – лише з ${LEVELS[lvl()]}`) : ''}
<h3>Навіщо тобі німецька? Ці теми йдуть першими</h3>${aimChips()}</section>
<section class="box">${boxHead(drawn('Gesellschaft'), 'Мова')}${langSeg()}<p class="note">Англійською поки є лише рівень B1. Прогрес для кожної мови окремий, він зберігається.</p></section>
<section class="box">${boxHead(drawn('Vielfalt'), 'Теми')}<p class="soft">Вимкнена тема зникає з навчання, списків і саду. Її прогрес зберігається: увімкни тему, і все повернеться. Тут теми обраного рівня.</p><div class="picks">${topicFlips()}</div></section>
<section class="box">${boxHead(drawn('sich vorbereiten'), 'Навчання')}
<h3>Слів у раунді</h3>${seg('round', opt('round'), [[5, '5'], [10, '10'], [15, '15'], [20, '20']])}
<h3>Ціль: карток на день</h3>${seg('goal', opt('goal'), [[10, '10'], [20, '20'], [30, '30'], [50, '50']])}
<h3>Нових слів на день</h3>${seg('fresh', opt('fresh'), [[5, '5'], [10, '10'], [20, '20'], [0, 'усі']])}</section>
<section class="box">${boxHead(PHONES, 'Звук')}${TTS ? `${flip('id="s-voice"', !mute, 'Озвучувати слова', 'німецьке слово звучить само')}
<h3>Швидкість голосу</h3>${seg('rate', opt('rate'), [[.6, 'повільно'], [.9, 'звичайно'], [1.1, 'швидко']])}
${v.length > 1 ? `<h3><label for="s-who">Голос</label></h3><select class="field" id="s-who">${v.map(x => `<option ${x.name === (device('-voice') || v[0].name) ? 'selected' : ''} value="${esc(x.name)}">${esc(x.name)}</option>`).join('')}</select>` : ''}
<button class="btn quiet" data-act="demo">${SOUND}Послухати приклад</button>` : '<p class="soft">Цей браузер не вміє озвучувати слова.</p>'}</section>
<section class="box">${boxHead(drawn('einrichten'), 'Вигляд')}${seg('look', opt('look'), [['light', 'світлий'], ['dark', 'темний'], ['auto', 'як у системі']])}
${flip('data-opt="cat" id="s-cat"', opt('cat'), 'Кіт на картці', 'радіє правильним відповідям')}${TGA ? flip('data-opt="buzz" id="s-buzz"', opt('buzz'), 'Вібрація', 'легкий відгук після відповіді') : ''}</section>
${box ? `<section class="box">${boxHead(drawn('Nachricht'), 'Telegram')}${icon ? '<button class="btn quiet" data-act="icon">Іконка на головний екран</button>' : ''}<p class="note"><strong>Хмара Telegram:</strong> <span id="sync" role="status">${esc(note)}</span></p><button class="btn quiet" data-act="sync">Зберегти зараз</button></section>` : ''}
<section class="box">${boxHead(drawn('Fortschritt'), 'Мій прогрес')}<p class="soft">Код прогресу допоможе перенести навчання в інший браузер або зберегти копію. Власні фото до слів у нього не входять.</p>
<div class="row"><button class="btn quiet" data-act="copy">Скопіювати код</button><button class="btn quiet" data-act="paste">Вставити код</button><button class="btn hard" data-act="reset">Скинути відсотки</button></div>
<h3>Почати з самого початку</h3><p class="soft">Зітре прогрес, налаштування й власні слова. Кіт знову привітається й запитає твій рівень.</p><button class="btn hard" data-act="restart">Почати спочатку</button></section></div>`;
}

/* ---------- показ ---------- */
const view = () => ['words', 'progress', 'settings'].find(v => '#' + v === location.hash) || 'learn';
function render() {
  const v = view(), b = document.body.classList;
  b.toggle('learn', v === 'learn' && (quiz ? !quiz.done : conj ? conj.q?.length > 0 : les ? les.q.length > 0 : !!ses?.q.length)); b.toggle('at-home', v === 'learn' && !ses && !quiz && !conj && !les); b.toggle('swipe', v === 'learn' && ses?.kind === 'cards' && !!ses.q.length);
  app.innerHTML = v === 'words' ? list() : v === 'progress' ? progress() : v === 'settings' ? settings() : quiz ? quizView() : conj ? conjView() : les ? lesView() : ses ? study() : home();
  if (v === 'words') watchRows();
  document.querySelectorAll('nav a, .gear').forEach(a => a.hash === '#' + v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  const g = $('.gear'); g.title = v === 'settings' ? 'На головну' : 'Налаштування'; g.setAttribute('aria-label', g.title);
  snowfall(); fit(); seeTopic(); backButton(v === 'settings' || v === 'learn' && !!(ses || quiz || conj || les));
}
// вибрана тема має бути видна в рядку тем
const seeTopic = () => { const b = $('.topics [aria-pressed=true]'), l = b?.parentElement; if (b && b.offsetLeft + b.offsetWidth > l.clientWidth) l.scrollLeft = b.offsetLeft - 20; };
const refresh = () => { if (view() === 'words') { showRows(); $('#count').textContent = words(visible().length); } else render(); };
