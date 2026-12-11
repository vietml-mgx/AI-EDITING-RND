# Phase 2 · ghép nhạc theo vạch downbeat + lập lưới phách theo thời gian VIDEO
# chạy ($PY có librosa + soundfile):
#   python -I -X utf8 p2_ghep.py <nhac_48k.wav> <beats_bt.json> <outdir>
# Ra: P2_nhac-ghep.wav (48 kHz 24-bit), luoi.json (đoạn ghép, phách / downbeat theo giờ video, mốc drop), env.npz (đường năng lượng để vẽ)
import sys, json, os
import numpy as np, soundfile as sf, librosa

wav, bjs, outdir = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(outdir, exist_ok=True)
y, sr = sf.read(wav, always_2d=True)            # (n, 2) float64
mono = y.mean(1).astype(np.float32)
bt = json.load(open(bjs)); beats = np.array(bt['beats']); dbs = np.array(bt['downbeats'])
HOP = 256
onv = librosa.onset.onset_strength(y=mono, sr=sr, hop_length=HOP)
ont = librosa.frames_to_time(np.arange(len(onv)), sr=sr, hop_length=HOP)

def refine(t, win=0.045):
    """đỉnh onset gần t nhất (±win) → trả mốc transient (lùi 4 ms để cắt trước tiếng kick)"""
    m = (ont >= t - win) & (ont <= t + win)
    if not m.any(): return t
    k = np.argmax(np.where(m, onv, -1)); return float(ont[k])

def near(arr, t): return float(arr[np.argmin(np.abs(arr - t))])

# ---- kế hoạch ghép (giờ trong BÀI gốc, theo downbeat beat_this) ----
D = lambda t: refine(near(dbs, t))
B = lambda t: refine(near(beats, t))
PLAN = [
    ('intro',   D(0.14),   D(7.78)),    # 4 bar intro filter mở dần
    # v2 (Việt 14/11: "sao ở giây 10-11 bị khựng im lại") → bỏ phách câm, dồn chạy liền vào drop như bài gốc
    ('don',     D(26.76),  D(30.54)),   # 2 bar dồn trước drop (đủ 8 phách)
    ('drop',    D(30.54),  D(49.38)),   # 10 bar groove → showcase (nối liền mạch với 'don': cùng mẫu gốc)
    ('ket',     D(177.42), len(mono) / sr),  # bar kết + đuôi vang
]
PRE = 0.004  # cắt trước transient 4 ms
XF = int(0.006 * sr)  # crossfade 6 ms ở mỗi chỗ nối

pieces = []; segs = []; vt = 0.0
for name, a, b in PLAN:
    a0, b0 = a - PRE, (b - PRE if name != 'ket' else b)
    n = int(round((b0 - a0) * sr))
    if name == 'lang':
        seg = np.zeros((n, 2))
    else:
        seg = y[int(round(a0 * sr)):int(round(a0 * sr)) + n].copy()
    segs.append({'ten': name, 'bai_a': round(a, 4), 'bai_b': round(b, 4), 'video_a': round(vt + PRE if name != 'intro' else 0.0, 4), 'dai': round(n / sr, 4)})
    pieces.append(seg); vt += n / sr

# fade cuối bài (300 ms); có phách câm thì fade 12 ms trước nó
if any(p[0] == 'lang' for p in PLAN):
    k = [p[0] for p in PLAN].index('lang') - 1; f = int(0.012 * sr); pieces[k][-f:] *= np.linspace(1, 0, f)[:, None]
f = int(0.3 * sr); pieces[-1][-f:] *= np.linspace(1, 0, f)[:, None]
# nối có crossfade ngắn (trừ chỗ vào/ra phách câm)
out = pieces[0]
for k in range(1, len(pieces)):
    p = pieces[k]
    if PLAN[k][0] in ('lang', 'drop') or PLAN[k - 1][0] == 'lang':
        out = np.concatenate([out, p]); continue
    w = np.sin(np.linspace(0, np.pi / 2, XF))[:, None]
    tail = out[-XF:] * w[::-1] + p[:XF] * w
    out = np.concatenate([out[:-XF], tail, p[XF:]])
sf.write(os.path.join(outdir, 'P2_nhac-ghep.wav'), out.astype(np.float32), sr, subtype='PCM_24')

# ---- lưới phách theo giờ VIDEO (phách gốc trong mỗi đoạn → dời sang video, tinh chỉnh theo transient) ----
vb = []
acc = 0.0
for s, (name, a, b) in zip(segs, PLAN):
    a0 = a - PRE
    if name == 'lang':
        vb.append({'t': round(s['video_a'], 3), 'doan': name, 'cam': True})
    else:
        for t in beats[(beats >= a - 0.03) & (beats < b - 0.03)]:
            tt = refine(t) if name != 'intro' else t
            vb.append({'t': round(acc + (tt - a0), 3), 'doan': name, 'down': bool(np.min(np.abs(dbs - t)) < 0.03)})
    acc += s['dai']
# bỏ trùng do crossfade / làm tròn, đánh số bar
vb = sorted(vb, key=lambda x: x['t'])
bar, k = 0, 0
for x in vb:
    if x.get('down'): bar += 1; k = 0
    k += 1; x['bar'], x['phach'] = bar, k
drop_v = [s['video_a'] for s in segs if s['ten'] == 'drop'][0]
lang_v = next((s['video_a'] for s in segs if s['ten'] == 'lang'), None)
ket_v = [s['video_a'] for s in segs if s['ten'] == 'ket'][0]
json.dump({'sr': sr, 'dai_video': round(len(out) / sr, 3), 'drop': drop_v, 'lang': lang_v, 'ket': ket_v, 'doan': segs, 'phach': vb},
          open(os.path.join(outdir, 'luoi.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
# đường năng lượng của bản ghép (để vẽ)
mo = out.mean(1)
hop = int(sr * 0.005); n = len(mo) // hop
rms = np.sqrt((mo[:n * hop].reshape(n, hop) ** 2).mean(1))
S = np.abs(librosa.stft(mo.astype(np.float32), n_fft=4096, hop_length=hop))
fr = librosa.fft_frequencies(sr=sr, n_fft=4096); low = S[(fr >= 30) & (fr < 150)].sum(0)[:n]
np.savez_compressed(os.path.join(outdir, 'env.npz'), rms=rms.astype(np.float32), low=low.astype(np.float32), dt=np.float32(hop / sr))
print(f"video dài {len(out)/sr:.3f}s · drop {drop_v:.3f}s · câm {lang_v} · kết {ket_v:.3f}s")
for s in segs: print(s)
print('downbeat video:', [x['t'] for x in vb if x.get('down')])
