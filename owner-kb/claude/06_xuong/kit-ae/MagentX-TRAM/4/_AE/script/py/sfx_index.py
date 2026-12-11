# lập chỉ mục thư viện SFX của Việt (G:\Duc Viet\SFX): thư mục, tên, độ dài, kênh, sr, peak, RMS, độ sáng (centroid), vị trí đỉnh
# usage: python -I sfx_index.py <thu_muc_SFX> <out.csv> [thu_muc_con1,thu_muc_con2,...]
import sys, os, csv, subprocess, json
import numpy as np

root, out = sys.argv[1], sys.argv[2]
only = sys.argv[3].split(',') if len(sys.argv) > 3 else None
EXT = ('.wav', '.mp3', '.aif', '.aiff', '.flac', '.ogg', '.m4a')
rows = []
for d in sorted(os.listdir(root)):
    p = os.path.join(root, d)
    if not os.path.isdir(p) or (only and not any(d.startswith(o) for o in only)): continue
    for dp, _, fs in os.walk(p):
        for f in fs:
            if not f.lower().endswith(EXT): continue
            fp = os.path.join(dp, f)
            try:
                pr = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'stream=sample_rate,channels:format=duration', '-of', 'json', fp], capture_output=True, text=True).stdout)
                dur = float(pr['format']['duration']); st = pr['streams'][0]
                raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', fp, '-ac', '1', '-ar', '22050', '-f', 'f32le', '-'], capture_output=True).stdout
                x = np.frombuffer(raw, np.float32)
                if len(x) < 100: continue
                peak = float(np.abs(x).max()); rms = float(np.sqrt((x ** 2).mean()))
                spec = np.abs(np.fft.rfft(x[:min(len(x), 22050 * 4)])); fr = np.fft.rfftfreq(min(len(x), 22050 * 4), 1 / 22050)
                cen = float((spec * fr).sum() / max(spec.sum(), 1e-9))
                env = np.abs(x); k = 512; env = env[:len(env) // k * k].reshape(-1, k).max(1)
                tpk = float(env.argmax() * k / 22050)
                rows.append([d, os.path.relpath(fp, p), round(dur, 3), st.get('channels'), st.get('sample_rate'), round(20 * np.log10(peak + 1e-9), 1), round(20 * np.log10(rms + 1e-9), 1), int(cen), round(tpk, 3)])
            except Exception as e:
                rows.append([d, os.path.relpath(fp, p), 'ERR', '', '', '', '', '', str(e)[:60]])
with open(out, 'w', newline='', encoding='utf-8') as fo:
    w = csv.writer(fo); w.writerow(['thu_muc', 'file', 'dur', 'ch', 'sr', 'peak_db', 'rms_db', 'centroid_hz', 't_dinh']); w.writerows(rows)
print(len(rows), 'file ->', out)
