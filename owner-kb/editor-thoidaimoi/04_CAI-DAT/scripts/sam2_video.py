# Mask người LIỀN MẠCH theo thời gian bằng SAM 2.1 video predictor (Apache-2.0) — chạy CPU (torch CUDA bị Smart App Control chặn).
# "G:\Duc Viet\setup\CLAUDE\venv-vision\Scripts\python.exe" -I sam2_video.py <thư mục jpg 00000.jpg…> <thư mục ra> <điểm "x,y;x,y;…"> [small|base_plus]
#   Điểm dương (px, frame đầu) đặt lên người: đầu, ngực, bụng… Ra: <ra>/m#####.png = xác suất người 0–255 (mềm, full-res).
import sys, os, time
import numpy as np
import torch
import cv2
from sam2.build_sam import build_sam2_video_predictor

sys.stdout.reconfigure(encoding='utf-8')
src, out, pts_s = sys.argv[1], sys.argv[2], sys.argv[3]
size = sys.argv[4] if len(sys.argv) > 4 else 'small'
CFG = {'small': 'configs/sam2.1/sam2.1_hiera_s.yaml', 'base_plus': 'configs/sam2.1/sam2.1_hiera_b+.yaml'}[size]
CKPT = rf'G:\Duc Viet\setup\CLAUDE\models\sam2\sam2.1_hiera_{size}.pt'
os.makedirs(out, exist_ok=True)
torch.set_num_threads(max(1, os.cpu_count() - 1))

pts = np.array([[float(v) for v in p.split(',')] for p in pts_s.split(';')], np.float32)
pred = build_sam2_video_predictor(CFG, CKPT, device='cpu')
t0 = time.time()
with torch.inference_mode():
    st = pred.init_state(video_path=src, offload_video_to_cpu=True, offload_state_to_cpu=True)
    H, W = st['video_height'], st['video_width']
    pred.add_new_points_or_box(st, frame_idx=0, obj_id=1, points=pts, labels=np.ones(len(pts), np.int32))
    n = 0
    for fi, ids, logits in pred.propagate_in_video(st):
        p = torch.sigmoid(logits[0, 0]).float().numpy()  # đã ở full-res
        cv2.imencode('.png', (p * 255).clip(0, 255).astype(np.uint8))[1].tofile(os.path.join(out, f'm{fi:05d}.png'))
        n += 1
        if n % 24 == 0:
            print(f'{n} frame, {(time.time() - t0) / n:.2f} s/frame', flush=True)
print(f'xong {n} frame {W}x{H} trong {time.time() - t0:.0f} s')
