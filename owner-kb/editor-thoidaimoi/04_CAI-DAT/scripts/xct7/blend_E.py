"""XCT7 v5 (E): transition at 1:08.37 (bar 124 of 1.WAV) - 2.WAV's downbeat replaces
1.WAV's own pre-drop bar. 1.WAV's quiet last bar (C) blends under 2's first bar (Dm):
bass swap on the downbeat, track 1 then HP/LP-filtered + faded within that bar,
1-beat echo tail decays through 2's bar 2 (G) and is gone before the Gm bar."""
import os, sys, numpy as np, soundfile as sf, scipy.signal as ss
here = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(here, 'blend_D.py'), encoding='utf-8').read().split('# ---------------- track 1, extended')[0]
exec(src)   # helpers + constants (SR, W, SFX, P1, GRID1, RATIO, BEAT, DB2, load_sfx, fade, place, ...)

BUILD, SWAP0, DROP = BEAT(116), BEAT(123), BEAT(124)     # 63.98 / 67.83 / 68.37
BAR2, BAR3 = BEAT(128), BEAT(132)                         # 70.57 (G) / 72.77 (Gm)

a, _ = sf.read(r'G:\Duc Viet\MagentX\XCT7\1.WAV', dtype='float64', always_2d=True)
END1 = len(a)/SR
T1_OUT = END1 - 0.10                                      # track 1 fully faded before its cut

def hp1(t):
    if t < BUILD: return 0.0
    if t < SWAP0: return expo(t, BUILD, SWAP0, 20, 55, 2)
    if t < DROP: return expo(t, SWAP0, DROP, 55, 180, 2)        # bass swap on the downbeat
    return expo(t, DROP, T1_OUT, 320, 700, 1)
def lp1(t):
    if t < DROP: return 0.0
    return expo(t, DROP, T1_OUT, 16000, 1500, 0.8)
def g1(t):
    if t < DROP: return 10**(lin(t, BUILD, DROP, 0, -1.5, 2)/20)
    u = np.clip((t - DROP)/(T1_OUT - DROP), 0, 1)
    return 10**(-2.0/20) * np.cos(np.pi/2*u)**1.2
t1 = stft_filter(a, 0.0, hp1, lp1, g1)
n1 = len(a)

# 1-beat echo, send opens through the quiet bar, tail fades before 2's Gm bar
tt1 = np.arange(n1)/SR
send = np.clip((tt1 - (DROP + P1))/(T1_OUT - (DROP + P1)), 0, 1)[:, None]
x = a * send
bh, ah = ss.butter(2, [450, 3500], 'bandpass', fs=SR)
echo = np.zeros((n1 + int(4*SR), 2)); dl = int(round(P1*SR)); fb = 0.45
tap = ss.lfilter(bh, ah, x, axis=0) * 0.55
for k in range(1, 7):
    if k > 1: tap = ss.lfilter(bh, ah, tap, axis=0) * fb
    i0 = k*dl; echo[i0:i0+len(tap)] += tap
e_end = int((BAR3 - 0.35)*SR); e_f = int(1.0*SR)
gate = np.ones(len(echo)); gate[e_end-e_f:e_end] = 0.5 + 0.5*np.cos(np.linspace(0, np.pi, e_f)); gate[e_end:] = 0
echo *= gate[:, None] * 10**(-3.0/20)

# track 2 (tempo-matched), pickup (F) enters bass-less under the riser, full on the downbeat
b, _ = sf.read(os.path.join(W, '2_stretch.wav'), dtype='float64', always_2d=True)
T2_START = DROP - DB2
def hp2(t): return expo(t, T2_START, DROP, 400, 150, 1) if t < DROP else 0.0
def lp2(t): return 0.0
def g2(t):
    if t < DROP: return 10**(lin(t, T2_START, DROP - 0.02, -36, -9, 0.6)/20)
    return 10**(lin(t, DROP - 0.02, DROP, -9, -0.3, 1)/20)
