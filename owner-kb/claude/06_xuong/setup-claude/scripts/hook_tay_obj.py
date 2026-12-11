# Tách ĐỒ VẬT khỏi BÀN TAY trong 4 ảnh cánh tay (để chỉ đồ vật tan thành bụi, tay ở lại — như ref 069).
# python -I hook_tay_obj.py <public_dir>
#   đọc public_dir/tay/arm{1..4}.png + tay.json → ghi tay/arm{n}_hand.png, tay/arm{n}_obj.png, cập nhật tay.json (hand, obj, particles)
import sys, os, json
import numpy as np
import cv2

pub = sys.argv[1]
J = json.load(open(os.path.join(pub, 'tay.json'), encoding='utf-8'))

def rd(p):
    return cv2.imdecode(np.fromfile(p, dtype=np.uint8), cv2.IMREAD_UNCHANGED)

def wr(p, img):
    ok, buf = cv2.imencode('.png', img)
    buf.tofile(p)

# vùng chứa đồ vật trong toạ độ ảnh cánh tay (x0, y0, x1, y1) — đo trên ảnh lưới
BOX = [(125, 0, 275, 145), (25, 190, 305, 475), (110, 0, 372, 310), (275, 155, 476, 333)]

for i, a in enumerate(J['arms']):
    img = rd(os.path.join(pub, a['file']))
    bgr, al = img[..., :3], img[..., 3].astype(np.float32) / 255
    hsv = cv2.cvtColor(bgr, cv2.COLOR_BGR2HSV)
    h, s, v = hsv[..., 0].astype(int), hsv[..., 1].astype(int), hsv[..., 2].astype(int)
    skin = (((h <= 22) | (h >= 165)) & (s >= 35) & (s <= 190) & (v >= 70))
    x0, y0, x1, y1 = BOX[i]
    inbox = np.zeros(al.shape, bool)
    inbox[y0:y1, x0:x1] = True
    obj = (inbox & ~skin & (al > 0.3))
    if i == 1:  # tai nghe tím/trắng: bỏ phần ống tay áo đen lọt vào khung
        obj &= v >= 75
    obj = obj.astype(np.uint8)
    obj = cv2.morphologyEx(obj, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))
    obj = cv2.morphologyEx(obj, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    n, lab, st, _ = cv2.connectedComponentsWithStats(obj, 8)
    keep = np.zeros_like(obj)
    for k in range(1, n):
        if st[k, cv2.CC_STAT_AREA] >= 300:
            keep[lab == k] = 1
    # v6c: viền mờ của đồ vật (điểm KHÔNG phải da sát vật) cũng thuộc đồ vật → không còn vệt/mảnh sót trên tay
    near = cv2.dilate(keep, np.ones((11, 11), np.uint8)).astype(bool)
    keep = (keep.astype(bool) | (near & ~skin & (al > 0.02))).astype(np.uint8)
    # mảnh lẻ tách rời khỏi cánh tay chính trong lớp tay → chuyển sang đồ vật
    hand_bin = ((al > 0.05) & ~keep.astype(bool)).astype(np.uint8)
    nh, lh, sh, _ = cv2.connectedComponentsWithStats(hand_bin, 8)
    if nh > 2:
        big = 1 + int(np.argmax(sh[1:, cv2.CC_STAT_AREA]))
        for k in range(1, nh):
            if k != big:
                keep[lh == k] = 1
    keep = cv2.dilate(keep, np.ones((3, 3), np.uint8)).astype(np.float32)
    keep = cv2.GaussianBlur(keep, (0, 0), 1.2)
    om = np.clip(keep, 0, 1) * al
    hm = al * (1 - np.clip(keep, 0, 1))
    base = a['file'][:-4]
    wr(os.path.join(pub, base + '_obj.png'), np.dstack([bgr, (om * 255).astype(np.uint8)]))
    wr(os.path.join(pub, base + '_hand.png'), np.dstack([bgr, (hm * 255).astype(np.uint8)]))
    a['obj'] = base + '_obj.png'
    a['hand'] = base + '_hand.png'
    # v9 (Việt: CẢ cánh tay tan thành bụi): hạt lấy từ toàn bộ cánh tay + đồ vật; đồ vật dày hơn chút (vật vỡ vụn nhiều)
    rng = np.random.default_rng(31 + i)
    cand_arm = np.argwhere((al > 0.5) & (om <= 0.5))
    cand_obj = np.argwhere(om > 0.5)
    n_obj = min(len(cand_obj), 1000)
    n_arm = min(len(cand_arm), 2000)
    sel = np.concatenate([
        cand_obj[rng.choice(len(cand_obj), size=n_obj, replace=False)] if n_obj else np.zeros((0, 2), int),
        cand_arm[rng.choice(len(cand_arm), size=n_arm, replace=False)] if n_arm else np.zeros((0, 2), int),
    ])
    sel = sel[rng.permutation(len(sel))]
    a['particles'] = [[int(x + a['x']), int(y + a['y']), *[int(c) for c in bgr[y, x][::-1]]] for y, x in sel]
    print(base, 'obj px', int((om > 0.5).sum()), 'particles', len(a['particles']))

json.dump(J, open(os.path.join(pub, 'tay.json'), 'w', encoding='utf-8'))
