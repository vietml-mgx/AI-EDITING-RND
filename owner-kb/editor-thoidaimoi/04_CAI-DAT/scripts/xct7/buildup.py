"""XCT7 blend v2: tonal build-up into the key change (C -> G).
Timeline = version A (2.WAV stretched to 109.3 BPM, downbeat of 2 at DROP)."""
import os, subprocess, numpy as np, soundfile as sf, librosa, scipy.signal as ss

SR = 44100
W = os.path.join(os.environ['TEMP'], 'viet-xct7-work')
SFX = r'G:\Duc Viet\SFX'
P1, GRID1 = 0.54897, 0.3023
RATIO = 1.05361
DROP = GRID1 + 128*P1                    # 70.5705 bar line = downbeat of 2
BAR31 = GRID1 + 120*P1                   # 66.18 start of the 2-bar build
END1 = None
DB2 = 0.745/RATIO                        # downbeat inside stretched 2.WAV

def load_sfx(rel, semitones=0.0):
    src = os.path.join(SFX, rel)
    tmp = os.path.join(W, 'sfx_' + os.path.basename(rel).rsplit('.', 1)[0] + f'_{semitones:+.2f}.wav')
    af = 'aresample=44100:resampler=soxr'
    if abs(semitones) > 1e-3:
        af = f'rubberband=pitch={2**(semitones/12):.6f}:pitchq=quality:transients=crisp:channels=together,' + af
    subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', src, '-af', af, '-ac', '2', '-c:a', 'pcm_f32le', tmp], check=True)
    y, sr = sf.read(tmp, dtype='float64', always_2d=True)
    assert sr == SR
    return y

def fade(y, fin=0.0, fout=0.0):
    y = y.copy()
    if fin > 0:
        n = min(int(fin*SR), len(y)); y[:n] *= (0.5 - 0.5*np.cos(np.linspace(0, np.pi, n)))[:, None]
    if fout > 0:
        n = min(int(fout*SR), len(y)); y[-n:] *= (0.5 + 0.5*np.cos(np.linspace(0, np.pi, n)))[:, None]
    return y

def place(buf, y, t):
    i = int(round(t*SR)); j = i + len(y)
    a, b = max(i, 0), min(j, len(buf))
    buf[a:b] += y[a-i:b-i]

def biquad_hp(f, q=0.707):
    w0 = 2*np.pi*f/SR; al = np.sin(w0)/(2*q); c = np.cos(w0)
    b = np.array([(1+c)/2, -(1+c), (1+c)/2]); a = np.array([1+al, -2*c, 1-al]); return b/a[0], a/a[0]

def kweight(y):
    G, Q, fc = 4.0, 1/np.sqrt(2), 1500.0
    A = 10**(G/40); w0 = 2*np.pi*fc/SR; al = np.sin(w0)/(2*Q); c = np.cos(w0)
    b = np.array([A*((A+1)+(A-1)*c+2*np.sqrt(A)*al), -2*A*((A-1)+(A+1)*c), A*((A+1)+(A-1)*c-2*np.sqrt(A)*al)])
    a = np.array([(A+1)-(A-1)*c+2*np.sqrt(A)*al, 2*((A-1)-(A+1)*c), (A+1)-(A-1)*c-2*np.sqrt(A)*al])
    y = ss.lfilter(b/a[0], a/a[0], y, axis=0)
    b2, a2 = biquad_hp(38.0, 0.5)
    return ss.lfilter(b2, a2, y, axis=0)

def max_momentary(y):
    k = kweight(y); n = int(0.4*SR); h = int(0.1*SR)
    ms = np.array([np.mean(k[i:i+n]**2, axis=0).sum() for i in range(0, max(len(k)-n, 1), h)])
    return -0.691 + 10*np.log10(ms.max() + 1e-12)

def set_level(y, target):
    return y * 10**((target - max_momentary(y))/20)

def onset_index(y, frac=0.1):
    e = np.abs(y).max(axis=1)
    return int(np.argmax(e > frac*e.max()))

# ---------------- music bed ----------------
a, _ = sf.read(r'G:\Duc Viet\MagentX\XCT7\1.WAV', dtype='float64', always_2d=True)
b, _ = sf.read(os.path.join(W, '2_stretch.wav'), dtype='float64', always_2d=True)
END1 = len(a)/SR

# HP sweep + dip on the last 2 bars of 1 (STFT mask, perfect reconstruction outside the sweep)
nper, hop = 4096, 1024
f, t, Z = ss.stft(a.T, fs=SR, nperseg=nper, noverlap=nper-hop, boundary='even', padded=True)
u = np.clip((t - BAR31)/(END1 - BAR31), 0, 1)
fc = np.where(t < BAR31, 0.0, 25.0*(700/25.0)**(u**2.5))
ff = np.maximum(f, 1.0)[:, None]
mask = np.where(fc[None, :] > 0, 1/np.sqrt(1 + (fc[None, :]/ff)**6), 1.0)
mask = mask * 10**((-2.0*u**3)/20)[None, :]
_, a2 = ss.istft(Z*mask[None, :, :], fs=SR, nperseg=nper, noverlap=nper-hop, boundary=True)
a2 = a2.T[:len(a)]
a2 = fade(a2, fout=0.30)

