"""XCT7 F: same technique as E, transition (drop = 2's downbeat + hit) at an exact video time.
The drop is off 1.WAV's beat grid -> 1.WAV's dry tail is kept very short after the drop and the
tail is carried by an echo re-timed onto 2's beat grid + a non-rhythmic reverb wash."""
import os, sys, numpy as np, soundfile as sf, scipy.signal as ss
here = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(here, 'blend_D.py'), encoding='utf-8').read().split('# ---------------- track 1, extended')[0])

DROP = float(sys.argv[1]); TAG = sys.argv[2]; END_T = 90.0
T2_START, rA = (float(v) for v in open(os.path.join(W, '2_F_meta.txt')).read().split())
PB = 0.57840/rA                                   # beat of track 2 on the timeline
DB2 = DROP - T2_START                             # downbeat position inside 2_F.wav
k_last = int(np.floor((DROP - GRID1)/P1)); TB = BEAT(k_last)       # last 1.WAV beat before the drop
BUILD = BEAT(k_last - 6) if (DROP - BEAT(k_last - 6)) < 4.2 else DROP - 3.5
SWAP0 = DROP - P1
T1_OUT = DROP + 0.45                              # dry track 1 gone ~0.45 s after the drop
BAR2_2 = DROP + 8*PB                              # 2's bar 2 (bass break / Gm) - tails must be gone
print(f'DROP {DROP:.4f}s = 1.WAV beat {(DROP-GRID1)/P1:.2f} (last beat {TB:.4f}, +{(DROP-TB)*1000:.0f} ms); track 2 {60/PB:.2f} BPM, starts {T2_START:.4f}')

a, _ = sf.read(r'G:\Duc Viet\MagentX\XCT7\1.WAV', dtype='float64', always_2d=True)
n1 = len(a); tt1 = np.arange(n1)/SR
def hp1(t):
    if t < BUILD: return 0.0
    if t < SWAP0: return expo(t, BUILD, SWAP0, 20, 55, 2)
    if t < DROP: return expo(t, SWAP0, DROP, 55, 180, 2)
    return expo(t, DROP, T1_OUT, 320, 900, 1)
def lp1(t): return 0.0 if t < DROP else expo(t, DROP, T1_OUT, 14000, 1800, 0.8)
def g1(t):
    return 10**(lin(t, BUILD, DROP, 0, -1.5, 2)/20)
t1 = stft_filter(a, 0.0, hp1, lp1, g1)
# dry track 1 ducks out in the 70 ms before the drop (its 16th-note hit 19 ms before the drop
# would flam against the drop); the tail is carried by the re-timed echo + reverb wash
D0, D1 = DROP - 0.080, DROP - 0.010
duck = np.clip((D1 - tt1)/(D1 - D0), 0, 1); duck = 0.5 - 0.5*np.cos(np.pi*duck)
t1 *= duck[:, None]

# echo: input = last beat of track 1 before the drop; first repeat lands on 2's beat 1, then every 2-beat
send = np.clip((tt1 - (DROP - 1.2*P1))/(0.8*P1), 0, 1)*duck
x = a*send[:, None]
bh, ah = ss.butter(2, [450, 3500], 'bandpass', fs=SR)
d0 = (DROP + PB) - TB
echo = np.zeros((n1 + int(6*SR), 2)); tap = ss.lfilter(bh, ah, x, axis=0)*0.55
for k in range(0, 6):
    if k > 0: tap = ss.lfilter(bh, ah, tap, axis=0)*0.62
    i0 = int(round((d0 + k*PB)*SR)); echo[i0:i0+len(tap)] += tap[:len(echo)-i0]
# reverb wash (non-rhythmic) of the last 1.5 beats of track 1
sendw = np.clip((tt1 - (DROP - 1.5*P1))/(1.0*P1), 0, 1)*duck
xw = ss.lfilter(*ss.butter(2, [200, 5000], 'bandpass', fs=SR), a*sendw[:, None], axis=0)
rng = np.random.default_rng(11); H = int(5.0*SR); th_ = np.arange(H)/SR
ir = rng.standard_normal((H, 2))*np.exp(-6.91*th_/5.5)[:, None]; ir[:int(0.01*SR)] = 0
ir = ss.lfilter(*ss.butter(1, 4500, 'low', fs=SR), ir, axis=0)
i_s = int((DROP - 1.6*P1)*SR); seg = xw[i_s:int((DROP + 0.05)*SR)]
wash = np.stack([ss.fftconvolve(seg[:, c], ir[:, c]) for c in range(2)], axis=1)
washf = np.zeros_like(echo); washf[i_s:i_s+len(wash)] += wash[:len(washf)-i_s]
tail = np.zeros_like(echo)
tail += echo*10**(-3.0/20)
washf = washf/(np.abs(washf).max() + 1e-12)
tail_end = int((BAR2_2 - 0.35)*SR); f_len = int(1.6*SR)
gate = np.ones(len(tail)); gate[tail_end-f_len:tail_end] = 0.5 + 0.5*np.cos(np.linspace(0, np.pi, f_len)); gate[tail_end:] = 0

