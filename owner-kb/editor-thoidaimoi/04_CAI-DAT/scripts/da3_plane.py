# Depth Anything 3 (DA3-BASE, Apache-2.0) — độ sâu + camera từ vài frame, dò MẶT PHẲNG (tường/bàn) để đặt chữ "nằm trong cảnh".
# "G:\Duc Viet\setup\CLAUDE\venv-da3\Scripts\python.exe" -I da3_plane.py <jpg dir> <out.json> <vùng mặt phẳng x0,y0,x1,y1 (px full-res)> [frames "0,60,120,180"]
# Chạy CPU (torch CUDA bị Smart App Control chặn). pycolmap bị chặn → thay bằng module rỗng (chỉ dùng khi xuất COLMAP).
# Ra json: {K (full-res), cam_move (độ lệch camera giữa các frame), normal, d, plane_rmse, H_img_from_plane? (để script dựng tự tính)}
import sys, os, json, types, time
sys.modules['pycolmap'] = types.ModuleType('pycolmap')
import numpy as np
import torch
from depth_anything_3.api import DepthAnything3

sys.stdout.reconfigure(encoding='utf-8')
src, out, box = sys.argv[1], sys.argv[2], [int(v) for v in sys.argv[3].split(',')]
fids = [int(v) for v in (sys.argv[4] if len(sys.argv) > 4 else '0,60,120,180').split(',')]
files = [os.path.join(src, f'{i:05d}.jpg') for i in fids]
torch.set_num_threads(max(1, os.cpu_count() - 1))
t0 = time.time()
model = DepthAnything3.from_pretrained('depth-anything/DA3-BASE').to('cpu').eval()
with torch.inference_mode():
    pred = model.inference(files)
dep, K, E = pred.depth, pred.intrinsics, pred.extrinsics  # [N,h,w], [N,3,3], [N,3,4] (w2c)
N, h, w = dep.shape
import cv2
H0, W0 = cv2.imdecode(np.fromfile(files[0], np.uint8), cv2.IMREAD_GRAYSCALE).shape
sx, sy = W0 / w, H0 / h
# camera: độ lệch tâm camera + góc quay so với frame đầu
def center(e):
    R, t = e[:, :3], e[:, 3]
    return -R.T @ t
c0 = center(E[0])
move = [float(np.linalg.norm(center(E[i]) - c0)) for i in range(N)]
rot = [float(np.degrees(np.arccos(np.clip((np.trace(E[i][:, :3] @ E[0][:, :3].T) - 1) / 2, -1, 1)))) for i in range(N)]
# mặt phẳng trên frame đầu: điểm 3D trong vùng box (toạ độ camera), RANSAC
k = K[0]
x0, y0, x1, y1 = [int(v) for v in (box[0] / sx, box[1] / sy, box[2] / sx, box[3] / sy)]
ys, xs = np.mgrid[y0:y1, x0:x1]
z = dep[0, y0:y1, x0:x1]
X = np.stack([(xs - k[0, 2]) * z / k[0, 0], (ys - k[1, 2]) * z / k[1, 1], z], -1).reshape(-1, 3)
rng = np.random.default_rng(0)
best, bn, bd = 0, None, None
thr = 0.01 * np.median(z)
for _ in range(400):
    p = X[rng.choice(len(X), 3, replace=False)]
    n = np.cross(p[1] - p[0], p[2] - p[0]); nn = np.linalg.norm(n)
    if nn < 1e-9: continue
    n /= nn; d = -n @ p[0]
    inl = np.abs(X @ n + d) < thr
    if inl.sum() > best: best, bn, bd = inl.sum(), n, d
inl = np.abs(X @ bn + bd) < thr
c = X[inl].mean(0); U, S, Vt = np.linalg.svd(X[inl] - c); n = Vt[2]; d = -n @ c
if n[2] > 0: n, d = -n, -d  # pháp tuyến hướng về camera
rmse = float(np.sqrt(np.mean((X[inl] @ n + d) ** 2)))
Kf = k.copy(); Kf[0] *= sx; Kf[1] *= sy
res = {'K': Kf.tolist(), 'normal': n.tolist(), 'd': float(d), 'inlier_ratio': float(inl.mean()), 'plane_rmse_rel': rmse / float(np.median(z)),
       'cam_move_rel': [m / float(np.median(dep[0])) for m in move], 'cam_rot_deg': rot, 'proc_size': [w, h], 'time_s': round(time.time() - t0, 1)}
json.dump(res, open(out, 'w', encoding='utf-8'), indent=1)
ang = np.degrees(np.arccos(abs(n[2])))
print(f'DA3-BASE {N} frame {w}x{h} trong {res["time_s"]} s | mặt phẳng nghiêng {ang:.1f}° so với mặt ảnh, inlier {inl.mean():.0%} | camera xoay tối đa {max(rot):.2f}°, dịch {max(res["cam_move_rel"]):.3f}×độ sâu')
