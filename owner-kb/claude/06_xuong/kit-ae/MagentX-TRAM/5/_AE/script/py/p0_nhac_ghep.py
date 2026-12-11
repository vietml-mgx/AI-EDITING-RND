# TRAM 5 · Phase 0 · ghép nhạc "TRAM 5 - hiphop 92 B" (93,75 BPM) vào bản cắt thô 56,31 s — nối đúng phách, không kéo giãn
#  đoạn 1  bài 12,91 → 55,90   = clip 0 → 42,99   (build → DROP bài 20,88 rơi đúng clip 7,97 = vào thẻ Trâm)
#  đoạn 2  bài 87,04 → 96,12   = clip 42,99 → 52,07 (break tắt bass dưới "Khác hẳn nhau đúng không?" → 808 dội lại ở bài 88,32 = clip 44,27 cắt MG5 "…14 tầng"
#                                                    → trống đầy lại ở bài 93,52 = clip 49,47 "combo level 1, 2 và 3")
#  đoạn 3  bài 83,14 → 85,74   = clip 52,07 → 54,67 (CTA: ô nhịp thưa trống của bài + hạ thêm)
#  đoạn 4  bài 145,40 → …      = clip 54,67 → 56,31 (cú ngân kết bài, fade 0,6 s cuối)
# chạy: venv-vision python -I -X utf8 p0_nhac_ghep.py <nhac 48k stereo s16 wav> <out wav> [ha_cta_db]
import sys, wave
import numpy as np
src, out = sys.argv[1], sys.argv[2]; HA = float(sys.argv[3]) if len(sys.argv) > 3 else -3.0
w = wave.open(src); sr = w.getframerate(); ch = w.getnchannels(); a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).reshape(-1, ch).astype(np.float32); w.close()
CLIP = 56.31
SEG = [(12.91, 55.90), (87.04, 96.12), (83.14, 85.74), (145.40, 149.80)]
XF = int(0.012 * sr); S = lambda t: int(round(t * sr))
y = a[S(SEG[0][0]):S(SEG[0][1])]; moc = [0.0]
for s0, s1 in SEG[1:]:
    moc.append(len(y) / sr)
    p = a[S(s0):S(s1)]; r = np.linspace(0, 1, XF)[:, None]
    y = np.concatenate([y[:-XF], y[-XF:] * (1 - r) + p[:XF] * r, p[XF:]])
n = S(CLIP); y = y[:n] if len(y) >= n else np.pad(y, ((0, n - len(y)), (0, 0)))
fi = S(0.03); y[:fi] *= np.linspace(0, 1, fi)[:, None]
# hạ ở CTA: dốc 0,3 s từ 50,95 s (ngay trước "Comment combo" 51,08)
g = np.ones(n, np.float32); t = np.arange(n) / sr; k = 10 ** (HA / 20)
g[t >= 51.25] = k; m = (t >= 50.95) & (t < 51.25); g[m] = 1 + (k - 1) * (t[m] - 50.95) / 0.30
y *= g[:, None]
fo = S(0.6); y[-fo:] *= (0.5 + 0.5 * np.cos(np.linspace(0, np.pi, fo)))[:, None]
o = wave.open(out, "wb"); o.setnchannels(ch); o.setsampwidth(2); o.setframerate(sr); o.writeframes(np.clip(y, -32768, 32767).astype(np.int16).tobytes()); o.close()
print("ok", round(len(y) / sr, 3), "s · moc noi o clip:", ", ".join(f"{m:.2f}" for m in moc))
print("drop bai 20.88 -> clip", round(20.88 - SEG[0][0], 3), "· 808 vao lai bai 88.32 -> clip", round(moc[1] + 88.32 - SEG[1][0], 3), "· trong day bai 93.52 -> clip", round(moc[1] + 93.52 - SEG[1][0], 3))
