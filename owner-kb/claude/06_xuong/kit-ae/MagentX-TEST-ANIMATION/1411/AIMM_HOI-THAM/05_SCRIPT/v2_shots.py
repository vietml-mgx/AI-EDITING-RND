# V2 · cắt sẵn từng shot showcase thành mp4 ngắn (1920×1080, 30 fps, không tiếng) cho Remotion + ghi mốc nguồn
# chạy (venv có cv2 không cần; dùng ffmpeg): python -I -X utf8 v2_shots.py <P1v1_shortlist.json> <src_dir> <out_dir>
import sys, os, json, subprocess

sl = json.load(open(sys.argv[1], encoding='utf-8')); src, out = sys.argv[2], sys.argv[3]
os.makedirs(out, exist_ok=True)
pick = {p[0]: p for p in sl['pick']}
USE = ['S02', 'S03', 'S04', 'S05', 'S06', 'S08', 'S09', 'S12', 'S13', 'S16', 'S17', 'S18', 'S19', 'S20', 'S21', 'S22', 'S23', 'S24', 'S25',
       'S28', 'S29', 'S31', 'S32', 'S33', 'S34', 'S35', 'S38', 'S39', 'S40', 'S41', 'S43']
SPECIAL = {'S35': (4.90, 6.70), 'S26': (56.85, 59.40)}   # S35 nối cú dive (frame 148 → …), S26 kéo dài 1 bar
USE.append('S26')
meta = {}
for k in USE:
    clip = pick[k][2]
    a, b = SPECIAL.get(k, (max(0.0, pick[k][3] - 0.10), pick[k][4] + 0.60))
    o = os.path.join(out, f'{k}.mp4')
    cmd = ['ffmpeg', '-v', 'error', '-y', '-ss', f'{a:.3f}', '-i', os.path.join(src, clip + '.mp4'), '-t', f'{b - a:.3f}', '-an',
           '-vf', 'scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=30', '-c:v', 'libx264', '-crf', '16', '-preset', 'fast', '-pix_fmt', 'yuv420p', o]
    subprocess.run(cmd, check=True)
    meta[k] = {'clip': clip, 'src_a': round(a, 3), 'src_b': round(b, 3), 'dai': round(b - a, 3), 'goi_y_vao': round(pick[k][3] - a, 3) if k not in SPECIAL else 0.0, 'canh': pick[k][5]}
    print(k, clip, f'{a:.2f}-{b:.2f}')
json.dump(meta, open(os.path.join(out, 'shots.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
