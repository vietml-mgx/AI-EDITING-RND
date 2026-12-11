"""XCT7 v4 (D): overlap/blend transition (song-transition-ai strategy 1) + tonal build-up.
- 1.WAV is extended past its hard cut (seamless splice into the same bar 24 bars earlier)
  so it never stops: it keeps playing under 2.WAV for 2 bars and fades/filters/echoes out.
- Beatmatched (2.WAV stretched to 109.3 BPM), bar-aligned, Camelot 8B -> 9B (adjacent);
  2.WAV's first 2 bars (Dm, G) are diatonic to C, so the overlap does not clash.
- EQ blend: track 1 bass drained during the build, bass swap on the drop downbeat,
  track 1 then low-passed + faded over 2 bars, 1-beat echo tail ends before 2's Gm bar.
"""
import os, subprocess, numpy as np, soundfile as sf, scipy.signal as ss

SR = 44100
W = r'C:\Users\ceomg\viet-work\xct7'            # %TEMP% gets wiped (memory scratchpad-bi-xoa)
os.makedirs(W, exist_ok=True)
SFX = r'G:\Duc Viet\SFX'
P1, GRID1, RATIO = 0.54897, 0.3023, 1.05361
BEAT = lambda k: GRID1 + k*P1
BUILD, SPLICE, DROP, BAR2, BAR3 = BEAT(120), BEAT(127), BEAT(128), BEAT(132), BEAT(136)
DB2 = 0.745/RATIO
DELTA0 = 52.6831                     # 24 bars back (loop search)

def load_sfx(rel, semitones=0.0):
    src = os.path.join(SFX, rel)
    tmp = os.path.join(W, 'sfx_' + os.path.basename(rel).rsplit('.', 1)[0] + f'_{semitones:+.2f}.wav')
    af = 'aresample=44100:resampler=soxr'
    if abs(semitones) > 1e-3:
        af = f'rubberband=pitch={2**(semitones/12):.6f}:pitchq=quality:transients=crisp:channels=together,' + af
    if not os.path.exists(tmp):
        subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', src, '-af', af, '-ac', '2', '-c:a', 'pcm_f32le', tmp], check=True)
    y, sr = sf.read(tmp, dtype='float64', always_2d=True); assert sr == SR
    return y

def fade(y, fin=0.0, fout=0.0):
    y = y.copy()
    if fin > 0:
        n = min(int(fin*SR), len(y)); y[:n] *= (0.5 - 0.5*np.cos(np.linspace(0, np.pi, n)))[:, None]
    if fout > 0:
        n = min(int(fout*SR), len(y)); y[-n:] *= (0.5 + 0.5*np.cos(np.linspace(0, np.pi, n)))[:, None]
    return y

def place(buf, y, t):
    i = int(round(t*SR)); j = i + len(y); a, b = max(i, 0), min(j, len(buf)); buf[a:b] += y[a-i:b-i]

def kweight(y):
    A = 10**(4.0/40); w0 = 2*np.pi*1500/SR; al = np.sin(w0)/(2/np.sqrt(2)); c = np.cos(w0)
    b = np.array([A*((A+1)+(A-1)*c+2*np.sqrt(A)*al), -2*A*((A-1)+(A+1)*c), A*((A+1)+(A-1)*c-2*np.sqrt(A)*al)])
    a = np.array([(A+1)-(A-1)*c+2*np.sqrt(A)*al, 2*((A-1)-(A+1)*c), (A+1)-(A-1)*c-2*np.sqrt(A)*al])
    y = ss.lfilter(b/a[0], a/a[0], y, axis=0)
    w0 = 2*np.pi*38/SR; al = np.sin(w0)/(2*0.5); c = np.cos(w0)
    b = np.array([(1+c)/2, -(1+c), (1+c)/2]); a = np.array([1+al, -2*c, 1-al])
    return ss.lfilter(b/a[0], a/a[0], y, axis=0)

def max_momentary(y):
    k = kweight(y); n = int(0.4*SR); h = int(0.1*SR)
    ms = [np.mean(k[i:i+n]**2, axis=0).sum() for i in range(0, max(len(k)-n, 1), h)]
    return -0.691 + 10*np.log10(max(ms) + 1e-12)