total = int(round(DROP*SR)) + len(b) - int(round(DB2*SR)) + int(0.02*SR)
music = np.zeros((total, 2))
music[:len(a2)] += a2
pre = 0.010
b_cut = b[int(round((DB2 - pre)*SR)):] * 10**(-0.3/20)
b_cut = fade(b_cut, fin=pre)
place(music, b_cut, DROP - pre)

# ---------------- SFX ----------------
sfx = np.zeros_like(music)
layers = {}

# 1. tonal riser on G4 (2 bars), peak at DROP
r1 = load_sfx(r'03 Riser & Suspense\riser-sibilant-build-04.wav', 0.09)
pk = int(np.argmax(np.abs(r1).max(axis=1)))
r1 = fade(r1[:pk + int(0.03*SR)], fout=0.03)
r1 = set_level(r1, -15.5)
layers['riser G4'] = (r1, DROP - pk/SR)

# 2. rolling rumble riser on D2 (last bar), peak at DROP
r2 = load_sfx(r'03 Riser & Suspense\riser-rolling-build-01.wav', -0.26)
pk2 = int(np.argmax(np.abs(r2).max(axis=1)))
r2 = fade(r2[:pk2 + int(0.03*SR)], fout=0.03)
r2 = set_level(r2, -18.0)
layers['rumble D2'] = (r2, DROP - pk2/SR)

# 3. reverse-reverb swell made from the first 2 beats of 2.WAV (new key, Dm)
x = b[int(round(DB2*SR)): int(round((DB2 + 2*P1)*SR))]
rng = np.random.default_rng(7)
H = int(3.0*SR); tt = np.arange(H)/SR
ir = rng.standard_normal((H, 2)) * np.exp(-6.91*tt/2.6)[:, None]
bl, al = ss.butter(2, 6000, 'low', fs=SR); ir = ss.lfilter(bl, al, ir, axis=0)
ir[:int(0.004*SR)] = 0
w = np.stack([ss.fftconvolve(x[::-1, ch], ir[:, ch]) for ch in range(2)], axis=1)[::-1]
swell = w[:H-1]                                  # everything before the downbeat
swell = swell[-int(2.2*SR):]                     # last bar
bh, ah = ss.butter(2, 160, 'high', fs=SR); swell = ss.lfilter(bh, ah, swell, axis=0)
swell = fade(swell, fin=0.6, fout=0.012)
swell = set_level(swell, -18.0)
layers['reverse swell (Dm of 2)'] = (swell, DROP - len(swell)/SR)

# 4. hit: tuned sub fall (lands on D1) + film thump
s1 = load_sfx(r'02 Impact & Boom\impact-pure-sub-fall-04.wav', 0.8)
o1 = onset_index(s1)
s1 = fade(s1[o1: o1 + int(1.4*SR)], fin=0.003, fout=0.5)
s1 = set_level(s1, -18.0)
layers['sub fall -> D1'] = (s1, DROP)
th = load_sfx(r'02 Impact & Boom\impact-mid-film-thump-06.wav', 0.0)
bh2, ah2 = ss.butter(2, 32, 'high', fs=SR); th = ss.lfilter(bh2, ah2, th, axis=0)
o2 = onset_index(th)
th = fade(th[o2: o2 + int(1.8*SR)], fin=0.002, fout=0.9)
th = set_level(th, -19.0)
layers['film thump'] = (th, DROP)

for name, (y, t0) in layers.items():
    place(sfx, y, t0)
    print(f'{name:26s} start {t0:8.3f}s  len {len(y)/SR:5.2f}s  max momentary {max_momentary(y):6.1f} LUFS')

mix = music + sfx
for nm, y in (('music_C', music), ('sfx_C', sfx), ('mix_C', mix)):
    sf.write(os.path.join(W, nm + '.wav'), y.astype(np.float32), SR, subtype='FLOAT')
    print(nm, f'{len(y)/SR:.3f}s peak {20*np.log10(np.abs(y).max()):.2f} dBFS')
seg = lambda y, t0, t1: y[int(t0*SR):int(t1*SR)]
print('music momentary max 62-66 (before build):', round(max_momentary(seg(music, 62, 66)), 1))
print('music momentary max 66.2-70.1 (build):', round(max_momentary(seg(music, 66.2, 70.1)), 1))
print('music momentary max 70.6-75 (after drop):', round(max_momentary(seg(music, 70.6, 75)), 1))
print('mix momentary max 68-72:', round(max_momentary(seg(mix, 68, 72)), 1))
print(f'DROP {DROP:.4f}s, build starts {BAR31:.4f}s, 1 ends {END1:.4f}s')
