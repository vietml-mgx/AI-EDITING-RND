# Phase 4 · SFX: đặt tiếng đúng mốc bảng nhịp (bang.json Phase 2 lần 2) → stem SFX + bản mix nghe thử (nhạc + SFX, limiter -1 dBFS)
# chạy ($PY: numpy + soundfile; mp3 đổi sang wav bằng ffmpeg trước):
#   python -I -X utf8 p4_sfx.py <bang.json> <nhac.wav> <sfx_dir_wav> <out_dir>
import sys, os, json
import numpy as np, soundfile as sf

B = json.load(open(sys.argv[1], encoding='utf-8'))
music, sd, out = sys.argv[2], sys.argv[3], sys.argv[4]
os.makedirs(out, exist_ok=True)
m, sr = sf.read(music, always_2d=True)
N = len(m)
stem = np.zeros((N, 2))

def load(name):
    x, r = sf.read(os.path.join(sd, os.path.splitext(name)[0] + '.wav'), always_2d=True)
    assert r == sr, (name, r)
    if x.shape[1] == 1: x = np.repeat(x, 2, 1)
    return x[:, :2]

def place(t, name, peak_db, dur=None, fade_in=0.0, fade_out=0.08, end_at=None):
    x = load(name).copy()
    if dur is not None: x = x[:int(dur * sr)]
    if fade_in > 0:
        k = int(fade_in * sr); x[:k] *= np.linspace(0, 1, k)[:, None]
    if fade_out > 0:
        k = min(len(x), int(fade_out * sr)); x[-k:] *= np.linspace(1, 0, k)[:, None]
    pk = np.abs(x).max() + 1e-9
    x *= 10 ** (peak_db / 20) / pk
    if end_at is not None: t = end_at - len(x) / sr
    i = int(round(t * sr))
    if i < 0: x = x[-i:]; i = 0
    j = min(N, i + len(x)); stem[i:j] += x[:j - i]
    return t

ev = {e['noi_dung'][:12]: e['t'] for e in B['chat']}
C = [e['t'] for e in B['chat']]  # 15 mốc theo thứ tự bảng
LOGS = []
def P(*a): LOGS.append(a); return place(*a[:3], **(a[3] if len(a) > 3 else {}))

# --- chat ---
for k in (1, 2, 3):                                   # MagentX gửi 3 tin
    P(C[k] - 0.015, 'ui-classic-chat-plop-01.mp3', -11)
P(C[4] - 0.35, 'whoosh-firm-glide-slow-01.wav', -18)  # máy lùi toàn cảnh
P(C[5], 'ui-keys-typing-01.wav', -30, {'dur': C[6] - C[5] - 0.12, 'fade_in': 0.08, 'fade_out': 0.15})
P(C[6] - 0.01, 'ui-chat-ping-01.mp3', -12)            # "cũng tạm thôi..."
P(C[7], 'ui-keys-typing-01.wav', -30, {'dur': C[8] - C[7] - 0.12, 'fade_in': 0.08, 'fade_out': 0.15})
for k in (8, 9, 10):                                  # 3 ô video "tải xong"
    P(C[k] - 0.01, 'ui-card-tick-01.mp3', -15, {'dur': 0.6})
P(C[11], 'ui-keys-typing-01.wav', -31, {'dur': C[12] - C[11] - 0.08, 'fade_in': 0.05, 'fade_out': 0.1})
P(C[12] - 0.01, 'ui-chat-mention-ping-01.mp3', -9)    # câu chốt
P(C[12], 'impact-light-film-thump-01.wav', -17, {'dur': 1.6, 'fade_out': 0.9})
P(0, 'whoosh-lens-rush-01.mp3', -12, {'end_at': B['drop'] + 0.06, 'fade_out': 0.04})  # dive: whoosh dồn vào đúng drop
P(B['drop'] - 0.005, 'impact-heavy-film-thump-01.wav', -9, {'dur': 2.4, 'fade_out': 1.4})  # drop: sub nặng dưới nhạc
# --- end card ---
P(B['ket'] - 0.2, 'whoosh-firm-glide-brief-01.wav', -17)
P(B['ket'] - 0.005, 'impact-mid-film-thump-01.wav', -15, {'dur': 1.8, 'fade_out': 1.0})
F0 = round(B['ket'] * 30)
for i in range(7):                                    # gõ "MASTERY" (frame 28 + 2i của end card)
    P((F0 + 28 + 2 * i) / 30, ['ui-machine-keys-tick-01.wav', 'ui-machine-keys-tick-02.wav', 'ui-machine-keys-tick-03.wav'][i % 3], -19)
P(B['cta'] - 0.01, 'ui-check-chime-01.mp3', -11)      # bấm gửi đúng cú dừng nhạc

sf.write(os.path.join(out, 'P4_sfx-stem.wav'), stem.astype(np.float32), sr, subtype='PCM_24')
mix = m + stem
# limiter mềm: nén đỉnh vượt -1 dBFS (look-ahead đơn giản theo đường bao)
lim = 10 ** (-1 / 20)
env = np.abs(mix).max(1)
k = int(0.005 * sr)
from numpy.lib.stride_tricks import sliding_window_view
pad = np.pad(env, (k, k), mode='edge')
envm = sliding_window_view(pad, 2 * k + 1).max(1)[:len(env)]
g = np.minimum(1.0, lim / (envm + 1e-9))
# làm mượt gain (nhả 60 ms)
a = np.exp(-1 / (0.06 * sr)); gs = g.copy()
for i in range(1, len(gs)): gs[i] = min(g[i], a * gs[i - 1] + (1 - a) * g[i])
mix = mix * gs[:, None]
sf.write(os.path.join(out, 'P4_mix.wav'), mix.astype(np.float32), sr, subtype='PCM_24')
print(f"stem peak {20*np.log10(np.abs(stem).max()+1e-9):.1f} dBFS · mix peak {20*np.log10(np.abs(mix).max()+1e-9):.1f} dBFS · giảm gain tối đa {20*np.log10(gs.min()):.1f} dB")
for a in LOGS: print(f"{a[0]:7.3f}s  {a[1]}  {a[2]} dB")