def set_level(y, target): return y * 10**((target - max_momentary(y))/20)
def onset_index(y, frac=0.1):
    e = np.abs(y).max(axis=1); return int(np.argmax(e > frac*e.max()))

def stft_filter(x, t0, hp_fn, lp_fn, gain_fn, nper=4096, hop=1024):
    """time-varying HP/LP/gain via STFT mask; x starts at timeline time t0"""
    f, t, Z = ss.stft(x.T, fs=SR, nperseg=nper, noverlap=nper-hop, boundary='even', padded=True)
    T = t + t0; ff = np.maximum(f, 1.0)[:, None]
    hp = np.array([hp_fn(v) for v in T])[None, :]; lp = np.array([lp_fn(v) for v in T])[None, :]
    g = np.array([gain_fn(v) for v in T])[None, :]
    mask = np.where(hp > 0, 1/np.sqrt(1 + (hp/ff)**6), 1.0) * np.where(lp > 0, 1/np.sqrt(1 + (ff/np.maximum(lp, 1))**6), 1.0) * g
    _, y = ss.istft(Z*mask[None], fs=SR, nperseg=nper, noverlap=nper-hop, boundary=True)
    return y.T[:len(x)]

def lin(t, t0, t1, v0, v1, p=1.0):
    u = np.clip((t - t0)/(t1 - t0), 0, 1)**p; return v0 + (v1 - v0)*u
def expo(t, t0, t1, v0, v1, p=1.0):
    u = np.clip((t - t0)/(t1 - t0), 0, 1)**p; return v0*(v1/v0)**u

# ---------------- track 1, extended past the cut ----------------
a, _ = sf.read(r'G:\Duc Viet\MagentX\XCT7\1.WAV', dtype='float64', always_2d=True)
END1 = len(a)/SR
# sample-accurate refine of the loop offset (waveform xcorr just before the splice)
win = int(0.25*SR); i_sp = int(round(SPLICE*SR))
ref = a[i_sp-win:i_sp].mean(1)
best = None
for d in range(int((DELTA0-0.008)*SR), int((DELTA0+0.008)*SR)):
    src = a[i_sp-d-win:i_sp-d].mean(1)
    c = np.dot(ref, src)/(np.linalg.norm(ref)*np.linalg.norm(src)+1e-12)
    if best is None or c > best[0]: best = (c, d)
corr, D = best
print(f'loop offset {D/SR:.5f}s (corr {corr:.3f}), splice at {SPLICE:.4f}s <- source {SPLICE - D/SR:.4f}s')
EXT_END = BAR3 + 1.2
n_ext = int(round(EXT_END*SR))
ext = np.zeros((n_ext, 2))
xf = int(0.020*SR)
ext[:i_sp + xf] = a[:i_sp + xf]
cont = a[i_sp - D: i_sp - D + (n_ext - i_sp)]
ramp = np.linspace(0, 1, xf)[:, None]
ext[i_sp:i_sp+xf] = a[i_sp:i_sp+xf]*np.cos(np.pi/2*ramp) + cont[:xf]*np.sin(np.pi/2*ramp)
ext[i_sp+xf:i_sp+len(cont)] = cont[xf:]

# filter / gain automation for track 1
def hp1(t):
    if t < BUILD: return 0.0
    if t < DROP - P1: return expo(t, BUILD, DROP - P1, 20, 140, 2)
    if t < DROP: return expo(t, DROP - P1, DROP, 140, 320, 1)       # bass swap on the last beat
    return expo(t, DROP, BAR3, 320, 650, 1)
def lp1(t):
    if t < DROP: return 0.0
    return expo(t, DROP, BAR3 - 0.3, 16000, 1400, 0.8)
def g1(t):
    db = 0.0
    if BUILD <= t < DROP: db = lin(t, BUILD, DROP, 0, -2.0, 2)
    if t >= DROP:
        u = np.clip((t - DROP)/(BAR3 - 0.25 - DROP), 0, 1)
        return 10**(-3.0/20) * np.cos(np.pi/2*u)**1.3
    return 10**(db/20)
t1 = stft_filter(ext, 0.0, hp1, lp1, g1)

