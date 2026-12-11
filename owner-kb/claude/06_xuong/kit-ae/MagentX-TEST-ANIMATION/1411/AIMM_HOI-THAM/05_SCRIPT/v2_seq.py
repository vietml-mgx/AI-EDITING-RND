# V2 · tách shot + đoạn trời thành chuỗi JPEG 24 fps (mỗi khung 1 ảnh, không còn khung lặp)
# Clip học viên là video AI 24 fps đã xuất ra 30 fps (lặp 1 khung / 5) → decimate=cycle=5 trả về đúng 24 khung thật / giây.
# Trời (timelapse 30 fps thật) → fps=24.
# chạy: python -I -X utf8 v2_seq.py <pub_dir> <shots.json> <src_dir WATERMARK>
import sys, os, json, subprocess, glob

pub, sj, src = sys.argv[1], sys.argv[2], sys.argv[3]
out = os.path.join(pub, 'seqs'); os.makedirs(out, exist_ok=True)
S = json.load(open(sj, encoding='utf-8'))
jobs = []
for k, v in S.items():   # cắt thẳng từ clip gốc (giữ nhịp khung gốc để decimate đúng chu kỳ), dư 0,3 s đầu cho cửa sổ
    jobs.append((os.path.join(src, v['clip'] + '.mp4'), k, v['src_a'], v['dai'], 'decimate=cycle=5,scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080'))
for name, f, n in (('sky_T3', 'T3.mp4', 180), ('sky_T2', 'T2.mp4', 140), ('sky_T4', 'T4.mp4', 300)):
    jobs.append((os.path.join(pub, 'sky', f), name, 0.0, n / 24, 'fps=24'))
counts = {}
for path, name, a, dur, vf in jobs:
    d = os.path.join(out, name); os.makedirs(d, exist_ok=True)
    for old in glob.glob(os.path.join(d, '*.jpg')): os.remove(old)
    cmd = ['ffmpeg', '-v', 'error', '-y', '-ss', f'{a:.3f}', '-i', path, '-t', f'{dur:.3f}', '-vf', vf, '-fps_mode', 'passthrough' if 'decimate' in vf else 'cfr', '-q:v', '3', '-start_number', '0', os.path.join(d, '%04d.jpg')]
    subprocess.run(cmd, check=True)
    counts[name] = len(glob.glob(os.path.join(d, '*.jpg')))
json.dump(counts, open(os.path.join(out, 'frames.json'), 'w'), indent=1)
print(len(counts), 'chuỗi ·', sum(counts.values()), 'khung')
print({k: round(counts[k] / S[k]['dai'], 1) for k in S})   # khung / giây thực — phải ≈ 24
