# Phase 2 · ghép lại nhạc KHÔNG cần librosa (Smart App Control có lúc chặn llvmlite) — dùng mốc đã đo ở luoi.json lần trước
# v2 (Việt 14/11: "sao ở giây 10-11 bị khựng im lại một lúc") → bỏ phách câm, dồn chạy liền vào drop như bài gốc
# chạy ($PY: numpy + soundfile): python -I -X utf8 p2_ghep_np.py <nhac_48k.wav> <luoi_cu.json> <outdir>
import sys, json, os
import numpy as np, soundfile as sf

wav, luoi_cu, outdir = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(outdir, exist_ok=True)
y, sr = sf.read(wav, always_2d=True)
C = json.load(open(luoi_cu, encoding='utf-8'))
seg = {s['ten']: s for s in C['doan']}
PRE = 0.004; XF = int(0.006 * sr)
END = len(y) / sr
PLAN = [  # (tên, giờ bài a, giờ bài b) — a/b là mốc transient đã tinh chỉnh ở lần 1
    ('intro', seg['intro']['bai_a'], seg['intro']['bai_b']),
    ('don',   seg['don']['bai_a'],   seg['drop']['bai_a']),   # đủ 2 bar, chạy liền vào drop
    ('drop',  seg['drop']['bai_a'],  seg['drop']['bai_b']),
    ('ket',   seg['ket']['bai_a'],   END),
]
pieces, segs, vt = [], [], 0.0
for name, a, b in PLAN:
    a0, b0 = a - PRE, (b - PRE if name != 'ket' else b)
    i0 = int(round(a0 * sr)); n = int(round((b0 - a0) * sr))
    pieces.append(y[i0:i0 + n].copy())
    segs.append({'ten': name, 'bai_a': round(a, 4), 'bai_b': round(b, 4), 'video_a': round(vt + PRE if name != 'intro' else 0.0, 4), 'dai': round(n / sr, 4)})
    vt += n / sr
f = int(0.3 * sr); pieces[-1][-f:] *= np.linspace(1, 0, f)[:, None]
out = pieces[0]
for k in range(1, len(pieces)):
    p = pieces[k]
    if PLAN[k][0] == 'drop':           # don → drop: mẫu liền nhau trong bài gốc → nối thẳng
        out = np.concatenate([out, p]); continue
    w = np.sin(np.linspace(0, np.pi / 2, XF))[:, None]
    out = np.concatenate([out[:-XF], out[-XF:] * w[::-1] + p[:XF] * w, p[XF:]])
sf.write(os.path.join(outdir, 'P2_nhac-ghep.wav'), out.astype(np.float32), sr, subtype='PCM_24')

# lưới phách: giữ nguyên lần 1, phách câm thành phách thường của đoạn dồn
ph = []
for p in C['phach']:
    q = dict(p)
    if q.pop('cam', False): q['doan'] = 'don'; q['down'] = False
    ph.append(q)
ph.sort(key=lambda x: x['t'])
bar = k = 0
for x in ph:
    if x.get('down'): bar += 1; k = 0
    k += 1; x['bar'], x['phach'] = bar, k
V = {s['ten']: s['video_a'] for s in segs}
json.dump({'sr': sr, 'dai_video': round(len(out) / sr, 3), 'drop': V['drop'], 'lang': None, 'ket': V['ket'], 'doan': segs, 'phach': ph},
          open(os.path.join(outdir, 'luoi.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
# đường năng lượng (numpy FFT) để vẽ
mo = out.mean(1); hop = int(sr * 0.005); nfft = 4096
n = (len(mo) - nfft) // hop
win = np.hanning(nfft)
fr = np.fft.rfftfreq(nfft, 1 / sr); band = (fr >= 30) & (fr < 150)
rms = np.empty(n, np.float32); low = np.empty(n, np.float32)
for i in range(n):
    x = mo[i * hop:i * hop + nfft]
    rms[i] = np.sqrt((x[:hop] ** 2).mean()); low[i] = np.abs(np.fft.rfft(x * win))[band].sum()
np.savez_compressed(os.path.join(outdir, 'env.npz'), rms=rms, low=low, dt=np.float32(hop / sr))
print(f"video dài {len(out)/sr:.3f}s · drop {V['drop']:.3f}s · kết {V['ket']:.3f}s")
for s in segs: print(s)
