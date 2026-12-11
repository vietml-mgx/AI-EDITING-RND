# kiểm lớp tách khớp từ frame 0: giải mã TỪ ĐẦU (không seek), in số px có alpha quanh frame a..b
# usage: python -I kiem_khop_frame0.py <file.mov> <a> <b>
import sys, subprocess, numpy as np
mov, a, b = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); W, H = 270, 480
vf = f"select='between(n\\,{a}\\,{b})',scale={W}:{H}"
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', mov, '-vf', vf, '-fps_mode', 'passthrough', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-'], capture_output=True).stdout
n = len(raw) // (W * H * 4); fr = np.frombuffer(raw[:n * W * H * 4], np.uint8).reshape(n, H, W, 4)
print(' '.join(f'{a + k}:{int((fr[k, ..., 3] > 8).sum())}' for k in range(n)))
