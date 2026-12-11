# V2 · slow-mo nội suy cho 3 video "thành phẩm" ở đoạn cặp dự án (24,5–29,4 s) — KHÔNG nội suy qua vết cắt trong shot
# (S31 cắt ở khung 27, S41 cắt ở khung 1 và 32, S13 khung 0–5 là loé chuyển cảnh) → mỗi đoạn liền xử lý riêng rồi nối.
# Đoạn chuyển động mạnh (xe bay, túi vung) để nguyên tốc độ thật (nội suy sẽ bóng ma); đoạn chậm mới nội suy.
# V2Full tự co giãn thời gian theo độ dài chuỗi (chạy đủ tốc khi cụm đang được nhìn, gần như dừng khi ra khỏi khung).
# chạy: python -I -X utf8 v2_slow.py <seqs_dir>
import sys, os, glob, shutil, subprocess, tempfile

R = sys.argv[1]
# shot: [(khung đầu, khung cuối gồm, hệ số chậm — 1 = giữ nguyên)]
JOBS = {'S13': [(6, 54, 1.7)], 'S31': [(1, 26, 1), (27, 40, 3.0)], 'S41': [(2, 31, 1), (32, 45, 3.0)]}
VF = 'trim=end_frame={n},setpts=PTS-STARTPTS,setpts={f}*PTS,minterpolate=fps=24:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1'
for k, segs in JOBS.items():
    out = os.path.join(R, k + '_slow'); os.makedirs(out, exist_ok=True)
    for old in glob.glob(os.path.join(out, '*.jpg')): os.remove(old)
    n = 0
    for a, b, f in segs:
        if f == 1:
            for i in range(a, b + 1):
                shutil.copyfile(os.path.join(R, k, f'{i:04d}.jpg'), os.path.join(out, f'{n:04d}.jpg')); n += 1
            continue
        with tempfile.TemporaryDirectory() as td:
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '24', '-start_number', str(a), '-i', os.path.join(R, k, '%04d.jpg'),
                            '-vf', VF.format(n=b - a + 1, f=f), '-fps_mode', 'cfr', '-q:v', '3', '-start_number', '0',
                            os.path.join(td, '%04d.jpg')], check=True)
            for p in sorted(glob.glob(os.path.join(td, '*.jpg'))):
                shutil.move(p, os.path.join(out, f'{n:04d}.jpg')); n += 1
    print(k, segs, '→', n, 'khung')
