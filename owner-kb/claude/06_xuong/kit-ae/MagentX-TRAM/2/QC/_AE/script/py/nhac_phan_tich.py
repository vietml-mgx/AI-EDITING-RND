# Phân tích bài nhạc: BPM (tự tương quan onset), các mốc năng lượng (intro / drop), lưới phách.
# python nhac_phan_tich.py <nhạc> [out.json]
import sys, subprocess, json
import numpy as np

sys.stdout.reconfigure(encoding="utf-8")
src = sys.argv[1]
SR = 22050
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", src, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
x = np.frombuffer(raw, dtype=np.float32)
dur = len(x) / SR
N, HOP = 1024, 256
win = np.hanning(N)
nfr = (len(x) - N) // HOP
S = np.abs(np.array([np.fft.rfft(x[i * HOP:i * HOP + N] * win) for i in range(nfr)]))
freqs = np.fft.rfftfreq(N, 1 / SR)
t = np.arange(nfr) * HOP / SR
low = S[:, freqs < 120].sum(axis=1)
mid = S[:, (freqs >= 300) & (freqs < 3000)].sum(axis=1)
high = S[:, freqs >= 6000].sum(axis=1)
tot = S.sum(axis=1)
flux = np.maximum(0, np.diff(np.log1p(S), axis=0)).sum(axis=1)
flux = np.concatenate([[0], flux])
# BPM: tự tương quan onset trong 60–200 BPM
f0 = flux - flux.mean()
ac = np.correlate(f0, f0, mode="full")[len(f0) - 1:]
fps = SR / HOP
cands = []
for bpm in np.arange(60, 200.01, 0.1):
    lag = 60 / bpm * fps
    v = sum(np.interp(lag * k, np.arange(len(ac)), ac) for k in (1, 2, 4)) / 3
    cands.append((v, bpm))
cands.sort(reverse=True)
best = cands[0][1]
print(f"dài {dur:.2f} s · BPM mạnh nhất {best:.1f} (các ứng viên: {[round(c[1], 1) for c in cands[:6]]})")


def sm(v, sec):
    k = max(1, int(sec * fps)); return np.convolve(v, np.ones(k) / k, mode="same")


e_low, e_tot, e_high = sm(low, 0.5), sm(tot, 0.5), sm(high, 0.5)
ref = np.percentile(e_tot, 90)
print("năng lượng theo giây (tổng / trầm <120 Hz / cao >6 kHz, % so với mức p90):")
step = 1.0
for s in np.arange(0, min(dur, 150), step):
    i = int(s * fps)
    print(f"  {s:5.1f}s  tổng {100 * e_tot[i] / ref:5.0f}  trầm {100 * e_low[i] / np.percentile(e_low, 90):5.0f}  cao {100 * e_high[i] / np.percentile(e_high, 90):5.0f}")
# mốc drop: bước nhảy lớn nhất của năng lượng trầm (so 1,5 s sau với 1,5 s trước)
k = int(1.5 * fps)
jump = np.array([e_low[i + k] - e_low[i - k] if k <= i < nfr - k else 0 for i in range(nfr)])
order = np.argsort(jump)[::-1]
picks = []
for i in order:
    if all(abs(t[i] - p) > 4 for p in picks):
        picks.append(t[i])
    if len(picks) == 4:
        break
# tinh chỉnh mốc drop về onset trầm mạnh nhất gần đó (±0,6 s)
lowflux = np.maximum(0, np.diff(np.log1p(S[:, freqs < 150]), axis=0)).sum(axis=1); lowflux = np.concatenate([[0], lowflux])
out = []
for p in picks:
    a, b = int((p - 0.6) * fps), int((p + 0.6) * fps)
    j = a + int(np.argmax(lowflux[a:b]))
    out.append(round(float(t[j]), 3))
print("các bước nhảy trầm lớn nhất (ứng viên drop), đã dời về onset:", out)
if len(sys.argv) > 2:
    json.dump({"dur": dur, "bpm": best, "drops": out}, open(sys.argv[2], "w"))
