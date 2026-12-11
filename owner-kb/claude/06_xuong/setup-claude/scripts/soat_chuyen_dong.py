# Soát CHUYỂN ĐỘNG bằng số liệu (tờ ảnh tĩnh không thấy được easing/nhịp).
# python soat_chuyen_dong.py <video.mp4> <out_prefix> [--w 270]
# Ra: <out>.png (đồ thị năng lượng + vận tốc + dấu vết cắt/đứng chết), <out>.json (số liệu + cảnh báo).
# Đo:
#  - flow: độ lớn optical flow trung bình (px/frame ở bản 270 rộng) → "tốc độ chuyển động" thật của khung
#  - diff: chênh lệch điểm ảnh giữa 2 frame → bắt vết cắt cứng (đỉnh nhọn) và chớp sáng
#  - jerk: đạo hàm của flow → tăng/giảm tốc đột ngột (easing gãy, linear dừng khựng)
# Cảnh báo:
#  - DEAD: ≥ 1.5 s gần như không có gì chuyển động (trừ đoạn cuối giữ logo)
#  - LINEAR: đoạn ≥ 12 frame flow gần như hằng số khác 0 → chuyển động đều (thiếu ease)
#  - STOP: flow tụt từ cao xuống ~0 trong 1 frame mà không phải vết cắt → dừng khựng (thiếu ease-out)
#  - CUT: vết cắt cứng; tính vận tốc trước/sau cắt → lệch nhiều = cắt không khớp chuyển động
import json, sys
import cv2
import numpy as np

