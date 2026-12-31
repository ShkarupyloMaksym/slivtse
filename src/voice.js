/* ---------- озвучення ---------- */
// Спершу записаний голос, а де запису немає (власні слова) – голос телефона.
// Записи лежать пакунками: w12 – картки 96–103, s3 – діалог, i0 – фрази дня, c0 – речення зі сполучниками. У VOICE – відбитки пакунків (по 6 знаків): f – жіночий голос, m – чоловічий, s – діалоги.
// Змінений пакунок має новий відбиток, отже й нову адресу. Усередині: 4 байти – довжина змісту, зміст {відбиток тексту: [початок, довжина]}, далі самі mp3.
const TTS = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
const LOUD = TTS || !!VOICE.f;
if (TTS) speechSynthesis.getVoices();
const device = (k, v) => { try { if (v === undefined) return localStorage.getItem(KEY + k) || ''; localStorage.setItem(KEY + k, v); } catch {} return ''; };   // те, що стосується лише цього пристрою
let mute = device('-mute') === '1';
const textMark = s => { let h = 2166136261; for (const b of new TextEncoder().encode(s)) h = Math.imul(h ^ b, 16777619); return (h >>> 0).toString(36); };
const packKey = name => {
  const who = name[0] === 's' ? 's' : opt('voice'), at = name.slice(1) * 6, h = (VOICE[who]?.[name[0]] || '').slice(at, at + 6);
  return /^[0-9a-z]{6}$/.test(h) ? `${who}-${name}.${h}` : '';
};
const packs = new Map();                         // відкриті пакунки: назва – обіцянка
async function openPack(key) {
  const url = `${API}/v/${key}`;
  let store = null, res = null;
  try { store = await caches.open('slivtse-voice'); res = await store.match(url); } catch {}   // раз завантажене звучить і без інтернету
  if (!res) {
    res = await fetch(url, { signal: AbortSignal.timeout(20000) });
    if (!res.ok) throw Error(res.status);
    store?.put(url, res.clone()).catch(() => {});
  }
  const buf = await res.arrayBuffer(), n = new DataView(buf).getUint32(0);
  return { toc: JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), buf, from: 4 + n };
}
function fetchPack(name) {
  const key = name && packKey(name);
  if (!key) return null;
  if (!packs.has(key)) {
    if (packs.size > 60) packs.delete(packs.keys().next().value);
    packs.set(key, openPack(key).catch(() => { packs.delete(key); return null; }));
  }
  return packs.get(key);
}
const clip = (p, text) => { const at = p?.toc[textMark(text)]; return at && new Blob([p.buf.slice(p.from + at[0], p.from + at[0] + at[1])], { type: 'audio/mpeg' }); };
// завантажити наперед те, що скоро звучатиме: по два пакунки водночас
const warm = names => { const l = [...new Set(names.filter(Boolean))], lane = async () => { while (l.length) await fetchPack(l.shift()); }; if (!mute && VOICE.f) { lane(); lane(); } };
const packOf = w => /^b\d+$/.test(w?.id) ? 'w' + (w.id.slice(1) >> 3) : /^p\d+$/.test(w?.id) ? 'i' + Math.floor(w.id.slice(1) / 10) : '';
// чи прозвучить це слово взагалі
const canHear = w => !!packKey(packOf(w) || 'w-') || voices().length > 0;

