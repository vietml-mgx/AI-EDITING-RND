"""XCT7 G - natural transition at the video's whiteout (1:07:26), final hit on the logo landing (1:29:08).
Editor already has a riser + boom on the whiteout -> no riser / hit SFX from us.
- 1.WAV slows (ritardando, warp_t1_G.py) into 2's tempo and meets 2's downbeat IN PHASE on its beat 122.
- 1.WAV: gentle fade from the walk-up bar line (= door light starts) + light ping-pong echo on 2's beat
  + soft reverb wash; bass swap on the last beat; tails gone before 2's bass break.
- 2.WAV: quiet high-passed pickup, full on the downbeat. Optional soft reverse swell (SFX stem).
args: DROP TAG END_T"""
import os, sys, numpy as np, soundfile as sf, scipy.signal as ss
here = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(here, 'blend_D.py'), encoding='utf-8').read().split('# ---------------- track 1, extended')[0])

DROP = float(sys.argv[1]); TAG = sys.argv[2]; END_T = float(sys.argv[3])
T2_START, rA = (float(v) for v in open(os.path.join(W, f'2_{TAG}_meta.txt')).read().split())
PB = 0.57840/rA
TBk = {int(k): float(v) for k, v in (l.split() for l in open(os.path.join(W, f't1w_{TAG}_beats.txt')).read().splitlines())}
B118, B119, B120, B121 = TBk[118], TBk[119], TBk[120], TBk[121]
BAR2_2 = DROP + 8*PB                                  # 2's bass break (Gm) - tails gone before it
print(f'DROP {DROP:.4f}  beats 118-121: {B118:.3f} {B119:.3f} {B120:.3f} {B121:.3f}  2: {60/PB:.2f} BPM from {T2_START:.3f}  bass break {BAR2_2:.3f}')

t1, _ = sf.read(os.path.join(W, f't1w_{TAG}.wav'), dtype='float64', always_2d=True)
n1 = len(t1); tt1 = np.arange(n1)/SR
def hp1(t):
    if t < B118: return 0.0
    if t < B121: return expo(t, B118, B121, 20, 60, 2)
    if t < DROP: return expo(t, B121, DROP, 60, 220, 1.5)          # bass swap on the last beat
    return expo(t, DROP, DROP + 1.0, 220, 700, 1)
def lp1(t):
    if t < B121: return 0.0
    if t < DROP: return expo(t, B121, DROP, 18000, 9000, 1)
    return expo(t, DROP, DROP + 1.0, 9000, 2200, 0.8)
t1f = stft_filter(t1, 0.0, hp1, lp1, lambda t: 1.0)

# gentle fade of the dry signal (dB keypoints, linear in dB = exponential fade)
kp_t = [0.0, B119, B120, DROP - 0.5*PB, DROP, DROP + 0.40, DROP + 0.80, DROP + 1.30, DROP + 1.80]
kp_d = [0.0, 0.0, -1.5, -6.0, -10.0, -15.0, -21.0, -32.0, -70.0]
gdb = np.interp(tt1, kp_t, kp_d); g1 = 10**(gdb/20); g1[tt1 > DROP + 1.80] = 0.0
dry = t1f*g1[:, None]

def smooth(t, t0, t1_, p=1.0):
    u = np.clip((t - t0)/(t1_ - t0), 0, 1)**p; return 0.5 - 0.5*np.cos(np.pi*u)
# light ping-pong echo, one beat of 2 (= 1's last beat after the ritardando)
send_e = smooth(tt1, B120, DROP, 1.0) * (1 - smooth(tt1, DROP, DROP + 0.40))
xe = ss.sosfilt(ss.butter(2, [300, 5000], 'bandpass', fs=SR, output='sos'), (t1f*send_e[:, None]).mean(1))
NT = 8; fb = 0.60; dl = PB
echo = np.zeros((n1 + int((NT + 1)*dl*SR) + SR, 2)); tap = xe*0.42
for k in range(1, NT + 1):
    if k > 1: tap = ss.sosfilt(ss.butter(1, 5000*0.88**k, 'low', fs=SR, output='sos'), tap)*fb
    i0 = int(round(k*dl*SR)); pan = (0.88, 0.48) if k % 2 else (0.48, 0.88)
    echo[i0:i0+len(tap), 0] += tap*pan[0]; echo[i0:i0+len(tap), 1] += tap*pan[1]
