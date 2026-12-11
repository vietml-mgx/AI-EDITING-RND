# TRAM 4 · Phase 2 · ghép nhạc vào clip 54,4 s: drop (8,92 s bài gốc) rơi đúng 4,30 s (hook → MG1), bỏ ô nhịp nghỉ 41,78–43,96 s, nối ở phách mạnh có crossfade ngắn
# chạy: venv-vision python -I -X utf8 p2_nhac_ghep.py <nhac 48k stereo s16 wav> <out wav>
import sys, wave
import numpy as np
src, out = sys.argv[1], sys.argv[2]
w = wave.open(src); sr = w.getframerate(); ch = w.getnchannels(); a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).reshape(-1, ch).astype(np.float32); w.close()
CLIP = 54.4; OFF = 8.92 - 4.30          # bài gốc t = clip t + OFF
CUT0, CUT1 = 41.78, 43.96                 # ô nhịp nghỉ (đầu ô 20 → đầu ô 21)
XF = int(0.012 * sr)                      # crossfade 12 ms ở mối nối
S = lambda t: int(round(t * sr))
p1 = a[S(OFF):S(CUT0)]
rest = CLIP - (CUT0 - OFF)
p2 = a[S(CUT1):S(CUT1 + rest)]
ramp = np.linspace(0, 1, XF)[:, None]
mix = p1[-XF:] * (1 - ramp) + p2[:XF] * ramp
y = np.concatenate([p1[:-XF], mix, p2[XF:]])
n = S(CLIP); y = y[:n] if len(y) >= n else np.pad(y, ((0, n - len(y)), (0, 0)))
fo = S(0.35); y[-fo:] *= np.linspace(1, 0, fo)[:, None]   # kết: hạ 0,35 s cuối cho gọn
o = wave.open(out, "wb"); o.setnchannels(ch); o.setsampwidth(2); o.setframerate(sr); o.writeframes(np.clip(y, -32768, 32767).astype(np.int16).tobytes()); o.close()
print("ok", round(len(y) / sr, 3), "s · noi o clip", round(CUT0 - OFF, 3), "s")
