"""Track 2 for version E (transition at 1:08.37) with: bar 3 repeated, final hit EXACTLY at
HIT_T on the timeline, ring-out ending EXACTLY at END_T. Piecewise rubberband stretch with
overlapping margins + linear crossfades (same signal on both sides of each boundary)."""
import os, sys, subprocess, numpy as np, soundfile as sf, librosa
SR = 44100; W = os.path.join(os.environ['TEMP'], 'viet-xct7-work')
P1, GRID1, RATIO = 0.54897, 0.3023, 1.05361
P2, DB = 0.57840, 0.745; BAR = 4*P2
DROP = GRID1 + 124*P1; T2_START = DROP - DB/RATIO
HIT_T = float(sys.argv[1]) if len(sys.argv) > 1 else 88.000
END_T = 90.000
rb = 'pitch=1:transients=crisp:detector=compound:window=standard:channels=together:pitchq=quality'

# 1) extended original: bar 3 played twice (bar 3 ~ bar 4)
y, _ = sf.read(r'G:\Duc Viet\MagentX\XCT7\2.WAV', dtype='float64', always_2d=True)
b3, b4 = DB + 3*BAR, DB + 4*BAR
i4 = int(round(b4*SR)); L0 = int(round(BAR*SR)); win = int(0.12*SR); best = None
ref = y[i4-win:i4].mean(1)
for L in range(L0 - int(0.006*SR), L0 + int(0.006*SR)):
    s = y[i4-L-win:i4-L].mean(1); c = np.dot(ref, s)/(np.linalg.norm(ref)*np.linalg.norm(s) + 1e-12)
    if best is None or c > best[0]: best = (c, L)
L = best[1]
xf = int(0.015*SR); j = i4 - int(0.010*SR)
ext = np.concatenate([y[:j], y[j-L:]])
r = np.linspace(0, 1, xf)[:, None]
ext[j-xf:j] = y[j-xf:j]*(1 - r) + y[j-L-xf:j-L]*r
o = librosa.onset.onset_strength(y=ext.mean(1), sr=SR, hop_length=128); t = np.arange(len(o))*128/SR
hit_nom = DB + 8*BAR + L/SR
sel = (t > hit_nom - 0.08) & (t < hit_nom + 0.08); hit = t[np.argmax(np.where(sel, o, 0))]
ext_end = len(ext)/SR
print(f'bar loop {L/SR:.5f}s, final hit in extended track 2 at {hit:.3f}s')

# 2) segments: (ext_start, ext_end, ratio) with timeline targets
c1 = b3 - 0.015                    # after track 1 + echo are gone
h0, h1 = hit - 0.025, hit + 0.175  # hit transient kept at ratio 1
tau_c1 = c1/RATIO
r1 = (h0 - c1)/((HIT_T - 0.025 - T2_START) - tau_c1)
tau_h1 = (HIT_T - 0.025 - T2_START) + (h1 - h0)
rB = (ext_end - h1)/((END_T - T2_START) - tau_h1)
segs = [(0.0, c1, RATIO), (c1, h0, r1), (h0, h1, 1.0), (h1, ext_end, rB)]
print(f'ratios: groove {RATIO:.5f} ({60/P1:.2f} BPM) | after bar 3 {r1:.5f} ({60/P1*r1/RATIO:.2f} BPM) | hit 1.0 | ring {rB:.4f}')

total = int(round((END_T - T2_START)*SR))
out = np.zeros((total + int(0.2*SR), 2)); wsum = np.zeros(len(out))
M, X = 0.06, 0.020
tau = 0.0
for k, (s0, s1, rr) in enumerate(segs):
    a0, a1 = max(s0 - M, 0.0), min(s1 + M, ext_end)
    seg = ext[int(round(a0*SR)):int(round(a1*SR))]
    if abs(rr - 1.0) > 1e-6:
        fi, fo = os.path.join(W, f'seg{k}.wav'), os.path.join(W, f'seg{k}_s.wav')
        sf.write(fi, seg.astype(np.float32), SR, subtype='FLOAT')
        subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', fi, '-af', f'rubberband=tempo={rr:.7f}:{rb}', '-c:a', 'pcm_f32le', fo], check=True)
        seg, _ = sf.read(fo, dtype='float64', always_2d=True)
    t_start = tau - (s0 - a0)/rr                      # timeline (rel. to T2_START) of seg[0]
    dur = (s1 - s0)/rr
    tt = t_start + np.arange(len(seg))/SR
    w = np.ones(len(seg))
    if k > 0: w *= np.clip((tt - (tau - X/2))/X, 0, 1)
    if k < len(segs) - 1: w *= np.clip(((tau + dur + X/2) - tt)/X, 0, 1)
    else: w *= (tt <= (END_T - T2_START))
    i0 = int(round(t_start*SR)); a, b = max(i0, 0), min(i0 + len(seg), len(out))
    out[a:b] += seg[a-i0:b-i0]*w[a-i0:b-i0, None]; wsum[a:b] += w[a-i0:b-i0]
    print(f' seg{k}: ext {s0:7.3f}-{s1:7.3f}s ratio {rr:.4f} -> timeline {T2_START+tau:7.3f}-{T2_START+tau+dur:7.3f}s (rendered {len(seg)/SR:.3f}s)')
    tau += dur
out = out[:total]
n = int(0.30*SR); out[-n:] *= (0.5 + 0.5*np.cos(np.linspace(0, np.pi, n)))[:, None]
sf.write(os.path.join(W, '2_stretch_90.wav'), out.astype(np.float32), SR, subtype='FLOAT')
print(f'weight sum range inside: {wsum[int(0.1*SR):total-int(0.1*SR)].min():.3f}-{wsum[int(0.1*SR):total-int(0.1*SR)].max():.3f}')
print(f'track 2 timeline {T2_START:.4f} -> {T2_START + len(out)/SR:.4f}s; target hit {HIT_T:.3f}s')
