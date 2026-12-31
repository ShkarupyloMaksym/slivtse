/* ---------- «що вже знаєш?»: знайомі слова йдуть зі шляху ---------- */
// Людина швидко гортає ще не початі слова рівня. «Знаю» прибирає слово з уроків (k: 1), «не знаю» лишає й більше про нього не питає (k: 2).
// Переклад попереднього слова видно під карткою: якщо людина помилилася, один дотик усе виправляє.
let sift = null;
const siftable = steps => steps.flatMap(s => s.k === 'les' ? s.w : []).filter(w => !w.n && !w.k && !letter(w));
const lessonsLeft = () => path().steps.filter(s => s.k === 'les' && !s.seen).length;
// перевірки розкладаємо на багато днів: перша за два тижні, далі по чотири на день
function checkDay() {
  const n = {}; S.words.forEach(w => { if (w.k === 1) n[w.due] = (n[w.due] || 0) + 1; });
  let i = LONG[0]; while (n[day(i)] > 3) i++;
  return day(i);
}
const known1 = w => { const due = checkDay(); return Object.assign(learned(w), { k: 1, due }); };
function siftStart() {
  const ids = siftable(path().steps).map(w => w.id);
  if (!ids.length) return toast('Усі слова цього рівня вже переглянуто.');
  enter(() => { ses = null; les = null; quiz = null; conj = null; sift = { ids, at: 0, yes: 0, no: 0, was: lessonsLeft(), open: false, last: null, end: false }; render(); focusWord(); rise(); });
}
function siftDo(know, dx) {
  if (!sift || sift.end) return;
  const w = find(sift.ids[sift.at]);
  fly(know, dx); tap();
  if (know) known1(w); else w.k = 2;
  sift[know ? 'yes' : 'no']++;
  Object.assign(sift, { last: { id: w.id, know }, at: sift.at + 1, open: false }); sift.end = sift.at >= sift.ids.length;
  save(); render(); focusWord(); if (!sift.end) rise();
}
// передумали щодо попереднього слова
function siftFlip() {
  const l = sift?.last, w = l && find(l.id);
  if (!w) return;
  l.know = !l.know; sift.yes += l.know ? 1 : -1; sift.no += l.know ? -1 : 1;
  if (l.know) known1(w); else Object.assign(w, blank(), { k: 2 });
  tap(); save(); render(); $('.sifted button')?.focus({ preventScroll: true });
}
// хрестик спершу показує підсумок, а вже з нього – на шлях
function siftStop() {
  if (sift && !sift.end && sift.yes + sift.no) { sift.end = true; render(); $('#focus')?.focus({ preventScroll: true }); return scrollTo(0, 0); }
  leave(() => { if (sift?.yes) device('-les', ''); sift = null; });
}
const siftMore = () => { sift.end = false; render(); focusWord(); rise(); };
function siftView() {
  sift.ids = sift.ids.filter((id, i) => i < sift.at || find(id)); sift.end ||= sift.at >= sift.ids.length;   // слово могли видалити в другій вкладці
  const { ids, at, yes, no, was, last, open, end } = sift, n = ids.length, old = last && find(last.id);
  if (end) {
    const now = lessonsLeft(), cut = was - now;
    return endView({ p: Math.round(yes / Math.max(1, yes + no) * 100), cat: cut > 4, title: cut > 0 ? 'Шлях став коротшим' : 'Готово', lead: cut > 0 ? `Було ${lessonsOf(was)}, а лишилося ${now}.` : yes ? 'Знайомі слова прибрано з уроків.' : 'Ці слова чекають на тебе в уроках.',
      nums: [[yes, pl(yes, 'знайоме', 'знайомі', 'знайомих')], [no, pl(no, 'нове', 'нові', 'нових')], [Math.max(0, cut), pl(cut, 'урок', 'уроки', 'уроків') + ' менше']], extra: yes ? '<p class="note">Знайомі слова ми ще перевіримо: по кілька на день, перші – за два тижні. Якщо слово забулося, воно повернеться в навчання.</p>' : '',
      acts: `<button class="btn" data-act="siftStop">Готово</button>${at < n ? '<button class="btn quiet" data-act="siftMore">Дивитися далі</button>' : ''}` });
  }
  const w = find(ids[at]);
  return `<section class="study cards sift">${topRow(at / n * 100, `${at} з ${n}`, 'siftStop', { mic: false })}<p class="lab">Знаєш це слово? · ${topicName(topicOf(w))}</p>${wordCard(w, 'a', open, { more: n - at - 1 })}
<div class="sifted" role="status">${old ? `<span>${deHtml(old)} – ${esc(old.uk)}</span><button class="say" data-act="siftFlip">${last.know ? 'Ні, не знаю' : 'Усе ж знаю'}</button>` : '<span class="soft">Відповідай швидко: переклад побачиш одразу після відповіді.</span>'}</div>
<div class="acts"><button class="btn quiet" data-act="siftYes">Знаю</button><button class="btn quiet" data-act="siftNo">Не знаю</button></div><p class="keys">Клавіші: ← знаю, → не знаю</p></section>`;
}
