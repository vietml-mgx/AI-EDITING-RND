"""Piecewise-constant tempo stretch (ffmpeg rubberband, pitch kept) with overlapping margins and
short linear crossfades between versions of the same signal. segs = [(s0, s1, ratio), ...] contiguous
in source seconds; ratio = rubberband tempo (source dur / target dur). Timeline 0 = segs[0][0]."""
import os, subprocess, numpy as np, soundfile as sf
SR = 44100
RB = 'pitch=1:transients=crisp:detector=compound:window=standard:channels=together:pitchq=quality'

def rubber(y, ratio, W, name):
    fi, fo = os.path.join(W, name + '.wav'), os.path.join(W, name + '_s.wav')
    sf.write(fi, y.astype(np.float32), SR, subtype='FLOAT')
    subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', fi, '-af',
                    f'rubberband=tempo={ratio:.7f}:{RB}', '-c:a', 'pcm_f32le', fo], check=True)
    out, _ = sf.read(fo, dtype='float64', always_2d=True)
    return out

def piecewise(x, segs, W, tag, M=0.30, X=0.020, total=None):
    src_end = len(x)/SR
    durs = [(s1 - s0)/r for s0, s1, r in segs]
    total = sum(durs) if total is None else total
    n = int(round(total*SR))
    out = np.zeros((n + int(0.5*SR), 2)); wsum = np.zeros(len(out)); taus = []; tau = 0.0
    for k, (s0, s1, rr) in enumerate(segs):
        a0, a1 = max(s0 - M, 0.0), min(s1 + M, src_end)
        seg = x[int(round(a0*SR)):int(round(a1*SR))]
        if abs(rr - 1.0) > 1e-6: seg = rubber(seg, rr, W, f'{tag}_seg{k:02d}')
        t_start = tau - (s0 - a0)/rr; dur = durs[k]
        tt = t_start + np.arange(len(seg))/SR; w = np.ones(len(seg))
        if k > 0: w *= np.clip((tt - (tau - X/2))/X, 0, 1)
        if k < len(segs) - 1: w *= np.clip(((tau + dur + X/2) - tt)/X, 0, 1)
        i0 = int(round(t_start*SR)); a, b = max(i0, 0), min(i0 + len(seg), len(out))
        out[a:b] += seg[a-i0:b-i0]*w[a-i0:b-i0, None]; wsum[a:b] += w[a-i0:b-i0]
        taus.append(tau); tau += dur
    inner = wsum[int(0.05*SR):min(n, int(round(sum(durs)*SR))) - int(0.05*SR)]
    return out[:n], taus, (inner.min(), inner.max())

if __name__ == '__main__':
    # latency self-test: clicks at known times, stretched at 0.95 -> expected t/0.95
    W = r'C:\Users\ceomg\viet-work\xct7'; os.makedirs(W, exist_ok=True)
    rng = np.random.default_rng(0); y = rng.standard_normal((int(3*SR), 2))*0.001
    for t in (0.5, 1.0, 2.0): y[int(t*SR):int(t*SR)+30] += 0.8
    o = rubber(y, 0.95, W, 'lat_test')
    e = np.abs(o).max(1)
    for t in (0.5, 1.0, 2.0):
        c = int(t/0.95*SR); win = e[c-2000:c+2000]; pk = c - 2000 + int(np.argmax(win > 0.3*win.max()))
        print(f'click {t}s -> found {pk/SR:.5f}s expected {t/0.95:.5f}s  diff {(pk/SR - t/0.95)*1000:+.2f} ms')
    print('len in', len(y)/SR, 'out', len(o)/SR, 'expected', len(y)/SR/0.95)
