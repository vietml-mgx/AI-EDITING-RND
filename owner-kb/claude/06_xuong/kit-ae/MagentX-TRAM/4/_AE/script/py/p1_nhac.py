# TRAM 4 · Phase 1 · phân tích bài nhạc Suno đã chọn: phách / ô nhịp (beat_this), năng lượng từng ô nhịp, tìm chỗ drop → json + tờ biểu đồ
# chạy: venv-vision python -I -X utf8 p1_nhac.py <wav 44.1k mono> <out_dir>
import sys, os, json, wave
import numpy as np
from PIL import Image, ImageDraw, ImageFont

wav, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
from beat_this.inference import Audio2Beats   # đọc wav bằng module wave (venv không có torchcodec / soundfile)
w = wave.open(wav); sr = w.getframerate(); y = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0; w.close()
a2b = Audio2Beats(checkpoint_path="final0", device="cpu", dbn=False)
beats, downs = a2b(y, sr)
beats = [float(b) for b in beats]; downs = [float(d) for d in downs]
dur = len(y) / sr
ib = np.diff(beats); bpm = 60.0 / float(np.median(ib))
# năng lượng mỗi ô nhịp (RMS) + năng lượng trầm (lọc thô bằng trung bình trượt ~ dưới 150 Hz)
k = int(sr / 150); low = np.convolve(y, np.ones(k) / k, mode="same")
bars = []
for i in range(len(downs)):
    a = downs[i]; b = downs[i + 1] if i + 1 < len(downs) else dur
    s = y[int(a * sr):int(b * sr)]; l = low[int(a * sr):int(b * sr)]
    bars.append({"i": i, "t0": round(a, 3), "t1": round(b, 3), "rms": float(np.sqrt(np.mean(s ** 2)) if len(s) else 0), "low": float(np.sqrt(np.mean(l ** 2)) if len(l) else 0)})
r = np.array([x["rms"] for x in bars]); jump = np.r_[0, np.diff(r)]
drop_i = int(np.argmax(jump[:max(2, len(bars) // 2)]))   # cú tăng năng lượng lớn nhất ở nửa đầu = drop
res = {"dur": dur, "bpm": round(bpm, 2), "n_beats": len(beats), "n_bars": len(downs), "beats": [round(b, 3) for b in beats], "downbeats": [round(d, 3) for d in downs], "bars": bars, "drop_bar": drop_i, "drop_t": bars[drop_i]["t0"]}
json.dump(res, open(os.path.join(out, "nhac_phan_tich.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
# vẽ
Wd, Hd = 1800, 520; im = Image.new("RGB", (Wd, Hd), (12, 20, 22)); d = ImageDraw.Draw(im)
try: F = ImageFont.truetype(r"C:\Users\ceomg\AppData\Local\Microsoft\Windows\Fonts\SF-Pro-Display-Medium.otf", 18)
except Exception: F = ImageFont.load_default()
X = lambda t: 40 + (Wd - 80) * t / dur; mx = r.max() or 1
for x in bars:
    h = 360 * x["rms"] / mx; hl = 360 * x["low"] / (max(b["low"] for b in bars) or 1)
    d.rectangle([X(x["t0"]) + 1, 440 - h, X(x["t1"]) - 1, 440], fill=(0, 140, 110) if x["i"] != drop_i else (238, 37, 79))
    d.line([X(x["t0"]), 440 - hl, X(x["t1"]), 440 - hl], fill=(244, 241, 234), width=2)
for t in range(0, int(dur) + 1, 5): d.text((X(t) - 8, 455), f"{t}s", font=F, fill=(180, 200, 200))
d.text((40, 14), f"TRAM 4 - tech beat 110 A · {dur:.2f} s · đo được {bpm:.1f} BPM · {len(downs)} ô nhịp · drop (đỏ) ở ô {drop_i} = {bars[drop_i]['t0']:.2f} s · cột = độ lớn, vạch trắng = bass", font=F, fill=(0, 247, 169))
im.save(os.path.join(out, "nhac_bieu-do.png")); print(json.dumps({k: res[k] for k in ["dur", "bpm", "n_bars", "drop_bar", "drop_t"]}))
print(" ".join(f"{x['i']}:{x['t0']:.2f}/{x['rms']:.3f}" for x in bars))