// iPhone дозволяє звук лише після дотику, зате далі той самий програвач звучить і сам: будимо його першим натисканням
const player = new Audio();
document.addEventListener('click', () => { player.src = 'data:audio/wav;base64,UklGRtwLAABXQVZFZm10IBAAAAABAAEAIlYAAESsAAACABAAZGF0YbgLAAAA' + 'A'.repeat(4000); player.play().catch(() => {}); }, { once: true, capture: true });
const PACE = { .6: .7, .9: .85, 1.1: 1.05 };     // записано трохи швидше, ніж зручно вчитися, тож звичайний темп – 85%
const voices = () => TTS ? speechSynthesis.getVoices().filter(v => /^de/i.test(v.lang)) : [];
let pressed = null, waitVoice = 0, turnNo = 0, clipUrl = '', after1 = null;   // pressed – кнопка, якою ввімкнули голос: поки він звучить, вона підсвічена
const voiceBtn = on => { document.querySelectorAll('.talking').forEach(b => b.classList.remove('talking')); if (on) pressed?.classList.add('talking'); };
player.addEventListener('ended', () => { voiceBtn(false); const f = after1; after1 = null; f?.(); });
function quiet() { turnNo++; after1 = null; clearTimeout(waitVoice); player.pause(); if (TTS) speechSynthesis.cancel(); voiceBtn(false); }
// text – що сказати, auto – звучить саме, без натискання, pack – де шукати запис, next – що сказати потім. Повертає false, якщо сказати нічим
async function say(text, auto, slow, pack, next) {
  quiet();
  const me = turnNo, p = fetchPack(pack);
  if (auto) pressed = null;
  if (p) {
    const blob = clip(await Promise.race([p, new Promise(r => setTimeout(r, 4000))]), text);
    if (me !== turnNo) return true;
    if (blob) {
      URL.revokeObjectURL(clipUrl); player.src = clipUrl = URL.createObjectURL(blob);
      player.preservesPitch = player.webkitPreservesPitch = true; player.defaultPlaybackRate = player.playbackRate = slow ? .62 : PACE[opt('rate')] || .85;
      after1 = next || null;
      try { await player.play(); if (me === turnNo) voiceBtn(true); return true; }
      catch (e) { if (me !== turnNo || e.name === 'AbortError' || auto && e.name === 'NotAllowedError') return true; }
    }
  }
  return speak(next ? `${text}. ${next.text}` : text, auto, slow);
}
const sayWord = (w, auto, slow) => say(spoken(w), auto, slow, packOf(w));
const sayEx = (w, auto, slow) => say(w.ex, auto, slow, packOf(w));
// голос телефона; з тих, що є, беремо жіночий чи чоловічий, як вибрала людина
let utter;
const HE = /\b(markus|viktor|yannick|stefan|conrad|killian|hans|martin|florian|male)\b/i;
const dumb = () => speechSynthesis.getVoices().length > 0 && !voices().length;
function phrase1(text, slow) {
  const u = new SpeechSynthesisUtterance(text), l = voices().sort((a, b) => /^de[-_]DE/i.test(b.lang) - /^de[-_]DE/i.test(a.lang)), v = l.find(x => HE.test(x.name) === (opt('voice') === 'm')) || l[0];
  u.lang = 'de-DE'; u.rate = slow ? .5 : opt('rate') * .9; if (v) u.voice = v;
  return u;
}
// довгий текст – речення за реченням; друге натискання зупиняє
function speakAll(text) {
  const stop = pressed?.classList.contains('talking');
  quiet();
  if (stop) return;
  if (dumb()) return toast('На цьому пристрої немає німецького голосу. Його можна додати в налаштуваннях системи.');
  const l = text.match(/[^.!?\n]+[.!?]*/g).filter(s => /\p{L}/u.test(s)), me = turnNo, go = i => {
    if (me !== turnNo) return;
    if (i >= l.length) return voiceBtn(false);
    const u = utter = phrase1(l[i].trim()); u.onstart = () => { if (me === turnNo) voiceBtn(true); }; u.onend = () => go(i + 1); u.onerror = () => { if (me === turnNo) voiceBtn(false); };
    speechSynthesis.speak(u);
  };
  go(0);
}
function speak(text, auto, slow, again) {
  if (!TTS) { if (!auto) toast('Для цього запису ще немає, а голосу на пристрої теж.'); return false; }
  if (dumb()) { if (!auto) toast('На цьому пристрої немає німецького голосу. Його можна додати в налаштуваннях системи.'); return false; }
  const u = utter = phrase1(text, slow), me = turnNo;
  u.onstart = () => { clearTimeout(waitVoice); if (me === turnNo) voiceBtn(true); };
  u.onend = () => { if (utter === u && me === turnNo) voiceBtn(false); };
  u.onerror = e => { clearTimeout(waitVoice); if (utter === u) voiceBtn(false); if (!auto && !/cancel|interrupt/.test(e.error)) toast('Не вдалося озвучити слово.'); };
  speechSynthesis.speak(u);
  // буває, що браузер мовчки пропускає перше слово: пробуємо ще раз, а потім кажемо про це
  if (!auto) waitVoice = setTimeout(() => { if (utter !== u || me !== turnNo || speechSynthesis.speaking) return; speechSynthesis.cancel(); again ? toast('Голос не відповідає. Перевір звук на пристрої або спробуй інший браузер.') : speak(text, false, slow, true); }, 1500);
  return true;
}
// старі пакунки, яким уже є заміна, прибираємо з пам’яті пристрою
setTimeout(async () => {
  if (!VOICE.f || !('caches' in window)) return;
  try {
    const good = new Set(Object.entries(VOICE).flatMap(([who, l]) => Object.entries(l).flatMap(([k, s]) => (s.match(/.{6}/g) || []).map((h, i) => `${who}-${k}${i}.${h}`))));
    const store = await caches.open('slivtse-voice');
    for (const r of await store.keys()) if (!good.has(r.url.split('/v/')[1])) store.delete(r);
  } catch {}
}, 8000);
