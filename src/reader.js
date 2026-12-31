/* ---------- свій текст: слова з нього стають уроком ---------- */
// Слова з набору впізнаємо самі в усіх формах (kaufte – kaufen, Häuser – Haus, rufe … an – anrufen), а з решти вибирає й перекладає вчитель.
const STOP = new Set('der die das den dem des ein eine einen einem einer eines kein keine keinen keinem keiner keines ich mich mir du dich dir er ihn ihm sie ihr ihnen es wir uns euch man sich mein meine meinen meinem meiner meines dein deine deinen deinem deiner deines sein seine seinen seinem seiner seines unser unsere unseren unserem unserer unseres euer eure euren eurem eurer ihre ihren ihrem ihrer ihres dieser diese dieses diesen diesem jener jene jenes jeder jede jedes jeden jedem alle allen aller alles welcher welche welches welchen welchem wer was wen wem wo wie wann warum und oder aber denn sondern auch nur noch schon nicht nein ja im am zum zur vom beim ins ans aufs in an auf aus bei mit nach von vor zu über unter zwischen neben hinter für gegen ohne um durch seit bis während wegen trotz als wenn weil dass ob so da dort hier dann nun jetzt sehr mehr viel viele vielen wenig etwas nichts mal doch halt eben bin bist ist sind seid war warst waren wart gewesen wäre wären sei hat habe hast haben habt hatte hatten hattest gehabt hätte hätten wird werde wirst werden werdet wurde wurden worden geworden würde würden kann kannst können könnt konnte konnten könnte könnten muss musst müssen müsst musste mussten müsste will willst wollen wollt wollte wollten soll sollst sollen sollt sollte sollten darf darfst dürfen dürft durfte durften dürfte mag möchte möchten möchtest euro pro'.split(' '));
const ENDS = ['', 'e', 'en', 'er', 'es', 'em'];
// words – слова набору й нові картки від учителя (у них форма множини – в полі fm)
function formIndex(words) {
  const whole = new Map(), parted = new Map();
  const put = (map, f, x) => { const k = f.toLowerCase(), l = map.get(k); l ? l.push(x) : map.set(k, [x]); };
  for (const w of words) {
    const v = bare(w), add = (f, base) => put(whole, f, { w, base: !!base });
    if (letter(w) || / /.test(v)) continue;
    add(v, true);
    if (w.art) { const p = plural(w.de, w.fm); [v + 's', v + 'es', ...(p ? [p, p + 'n'] : [])].forEach(f => add(f)); continue; }
    if (!verbLike(w)) { if (v.length > 3) for (const e of ENDS) { add(v + e); for (const x of new Set([v, umlaut(v)])) { add(x + 'er' + e); add(x + 'st' + e); } } continue; }
    const [he, did, part, done] = conjugate(v), root = v.slice(part.length), stem = root.replace(/(?<=e[lr])n$|en$/, ''), soft = did.endsWith('e');
    const would = IRREG[root] ? umlaut(did) + (soft ? '' : 'e') : did;
    const now = [root, he, he.replace(/t$/, 'st'), stem, stem + 'e', stem + 't', did, did + (soft ? 'n' : 'en'), did + 'st', did + 't', would, would + 'n'];
    new Set(now).forEach(f => { add(part + f); if (part) put(parted, f, { w, part }); });
    if (part) add(part + 'zu' + root);
    ENDS.forEach(e => { add(done + e); add(v + 'd' + e); });
  }
  return { whole, parted };
}
// яке слово стоїть у тексті: іменник – лише з великої літери, на початку речення – будь-яке; рівень нижчий – імовірніше
function wordAt(t, first, { whole }) {
  const l = whole.get(t.toLowerCase()) || [], big = /^\p{Lu}/u.test(t), rank = x => (big && !first === !!x.w.art ? 0 : 20) + (x.base ? 0 : 10) + rankOf(x.w);
  return l.filter(x => big || !x.w.art).sort((a, b) => rank(a) - rank(b))[0]?.w;
}
// must – слова, які показуємо, хоч вони й нижчого рівня; spots – де в тексті стоять незнайомі слова
function readText(text, cards = [], must = new Set()) {
  const forms = formIndex([...cards.map((c, i) => ({ ...c, id: cardKey(i) })), ...S.words]), found = new Set(), more = new Set(), spots = []; let all = 0, known = 0;
  for (const line of text.matchAll(/[^.!?\n]+/g)) {
    const m = [...line[0].matchAll(/\p{L}+(?:[-’']\p{L}+)*|[,;:]/gu)], l = m.map(x => x[0]), used = new Set();
    l.forEach((t, i) => {
      if (/^[,;:]$/.test(t)) return;
      all++;
      if (used.has(i)) return known++;
      const end = l.findIndex((x, j) => j > i && /^[,;:]$/.test(x)), rest = l.slice(i + 1, end < 0 ? undefined : end);
      const two = (forms.parted.get(t.toLowerCase()) || []).find(x => rest.includes(x.part)), w = two?.w || !STOP.has(t.toLowerCase()) && wordAt(t, i === 0, forms);
      if (two) used.add(i + 1 + rest.lastIndexOf(two.part));
      if (w && !must.has(w.id) && (w.n || w.k === 1 || meta(w) && rankOf(w) < lvl() && w.k !== 2)) known++;
      else if (w) { found.add(w.id); spots.push({ at: line.index + m[i].index, len: t.length, key: w.id }); }
      else if (STOP.has(t.toLowerCase()) || t.length < 3) known++;
      else more.add(t);
    });
  }
  return { text, all, known, spots, ids: [...found], more: [...more].slice(0, 80), cards: [], off: [], wait: false, err: '' };
}
let reader = null;                               // розібраний текст; саме написане лишається на пристрої
const LESSON = 8;                                // стільки слів беремо в один урок, решта прийде в наступних
const cardKey = i => 'n' + i, wordOf = key => key[0] === 'n' ? reader.cards[key.slice(1)] : find(key);
const taken = () => reader.ids.length + reader.cards.length - reader.off.length;
const goText = () => { const n = taken(); return n ? `Почати урок: ${words(Math.min(n, LESSON))}` : 'Вибери хоча б одне слово'; };
// текст із підкресленими незнайомими словами: дотик дописує переклад поруч, другий – ховає
const textHtml = r => { let at = 0, out = ''; r.spots.forEach((s, i) => { out += esc(r.text.slice(at, s.at)) + `<button class="gl" data-act="textGloss" data-id="${i}">${esc(r.text.slice(s.at, s.at + s.len))}</button>`; at = s.at + s.len; }); return out + esc(r.text.slice(at)); };
function textGloss(i) {
  const b = $(`.read .gl[data-id="${i}"]`), w = wordOf(reader.spots[i].key), on = b.classList.toggle('on');
  if (!on) return b.nextElementSibling.remove();
  b.insertAdjacentHTML('afterend', `<span class="gi" lang="${LANG}" role="status">${full(w).toLowerCase() === b.textContent.toLowerCase() ? '' : `<span lang="de">${esc(full(w))}</span> – `}${esc(short(w.uk))}</span>`);
}
function textPage() {
  const r = reader, text = r?.text ?? device('-text');
  if (!r) return sub('Свій текст', `<p class="lead">Встав текст німецькою: лист, новину чи сторінку книжки. Знайдемо нові для тебе слова й зробимо з них урок.</p>
<form id="r-form" novalidate><textarea class="field" id="r-text" lang="de" rows="10" maxlength="2500" autocorrect="off" spellcheck="false" aria-label="Текст німецькою" placeholder="Liebe Eltern, am Freitag …">${esc(text)}</textarea><p class="err" id="r-err" role="alert"></p><button class="btn">Знайти слова</button></form>`, 'practice');
  const row = (key, w) => `<label class="li sw"><span class="txt"><strong>${deHtml(w, !!w.id)}</strong><span>${esc(w.uk)}</span></span><input type="checkbox" data-take="${key}" ${r.off.includes(key) ? '' : 'checked'}><i aria-hidden="true"></i></label>`;
  const own = r.ids.map(find).filter(Boolean), none = !own.length && !r.cards.length;
  return sub('Свій текст', `<p class="lead" id="focus" tabindex="-1">${none && !r.wait && !r.err ? 'Нових слів тут немає: увесь текст тобі під силу.' : `Знайомих слів: ${r.known} з ${r.all}. Торкнися підкресленого, щоб побачити переклад.`}</p>
<p class="mail read" lang="de">${textHtml(r)}</p>${TTS ? `<button class="say" data-act="textSay">${SOUND}Послухати текст</button>` : ''}
${own.length ? group(own.map(w => row(w.id, w)).join(''), 'Є в наборі') : ''}
${r.cards.length ? group(r.cards.map((w, i) => row(cardKey(i), w)).join(''), 'Нові картки') : ''}
${r.wait ? '<p class="note" role="status">Учитель вибирає й перекладає решту слів…</p>' : r.err ? `<p class="note" role="status">${r.err}</p>` : ''}
${r.more.length && !r.wait && !r.cards.length && !r.done ? `<button class="btn quiet" data-act="textMore">Перекласти решту слів</button>` : ''}
${none ? '' : `<button class="btn" data-act="textStart" id="r-go" ${taken() ? '' : 'disabled'}>${goText()}</button>`}<button class="btn quiet" data-act="textNew">Інший текст</button>`, 'practice');
}
document.addEventListener('submit', e => {
  if (e.target.id !== 'r-form') return;
  e.preventDefault();
  const text = $('#r-text').value.trim(), n = tokens(text).length;
  if (n < 5 || !/[a-zäöüß]{3}/i.test(text)) { $('#r-err').textContent = 'Встав хоча б одне речення німецькою.'; return $('#r-text').focus(); }
  device('-text', text); reader = readText(text); render(); scrollTo(0, 0); $('#focus')?.focus({ preventScroll: true });
  if (code && reader.more.length) textMore();
});
document.addEventListener('change', e => {
  const k = e.target.dataset.take;
  if (!k || !reader) return;
  reader.off = e.target.checked ? reader.off.filter(x => x !== k) : [...reader.off, k];
  const b = $('#r-go'); b.textContent = goText(); b.disabled = !taken();
});
function textMore() {
  const r = reader;
  if (!r || r.wait) return;
  withCode(async () => {
    r.wait = true; r.err = ''; render();
    const d = await teach('text', { text: r.text, words: r.more }), had = new Set(r.ids);
    r.wait = false; r.done = !d.err; if (d.err && d.err !== 'code') r.err = d.err;
    // учитель міг назвати слово, яке в наборі вже є
    for (const c of d.words || []) { const w = twinOf(c); if (!w) r.cards.push(c); else if (!w.n && !had.has(w.id)) { had.add(w.id); r.ids.push(w.id); } }
    if (r.cards.length || had.size > r.spots.length) r.spots = readText(r.text, r.cards, had).spots;
    if (reader !== r || view() !== 'text') return;
    const y = scrollY; render(); scrollTo(0, y); if (d.err === 'code') askCode(textMore, true);
  });
}
const textSay = () => speakAll(reader.text);
const textNew = () => { quiet(); reader = null; device('-text', ''); render(); $('#r-text')?.focus(); };
function textStart() {
  const r = reader, on = k => !r.off.includes(k), own = r.ids.filter(on).map(find).filter(Boolean), out = own.filter(w => !visible().includes(w) || rankOf(w) !== lvl()).map(w => w.id);
  if (out.length) setOpt('add', [...new Set([...opt('add'), ...out])]);
  const l = [...own, ...addCards(r.cards.filter((_, i) => on(cardKey(i))))];
  if (!l.length) return;
  // решта прийде першою в наступних уроках
  setOpt('first', [...new Set([...opt('first'), ...l.slice(LESSON).filter(meta).map(w => w.id)])]);
  save(); reader = null; device('-text', ''); lessonOf(l.slice(0, LESSON));
}
