/* ---------- складники екранів ---------- */
const meter = p => `<span class="meter"><b style="width:${p}%"></b></span>`;
// наскільки слово вивчене; у нового смужки немає
const bar = w => w.n ? `<span class="lvl" role="img" aria-label="Вивчено на ${pct(w)}%">${meter(pct(w))}</span>` : '';
// рядок зі словом, який відкриває все про нього
const rowBtn = (w, right = bar(w)) => `<button class="li open" data-act="info" data-id="${esc(w.id)}"><span class="txt"><strong>${deHtml(w, true)}</strong><span>${esc(w.uk)}</span></span>${right}</button>`;
const CHEV = '<svg class="i chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>', DOWN = '<svg class="i chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>';
const SIEVE = ico('<path d="M4 5h16l-6.500 7.500V19l-3 1.500v-8z"/>');
const FIRE = '<svg class="fire" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 6.500 6 6.500 12a6.500 6.500 0 0 1-13 0c0-3 1.600-4.500 2.800-6.300.4 1.600 1.100 2.300 1.900 2.500C9.700 7 10.400 4.200 12 2z"/></svg>';
const PENNANT = ico('<path d="M7 21V4M7 5h11l-2.500 4 2.500 4H7"/>');
// рядок списку: назва, підпис і праворуч значення
const line = (title, { act, id, href, icon, sub, val, chev = true } = {}) => {
  const body = `${icon || ''}<span class="txt"><strong>${title}</strong>${sub ? `<span>${sub}</span>` : ''}</span>${val ? `<span class="val">${val}</span>` : ''}${chev ? CHEV : ''}`;
  return href ? `<a class="li" href="${href}">${body}</a>` : `<button class="li" data-act="${act}" ${id === undefined ? '' : `data-id="${esc(id)}"`}>${body}</button>`;
};
const group = (html, cap = '', note = '') => `${cap ? `<h2 class="cap">${cap}</h2>` : ''}<div class="grp">${html}</div>${note ? `<p class="note">${note}</p>` : ''}`;
const seg = (name, val, list) => `<div class="seg" style="--n:${list.length}" role="radiogroup">${list.map(([v, t]) => `<label><input type="radio" name="o-${name}" id="o-${name}-${v}" data-opt="${name}" value="${v}" ${String(v) === String(val) ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>`;
const langSeg = () => seg('lang', LANG, [['uk', 'Українська'], ['en', 'English']]);
const flip = (attr, on, title, sub = '') => `<label class="li sw"><span class="txt"><strong>${title}</strong>${sub ? `<span>${sub}</span>` : ''}</span><input type="checkbox" role="switch" ${attr} ${on ? 'checked' : ''}><i aria-hidden="true"></i></label>`;
// верхня смуга: назва з’являється в ній, коли заголовок сторінки вже прогорнуто
const topBar = (left = '', right = '', mid = '') => `<div class="bar"><div>${left}</div><span class="mid" id="mid" aria-hidden="true">${mid}</span><div>${right}</div></div>`;
const backBar = (name, href, to) => `<div class="bar sub on"><a class="back" href="${href}">${CHEV}${to}</a><span class="mid" aria-hidden="true">${name}</span><div></div></div>`;
const tab = (name, lead, body, right = '') => `${topBar('', right, name)}<section class="page"><h1>${name}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}${body}</section>`;
// сторінки, що відкриваються з вкладки чи іншої сторінки, і куди з них вертатися
const UP = { progress: 'me', topics: 'me', look: 'me', sound: 'me', language: 'me', data: 'me', letters: 'practice', letter: 'letters', text: 'practice' };
const sub = (name, body, to = 'me') => `${backBar(name, '#' + to, { me: 'Я', practice: 'Вправи', letters: 'Листи' }[to])}<section class="page in"><h1 class="hid">${name}</h1>${body}</section>`;
// вікно, що виїжджає знизу
function sheet(html, id = '') {
  const d = $('#info');
  d.innerHTML = `<div class="grab"></div><button class="ic x" data-act="close-info" aria-label="Закрити">${CROSS}</button>${html}`; d.dataset.id = id;
  if (!d.open) d.showModal();
  d.scrollTop = 0;
}

/* ---------- навчання: шлях рівня ---------- */
let fresh1 = '';                                 // крок, який щойно пройшли: його галочка з’являється на очах
const questions = n => `${n} ${pl(n, 'питання', 'питання', 'питань')}`;
const stepSub = s => s.k === 'les' ? esc(s.w.slice(0, 3).map(w => w.de).join(', ')) : s.done ? `Складено на ${s.res}%` : s.seen ? `${s.res}%, а треба ${PASS}%` : s.k === 'exam' ? `${questions(asksIn(s))} за весь рівень` : `${questions(asksIn(s))} за розділом`;
const said = s => s.done ? 'Пройдено: ' : '';
const stepRow = (s, cur) => `<button class="step ${s.k} ${s.done ? 'done' : s.seen ? 'miss' : ''} ${s === cur ? 'now' : ''} ${s.key === fresh1 ? 'pop' : ''}" data-act="step" data-id="${s.key}"><span class="dot" ${s.part && !s.done ? `style="--p:${Math.round(s.part * 100)}%"` : ''}>${s.done ? TICK : s.k === 'les' ? s.no : PENNANT}</span><span class="txt"><strong><span class="hid">${said(s)}</span>${stepName(s)}</strong><span ${s.k === 'les' ? 'lang="de"' : ''}>${stepSub(s)}</span></span></button>`;
const newWords = n => `${n} ${pl(n, 'нове слово', 'нові слова', 'нових слів')}`;
function stepCard(s) {
  const on = kept()?.key === s.key, go = `<button class="btn" data-act="lesson" data-id="${s.key}">${on ? 'Продовжити' : s.seen ? 'Ще раз' : 'Почати'}</button>`;
  if (s.k !== 'les') return `<div class="cur"><h3>${s.k === 'exam' ? 'Перевір увесь рівень' : 'Перевір розділ'}</h3><p>Від ${PASS}% – зараховано. Помилки підуть у повторення.</p>${go}</div>`;
  const { neu, old } = choice(s), mins = Math.max(2, Math.round((neu.length * 3 + old.length + (s.story ? 4 : 0)) / (lvl() > 3 ? 4 : 5)));
  return `<div class="cur"><h3>${neu.length ? newWords(neu.length) : 'Повторення уроку'}</h3><p>${[neu.length && old.length && `і ${old.length} на повторення`, s.story && 'діалог', `близько ${mins} хв`].filter(Boolean).join(' · ')}</p>${go}</div>`;
}
const next1 = () => READY[lvl() + 1] ? `<button class="btn" data-act="level" data-id="${lvl() + 1}">Перейти до ${LEVELS[lvl() + 1]}</button>` : '<button class="btn" data-act="lesson">Повторити слова</button>';
function home() {
  if (!opt('lvl') || !S.hi && !S.words.some(w => w.n)) return hello();
  const { secs, steps, now } = path(), l = LEVELS[lvl()], st = streak(), on = kept(), cur = on && steps.find(s => s.key === on.key) || now;
  const left = steps.filter(s => !s.seen), a = left.filter(s => s.k === 'les').length, b = left.length - a, tests = `${b} ${pl(b, 'контрольна', 'контрольні', 'контрольних')}`, exam = steps.at(-1), fresh0 = siftable(steps).length;
  const lead = !steps.length ? 'Усі теми вимкнено. Увімкни хоча б одну, і тут з’являться уроки.' : !left.length ? 'Увесь шлях пройдено. Слова далі повертатимуться на повторення.'
    : `Попереду ${[a && lessonsOf(a), b && tests].filter(Boolean).join(' і ')}. ${opt('pace') === 1 ? 'По одному' : `По ${opt('pace')}`} на день – і закінчиш ${finishDay(left.length)}.`;
  const top = steps.length && (exam.done || !now) ? `<div class="cur"><h3>${exam.done ? `Іспит ${l} складено` : `Рівень ${l} пройдено`}</h3><p>${READY[lvl() + 1] ? 'Можна йти далі. Вивчене приходитиме на повторення.' : 'Повторюй, щоб слова не забулися.'}</p>${next1()}</div>` : '';
  return `${topBar(`<button class="lv" data-act="levels" aria-label="Рівень ${l}. Змінити">${l}${DOWN}</button>`, `<button class="str ${S.log[day()] ? 'lit' : ''}" data-act="week" aria-label="Днів поспіль: ${st}">${FIRE}${st}</button>`)}
