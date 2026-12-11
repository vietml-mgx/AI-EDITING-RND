# Độ sâu ỔN ĐỊNH THEO VIDEO cho hook (Video Depth Anything Small, Apache-2.0) — chạy máy, GPU RTX 3060 Ti.
# "G:\Duc Viet\setup\CLAUDE\venv-depth\Scripts\python.exe" depth_hook.py <thư mục frame h####.png> <thư mục ra>
# Ra: <ra>/h####.png = độ sâu nghịch (disparity) 16-bit, 0 = xa, 65535 = gần; chuẩn hoá chung cả clip (không nháy).
import sys, os, glob
import numpy as np
import cv2
import torch

REPO = r'G:\Duc Viet\setup\CLAUDE\repos\DepthAnything__Video-Depth-Anything'
sys.path.insert(0, REPO)
from video_depth_anything.video_depth import VideoDepthAnything  # noqa: E402

fd, out = sys.argv[1], sys.argv[2]
files = sorted(glob.glob(os.path.join(fd, 'h*.png')))
print('frames', len(files))
frames = np.stack([cv2.cvtColor(cv2.imdecode(np.fromfile(f, np.uint8), cv2.IMREAD_COLOR), cv2.COLOR_BGR2RGB) for f in files])
m = VideoDepthAnything(encoder='vits', features=64, out_channels=[48, 96, 192, 384])
m.load_state_dict(torch.load(os.path.join(REPO, 'checkpoints', 'video_depth_anything_vits.pth'), map_location='cpu'), strict=True)
m = m.to('cuda').eval()
depths, fps = m.infer_video_depth(frames, 30, input_size=518, device='cuda', fp32=False)
depths = np.asarray(depths, dtype=np.float32)
print('depth shape', depths.shape, 'range', float(depths.min()), float(depths.max()))
lo, hi = np.percentile(depths, 0.5), np.percentile(depths, 99.7)
os.makedirs(out, exist_ok=True)
H, W = frames.shape[1:3]
for f, d in zip(files, depths):
    if d.shape != (H, W):
        d = cv2.resize(d, (W, H), interpolation=cv2.INTER_CUBIC)
    d16 = (np.clip((d - lo) / (hi - lo), 0, 1) * 65535).astype(np.uint16)
    cv2.imencode('.png', d16)[1].tofile(os.path.join(out, os.path.basename(f)))
print('done ->', out)