# 1-beat echo on track 1's tail (send rises during bar 2), ends before 2's Gm bar
send = np.array([lin(i/SR, BAR2 - 2*P1, BAR3 - 0.6, 0, 1, 1) if i/SR < BAR3 - 0.25 else 0.0 for i in range(0, n_ext, 64)])
send = np.repeat(send, 64)[:n_ext][:, None]
x = ext * send
bh, ah = ss.butter(2, [450, 3500], 'bandpass', fs=SR)
echo = np.zeros((n_ext + int(3*SR), 2)); dl = int(round(P1*SR)); fb = 0.42
tap = ss.lfilter(bh, ah, x, axis=0) * 0.5
for k in range(1, 6):
    seg = ss.lfilter(bh, ah, tap, axis=0) if k > 1 else tap
    tap = seg * (fb if k > 1 else 1.0)
    i0 = k*dl
    echo[i0:i0+len(tap)] += tap * (1 if k % 2 else 0.9)
    if k % 2 == 0: echo[i0:i0+len(tap), 0] *= 1.0
echo = echo[:n_ext + int(1.0*SR)]
egate = np.ones(len(echo)); e_end = int((BAR3 + 0.35)*SR); e_f = int(0.6*SR)
egate[e_end - e_f:e_end] = 0.5 + 0.5*np.cos(np.linspace(0, np.pi, e_f)); egate[e_end:] = 0
echo *= egate[:, None]
echo *= 10**(-4.0/20)

# ---------------- track 2 ----------------
b, _ = sf.read(os.path.join(W, '2_stretch.wav'), dtype='float64', always_2d=True)
T2_START = DROP - DB2                                    # pickup (F) starts here
def hp2(t): return 0.0
def lp2(t): return expo(t, T2_START, DROP, 250, 18000, 1.5) if t < DROP else 0.0
def g2(t):
    if t < DROP: return 10**(lin(t, T2_START, DROP - 0.02, -40, -6, 0.6)/20)
    return 10**(lin(t, DROP - 0.02, DROP, -6, -0.3, 1)/20)
t2 = stft_filter(b, T2_START, hp2, lp2, g2)

total = int(round(T2_START*SR)) + len(b) + int(0.05*SR)
music = np.zeros((total, 2))
place(music, t1, 0.0)
place(music, echo, 0.0)
place(music, t2, T2_START)

# ---------------- SFX (tonal build-up + hit) ----------------
sfx = np.zeros_like(music); layers = {}
r1 = load_sfx(r'03 Riser & Suspense\riser-sibilant-build-04.wav', 0.09)
pk = int(np.argmax(np.abs(r1).max(axis=1))); r1 = set_level(fade(r1[:pk + int(0.03*SR)], fout=0.03), -16.5)
layers['riser G4'] = (r1, DROP - pk/SR)
r2 = load_sfx(r'03 Riser & Suspense\riser-rolling-build-01.wav', -0.26)
pk2 = int(np.argmax(np.abs(r2).max(axis=1))); r2 = set_level(fade(r2[:pk2 + int(0.03*SR)], fout=0.03), -19.0)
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
    place(sfx, y, t0); print(f'{name:26s} start {t0:8.3f}s len {len(y)/SR:5.2f}s max momentary {max_momentary(y):6.1f}')

mix = music + sfx
for nm, y in (('music_D', music), ('sfx_D', sfx), ('mix_D', mix)):
    sf.write(os.path.join(W, nm + '.wav'), y.astype(np.float32), SR, subtype='FLOAT')
    print(nm, f'{len(y)/SR:.3f}s peak {20*np.log10(np.abs(y).max()):.2f} dBFS')
# stem of track-1 only (for QC of how it fades)
sf.write(os.path.join(W, 't1only_D.wav'), (np.pad(t1, ((0, max(0, total-len(t1))), (0, 0)))[:total] + np.pad(echo, ((0, max(0, total-len(echo))), (0, 0)))[:total]).astype(np.float32), SR, subtype='FLOAT')
print(f'BUILD {BUILD:.3f} SPLICE {SPLICE:.3f} DROP {DROP:.3f} BAR2 {BAR2:.3f} BAR3 {BAR3:.3f} END1(orig) {END1:.3f}')
