# V3 "nét Higgs" · SFX theo mốc của V3Full (bar lệch +2 như v3data.ts: intro = bar 3–5, DROP = bar 6)
# phần test (0 → bar 9.1 ~15 s): chat theo phách · drop · vòng thẻ bung · thẻ lao vào máy · TRANSFORM dự án → thành phẩm · whip
# chạy ($PY: numpy + soundfile): python -I -X utf8 v3_sfx.py <luoi.json V3> <nhac V3.wav> <sfx_root G:\Duc Viet\SFX> <out_dir>
import sys, os, json, subprocess, glob
import numpy as np, soundfile as sf

L = json.load(open(sys.argv[1], encoding='utf-8')); music, root, out = sys.argv[2], sys.argv[3], sys.argv[4]
os.makedirs(out, exist_ok=True); cache = os.path.join(out, '_wav'); os.makedirs(cache, exist_ok=True)
OFS = 2
G = {(p['bar'] + OFS, p['phach']): p['t'] for p in L['phach']}
KEYS = sorted(G.keys())
def tAt(bar, beat=1.0):
    b0 = int(beat); fr = beat - b0; t0 = max(0.0, G[(bar, b0)])
    if not fr: return t0
    i = KEYS.index((bar, b0)); t1 = G[KEYS[i + 1]] if i + 1 < len(KEYS) else t0 + 0.62
    return t0 + (t1 - t0) * fr
FPS = 24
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
    i = int(round(t * sr))
    if i < 0: x = x[-i:]; i = 0
    j = min(N, i + len(x)); stem[i:j] += x[:j - i]

CUT = F(6, 1)
EV = dict(m1=F(3, 2), m2=F(3, 3), m3=F(3, 4), ty1=F(4, 1), h1=F(4, 2), ty2=F(4, 3), al=F(4, 4), t3=F(5, 1), ty3=F(5, 2), pu=F(5, 3))
# ── chat (mỗi phách 1 sự kiện)
P(0.02, 'whoosh-lens-rush-02.mp3', -17, dur=0.7)                                   # mask X mở màn
for k in ('m1', 'm2', 'm3'): P(fs(EV[k]) - 0.015, 'ui-classic-chat-plop-01.mp3', -11)
P(fs(F(3, 4.5)) - 0.02, 'ui-card-tick-01.mp3', -17, dur=0.5)                        # sticker MagentX
P(0, 'whoosh-quick-swing-01.mp3', -15, end_at=fs(EV['ty1'] + 5))                    # máy quất sang phía học viên
for a, b in (('ty1', 'h1'), ('ty2', 'al'), ('ty3', 'pu')):
    P(fs(EV[a]), 'ui-keys-typing-01.wav', -30, dur=fs(EV[b] - EV[a]) - 0.08, fin=0.04, fout=0.1)
P(fs(EV['h1']) - 0.01, 'ui-chat-ping-01.mp3', -12)
for f in (EV['al'], F(4, 4.5), EV['t3']): P(fs(f) - 0.01, 'ui-card-tick-01.mp3', -16, dur=0.5)   # 3 ô video bật ra
P(fs(EV['al']), 'magic-brief-twinkle-01.mp3', -25)                                   # glow mint album
P(fs(EV['pu']) - 0.01, 'ui-chat-mention-ping-01.mp3', -9)
P(fs(EV['pu']), 'impact-light-film-thump-01.wav', -15, dur=1.4, fout=0.8)
P(fs(F(5, 3.5)) - 0.02, 'impact-light-film-thump-02.wav', -18, dur=0.8, fout=0.5)   # sticker Result
P(0, 'whoosh-lens-rush-01.mp3', -11, end_at=fs(CUT) + 0.05, fout=0.03)             # lao vào ô video → drop
P(fs(CUT) - 0.005, 'impact-heavy-film-thump-01.wav', -12, dur=2.0, fout=1.2)
# ── drop → vòng thẻ
P(fs(F(6, 2)), 'impact-light-film-thump-03.wav', -22, dur=0.6, fout=0.4)            # punch King Kong
F_SHRINK = F(6, 3)
P(fs(F_SHRINK) - 0.05, 'whoosh-air-wosh-01.mp3', -15, dur=0.9)                      # thẻ co + bung vòng
P(fs(F_SHRINK) + 0.02, 'magic-quick-transform-01.mp3', -21)                          # nhân bản thẻ (loé)
P(fs(F_SHRINK) + 0.1, 'whoosh-light-glide-fast-02.wav', -21, dur=1.0, fout=0.4)     # vòng quay nhanh
P(fs(F(6, 4)) - 0.01, 'impact-light-film-thump-02.wav', -20, dur=0.6, fout=0.4)     # chữ AI Media Mastery đập
P(fs(F(6, 4) + 9) - 0.01, 'ui-card-tick-01.mp3', -19, dur=0.4)                      # chấm đỏ
F_FLY, F_PAIR3 = F(7, 4), F(8, 1)
P(0, 'whoosh-snappy-rush-01.mp3', -12, end_at=fs(F_PAIR3) + 0.03)                   # thẻ S13 lao vào máy
# ── cặp dự án: TRANSFORM
P(fs(F_PAIR3) - 0.005, 'impact-light-film-thump-02.wav', -17, dur=0.7, fout=0.4)    # thẻ dự án hạ xuống
P(fs(F_PAIR3 + 2) - 0.01, 'ui-card-tick-01.mp3', -17, dur=0.4)                      # sticker Dự án
CLICK = F(8, 2) - 5
P(fs(CLICK - 1) - 0.05, 'ui-desk-pointer-press-01.mp3', -13)                         # bấm (onset file ≈ 0,05 s)
P(fs(CLICK + 1), 'magic-quick-transform-01.mp3', -16)                                # hoá khối mint
P(fs(CLICK + 3), 'magic-sparkle-magic-shimmer-01.mp3', -23, dur=0.75, fin=0.05, fout=0.3)   # hạt bay
P(fs(CLICK + 15) - 0.01, 'impact-light-film-thump-03.wav', -17, dur=0.7, fout=0.4)  # thành phẩm tụ hình + sticker
P(0, 'whoosh-quick-pass-01.mp3', -14, end_at=fs(F(8, 4)) + 0.04)                    # whip cặp 1 → 2
P(fs(F(8, 4) + 2) - 0.01, 'ui-card-tick-01.mp3', -18, dur=0.4)
P(fs(F(8, 4) + 6) - 0.01, 'impact-light-film-thump-03.wav', -20, dur=0.6, fout=0.4)
P(0, 'whoosh-firm-glide-brief-02.wav', -13, end_at=fs(F(9, 1)) + 0.05)              # whip vào cắt nhanh
sf.write(os.path.join(out, 'sfx3.wav'), stem.astype(np.float32), sr, subtype='PCM_24')
print(f'stem peak {20*np.log10(np.abs(stem).max()+1e-9):.1f} dBFS · CUT {CUT} · SHRINK {F_SHRINK} · FLY {F_FLY} · PAIR3 {F_PAIR3} · CLICK {CLICK} · bar9 {F(9,1)}')
