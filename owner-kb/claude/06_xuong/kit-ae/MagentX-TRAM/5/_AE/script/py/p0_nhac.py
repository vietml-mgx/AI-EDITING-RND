# TRAM 5 · Phase 0 · phân tích bài nhạc Suno Việt chọn (TRAM 5 - hiphop 92 B): phách / ô nhịp (beat_this), độ lớn + bass + trống từng ô → json + biểu đồ
# chạy: venv-vision python -I -X utf8 p0_nhac.py <wav 44.1k mono s16> <out_dir>
import sys, os, json, wave
import numpy as np
from PIL import Image, ImageDraw, ImageFont

wav, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
from beat_this.inference import Audio2Beats
w = wave.open(wav); sr = w.getframerate(); y = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0; w.close()
a2b = Audio2Beats(checkpoint_path="final0", device="cpu", dbn=False)
beats, downs = a2b(y, sr)
beats = [float(b) for b in beats]; downs = [float(d) for d in downs]
dur = len(y) / sr
bpm = 60.0 / float(np.median(np.diff(beats)))
k = int(sr / 150); low = np.convolve(y, np.ones(k) / k, mode="same")      # trầm (< ~150 Hz)
hi = y - np.convolve(y, np.ones(int(sr / 4000)) / int(sr / 4000), mode="same")  # cao (> ~4 kHz: hi-hat, snare)
bars = []
for i in range(len(downs)):
    a = downs[i]; b = downs[i + 1] if i + 1 < len(downs) else dur
    sl = slice(int(a * sr), int(b * sr))
    f = lambda x: float(np.sqrt(np.mean(x[sl] ** 2))) if b > a else 0.0
    bars.append({"i": i, "t0": round(a, 3), "t1": round(b, 3), "rms": f(y), "low": f(low), "hi": f(hi)})
r = np.array([x["rms"] for x in bars]); L = np.array([x["low"] for x in bars]); H = np.array([x["hi"] for x in bars])
res = {"dur": dur, "bpm": round(bpm, 2), "n_beats": len(beats), "n_bars": len(downs), "beats": [round(b, 3) for b in beats], "downbeats": [round(d, 3) for d in downs], "bars": bars}
json.dump(res, open(os.path.join(out, "nhac_phan_tich.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
Wd, Hd = 1800, 560; im = Image.new("RGB", (Wd, Hd), (12, 20, 22)); d = ImageDraw.Draw(im)
try: F = ImageFont.truetype(r"C:\Users\ceomg\AppData\Local\Microsoft\Windows\Fonts\SF-Pro-Display-Medium.otf", 18)
except Exception: F = ImageFont.load_default()
X = lambda t: 40 + (Wd - 80) * t / dur
for x in bars:
    h = 360 * x["rms"] / (r.max() or 1)
    d.rectangle([X(x["t0"]) + 1, 460 - h, X(x["t1"]) - 1, 460], fill=(0, 140, 110))
    d.line([X(x["t0"]), 460 - 360 * x["low"] / (L.max() or 1), X(x["t1"]), 460 - 360 * x["low"] / (L.max() or 1)], fill=(244, 241, 234), width=2)
    d.line([X(x["t0"]), 460 - 360 * x["hi"] / (H.max() or 1), X(x["t1"]), 460 - 360 * x["hi"] / (H.max() or 1)], fill=(255, 190, 60), width=2)
    d.text((X(x["t0"]) + 2, 466), str(x["i"]), font=F, fill=(120, 140, 140))
for t in range(0, int(dur) + 1, 10): d.text((X(t) - 8, 500), f"{t}s", font=F, fill=(180, 200, 200))
d.text((40, 14), f"TRAM 5 - hiphop 92 B · {dur:.2f} s · đo được {bpm:.1f} BPM · {len(downs)} ô nhịp · cột = độ lớn · trắng = bass · vàng = trống/hi-hat", font=F, fill=(0, 247, 169))
im.save(os.path.join(out, "nhac_bieu-do.png"))
print(json.dumps({k: res[k] for k in ["dur", "bpm", "n_beats", "n_bars"]}))
for x in bars: print(f"{x['i']:3d} {x['t0']:7.2f}-{x['t1']:7.2f}  rms {x['rms']:.3f}  low {x['low']:.3f}  hi {x['hi']:.4f}")