src, out = sys.argv[1], sys.argv[2]
W = int(sys.argv[sys.argv.index('--w') + 1]) if '--w' in sys.argv else 270
cap = cv2.VideoCapture(src)
fps = cap.get(cv2.CAP_PROP_FPS) or 30
prev = None
flow_m, diff_m = [], []
while True:
    ok, fr = cap.read()
    if not ok:
        break
    h = int(fr.shape[0] * W / fr.shape[1])
    g = cv2.cvtColor(cv2.resize(fr, (W, h), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY)
    if prev is not None:
        fl = cv2.calcOpticalFlowFarneback(prev, g, None, 0.5, 3, 15, 3, 5, 1.2, 0)
        mag = np.sqrt(fl[..., 0] ** 2 + fl[..., 1] ** 2)
        # đo trên vùng có chi tiết (cạnh chữ/vật) như mắt người — mảng phẳng lớn không kéo điểm xuống
        gx = cv2.Sobel(g, cv2.CV_32F, 1, 0, ksize=3); gy = cv2.Sobel(g, cv2.CV_32F, 0, 1, ksize=3)
        tex = np.sqrt(gx * gx + gy * gy) > 24
        flow_m.append(float(np.mean(mag[tex])) if tex.sum() > 0.003 * tex.size else float(np.percentile(mag, 95)))
        diff_m.append(float(np.mean(cv2.absdiff(prev, g))))
    else:
        flow_m.append(0.0); diff_m.append(0.0)
    prev = g
cap.release()
F = np.array(flow_m); D = np.array(diff_m); n = len(F)
dur = n / fps

# vết cắt: diff nhọn (gấp 4 lần trung vị cửa sổ ±5 và > 12)
cuts = []
for i in range(2, n - 2):
    win = np.concatenate([D[max(0, i - 6):i], D[i + 1:i + 7]])
    if D[i] > 12 and D[i] > 4 * (np.median(win) + 0.5):
        cuts.append(i)
cutset = set(cuts)
# vận tốc quanh vết cắt (bỏ chính frame cắt)
cut_info = []
for c in cuts:
    vb = float(np.mean(F[max(1, c - 4):c - 1])) if c > 3 else 0.0
    va = float(np.mean(F[c + 1:min(n, c + 4)])) if c + 2 < n else 0.0
    cut_info.append({'t': round(c / fps, 2), 'f': c, 'v_truoc': round(vb, 2), 'v_sau': round(va, 2), 'lech': round(abs(vb - va), 2)})

warn = []
# DEAD: trung bình trượt 1.5 s của flow < 0.12 (gần như không thấy chuyển động), bỏ 1 s cuối (giữ logo)
still = F < 0.06
win = max(1, int(fps * 1.5))
roll = np.convolve(F, np.ones(win) / win, mode='same')
dead = roll < 0.12
i = 0
while i < n - int(fps):
    if dead[i]:
        j = i
        while j < n - int(fps) and dead[j]:
            j += 1
        if (j - i) / fps >= 1.0:
            warn.append({'loai': 'DEAD', 'tu': round(max(0, i - win / 2) / fps, 2), 'den': round(min(n, j + win / 2) / fps, 2), 'giai_thich': 'gần như không có gì chuyển động ≥1.5 s — thêm camera drift / chuyển động phụ / điều mới'})
        i = j
    else:
        i += 1
energy = float((F > 0.3).mean())
# LINEAR: ≥12 frame flow > 0.3 và hệ số biến thiên < 6%
for s in range(1, n - 12):
    seg = F[s:s + 12]
    if seg.min() > 0.3 and seg.std() / seg.mean() < 0.06 and not any((s + k) in cutset for k in range(12)):
        if not warn or warn[-1]['loai'] != 'LINEAR' or s / fps - warn[-1]['den'] > 0.2:
            warn.append({'loai': 'LINEAR', 'tu': round(s / fps, 2), 'den': round((s + 12) / fps, 2), 'giai_thich': 'tốc độ đều tăm tắp — thiếu ease in/out'})
        else:
            warn[-1]['den'] = round((s + 12) / fps, 2)
# STOP: tụt > 80 % trong 1 frame từ mức > 1.2 (không phải cắt)
for k in range(2, n):
    if F[k - 1] > 1.2 and F[k] < 0.2 * F[k - 1] and k not in cutset and (k - 1) not in cutset:
        warn.append({'loai': 'STOP', 'tu': round(k / fps, 2), 'den': round(k / fps, 2), 'giai_thich': 'dừng khựng — cần ease-out dài hơn'})

# đồ thị
Hh, Ww = 420, 1400
img = np.full((Hh, Ww, 3), 245, np.uint8)
def xs(i): return int(40 + (Ww - 60) * i / max(1, n - 1))
top = max(1e-3, np.percentile(F, 99) * 1.1)
for sec in range(int(dur) + 1):
    x = xs(sec * fps); cv2.line(img, (x, 20), (x, Hh - 30), (225, 225, 225), 1)
    cv2.putText(img, f'{sec}s', (x - 8, Hh - 10), cv2.FONT_HERSHEY_SIMPLEX, 0.35, (120, 120, 120), 1)
for w in warn:
    x0, x1 = xs(w['tu'] * fps), max(xs(w['den'] * fps), xs(w['tu'] * fps) + 2)
    col = {'DEAD': (190, 190, 255), 'LINEAR': (180, 230, 255), 'STOP': (150, 150, 255)}[w['loai']]
    cv2.rectangle(img, (x0, 20), (x1, Hh - 30), col, -1)
for c in cuts:
    cv2.line(img, (xs(c), 20), (xs(c), Hh - 30), (60, 60, 230), 1)
pts = np.array([[xs(i), int(Hh - 30 - (Hh - 60) * min(1, F[i] / top))] for i in range(n)], np.int32)
cv2.polylines(img, [pts], False, (40, 120, 40), 2)
cv2.putText(img, f'{src.split(chr(92))[-1]}  flow max {top:.2f}  | xanh=van toc, do=cat, hong=dung chet, vang=deu (linear)', (40, 14), cv2.FONT_HERSHEY_SIMPLEX, 0.4, (40, 40, 40), 1)
cv2.imwrite(out + '.png', img)

res = {'video': src, 'fps': fps, 'frames': n, 'duration': round(dur, 2),
       'flow_tb': round(float(F.mean()), 3), 'flow_p90': round(float(np.percentile(F, 90)), 3),
       'ti_le_dung_yen': round(float(still.mean()), 3), 'ti_le_co_nang_luong': round(energy, 3), 'so_cat': len(cuts), 'cuts': cut_info, 'canh_bao': warn}
json.dump(res, open(out + '.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f"{res['duration']}s · flow TB {res['flow_tb']} · đứng yên {res['ti_le_dung_yen']*100:.0f}% · có năng lượng {energy*100:.0f}% · {len(cuts)} cắt · " + ', '.join(f"{w['loai']} {w['tu']}-{w['den']}" for w in warn[:12]))