t2 = stft_filter(b, T2_START, hp2, lp2, g2)

total = int(round(T2_START*SR)) + len(b) + int(0.05*SR)
music = np.zeros((total, 2))
place(music, t1, 0.0); place(music, echo, 0.0); place(music, t2, T2_START)

# tonal build-up + hit, all landing on the new downbeat (68.37)
sfx = np.zeros_like(music); layers = {}
r1 = load_sfx(r'03 Riser & Suspense\riser-sibilant-build-04.wav', 0.09)
pk = int(np.argmax(np.abs(r1).max(axis=1))); r1 = set_level(fade(r1[:pk + int(0.03*SR)], fout=0.03), -16.5)
layers['riser G4'] = (r1, DROP - pk/SR)
r2 = load_sfx(r'03 Riser & Suspense\riser-rolling-build-01.wav', -0.26)
pk2 = int(np.argmax(np.abs(r2).max(axis=1))); r2 = set_level(fade(r2[:pk2 + int(0.03*SR)], fout=0.03), -19.5)
layers['rumble D2'] = (r2, DROP - pk2/SR)
xs = b[int(round(DB2*SR)): int(round((DB2 + 2*P1)*SR))]
rng = np.random.default_rng(7); H = int(3.0*SR); tt = np.arange(H)/SR
ir = rng.standard_normal((H, 2))*np.exp(-6.91*tt/2.6)[:, None]
bl, al = ss.butter(2, 6000, 'low', fs=SR); ir = ss.lfilter(bl, al, ir, axis=0); ir[:int(0.004*SR)] = 0
wv = np.stack([ss.fftconvolve(xs[::-1, ch], ir[:, ch]) for ch in range(2)], axis=1)[::-1]
sw = wv[:H-1][-int(2.2*SR):]
bh3, ah3 = ss.butter(2, 160, 'high', fs=SR); sw = ss.lfilter(bh3, ah3, sw, axis=0)
sw = set_level(fade(sw, fin=0.6, fout=0.012), -19.0)
layers['reverse swell (Dm of 2)'] = (sw, DROP - len(sw)/SR)
s1 = load_sfx(r'02 Impact & Boom\impact-pure-sub-fall-04.wav', 0.8)
o1 = onset_index(s1); s1 = set_level(fade(s1[o1:o1 + int(1.4*SR)], fin=0.003, fout=0.5), -19.0)
layers['sub fall -> D1'] = (s1, DROP)
th = load_sfx(r'02 Impact & Boom\impact-mid-film-thump-06.wav', 0.0)
bh2, ah2 = ss.butter(2, 32, 'high', fs=SR); th = ss.lfilter(bh2, ah2, th, axis=0)
o2 = onset_index(th); th = set_level(fade(th[o2:o2 + int(1.8*SR)], fin=0.002, fout=0.9), -20.0)
layers['film thump'] = (th, DROP)
for name, (y, t0) in layers.items():
    place(sfx, y, t0); print(f'{name:26s} start {t0:8.3f}s len {len(y)/SR:5.2f}s')

mix = music + sfx
for nm, y in (('music_E', music), ('sfx_E', sfx), ('mix_E', mix)):
    sf.write(os.path.join(W, nm + '.wav'), y.astype(np.float32), SR, subtype='FLOAT')
    print(nm, f'{len(y)/SR:.3f}s peak {20*np.log10(np.abs(y).max()):.2f} dBFS')
t1e = np.zeros((total, 2)); place(t1e, t1, 0.0); place(t1e, echo, 0.0)
sf.write(os.path.join(W, 't1only_E.wav'), t1e.astype(np.float32), SR, subtype='FLOAT')
print(f'BUILD {BUILD:.3f} SWAP0 {SWAP0:.3f} DROP {DROP:.3f} T2_START {T2_START:.3f} T1_OUT {T1_OUT:.3f} BAR2 {BAR2:.3f} BAR3 {BAR3:.3f}')
