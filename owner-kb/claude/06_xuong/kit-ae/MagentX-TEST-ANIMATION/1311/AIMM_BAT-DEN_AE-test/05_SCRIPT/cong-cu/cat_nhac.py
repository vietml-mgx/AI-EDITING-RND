# Cắt nhạc "1113 (1).WAV" (142 BPM) thành bản 24 bar theo beat map BẬT ĐÈN, rồi kéo lên 144 BPM (1 bar = 40 frame @24fps) → đúng 40,000 s.
# Chỉ cắt ở ranh giới bar. Cấu trúc (bar mới): 1–4 build · 5 lặng (tắt/bật đèn) · 6–13 drop 1 · 14–15 breakdown · 16–22 drop 2 · 23–24 cú boom cuối + đuôi.
import sys, json, subprocess
import numpy as np, soundfile as sf, librosa

src, out_dir = sys.argv[1], sys.argv[2]
y, sr = sf.read(src, always_2d=True)          # stereo 44.1k
mono = y.mean(1)
BAR = 240 / 142
# dò chính xác 3 cú drop + cú boom cuối bằng độ tăng dải trầm
S = np.abs(librosa.stft(mono.astype(np.float32), n_fft=2048, hop_length=128)) ** 2
fr = librosa.fft_frequencies(sr=sr, n_fft=2048)
tt = librosa.frames_to_time(np.arange(S.shape[1]), sr=sr, hop_length=128)
lowdb = 10 * np.log10(S[fr < 150].sum(0) + 1e-9)
def onset(t0, w=0.3):
    m = np.where((tt >= t0 - w) & (tt <= t0 + w))[0]
    d = lowdb[m[10:]] - lowdb[m[:-10]]
    return float(tt[m[np.argmax(d)] + 5])
d1, d2, d3, boom = onset(42.28), onset(89.70), onset(148.86), onset(167.42)
PRE = 0.006                                    # cắt sớm 6 ms để giữ trọn transient
segs = [("build", d1 - 4 * BAR, 4), ("silence", None, 1), ("drop1", d1, 8), ("breakdown", d2 - 2 * BAR, 2), ("drop2", d2, 7), ("boom", boom, 2)]
parts, report = [], []
nb = int(round(BAR * sr))
fade = int(0.006 * sr)
for name, t0, bars in segs:
    n = nb * bars
    if t0 is None:
        seg = np.zeros((n, y.shape[1]))
    else:
        a = int(round((t0 - PRE) * sr))
        seg = y[a:a + n].copy()
        if len(seg) < n: seg = np.vstack([seg, np.zeros((n - len(seg), y.shape[1]))])
        seg[:fade] *= np.linspace(0, 1, fade)[:, None]; seg[-fade:] *= np.linspace(1, 0, fade)[:, None]
    if name == "build": seg[-int(0.03 * sr):] *= np.linspace(1, 0, int(0.03 * sr))[:, None]      # tắt sạch trước blackout
    if name == "boom": seg[-int(1.2 * sr):] *= (np.linspace(1, 0, int(1.2 * sr)) ** 1.5)[:, None]
    parts.append(seg); report.append((name, None if t0 is None else round(t0, 3), bars))
edit = np.vstack(parts)
sf.write(out_dir + r"\_edit142.wav", edit, sr, subtype="PCM_24")
dst = out_dir + r"\BATDEN_nhac_144bpm_40s.wav"
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", out_dir + r"\_edit142.wav", "-af", "atempo=%.8f,aresample=48000" % (144 / 142), "-t", "40", "-c:a", "pcm_s24le", dst], check=True)
z, sr2 = sf.read(dst, always_2d=True)
# soát: lệch (ms) giữa cú trầm gần nhất và vạch bar mới (1,6667 s)
zm = z.mean(1).astype(np.float32)
S2 = np.abs(librosa.stft(zm, n_fft=2048, hop_length=128)) ** 2
f2 = librosa.fft_frequencies(sr=sr2, n_fft=2048); t2 = librosa.frames_to_time(np.arange(S2.shape[1]), sr=sr2, hop_length=128)
l2 = 10 * np.log10(S2[f2 < 150].sum(0) + 1e-9); full2 = 10 * np.log10(S2.sum(0) + 1e-9)
def on2(t0, w=0.12):
    m = np.where((t2 >= t0 - w) & (t2 <= t0 + w))[0]
    if len(m) < 14: return None, 0
    d = l2[m[10:]] - l2[m[:-10]]; k = np.argmax(d)
    return float(t2[m[k] + 5]), float(d[k])
rows = []
for b in range(24):
    tb = b * 40 / 24
    o, jump = on2(tb) if b > 0 else (0.0, 0.0)
    m = (t2 >= tb) & (t2 < tb + 40 / 24)
    lv = float(10 * np.log10((zm[int(tb * sr2):int((tb + 40 / 24) * sr2)] ** 2).mean() + 1e-12))
    rows.append({"bar": b + 1, "t": round(tb, 3), "rms_db": round(lv, 1), "onset_off_ms": None if o is None else round((o - tb) * 1000), "jump_db": round(jump, 1)})
print(json.dumps({"drops": [round(d1, 3), round(d2, 3), round(d3, 3)], "boom": round(boom, 3), "segs": report, "dur": round(len(z) / sr2, 4), "sr": sr2}))
for r in rows: print(r)