# soft reverb wash ("vang") rising through the walk-up bar
send_r = smooth(tt1, B119, DROP, 1.3) * (1 - smooth(tt1, DROP, DROP + 0.30))
xr = ss.sosfilt(ss.butter(2, [180, 6000], 'bandpass', fs=SR, output='sos'), t1f*send_r[:, None], axis=0)
rng = np.random.default_rng(23); H = int(5.0*SR); th = np.arange(H)/SR
ir = rng.standard_normal((H, 2))*np.exp(-6.91*th/4.5)[:, None]; ir[:int(0.018*SR)] = 0
ir = ss.sosfilt(ss.butter(1, 5500, 'low', fs=SR, output='sos'), ir, axis=0); ir /= np.sqrt(np.sum(ir**2, axis=0))
i_s = int((B119 - 0.1)*SR); i_e = int((DROP + 0.4)*SR); seg = xr[i_s:i_e]
wv = np.stack([ss.fftconvolve(seg[:, c], ir[:, c]) for c in range(2)], axis=1)
wash = np.zeros_like(echo); wash[i_s:i_s+len(wv)] += wv[:len(wash)-i_s]
wash = set_level(wash, -18.0)
tail_end = BAR2_2 - 0.25; f_len = 1.8
tt_t = np.arange(len(echo))/SR
gate = np.where(tt_t < tail_end - f_len, 1.0, np.where(tt_t < tail_end, 0.5 + 0.5*np.cos(np.pi*(tt_t - (tail_end - f_len))/f_len), 0.0))
tails = (echo + wash)*gate[:, None]

# track 2
b, _ = sf.read(os.path.join(W, f'2_{TAG}.wav'), dtype='float64', always_2d=True)
def hp2(t): return expo(t, T2_START, DROP, 400, 120, 1) if t < DROP else 0.0
def g2(t):
    if t < DROP - 0.02: return 10**(lin(t, T2_START, DROP - 0.02, -30, -8, 0.6)/20)
    return 10**(lin(t, DROP - 0.02, DROP, -8, -0.3, 1)/20)
t2 = stft_filter(b, T2_START, hp2, lambda t: 0.0, g2)

total = int(round(END_T*SR))
music = np.zeros((total, 2))
place(music, dry, 0.0); place(music, tails, 0.0); place(music, t2, T2_START)

# optional soft SFX: reverse swell made from 2's first downbeat chord, sucking into the drop
sfx = np.zeros_like(music)
DB2 = DROP - T2_START
xs = b[int(round(DB2*SR)): int(round((DB2 + 2*PB)*SR))]
rng = np.random.default_rng(7); H2 = int(3.0*SR); tt = np.arange(H2)/SR
irs = rng.standard_normal((H2, 2))*np.exp(-6.91*tt/2.6)[:, None]
irs = ss.sosfilt(ss.butter(2, 6000, 'low', fs=SR, output='sos'), irs, axis=0); irs[:int(0.004*SR)] = 0
wv2 = np.stack([ss.fftconvolve(xs[::-1, ch], irs[:, ch]) for ch in range(2)], axis=1)[::-1]
sw = wv2[:H2-1][-int(2.2*SR):]
sw = ss.sosfilt(ss.butter(2, 160, 'high', fs=SR, output='sos'), sw, axis=0)
sw = set_level(fade(sw, fin=0.8, fout=0.015), -22.0)
place(sfx, sw, DROP - len(sw)/SR)
mix = music + sfx
for nm, y in ((f'music_{TAG}', music), (f'sfx_{TAG}', sfx), (f'mix_{TAG}', mix)):
    sf.write(os.path.join(W, nm + '.wav'), y.astype(np.float32), SR, subtype='FLOAT')
    print(nm, f'{len(y)/SR:.3f}s peak {20*np.log10(np.abs(y).max()):.2f} dBFS')
t1e = np.zeros((total, 2)); place(t1e, dry, 0.0); place(t1e, tails, 0.0)
sf.write(os.path.join(W, f't1only_{TAG}.wav'), t1e.astype(np.float32), SR, subtype='FLOAT')
print(f'echo every {dl:.4f}s first repeat of beat 121 at {B121 + dl:.4f} (drop {DROP:.4f}); tails end {tail_end:.3f}')