<section class="page home"><h1>Німецька ${l}</h1><p class="lead">${lead}</p>${steps.length ? meter(steps.filter(s => s.seen).length / steps.length * 100) : '<a class="btn" href="#topics">Вибрати теми</a>'}${top}${lvl() && fresh0 > 14 ? group(line('Частину слів уже знаєш?', { act: 'siftStart', icon: SIEVE, sub: 'Прибери їх, і шлях стане коротшим' })) : ''}
${secs.map(s => `<section class="sec" data-n="${esc(s.name)}"><header><h2>${s.name}</h2><span>${s.steps.length ? `${s.steps.filter(x => x.done).length} з ${s.steps.length}` : 'усе знайоме'}</span></header>${s.steps.map(x => stepRow(x, cur) + (x === cur ? stepCard(x) : '')).join('')}</section>`).join('')}</section>
<button class="to" data-act="toNow" tabindex="-1">До мого уроку</button>`;
}
// торкнулися кроку на шляху
function openStep(key) {
  const s = stepOf(key);
  if (!s) return;
  const far = !s.seen && s.k !== 'les' && s.w.some(w => !w.n), what = s.k === 'exam' ? `${questions(asksIn(s))} з усіх розділів. Від ${PASS}% іспит складено, і можна йти на наступний рівень.` : `${questions(asksIn(s))} за словами розділу: ${s.w.some(chunks) ? 'переклад, пропуски, а наприкінці цілі речення' : 'букви й звуки'}. Від ${PASS}% розділ зараховано.`;
  sheet(`<h2 id="it">${stepName(s)}</h2><p class="lead">${secName(s)}${s.story ? ' · наприкінці діалог' : ''}</p>
${s.k === 'les' ? `<div class="rows">${s.w.map(w => rowBtn(w)).join('')}</div>` : `<p class="para">${s.res === undefined ? '' : `Найкращий результат – ${s.res}%. `}${what}${far ? ' Ще не вивчені слова теж будуть: знайомі зарахуємо, а незнайомі лишаться в уроках.' : ''}</p>`}
<button class="btn" data-act="lesson" data-id="${s.key}">${kept()?.key === s.key ? 'Продовжити' : s.seen ? 'Пройти ще раз' : far ? 'Скласти наперед' : 'Почати'}</button>`, key);
}
const openLevels = () => sheet(`<h2 id="it">Рівень</h2><p class="lead">Прогрес кожного рівня зберігається.</p>
<div class="rows">${LEVELS.map((l, i) => { if (!READY[i]) return ''; const w = S.words.filter(x => rankOf(x) === i), n = w.filter(x => x.n).length; return line(l, { act: 'level', id: i, sub: `${lessonsOf(lessonsIn(i))}, ${words(w.length)}`, val: i === lvl() ? TICK : n ? `${Math.round(n / w.length * 100)}%` : '', chev: false }); }).join('')}</div>
${READY[0] ? '<button class="btn quiet" data-act="test">Пройти тест на рівень</button>' : ''}`);
function openWeek() {
  const st = streak(), did = today().l || 0, wd = (new Date().getDay() + 6) % 7;
  sheet(`<h2 id="it">${st ? `${days(st)} поспіль` : 'Почни серію сьогодні'}</h2><p class="lead">${did >= opt('pace') ? 'На сьогодні все.' : `Сьогодні: ${did} з ${opt('pace')}.`}</p>
