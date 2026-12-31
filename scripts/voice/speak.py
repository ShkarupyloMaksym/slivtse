# Озвучує список list.json (його складає list.mjs): жіночий голос, чоловічий і голоси героїв діалогів. Уже готові файли пропускає, тож після нових слів досить запустити ще раз.
# Запуск: python speak.py <list.json> <тека для mp3> <тека з моделлю> [частина k з n] [потоків]
# Потрібно: pip install sherpa-onnx soundfile lameenc numpy; модель Supertonic 3 (ліцензія OpenRAIL-M) – файли з npm-пакунків @3sln/donki-lle-voice-multi*.
import hashlib, json, os, sys, time
import lameenc, numpy as np, sherpa_onnx as so

LIST, CLIPS, MODEL = sys.argv[1:4]
K, N = (int(sys.argv[4]), int(sys.argv[5])) if len(sys.argv) > 5 else (0, 1)
THREADS = int(sys.argv[6]) if len(sys.argv) > 6 else 2
FEMALE, MALE = 1, 5                    # голоси карток; ті самі номери – у pack.mjs
WOMEN = ('👩', '👵', '👮‍♀️', '📞 Mama', '🐈 Mama', '📢', '🎤')
# повільніше за .75 модель починає повторювати слова, тому сповільнює вже сам застосунок
PACE = {1: .75, 2: .78, 3: .75}
# як прочитати те, що написано цифрами чи знаками
SAY = {
    'Im Notfall rufen Sie die 112 an.': 'Im Notfall rufen Sie die eins eins zwei an.',
    'Die Veranstaltung beginnt um 18 Uhr.': 'Die Veranstaltung beginnt um achtzehn Uhr.',
    'Laut Hausordnung ist ab 22 Uhr Ruhe.': 'Laut Hausordnung ist ab zweiundzwanzig Uhr Ruhe.',
    'Der Ausstoß von CO2 muss sinken.': 'Der Ausstoß von C O zwei muss sinken.',
    'Die Stadt will bis 2035 klimaneutral werden.': 'Die Stadt will bis zweitausendfünfunddreißig klimaneutral werden.',
}

# слова, які модель вимовляє хибно: як їх написати, щоб прозвучало правильно (текст – голос – підказка); знайдено перевіркою на слух
HINTS = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'hints.json')))

def speaker(v):                        # хто говорить у діалозі
    return MALE if v == 'S' else FEMALE if v == 'M' else 3 if v.startswith('👦') else 2 if v.startswith(WOMEN) else 6

def engine():
    f = lambda n: os.path.join(MODEL, n)
    m = so.OfflineTtsSupertonicModelConfig(f('duration_predictor.onnx'), f('text_encoder.onnx'), f('vector_estimator.onnx'), f('vocoder.onnx'), f('tts.json'), f('unicode_indexer.bin'), f('voice.bin'))
    return so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=m, num_threads=THREADS, provider='cpu')))

def sound(tts, text, sid):
    text = HINTS.get(text, {}).get(str(sid)) or SAY.get(text, text)
    for a, b in ((' … ', ', '), ('…', ','), ('’', "'"), ('–', ','), ('„', ''), ('“', '')): text = text.replace(a, b)
    g = so.GenerationConfig(); g.sid = sid; g.speed = PACE.get(sid, .8); g.num_steps = 8; g.extra = {'lang': 'de'}
    out = tts.generate(text, g)
    return np.array(out.samples, dtype=np.float32), out.sample_rate

def finish(a, r):                      # зрізаємо тишу, вирівнюємо гучність, прибираємо клацання на краях
    a = a - a.mean(); w = int(r * .01); env = np.convolve(np.abs(a), np.ones(w) / w, 'same'); on = np.where(env > env.max() * .03)[0]
    if len(on): a = a[max(0, on[0] - int(.05 * r)):min(len(a), on[-1] + int(.14 * r))]
    a = a * min(.085 / (np.sqrt((a ** 2).mean()) + 1e-9), .93 / max(1e-6, np.abs(a).max()))
    f = int(.008 * r); a[:f] *= np.linspace(0, 1, f); a[-f:] *= np.linspace(1, 0, f)
    return a

def mp3(a, r):
    e = lameenc.Encoder(); e.set_bit_rate(32); e.set_in_sample_rate(r); e.set_out_sample_rate(24000); e.set_channels(1); e.set_quality(2)
    return bytes(e.encode((a * 32767).astype('<i2').tobytes()) + e.flush())

jobs, seen = [], set()
for o in json.load(open(LIST)):
    for sid in ((FEMALE, MALE) if o['voice'] == 'x' else (speaker(o['voice']),)):
        name = hashlib.sha1(f"{o['text']}|{sid}".encode()).hexdigest()[:16]
        if name not in seen: seen.add(name); jobs.append((name, o['text'], sid))
os.makedirs(CLIPS, exist_ok=True)
tts, t0, made = engine(), time.time(), 0
for name, text, sid in jobs[K::N]:
    path = os.path.join(CLIPS, name + '.mp3')
    if os.path.exists(path): continue
    data = mp3(*(lambda a, r: (finish(a, r), r))(*sound(tts, text, sid)))
    with open(f'{path}.{K}', 'wb') as f: f.write(data)
    os.replace(f'{path}.{K}', path); made += 1
    if made % 100 == 0: print(f'{made} записів за {time.time() - t0:.0f} с', flush=True)
print('готово, нових записів:', made)
