# Đo độ "mượt" của cú punch-in / transition trên video đã render: năng lượng chuyển động từng frame (trung bình |Δ| giữa 2 frame liền, ảnh xám 108×192).
# Cú cắt cứng / giật = 1 đỉnh nhọn đứng riêng (tỉ số đỉnh / trung vị 2 bên lớn); cú mượt = đồi tròn, tăng giảm dần.
# "G:\Duc Viet\setup\CLAUDE\venv-vision\Scripts\python.exe" -I do_muot.py <f0> <f1> <video1> [video2 ...]
import sys, subprocess
import numpy as np
sys.stdout.reconfigure(encoding='utf-8')
f0, f1 = int(sys.argv[1]), int(sys.argv[2])
W, H = 108, 192
for path in sys.argv[3:]:
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-vf', f'scale={W}:{H}', '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], capture_output=True).stdout
    fr = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.float32)
    d = np.abs(np.diff(fr, axis=0)).mean((1, 2))          # d[i] = khác biệt frame i → i+1
    seg = d[f0:f1]
    # độ giật: |Δ năng lượng| lớn nhất giữa 2 frame liền (đổi tốc độ đột ngột) so với mức năng lượng đỉnh
    jerk = np.abs(np.diff(seg)).max() / max(seg.max(), 1e-6)
    print(f'\n{path.split(chr(92))[-1]}  ·  đỉnh {seg.max():.1f} @f{f0 + int(seg.argmax())}  ·  nền {np.median(d):.2f}  ·  độ giật (|Δ| lớn nhất / đỉnh) {jerk:.2f}')
    print('  ' + '  '.join(f'{f0 + i}:{v:.1f}' for i, v in enumerate(seg)))
    bar = ''.join(' ▁▂▃▄▅▆▇█'[min(8, int(v / max(seg.max(), 1e-6) * 8.99))] for v in seg)
    print(f'  f{f0} |{bar}| f{f1}')