<ul class="week">${['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'нд'].map((n, i) => { const k = S.log[day(i - wd)]; return `<li class="${k ? 'on' : ''} ${i === wd ? 'now' : ''}" aria-label="${n}${k ? ', навчання було' : ''}"><i>${k ? TICK : ''}</i>${n}</li>`; }).join('')}</ul>
<p class="para">Серію зберігає будь-яке заняття за день. Один пропуск на тиждень її не обриває.</p>`);
}

/* ---------- вправи ---------- */
const MODES = [
  ['start', 'Картки', 'слово й переклад', '<rect x="4" y="7" width="12" height="14" rx="3"/><path d="M8.500 3H17a3 3 0 0 1 3 3v10"/>'],
  ['pick', 'Картинка', 'знайди малюнок', '<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="8.500" cy="10" r="1.500"/><path d="M4 17l5-4 3 2 4-4 4 4"/>'],
  ['write', 'Напиши', 'слово німецькою', '<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/>'],
  ['sent', 'Напиши речення', 'переклади з української', '<path d="M4 6h16M4 11h9"/><path d="M9 20l1-3.500 7.500-7.500 2.500 2.500-7.500 7.500z"/>'],
  ['art', 'Артиклі', 'der, die чи das', '<circle cx="8" cy="9" r="4.500"/><circle cx="16" cy="9" r="4.500"/><circle cx="12" cy="16" r="4.500"/>'],
  ['gap', 'Речення', 'встав слово', '<path d="M3 8h7M3 16h18M14 8h7"/><path d="M11 11h2"/>'],
  ['hear', 'Диктант', 'почуй і напиши', '<path d="M4 17v-4a8 8 0 0 1 16 0v4"/><rect x="3" y="14" width="4" height="7" rx="2"/><rect x="17" y="14" width="4" height="7" rx="2"/>'],
  ['conj', 'Сполучники', '', '<rect x="3" y="9" width="11" height="6" rx="3"/><rect x="10" y="9" width="11" height="6" rx="3"/>']];
const MAIL = ico('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7.500l8 6 8-6"/>'), PAGE = ico('<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>');
const LOOP = ico('<path d="M5 12a7 7 0 0 1 12-5l2 2M19 12a7 7 0 0 1-12 5l-2-2M19 5v4h-4M5 19v-4h4"/>');
const waiting = () => visible().filter(isDue).length;
function practice() {
  const n = waiting(), begun = visible().some(w => w.n), modes = MODES.filter(([k]) => k === 'pick' ? lvl() < 2 : k === 'sent' ? lvl() > 0 : k === 'conj' ? conjOn() : k !== 'hear' || LOUD);
  return tab('Вправи', 'Коли урок уже пройдено, а хочеться ще.', `${begun ? group(line('Повторити', { act: 'lesson', icon: LOOP, sub: n ? `${words(n)} ${pl(n, 'чекає', 'чекають', 'чекають')}` : 'Зараз нічого не чекає' })) : ''}
${lvl() ? group(line('Листи', { href: '#letters', icon: MAIL, sub: 'завдання як на іспиті й перевірка' }) + line('Свій текст', { href: '#text', icon: PAGE, sub: 'урок зі слів, які в ньому є' }), 'З учителем') : ''}
${group(line(topicName(topic()), { act: 'topics', val: `${words4(topic()).length}` }) , 'Тема')}
${group(modes.map(([k, t, s, d]) => line(t, { act: k, icon: ico(d), sub: s || `<span lang="de">${['obwohl, deshalb, trotzdem', 'dennoch, sofern, je … desto', 'zumal, wenngleich, es sei denn'][lvl() - 3]}</span>` })).join(''), 'Вправа')}
${phraseCard()}`);
}
const openTopics = () => sheet(`<h2 id="it">Тема для вправ</h2><div class="rows">${topics().map(([t, name]) => { const l = words4(t); return line(name, { act: 'topic', id: t, sub: words(l.length), val: t === topic() ? TICK : `${average(l)}%`, chev: false }); }).join('')}</div>`);

/* ---------- завдання: спільний екран ---------- */
let lastP = 0;                                   // де смужка зупинилася: звідти вона й росте
// p – скільки пройдено (0..100), text – лічильник, stop – дія хрестика
const topRow = (p, text, stop, { mic = true, back } = {}) => `<div class="top"><button class="ic" data-act="${stop}" aria-label="Вийти" title="Вийти">${CROSS}</button><div class="track" role="progressbar" aria-label="Пройдено" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(p)}"><i style="width:${lastP}%" data-w="${p}"></i></div>${text ? `<span>${text}</span>` : ''}${back ? `<button class="ic" data-act="back" aria-label="Назад на один крок" title="Назад на один крок">${BACK}</button>` : ''}${mic && LOUD ? `<button class="ic" data-act="mute" aria-pressed="${!mute}" aria-label="Автоматичне озвучення" title="${mute ? 'Озвучення вимкнено' : 'Озвучення ввімкнено'}">${mute ? MUTED : SOUND}</button>` : ''}</div>`;
const wordP = (t, x = '', html) => `<p class="word ${t.length > 17 ? 'long xl' : t.length > 11 ? 'long' : ''}" ${x}>${html || esc(t)}</p>`;
const listenBtn = (slow = true) => LOUD ? `<div class="says"><button class="say" data-act="say">${SOUND}Послухати</button>${slow ? '<button class="say" data-act="slow">Повільно</button>' : ''}</div>` : '';
// у сполучників одразу кажемо, де стоїть дієслово
const verb = w => meta(w) && Object.hasOwn(LINKS, w.de) ? `<p class="verb">${LINKS[w.de][1]}</p>` : '';
const exHtml = w => (w.ex ? `<p class="ex" lang="de">${esc(w.ex)}</p>` : '') + (w.exUk ? `<p class="soft">${esc(w.exUk)}</p>` : '');
// на слух: велика кнопка, повільний повтор і вихід для тих, хто зараз у метро
const EAR = `<button class="ear" data-act="say" aria-label="Послухати ще раз">${SOUND}</button>`;
const EARS = `<div class="ears">${EAR}<button class="say" data-act="slow">Повільно</button></div>`, DEAF = '<button class="say deaf" data-act="deaf">Зараз не можу слухати</button>';
// пропуск у реченні: скринрідер каже «пропуск»
const holeHtml = (t, wide) => t ? `<span class="hole on">${esc(t)}</span>` : `<span class="hole ${wide ? 'w' : ''}" role="img" aria-label="пропуск"></span>`;
const gapLine = (w, open) => { const h = hole(w); return `<p class="line" lang="de">${esc(w.ex.slice(0, h.at))}${holeHtml(open && w.ex.slice(h.at, h.at + h.len))}${esc(w.ex.slice(h.at + h.len))}</p>`; };
// варіант відповіді; pick – що вибрали, right – що правильно (обидва відомі лише після відповіді)
const optBtn = (act, id, html, x = '', done) => `<button class="op ${done ? id === done.right ? 'ok' : id === done.pick ? 'no' : 'rest' : ''}" data-act="${act}" data-id="${esc(id)}" ${done ? 'disabled' : ''} ${x}>${html}</button>`;
const tileBtn = (act, w, done) => optBtn(act, w.id, pic(w), `aria-label="${esc(w.uk)}"`, done).replace('class="op', 'class="op tile');
// відповідь виїжджає знизу. good: true, false або null – майже
const feedback = (good, title, html, act, extra = '', flag = '') => `<div class="fb ${good ? '' : 'bad'}">${flag}<div class="ans" tabindex="-1"><h2 role="status">${title}</h2>${html}</div><div class="fbs"><button class="btn" data-act="${act}" id="go">Далі</button>${extra}</div></div>`;
const stage = ({ cls = '', top, label, ask, body, acts = '', fb = '' }) => `<section class="study ${cls} ${fb ? 'told' : ''}">${top}<p class="lab">${label}</p><div class="qst" id="focus" tabindex="-1">${ask ? `<p class="ask">${ask}</p>` : ''}${body}</div>${acts}${fb}</section>`;
const field = w => `<form id="typing" novalidate autocomplete="off"><input class="field" id="t-word" lang="de" maxlength="80" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="Німецьке слово" placeholder="${w.art ? 'слово з артиклем' : 'німецьке слово'}">${chipRow([...(w.art ? ['der', 'die', 'das'] : []), 'ä', 'ö', 'ü', 'ß'])}</form>`;
// картка слова: спершу один бік, після дотику – обидва. d – з якого боку починаємо, more – скільки карток ще в стосі
function wordCard(w, d, open, { corner = '', more = 0, know = 'Знаю', again = 'Не знаю' } = {}) {
  const de = wordP(w.de, 'lang="de"', deHtml(w, true)), uk = `<p class="uk">${esc(w.uk)}</p>`, tell = d === 'a' ? '' : listenBtn();
  return `<div class="deck n${Math.min(2, more)}"><div class="card ${open ? '' : 'shut'}" ${open ? '' : 'data-act="reveal"'}><div class="corner">${corner}</div><span class="stamp know" aria-hidden="true">${know}</span><span class="stamp again" aria-hidden="true">${again}</span>
<div id="focus" tabindex="-1">${d === 'b' || open ? photo(w) : ''}${d === 'a' ? de + (open ? listenBtn(false) : '') : wordP(w.uk)}</div>${open ? `<div class="ans" tabindex="-1">${d === 'a' ? uk : de + tell}${oddHtml(w)}${verb(w)}${exHtml(w)}</div>` : `<div class="low">${d === 'a' ? listenBtn() : ''}<p class="tip">Торкнися, щоб побачити переклад</p></div>`}</div></div>`;   // кнопки голосу внизу: дотик посередині має перегортати
}
const flagBtn = (id, t = 'Помилка в слові') => `<button class="ic flag" data-act="bug" data-id="${esc(id)}" aria-label="${t}" title="${t}">${FLAG}</button>`;

/* ---------- раунд вправ ---------- */
// рахуємо правильні відповіді: у картках кожне слово питаємо двічі, з німецької й з української
function study() {
  ses.q = ses.q.filter(c => find(c.id)); ses.ids = ses.ids.filter(find); ses.ok = ses.ok.filter(find);
  if (!ses.q.length) return finish();
  const { kind } = ses, c = ses.q[0], { id, d } = c, w = find(id), o = ses.open, all = ses.ids.length * (kind === 'cards' ? 2 : 1), good = ses.result === 'ok';
  const top = topRow(Math.min(100, ses.steps / all * 100), `${ses.steps} з ${all}`, 'stop', { mic: kind !== 'hear', back: ses.prev }), label = `${MODES.find(([k]) => k === (kind === 'cards' ? 'start' : kind))[1]} · ${ses.link ? 'Сполучники' : topicName(topic())}`;
  const known = (html = '') => `${html}<p>${deHtml(w, true)} – ${esc(w.uk)}</p>`, auto = o && good;
  if (kind === 'cards') return `<section class="study cards">${top}<p class="lab">${label}</p>${wordCard(w, d, o, { more: ses.q.length - 1, corner: `${!w.n ? `<button class="knew" data-act="knew">Вже знаю</button>` : ''}${o && meta(w) ? flagBtn(id) : ''}` })}
<div class="acts">${o ? '<button class="btn quiet" data-act="easy">Знаю</button><button class="btn quiet" data-act="hard">Не знаю</button>' : '<button class="btn quiet one" data-act="reveal">Показати переклад</button>'}</div><p class="keys">${o ? 'Клавіші: ← знаю, → не знаю' : 'Клавіша: пробіл – переклад'}</p></section>`;
  if (kind === 'art') return stage({ top, label, ask: 'Який артикль?', body: `${photo(w)}${wordP(w.de, 'lang="de"')}<p class="uk">${esc(w.uk)}</p>`,
    acts: `<div class="ops three" lang="de">${['der', 'die', 'das'].map(a => optBtn('choose', a, a, `data-art="${a}"`, o && { pick: ses.typed, right: w.art })).join('')}</div>`, fb: o && !good ? feedback(false, `Правильно – ${w.art} ${esc(w.de)}`, why(w), 'hard') : '' });
  if (kind === 'pick') {
    c.opts ||= pictures(w); c.ear ??= LOUD && canHear(w) && rnd(2) === 1;   // половина карток – на слух
    return stage({ top, label, ask: c.ear && !o ? 'Послухай і вибери картинку' : 'Вибери картинку', body: c.ear && !o ? EAR : wordP(w.de, 'lang="de"', deHtml(w)) + listenBtn(false),
      acts: `<div class="ops two">${c.opts.map(find).filter(Boolean).map(x => tileBtn('choose', x, o && { pick: ses.typedId, right: w.id })).join('')}</div>`, fb: o && !auto ? feedback(false, 'Запам’ятай', known(), 'hard') : '' });
  }
  if (kind === 'gap') {
    c.opts ||= options(w);
    return stage({ top, label, ask: 'Встав слово', body: `${gapLine(w, o)}<p class="soft">${esc(w.exUk)}</p>`, acts: `<div class="ops">${c.opts.map(([i, t]) => optBtn('choose', i, esc(t), 'lang="de"', o && { pick: ses.typedId, right: w.id })).join('')}</div>`,
      fb: o ? feedback(good, good ? 'Правильно' : 'Запам’ятай', known(), good ? 'easy' : 'hard') : '' });
  }
  if (kind === 'sent') return sentStage({ s: c, w, o, top, label, no: 'hard', yes: 'easy', fix: 'easy', skip: 'giveup' });
  return typeStage({ w, o, top, label, hear: kind === 'hear', typed: ses.typed, result: ses.result, no: 'hard', yes: 'easy', fix: 'easy', skip: 'giveup' });
}
// «Напиши» й диктант – у вправах і в уроці
function typeStage({ w, o, top, label, hear, deaf, typed, result, yes, no, fix, skip, flag }) {
  const good = result === 'ok', right = `<p class="right">${w.art ? `<span class="art ${w.art}" lang="de">${w.art}</span> ` : ''}<span lang="de">${!good && typed && marks(typed, w) || esc(w.de)}</span>${formsHtml(w)}</p>`;
  return stage({ cls: 'write', top, label, ask: hear ? 'Напиши, що чуєш' : 'Напиши німецькою', body: `${hear && !o ? EARS : photo(w) + wordP(w.uk)}${o ? `<p class="typed ${good ? 'ok' : 'no'}" lang="de">${esc(typed || '…')}</p>` : field(w)}`,
    acts: o ? '' : writeActs(skip) + (deaf ? DEAF : ''),
    fb: o ? feedback(good, good ? 'Правильно' : result === 'art' ? `Слово правильне, а артикль – ${w.art}` : 'Запам’ятай', `${right}${exHtml(w)}`, good ? yes : no, good || !typed ? '' : countBtn(fix), flag) : '' });
}

/* ---------- підсумок ---------- */
const party = () => `<div class="party" aria-hidden="true">${Array.from({ length: 24 }, (_, i) => `<i style="left:${(i * 37 + 5) % 100}%;animation-delay:${i * 73 % 700}ms;--r:${i * 67 % 360}deg"></i>`).join('')}</div>`;
const ring = p => `<div class="ring" style="--o:${Math.round(471 * (1 - p / 100))}"><svg viewBox="0 0 168 168" aria-hidden="true"><circle cx="84" cy="84" r="75"/><circle cx="84" cy="84" r="75"/></svg><b data-count="${p}">${p}%</b></div>`;
const facts = l => `<div class="facts">${l.map(([v, t]) => `<div><b>${v}</b><small>${t}</small></div>`).join('')}</div>`;
const endView = ({ p, title, lead, nums, list = [], cap = 'Варто повторити', acts, cat, extra = '' }) => `<section class="end">${cat ? party() + catSit() : ''}${ring(p)}<h1 id="focus" tabindex="-1">${title}</h1><p class="lead">${lead}</p>${facts(nums)}${list.length ? `<h2 class="cap">${cap}</h2><div class="grp">${list.map(w => rowBtn(w)).join('')}</div>` : ''}${extra}<div class="acts">${acts}</div></section>`;
const dayFact = () => [streak(), `${pl(streak(), 'день', 'дні', 'днів')} поспіль`];
function finish() {
  const { kind, link } = ses, l = ses.ids.map(find), bad = l.filter(w => missed(w.id)), n = l.length - bad.length, free = FREE(SIDE[kind]);
  return endView({ p: l.length ? Math.round(n / l.length * 100) : 100, title: n >= l.length * .8 ? 'Чудово!' : n >= l.length * .5 ? 'Добре!' : 'Далі буде легше', lead: bad.length ? free ? 'Слова з помилками траплятимуться частіше.' : 'Слова з помилками повернуться вже завтра.' : 'Усе правильно з першої спроби.',
    nums: [[l.length, pl(l.length, 'слово', 'слова', 'слів')], [`${n} з ${l.length}`, 'з першої спроби'], dayFact()], list: bad,
    acts: link ? '<button class="btn" data-act="conjSent">Вставити в речення</button><button class="btn quiet" data-act="stop">Готово</button>' : `<button class="btn" data-act="stop">Готово</button><button class="btn quiet" data-act="${kind === 'cards' ? 'start' : kind}">Наступний раунд</button>` });
}

/* ---------- слова ---------- */
const CUT = 60;                                  // довгий список показуємо частинами, поки його гортають
let shown = CUT;
function found() {
  const q = query.trim().toLowerCase(), l = (q && listTopic === 'all' ? S.words : words4(listTopic)).filter(w => (full(w) + ' ' + w.uk).toLowerCase().includes(q));   // пошук бачить і слова інших рівнів
  const at = w => !meta(w) || chosen(w) ? -1 : (rankOf(w) === lvl() ? 0 : 99) + topicOrder.get(topicOf(w));   // власні й додані – зверху, інші рівні – знизу
  return l.sort((a, b) => sort ? (pct(a) - pct(b)) * (sort === 'weak' ? 1 : -1) : at(a) - at(b));
}
function rows() {
  const l = found(); shown = CUT;
  return l.length ? `<div class="grp list">${l.slice(0, CUT).map(w => rowBtn(w)).join('')}</div>${l.length > CUT ? '<div id="more"></div>' : ''}`
    : `<p class="empty">${S.words.length ? 'Нічого не знайдено.' : 'Тут поки порожньо. Додай перше слово.'}</p>`;
}
const moreRows = new IntersectionObserver(([e]) => {
  if (!e.isIntersecting) return;
  const l = found();
  $('.list').insertAdjacentHTML('beforeend', l.slice(shown, shown += CUT).map(w => rowBtn(w)).join(''));
  if (shown >= l.length) e.target.remove(); else { moreRows.unobserve(e.target); moreRows.observe(e.target); }
}, { rootMargin: '600px' });
const watchRows = () => { moreRows.disconnect(); if ($('#more')) moreRows.observe($('#more')); };
const showRows = () => { $('#rows').innerHTML = rows(); watchRows(); };
const list = () => tab('Слова', `<span id="count">${words(visible().length)}</span> на рівні ${LEVELS[lvl()]}`, `<div class="filters"><input class="field" type="search" id="search" aria-label="Пошук слова" placeholder="Знайти слово або переклад" value="${esc(query)}"><select class="field" id="ltopic" aria-label="Тема">${topics().map(([t, n]) => `<option value="${t}" ${t === listTopic ? 'selected' : ''}>${n}</option>`).join('')}</select><select class="field" id="sort" aria-label="Порядок">${[['', 'За темами'], ['weak', 'Спершу найслабші'], ['best', 'Спершу найкращі']].map(([v, t]) => `<option value="${v}" ${v === sort ? 'selected' : ''}>${t}</option>`).join('')}</select></div><div id="rows">${rows()}</div>`, `<button class="ic" data-act="add" aria-label="Додати слово" title="Додати слово">${PLUS}</button>`);
// усе про одне слово
const nextTime = w => {
  if (!w.n) return 'Нове слово, ще не вчили';
  if (w.due <= day()) return 'Повторення сьогодні';
  const n = -ago(w.due);
  return n === 1 ? 'Повторення завтра' : `Повторення через ${days(n)}`;
};
const infoHtml = w => `${photo(w)}<p class="where">${meta(w) ? `${LEVELS[rankOf(w)]} · ${topicName(topicOf(w))}` : 'Моє слово'}</p><h2 id="it">${deHtml(w, true)}</h2><p class="uk">${esc(w.uk)}</p>${oddHtml(w)}${listenBtn()}${formsLine(w) ? `<p class="soft">${formsLine(w)}</p>` : ''}${verb(w)}${exHtml(w)}
<dl><dt>З німецької</dt><dd>${meter(w.a * 20)}${Math.round(w.a * 20)}%</dd><dt>З української</dt><dd>${meter(w.b * 20)}${Math.round(w.b * 20)}%</dd></dl>
<p class="note">${nextTime(w)}.${w.n ? ` Відповідей: ${w.n}, помилок: ${w.bad}.` : ''}</p>
${pct(w) < 100 ? `<button class="btn quiet" data-act="knewInfo" data-id="${esc(w.id)}">Вже знаю це слово</button>` : ''}<div class="mini"><button class="say" data-act="edit" data-id="${esc(w.id)}">${EDIT}Змінити</button>${meta(w) ? `<button class="say" data-act="bug" data-id="${esc(w.id)}">${FLAG}Помилка</button>` : ''}<button class="say red" data-act="del" data-id="${esc(w.id)}">${BIN}Видалити</button></div>`;

/* ---------- я ---------- */
// скільки слів людина вже пам’ятає
function mind() {
  const l = visible(), c = [0, 0, 0], n = remembered(); l.forEach(w => c[level(w)]++);
  const all = n - l.reduce((s, w) => s + recall(w), 0) > 2, kinds = [['m2', 'міцно', c[2]], ['m1', 'вчу', c[1]], ['m0', pl(c[0], 'нове', 'нові', 'нових'), c[0]]];
  return `<span class="soft">${all ? 'На всіх рівнях ти пам’ятаєш приблизно' : 'Ти пам’ятаєш приблизно'}</span><b class="big">${words(n)}</b><span class="mb" aria-hidden="true">${kinds.map(([k, , v]) => v ? `<i class="${k}" style="flex-grow:${v}"></i>` : '').join('')}</span><span class="ml">${kinds.map(([k, t, v]) => `<span class="${k}">${t} ${v}</span>`).join('')}</span>`;
}
const LOOKS = [['auto', 'як у системі'], ['light', 'світлий'], ['dark', 'темний']], TINTS = [['green', 'Зелений'], ['blue', 'Синій'], ['ink', 'Графіт']];
function me() {
  const left = path().steps.filter(s => !s.seen).length, on = TOPICS.filter(([t]) => here(t));
  return tab('Я', '', `<a class="cur mind" href="#progress">${mind()}</a>
${group(seg('pace', opt('pace'), [1, 2, 3].map(n => [n, n])), 'Скільки уроків на день', left ? `Так ти закінчиш ${LEVELS[lvl()]} ${finishDay(left)}.` : '')}
${group(line('Прогрес', { href: '#progress', val: `${days(streak())} поспіль` }) + line('Рівень', { act: 'levels', val: LEVELS[lvl()] }) + (siftable(path().steps).length ? line('Прибрати знайомі слова', { act: 'siftStart' }) : '') + line('Теми', { href: '#topics', val: `${on.filter(([t]) => !hidden(t)).length} з ${on.length}` }) + line('Код для вчителя', { act: 'code', val: code ? 'є' : 'немає' }), 'Навчання')}
${group(line('Вигляд', { href: '#look', val: LOOKS.find(([k]) => k === opt('look'))[1] }) + line('Голос і вправи', { href: '#sound', val: mute ? 'без звуку' : '' }) + line('Мова', { href: '#language', val: LANG === 'uk' ? 'Українська' : 'English' }) + line('Перенести прогрес', { href: '#data' }), 'Застосунок')}`);
}
function progress() {
  const d = [-6, -5, -4, -3, -2, -1, 0].map(i => ({ i, r: S.log[day(i)]?.r || 0, n: ['нд', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'][date(i).getDay()] })), max = Math.max(1, ...d.map(x => x.r));
  const l = visible(), tough = l.filter(w => w.bad && pct(w) < 100).sort((a, b) => pct(a) - pct(b) || b.bad - a.bad).slice(0, 5), wd = (date().getDay() + 6) % 7;
  const heat = Array.from({ length: 84 }, (_, i) => { const o = i - 77 - wd, r = S.log[day(o)]?.r || 0; return `<i class="${o > 0 ? 'off' : r >= 20 ? 'h3' : r >= 10 ? 'h2' : r ? 'h1' : ''} ${o ? '' : 'now'}" title="${date(o).toLocaleDateString('uk', { day: 'numeric', month: 'long' })}: ${r}"></i>`; }).join('');
  return sub('Прогрес', `<div class="cur mind">${mind()}</div><p class="note">Це оцінка: вона зважає на твої відповіді й на те, скільки днів минуло відтоді. «Міцно» – слово не забудеться щонайменше тиждень.</p>
<h2 class="cap">Кожне слово рівня</h2><div class="grp map">${l.map(w => `<button class="p${w.n ? 1 + Math.min(3, Math.floor(pct(w) / 25)) : 0}" data-act="info" data-id="${esc(w.id)}" aria-label="${esc(full(w))}, ${pct(w)}%"></button>`).join('')}</div><p class="note">Що темніший квадрат, то краще ти знаєш слово. Торкнися, щоб побачити яке.</p>
<h2 class="cap">Відповіді за тиждень</h2><div class="grp days">${d.map(x => `<div class="${x.r ? '' : 'zero'} ${x.i ? '' : 'now'}"><div class="col">${x.r || ''}<i style="height:${x.r / max * 82}%"></i></div>${x.n}</div>`).join('')}</div>
<h2 class="cap">Останні 12 тижнів</h2><div class="grp"><div class="heat" role="img" aria-label="Календар навчання за 12 тижнів">${heat}</div></div>
<h2 class="cap">Найскладніші слова</h2><div class="grp">${tough.map(w => rowBtn(w)).join('') || '<p class="li soft">Поки немає. Тут з’являться слова, у яких були помилки.</p>'}</div>${topics().some(([t]) => t === 'hard') ? '<button class="btn quiet" data-act="hardest">Повторити складні</button>' : ''}`);
}
const topicsPage = () => sub('Теми', `${group(aimChips(), 'Навіщо тобі німецька? Ці розділи підуть першими')}
${group(TOPICS.filter(([t]) => !['all', 'hard', 'other'].includes(t) && words4(t).length).map(([t, name]) => flip(`data-topic="${t}" id="t-${t}"`, !hidden(t), name, words(words4(t).length))).join(''), 'Що вчити', 'Вимкнений розділ зникає зі шляху й вправ. Його прогрес зберігається.')}
${READY[lvl() - 1] ? group(flip('data-low id="s-low"', low(), `Повторювати вивчене з ${LEVELS[lvl() - 1]}`, `нові слова – лише з ${LEVELS[lvl()]}`)) : ''}`);
const lookPage = () => sub('Вигляд', `${group(seg('look', opt('look'), LOOKS), 'Тло')}
<h2 class="cap">Колір</h2><div class="tints" role="radiogroup">${TINTS.map(([k, t]) => `<label><input type="radio" name="o-acc" id="o-acc-${k}" data-opt="acc" value="${k}" ${k === opt('acc') ? 'checked' : ''}><span data-acc="${k}"><i></i>${t}</span></label>`).join('')}</div>`);
function sound() {
  return sub('Голос і вправи', `${LOUD ? `${group(flip('id="s-voice"', !mute, 'Озвучувати слова', 'німецьке слово звучить само'))}
${group(seg('rate', opt('rate'), [[.6, 'повільно'], [.9, 'звичайно'], [1.1, 'швидко']]), 'Швидкість голосу')}
${VOICE.f && VOICE.m ? group(seg('voice', opt('voice'), [['f', 'жіночий'], ['m', 'чоловічий']]), 'Голос', 'У діалогах кожен герой говорить своїм голосом.') : ''}
<button class="btn quiet" data-act="demo">${SOUND}Послухати приклад</button>` : '<p class="note">Цей браузер не вміє озвучувати слова.</p>'}
${group(seg('round', opt('round'), [[5, '5'], [10, '10'], [15, '15'], [20, '20']]), 'Слів у раунді вправ і повторень в уроці')}
${lvl() > 2 ? group(flip('data-opt="sent" id="s-sent"', opt('sent'), 'Писати цілі речення', 'в уроках, коли слово вже знайоме')) : ''}
${TGA ? group(flip('data-opt="buzz" id="s-buzz"', opt('buzz'), 'Вібрація', 'легкий відгук після відповіді')) : ''}`);
}
const language = () => sub('Мова', group(langSeg(), 'Мова перекладів', 'Англійською поки є лише рівень B1. Прогрес для кожної мови окремий, він зберігається.'));
const dataPage = () => sub('Перенести прогрес', `${box ? `${group(line('Зберегти зараз', { act: 'sync', chev: false }) + (icon ? line('Іконка на головний екран', { act: 'icon', chev: false }) : ''), 'Telegram', `<span id="sync" role="status">${esc(note)}</span>`)}` : ''}
${group(line('Скопіювати код', { act: 'copy', chev: false }) + line('Вставити код', { act: 'paste', chev: false }), 'Код прогресу', 'Код переносить навчання в інший браузер або зберігає копію. Власні фото до слів у нього не входять.')}
${group(`<button class="li red" data-act="reset"><span class="txt"><strong>Скинути прогрес</strong><span>слова й налаштування лишаться</span></span></button><button class="li red" data-act="restart"><span class="txt"><strong>Почати спочатку</strong><span>зітре прогрес, налаштування й власні слова</span></span></button>`, 'Почати заново')}`);

/* ---------- показ ---------- */
const PAGES = { practice, words: list, me, progress, topics: topicsPage, look: lookPage, sound, language, data: dataPage, letters, letter: letterPage, text: textPage };
const rootOf = v => UP[v] ? rootOf(UP[v]) : v;  // вкладка, до якої належить сторінка
const view = () => { const h = location.hash.slice(1); return h === 'settings' ? 'me' : Object.hasOwn(PAGES, h) ? h : 'learn'; };
const busyNow = () => sift ? !sift.end : quiz ? !quiz.done : conj ? conj.q?.length > 0 : les ? les.q.length > 0 : !!ses?.q.length;   // іде завдання
const inside = () => !!(ses || quiz || conj || les || sift);
let shownView = '';
function render() {
  const v = view(), learn = v === 'learn', b = document.body.classList, at = learn && inside() ? '' : v, same = at === shownView && at === 'learn', y = scrollY;
  b.toggle('learn', learn && inside() && !conj?.hub); b.toggle('first', learn && !S.hi && !S.words.some(w => w.n)); b.toggle('swipe', learn && busyNow() && !!(sift || ses?.kind === 'cards' || les?.q[0]?.k === 'meet'));
  app.innerHTML = !learn ? PAGES[v]() : sift ? siftView() : quiz ? quizView() : conj ? conjView() : les ? lesView() : ses ? study() : home();
  if (v === 'words') watchRows();
  const on = learn && conj?.hub ? 'practice' : rootOf(v);
  document.querySelectorAll('nav a').forEach(a => a.hash === '#' + on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (at === 'learn' && !same) toNow(false); else if (same) scrollTo(0, y);
  shownView = at; fresh1 = '';
  alive(); fit(); onScroll(); backButton(!!UP[v] || learn && inside());
}
// смужка доростає, кільце заповнюється, число добігає до свого значення
function alive() {
  const f = $('.fb'); if (f) f.parentElement.style.setProperty('--fb', f.offsetHeight + 'px');
  const t = $('.track i');
  if (t) { t.getBoundingClientRect(); t.style.width = t.dataset.w + '%'; lastP = +t.dataset.w; } else lastP = 0;
  const r = $('.ring'), n = r && $('[data-count]'), to = n && +n.dataset.count;
  if (!r) return;
  if (still.matches) return r.classList.add('go');
  r.getBoundingClientRect(); r.classList.add('go');
  const t0 = performance.now(), step = t => { const k = Math.min(1, Math.max(0, (t - t0) / 900)); n.textContent = Math.round(to * (1 - (1 - k) ** 3)) + '%'; if (k < 1 && n.isConnected) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
// питання й варіанти плавно піднімаються, звільняючи місце для відповіді знизу
function reseat(fn) {
  const all = () => [...document.querySelectorAll('.study>.qst,.study>.ops')], was = all().map(e => e.getBoundingClientRect().top);
  fn();
  if (!still.matches) all().forEach((e, i) => { const d = was[i] - e.getBoundingClientRect().top; if (d) e.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 380, easing: SPRING }); });
}
// поточний урок – посередині екрана, але на початку шляху лишаємо видимим заголовок
function toNow(smooth = true) {
  const c = $('.cur .btn')?.closest('.cur');
  if (!c) return scrollTo(0, 0);
  const b = c.getBoundingClientRect(), y = b.top + scrollY, low = innerHeight - 90;
  scrollTo({ top: y + b.height < low ? 0 : y - (innerHeight - b.height) / 2, behavior: smooth && !still.matches ? 'smooth' : 'instant' });
}
// у верхній смузі – назва розділу, який зараз на екрані; кнопка «До мого уроку» – коли він далеко
function onScroll() {
  const t = $('.bar:not(.sub)');
  t?.classList.toggle('on', scrollY > 44);
  const to = $('.to');
  if (!to) return;
  let name = $('.home h1').textContent;
  for (const s of document.querySelectorAll('.sec')) { if (s.getBoundingClientRect().top > 80) break; name = s.dataset.n; }
  $('#mid').textContent = name;
  const c = $('.sec .cur')?.getBoundingClientRect(), on = !!c && (c.bottom < 60 || c.top > innerHeight - 90);
  to.classList.toggle('on', on); to.tabIndex = on ? 0 : -1;
}
addEventListener('scroll', onScroll, { passive: true });
// зміна екрана з рухом: up – завдання виїжджає знизу, down – ховається, push і pop – сторінка збоку
function shift(dir, fn) {
  if (still.matches || !document.startViewTransition || document.hidden) return fn();
  document.documentElement.dataset.vt = dir;
  const t = document.startViewTransition(fn), end = () => { delete document.documentElement.dataset.vt; };
  t.ready.catch(() => {}); t.finished.then(end, end);
}
// показати завдання: воно завжди на адресі #learn; from – звідки почали, туди й повернемося
let from = 'learn', skipHash = false;
const go = v => { if (view() !== v) { skipHash = true; location.hash = '#' + v; } };
let entering = false, woken = false;             // друге натискання, поки екран ще виїжджає, нічого не робить
function enter(fn) {
  if (entering) return;
  const open = () => { entering = false; go('learn'); fn(); };
  $('#info').close();
  if (inside()) return open();
  // iPhone дозволяє голос лише після дотику: будимо його одразу, щоб прозвучало вже перше слово
  if (TTS && !mute && !VOICE.f && !woken) { woken = true; speechSynthesis.speak(new SpeechSynthesisUtterance('')); }
  from = view(); lastP = 0; entering = true; shift('up', open);
}
function leave(fn) { quiet(); shift('down', () => { fn(); shownView = ''; go(from); render(); if (view() !== 'learn') scrollTo(0, 0); }); }
const refresh = () => { if (view() === 'words') { showRows(); $('#count').textContent = words(visible().length); } else render(); };
