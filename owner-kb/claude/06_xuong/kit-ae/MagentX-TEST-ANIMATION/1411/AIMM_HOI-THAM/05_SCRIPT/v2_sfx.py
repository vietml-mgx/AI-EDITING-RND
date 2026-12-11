# V2 · SFX theo mốc của V2Full (cùng công thức tAt/F với v2data.ts) → stem SFX + bản mix nghe thử
# chạy ($PY: numpy + soundfile): python -I -X utf8 v2_sfx.py <luoi.json> <nhac.wav 48k> <sfx_root G:\Duc Viet\SFX> <out_dir>
import sys, os, json, subprocess, glob
import numpy as np, soundfile as sf

L = json.load(open(sys.argv[1], encoding='utf-8')); music, root, out = sys.argv[2], sys.argv[3], sys.argv[4]
os.makedirs(out, exist_ok=True); cache = os.path.join(out, '_wav'); os.makedirs(cache, exist_ok=True)
G = {(p['bar'], p['phach']): p['t'] for p in L['phach']}
KEYS = sorted(G.keys())
def tAt(bar, beat=1.0):
    b0 = int(beat); fr = beat - b0; t0 = max(0.0, G[(bar, b0)])
    if not fr: return t0
    i = KEYS.index((bar, b0)); t1 = G[KEYS[i + 1]] if i + 1 < len(KEYS) else t0 + 0.62
    return t0 + (t1 - t0) * fr
FPS = 24  # comp V2Full chạy 24 fps (14/11 tối)
F = lambda b, p=1.0: round(tAt(b, p) * FPS)
fs = lambda n: n / FPS
m, sr = sf.read(music, always_2d=True); N = len(m); stem = np.zeros((N, 2))
def load(name):
    w = os.path.join(cache, os.path.splitext(name)[0] + '.wav')
    if not os.path.exists(w):
        src = glob.glob(os.path.join(root, '**', name), recursive=True)
        assert src, f'không thấy SFX {name}'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src[0], '-ar', str(sr), '-ac', '2', '-c:a', 'pcm_f32le', w], check=True)
    x, _ = sf.read(w, always_2d=True); return x[:, :2]
def P(t, name, db, dur=None, fin=0.0, fout=0.06, end_at=None):
    x = load(name).copy()
    if dur: x = x[:int(dur * sr)]
    if fin: k = int(fin * sr); x[:k] *= np.linspace(0, 1, k)[:, None]
    if fout: k = min(len(x), int(fout * sr)); x[-k:] *= np.linspace(1, 0, k)[:, None]
    x *= 10 ** (db / 20) / (np.abs(x).max() + 1e-9)
    if end_at is not None: t = end_at - len(x) / sr
    i = int(round(t * sr));
    if i < 0: x = x[-i:]; i = 0
    j = min(N, i + len(x)); stem[i:j] += x[:j - i]
CUT = fs(F(6, 1))
# ── chat
P(0.02, 'whoosh-lens-rush-02.mp3', -17, dur=0.7)                          # mask X mở màn
for b, p in ((1, 2), (1, 4), (2, 2)): P(tAt(b, p) - 0.015, 'ui-classic-chat-plop-01.mp3', -11)
P(fs(F(2, 3)) - 0.02, 'ui-card-tick-01.mp3', -17, dur=0.5)                 # sticker MagentX
P(tAt(2, 4), 'ui-keys-typing-01.wav', -30, dur=tAt(3, 1) - tAt(2, 4) - 0.1, fin=0.06, fout=0.12)
P(0, 'whoosh-firm-glide-brief-01.wav', -14, end_at=tAt(3, 1) + 0.04)       # whip pan sang học viên
P(tAt(3, 1) - 0.01, 'ui-chat-ping-01.mp3', -12)
P(tAt(3, 3), 'ui-keys-typing-01.wav', -30, dur=tAt(4, 1) - tAt(3, 3) - 0.1, fin=0.06, fout=0.12)
for p in (1, 2, 3): P(tAt(4, p) - 0.01, 'ui-card-tick-01.mp3', -15, dur=0.55)
P(tAt(4, 4), 'ui-keys-typing-01.wav', -31, dur=tAt(5, 1) - tAt(4, 4) - 0.08, fin=0.05, fout=0.1)
P(tAt(5, 1) - 0.01, 'ui-chat-mention-ping-01.mp3', -9)
P(tAt(5, 1), 'impact-light-film-thump-01.wav', -17, dur=1.4, fout=0.8)
P(fs(F(5, 3)) - 0.02, 'impact-light-film-thump-02.wav', -18, dur=0.8, fout=0.5)   # sticker Result đập
P(0, 'whoosh-lens-rush-01.mp3', -11, end_at=CUT + 0.05, fout=0.03)         # lao vào ô video → drop
P(CUT - 0.005, 'impact-heavy-film-thump-01.wav', -12, dur=2.0, fout=1.2)
# ── bầu trời + carousel
P(fs(F(6, 3)) - 0.05, 'whoosh-air-wosh-01.mp3', -15, dur=0.9)             # mask co thẻ
P(fs(F(6, 3)) + 0.1, 'whoosh-firm-glide-slow-01.wav', -19)                # vòng thẻ bay vào
P(fs(F(6, 4) + 10) - 0.01, 'ui-card-tick-01.mp3', -19, dur=0.4)            # chấm đỏ tiêu đề
# ── chuyển cảnh
for b, p, n, db in ((8, 1, 'whoosh-firm-glide-brief-02.wav', -13), (9, 1, 'whoosh-firm-glide-brief-03.wav', -13), (14, 1, 'whoosh-firm-glide-brief-05.wav', -13), (17, 1, 'whoosh-firm-glide-brief-06.wav', -13)):
    P(0, n, db, end_at=fs(F(b, p)) + 0.05)                                 # whip pan dồn vào cú cắt
