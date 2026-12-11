# V3 · ghép nhạc (sếp: 'animation hơi chậm' → rút intro 5 bar còn 3 bar, drop ~7,3 s; Việt chốt 15/11) "AIMM v3" (96,8 BPM, 1 bar = 2,44 s) theo vạch downbeat → ~46,6 s + lưới phách theo giờ VIDEO
# chạy ($PY: numpy + soundfile): python -I -X utf8 v2_ghep.py <AIMM_v3_48k.wav> <beats_bt.json> <outdir>
import sys, json, os
import numpy as np, soundfile as sf

wav, bjs, outdir = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(outdir, exist_ok=True)
y, sr = sf.read(wav, always_2d=True)
bt = json.load(open(bjs)); beats = np.array(bt['beats']); dbs = np.array(bt['downbeats'])
END = len(y) / sr
D = lambda k: float(dbs[k - 1])          # downbeat của bar k (đánh số từ 1)
# kế hoạch (bar gốc): intro melody kéo dài 5 bar (1,2,1,2,3 — bar 3 có riser vào drop) → DROP = bar 4 (808 + trống vào)
#   → nhóm A bar 4–12 (hết câu, có fill) → 2 bar cuối câu hook B (19–20) → outro bar 51 → hết (cú đánh cuối bar 53)
PLAN = [
    ('intro', 1, 2), ('intro', 2, 3), ('riser', 3, 4),
    ('drop', 4, 13),
    ('hook', 19, 21),
    ('outro', 51, None),
]
PRE = 0.005; XF = int(0.008 * sr)
pieces, segs, vt = [], [], 0.0
for name, ba, bb in PLAN:
    a = D(ba) - PRE; b = (D(bb) - PRE) if bb else END
    i0 = int(round(a * sr)); n = int(round((b - a) * sr))
    pieces.append(y[i0:i0 + n].copy())
    segs.append({'ten': name, 'bar_goc': [ba, bb], 'bai_a': round(D(ba), 3), 'bai_b': round(D(bb) if bb else END, 3), 'video_a': round(vt + (PRE if segs else 0), 3), 'dai': round(n / sr, 3)})
    vt += n / sr
f = int(0.25 * sr); pieces[-1][-f:] *= np.linspace(1, 0, f)[:, None]
w = np.sin(np.linspace(0, np.pi / 2, XF))[:, None]
out = pieces[0]
for p in pieces[1:]:
    out = np.concatenate([out[:-XF], out[-XF:] * w[::-1] + p[:XF] * w, p[XF:]])
sf.write(os.path.join(outdir, 'V3_nhac-ghep.wav'), out.astype(np.float32), sr, subtype='PCM_24')
# lưới phách theo giờ video
ph = []; acc = 0.0
for s, (name, ba, bb) in zip(segs, PLAN):
    a0 = D(ba) - PRE; b0 = (D(bb) - PRE) if bb else END
    for t in beats[(beats >= a0 - 0.02) & (beats < b0 - 0.03)]:
        ph.append({'t': round(acc + (t - a0), 3), 'doan': name, 'down': bool(np.min(np.abs(dbs - t)) < 0.03)})
    acc += s['dai']
ph.sort(key=lambda x: x['t']); bar = k = 0
for x in ph:
    if x['down']: bar += 1; k = 0
    k += 1; x['bar'], x['phach'] = bar, k
V = {}
for s in segs: V.setdefault(s['ten'], s['video_a'])
fin = [x['t'] for x in ph if x['doan'] == 'outro' and x['down']]
json.dump({'sr': sr, 'bpm': round(60 / np.median(np.diff(beats)), 2), 'dai_video': round(len(out) / sr, 3), 'drop': V['drop'], 'hook': V['hook'], 'outro': V['outro'],
           'cu_danh_cuoi': fin[2] if len(fin) > 2 else None, 'doan': segs, 'phach': ph},
          open(os.path.join(outdir, 'luoi.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f"video {len(out)/sr:.2f}s · drop {V['drop']:.3f} · hook {V['hook']:.3f} · outro {V['outro']:.3f} · cú đánh cuối {fin[2] if len(fin)>2 else '?'}")
for s in segs: print(s)
