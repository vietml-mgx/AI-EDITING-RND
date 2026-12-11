# TRAM 4 · dựng track SFX (sound design) từ thư viện SFX của Việt theo danh sách sự kiện JSON
# usage: python -I -X utf8 sfx_dung.py <events.json> <out_dir>
# events.json: {"dur": 54.4, "sr": 48000, "lib": "G:/Duc Viet/SFX", "events": [
#   {"t": 4.30, "f": "02 Impact & Boom/xxx.wav", "pk": -4, "align": "peak|start|end|at", "at": 0.0, "len": 2.5, "fi": 0.0, "fo": 0.4, "st": 0, "pan": 0, "lop": 0, "hip": 0, "tag": "drop", "tang": "A"} ...]}
#  pk  = đỉnh mục tiêu (dBFS) của sự kiện sau chuẩn hoá · align: start = đầu file ở t · peak = đỉnh file ở t · end = cuối đoạn dùng ở t · at = giây 'at' của file ở t
#  len = độ dài dùng tối đa (s, tính từ đầu/điểm cắt) · fi/fo = fade cosine · st = nửa cung (đổi cao độ bằng resample) · pan -1..1 · lop/hip = lọc thông thấp/cao (Hz)
import sys, os, json, csv, subprocess
import numpy as np

cfg = json.load(open(sys.argv[1], encoding='utf-8')); OUT = sys.argv[2]; os.makedirs(OUT, exist_ok=True)
SR = cfg.get('sr', 48000); N = int(round(cfg['dur'] * SR)); LIB = cfg['lib']
mix = np.zeros((N, 2), np.float64); cues = []

def load(fp, st=0, lop=0, hip=0):
    af = []
    if st: af.append(f"asetrate={int(SR * 2 ** (st / 12))},aresample={SR}")
    if hip: af.append(f"highpass=f={hip}")
    if lop: af.append(f"lowpass=f={lop}")
    cmd = ['ffmpeg', '-v', 'error', '-i', fp, '-ac', '2', '-ar', str(SR)] + (['-af', ','.join(af)] if af else []) + ['-f', 'f32le', '-']
    x = np.frombuffer(subprocess.run(cmd, capture_output=True).stdout, np.float32).reshape(-1, 2).astype(np.float64)
    return x

def cosfade(n, inv=False):
    w = 0.5 - 0.5 * np.cos(np.linspace(0, np.pi, max(n, 1)))
    return w[::-1] if inv else w

for i, e in enumerate(cfg['events']):
    fp = os.path.join(LIB, e['f'])
    if not os.path.exists(fp): print('THIEU', e['f']); continue
    x = load(fp, e.get('st', 0), e.get('lop', 0), e.get('hip', 0))
    if len(x) < 10: print('RONG', e['f']); continue
    # cắt đoạn dùng: từ 'cut0' (s) dài 'len'
    c0 = int(e.get('cut0', 0) * SR); x = x[c0:]
    if e.get('len'): x = x[:int(e['len'] * SR)]
    fi, fo = int(e.get('fi', 0.0) * SR), int(e.get('fo', 0.03) * SR)
    if fi: x[:fi] *= cosfade(fi)[:, None]
    fo = min(fo, len(x)); x[len(x) - fo:] *= cosfade(fo, inv=True)[:, None]
    pk = np.abs(x).max()
    if pk < 1e-6: continue
    x *= 10 ** (e.get('pk', -12) / 20) / pk
    p = e.get('pan', 0)
    if p: x[:, 0] *= np.sqrt((1 - p) / 2) * np.sqrt(2); x[:, 1] *= np.sqrt((1 + p) / 2) * np.sqrt(2)
    env = np.abs(x).max(1)
    al = e.get('align', 'start')
    if al == 'peak': off = int(env.argmax())
    elif al == 'end': off = len(x)
    elif al == 'at': off = int(e.get('at', 0) * SR)
    else: off = 0
    s0 = int(round(e['t'] * SR)) - off
    a, b = max(0, s0), min(N, s0 + len(x))
    if b > a: mix[a:b] += x[a - s0:b - s0]
    cues.append([i, e.get('tang', ''), e.get('tag', ''), round(e['t'], 3), round(s0 / SR, 3), round((s0 + len(x)) / SR, 3), e['f'], e.get('pk', -12)])

pk = np.abs(mix).max(); print('dinh stem', round(20 * np.log10(pk + 1e-12), 2), 'dBFS')
def wav(path, y):
    y = np.clip(y, -1, 1); import wave
    w = wave.open(path, 'wb'); w.setnchannels(2); w.setsampwidth(3); w.setframerate(SR)
    i32 = (y * 8388607).astype(np.int32); b = np.zeros((len(i32) * 2, 3), np.uint8); v = i32.reshape(-1)
    b[:, 0] = v & 255; b[:, 1] = (v >> 8) & 255; b[:, 2] = (v >> 16) & 255; w.writeframes(b.tobytes()); w.close()
raw = os.path.join(OUT, '_sfx_raw.wav')
# TRAM 5: ghi float 32-bit (stem chồng nhiều hit có thể > 0 dBFS — ghi 24-bit sẽ cắt méo); limiter làm ở bước mix
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_f32le', raw], input=mix.astype(np.float32).tobytes())
with open(os.path.join(OUT, 'sfx_cue.csv'), 'w', newline='', encoding='utf-8-sig') as fo:
    cw = csv.writer(fo); cw.writerow(['#', 'tang', 'muc', 't_moc', 'bat_dau', 'ket_thuc', 'file', 'dinh_dBFS']); cw.writerows(cues)
print(len(cues), 'su kien ->', raw)