P(fs(F(11, 1)) - 0.25, 'whoosh-light-glide-brief-01.wav', -15)            # mây (mask) vào đoạn cặp dự án
P(fs(F(13, 1)) - 0.12, 'whoosh-futuristic-pass-05.wav', -17, dur=0.7)       # iris (cặp dự án → vòng 2)
P(fs(F(13, 3)) - 0.12, 'whoosh-firm-glide-brief-04.wav', -15)              # chéo
# ── dự án → thành phẩm (14/11 tối: toàn cảnh 3 cặp → máy lướt tới từng cặp, khớp ARRIVE / PK trong V2Full)
P0 = F(11, 1)
for i, (t0, t1) in enumerate(((0.55, 1.35), (1.95, 2.7), (3.25, 4.0))):   # = PW trong V2Full
    fa = P0 + round(t1 * 24)
    P(0, ('whoosh-light-glide-brief-03.wav', 'whoosh-light-glide-brief-05.wav', 'whoosh-light-glide-brief-07.wav')[i], -19, fin=0.08, end_at=fs(fa) + 0.06)   # máy lướt, dồn vào lúc tới
    P(fs(fa - 6) - 0.01, 'ui-card-tick-01.mp3', -18, dur=0.4)                               # sticker "Dự án"
    P(fs(fa + 3) - 0.01, 'impact-light-film-thump-03.wav', -20, dur=0.6, fout=0.4)          # sticker "Thành phẩm"
# ── tường thẻ + số liệu + match cut vệt sáng
P(fs(F(14, 3)) - 0.01, 'ui-confirm-key-01.mp3', -12)
P(fs(F(15, 1)) - 0.01, 'impact-light-film-thump-02.wav', -16, dur=1.0, fout=0.6)
P(fs(F(15, 3)) - 0.01, 'impact-light-film-thump-02.wav', -17, dur=1.0, fout=0.6)
P(0, 'whoosh-lens-rush-02.mp3', -12, end_at=fs(F(16, 1)) + 0.04)
P(fs(F(16, 1)) - 0.005, 'impact-mid-film-thump-01.wav', -15, dur=1.6, fout=0.9)
# ── end card
P(fs(F(17, 1) + 16) - 0.01, 'ui-card-tick-01.mp3', -19, dur=0.4)
P(fs(F(18, 1)) - 0.05, 'whoosh-firm-glide-slow-01.wav', -18)
ticks = ['ui-machine-keys-tick-01.wav', 'ui-machine-keys-tick-02.wav', 'ui-machine-keys-tick-03.wav']
for i in range(7): P(fs(F(18, 1) + 6 + 9 * i), ticks[i % 3], -19)
# cú bấm cuối: bỏ "ting" (Việt 14/11) → click nút vật lý sang + tick nhẹ lúc nhả (nút lún từ F(19,1) − 2 khung)
P(fs(F(19, 1) - 1) - 0.05, 'ui-desk-pointer-press-01.mp3', -12)   # onset file ≈ 0,05 s
P(fs(F(19, 1) + 2), 'ui-light-tick-01.wav', -21)
sf.write(os.path.join(out, 'sfx.wav'), stem.astype(np.float32), sr, subtype='PCM_24')
mix = m + stem; pk = np.abs(mix).max()
print(f'stem peak {20*np.log10(np.abs(stem).max()+1e-9):.1f} dBFS · mix peak {20*np.log10(pk+1e-9):.1f} dBFS')
