/* ---------- шлях рівня: розділи, уроки, контрольні ---------- */
// Розділ – тема рівня, урок – приблизно п’ять її слів. Наприкінці розділу контрольна, наприкінці рівня іспит.
// Що вже пройдено, видно із самих слів: урок готовий, коли всі його слова почато. Окремо зберігаємо лише контрольні (S.ts: ключ – найкращий відсоток).
// Ключі: b2career.0 – урок, b2career – контрольна розділу, x4 – іспит рівня
const PER = 5, PASS = 80, ASKED = 12, EXAM = 40;
const parts = (l, n) => Array.from({ length: n }, (_, i) => l.slice(Math.round(i * l.length / n), Math.round((i + 1) * l.length / n)));
const byFive = ids => ids.length ? parts(ids, Math.max(1, Math.round(ids.length / PER))) : [];
const PATHS = LEVELS.map((_, l) => GROUPS.map(([t, name]) => {
  const ids = META.flatMap((m, i) => m.l === l && m.t === t && START[i][2] ? ['b' + i] : []);
  return { t, name, ids, parts: byFive(ids) };
}).filter(s => s.parts.length));
// слова, які людина знала ще до уроків, зі шляху прибрано, а решту поділено наново
const sifted = () => new Set(S.words.filter(w => w.k === 1).map(w => w.id));
const partsOf = (s, known) => { const l = known.size ? s.ids.filter(id => !known.has(id)) : s.ids; return l.length < s.ids.length ? byFive(l) : s.parts; };
const lessonsIn = l => { const known = sifted(); return PATHS[l].reduce((n, s) => n + partsOf(s, known).length, 0); };
const lessonsOf = n => `${n} ${pl(n, 'урок', 'уроки', 'уроків')}`;

// Історія про кота йде наприкінці останнього уроку розділу: кожна – там, де вчимо найбільше її слів, решта – у вільних розділах після них
const stories = LEVELS.map(() => null);
function storyOf(t, l) {
  if (!stories[l]) {
    const free = PATHS[l].map(s => s.t), at = new Map(META.flatMap((m, i) => m.l === l ? [[START[i][1], m.t]] : [])), out = stories[l] = {};
    const list = SCENES.filter(s => s.lv === LEVELS[l]).map(sc => { const n = free.map(t => sc.words.filter(w => at.get(w) === t).length), top = Math.max(...n); return { sc, n, top, best: n.indexOf(top) }; });
    const pairs = list.flatMap((x, i) => x.n.map((n, j) => [n, i, j])).filter(p => p[0]).sort((a, b) => b[0] - a[0] || a[1] - b[1] || a[2] - b[2]), used = new Set();
    for (const [, i, j] of pairs) if (!used.has(i) && !out[free[j]]) { used.add(i); out[free[j]] = list[i].sc; }
    list.forEach((x, i) => { if (used.has(i)) return; const k = free.find((t, j) => j > x.best && !out[t]) || free.find(t => !out[t]); if (k) out[k] = x.sc; });
  }
  return stories[l][t];
}

// увесь шлях обраного рівня: secs – розділи з кроками, steps – кроки підряд, now – де людина зараз
function path() {
  const l = lvl(), by = new Map(S.words.map(w => [w.id, w])), known = sifted(), aim = aims(), steps = [], ts = S.ts || {};
  let no = 0;
  const step = s => { steps.push(s); return s; };
  const exam = (k, key, t, w) => step({ k, key, t, w, res: ts[key], done: ts[key] >= PASS, seen: ts[key] !== undefined });
  const secs = PATHS[l].filter(s => !hidden(s.t)).sort((x, y) => aim.has(y.t) - aim.has(x.t)).map(s => {
    const all = s.ids.map(id => by.get(id)).filter(Boolean), ls = partsOf(s, known).map((p, i) => ({ i, w: p.map(id => by.get(id)).filter(Boolean) })).filter(p => p.w.length);
    const own = ls.map(({ i, w }, j) => { const n = w.filter(x => x.n).length; return step({ k: 'les', key: `${s.t}.${i}`, t: s.t, no: ++no, w, part: n / w.length, done: n === w.length, seen: n === w.length, story: j === ls.length - 1 && !!storyOf(s.t, l) }); });
    return { t: s.t, name: s.name, all, steps: ls.length ? [...own, exam('test', s.t, s.t, all)] : [] };
  }).filter(s => s.all.length);
  if (secs.length) secs.push({ t: '', name: 'Фінал рівня', steps: [exam('exam', 'x' + l, '', secs.flatMap(s => s.all))] });
  return { secs, steps, now: steps.find(s => !s.seen) };
}
const stepOf = key => path().steps.find(s => s.key === key);
const stepName = s => s.k === 'les' ? `Урок ${s.no}` : s.k === 'test' ? 'Контрольна' : `Іспит ${LEVELS[lvl()]}`;
const secName = s => s.t ? topicName(s.t) : `Рівень ${LEVELS[lvl()]}`;
// коли людина дійде до кінця у своєму темпі; сьогоднішній день рахуємо, якщо сьогодні ще не все зроблено
function finishDay(left) {
  const n = Math.max(0, Math.ceil(left / opt('pace')) - ((today().l || 0) >= opt('pace') ? 0 : 1));
  return date(n).toLocaleDateString('uk', { day: 'numeric', month: 'long', ...(n > 300 && { year: 'numeric' }) }).replaceAll(' ', '\u00a0');
}
// скільки питань у контрольній: усі ще не початі слова, але не менше дюжини
const asksIn = s => Math.min(s.w.length, s.k === 'exam' ? EXAM : Math.max(ASKED, s.w.filter(w => !w.n).length));