# track 2
b, _ = sf.read(os.path.join(W, '2_F.wav'), dtype='float64', always_2d=True)
def hp2(t): return expo(t, T2_START, DROP, 400, 150, 1) if t < DROP else 0.0
def lp2(t): return 0.0
def g2(t):
    if t < DROP: return 10**(lin(t, T2_START, DROP - 0.02, -36, -9, 0.6)/20)
    return 10**(lin(t, DROP - 0.02, DROP, -9, -0.3, 1)/20)
t2 = stft_filter(b, T2_START, hp2, lp2, g2)

total = int(round(END_T*SR))
music = np.zeros((total, 2))
place(music, t1, 0.0); place(music, t2, T2_START)
tail_g = tail*gate[:, None]
wash_lvl = set_level(washf[int(DROP*SR):int((DROP+3)*SR)], -17.5)   # level from the part after the drop
gw = (np.abs(wash_lvl).max() + 1e-12)/(np.abs(washf[int(DROP*SR):int((DROP+3)*SR)]).max() + 1e-12)
place(music, tail_g + washf*gw*gate[:, None], 0.0)

# SFX build-up + hit (same set as E)
sfx = np.zeros_like(music); layers = {}
r1 = load_sfx(r'03 Riser & Suspense\riser-sibilant-build-04.wav', 0.09)
pk = int(np.argmax(np.abs(r1).max(axis=1))); r1 = set_level(fade(r1[:pk + int(0.03*SR)], fout=0.03), -16.5)
layers['riser G4'] = (r1, DROP - pk/SR)
r2 = load_sfx(r'03 Riser & Suspense\riser-rolling-build-01.wav', -0.26)
pk2 = int(np.argmax(np.abs(r2).max(axis=1))); r2 = set_level(fade(r2[:pk2 + int(0.03*SR)], fout=0.03), -19.5)
layers['rumble D2'] = (r2, DROP - pk2/SR)
xs = b[int(round(DB2*SR)): int(round((DB2 + 2*PB)*SR))]
rng = np.random.default_rng(7); H = int(3.0*SR); tt = np.arange(H)/SR
irs = rng.standard_normal((H, 2))*np.exp(-6.91*tt/2.6)[:, None]
bl, al = ss.butter(2, 6000, 'low', fs=SR); irs = ss.lfilter(bl, al, irs, axis=0); irs[:int(0.004*SR)] = 0
wv = np.stack([ss.fftconvolve(xs[::-1, ch], irs[:, ch]) for ch in range(2)], axis=1)[::-1]
sw = wv[:H-1][-int(2.2*SR):]
sw = ss.lfilter(*ss.butter(2, 160, 'high', fs=SR), sw, axis=0)
sw = set_level(fade(sw, fin=0.6, fout=0.012), -19.0)
layers['reverse swell (Dm of 2)'] = (sw, DROP - len(sw)/SR)
s1 = load_sfx(r'02 Impact & Boom\impact-pure-sub-fall-04.wav', 0.8)
o1 = onset_index(s1); s1 = set_level(fade(s1[o1:o1 + int(1.4*SR)], fin=0.003, fout=0.5), -19.0)
layers['sub fall -> D1'] = (s1, DROP)
th = load_sfx(r'02 Impact & Boom\impact-mid-film-thump-06.wav', 0.0)
th = ss.lfilter(*ss.butter(2, 32, 'high', fs=SR), th, axis=0)
o2 = onset_index(th); th = set_level(fade(th[o2:o2 + int(1.8*SR)], fin=0.002, fout=0.9), -20.0)
layers['film thump'] = (th, DROP)
for name, (y, t0) in layers.items():
    place(sfx, y, t0); print(f'{name:26s} start {t0:8.3f}s len {len(y)/SR:5.2f}s')
mix = music + sfx
for nm, y in ((f'music_{TAG}', music), (f'sfx_{TAG}', sfx), (f'mix_{TAG}', mix)):
    sf.write(os.path.join(W, nm + '.wav'), y.astype(np.float32), SR, subtype='FLOAT')
    print(nm, f'{len(y)/SR:.3f}s peak {20*np.log10(np.abs(y).max()):.2f} dBFS')
t1e = np.zeros((total, 2)); place(t1e, t1, 0.0); place(t1e, tail_g + washf*gw*gate[:, None], 0.0)
sf.write(os.path.join(W, f't1only_{TAG}.wav'), t1e.astype(np.float32), SR, subtype='FLOAT')
print(f'BUILD {BUILD:.3f} SWAP0 {SWAP0:.3f} DROP {DROP:.4f} T1_OUT {T1_OUT:.3f} echo 1st repeat {TB + d0:.3f} tails end {BAR2_2 - 0.35:.3f}')
