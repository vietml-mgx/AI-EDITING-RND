# Chuẩn bị bản cắt thô của Việt: xuất frame 540×960 (cho matte + dò điểm cắt), dò điểm cắt hình, đo hộp đầu người từ matte.
# python prep_cut.py frames <video> <dir>            → xuất jpg + dò điểm cắt (in ra + cuts.json)
# python prep_cut.py heads  <matte_dir> <cuts.json> <out.json> → mỗi shot: đỉnh đầu, mép trái/phải đầu, tâm (toạ độ khung 1080×1920)
import sys, os, json
import cv2
import numpy as np

mode = sys.argv[1]
if mode == "frames":
    vid, out = sys.argv[2], sys.argv[3]
    os.makedirs(out, exist_ok=True)
    cap = cv2.VideoCapture(vid)
    prev, i, diffs = None, 0, []
    while True:
        ok, im = cap.read()
        if not ok:
            break
        sm = cv2.resize(im, (540, 960), interpolation=cv2.INTER_AREA)
        cv2.imencode(".jpg", sm, [cv2.IMWRITE_JPEG_QUALITY, 92])[1].tofile(os.path.join(out, f"f{i:05d}.jpg"))
        g = cv2.resize(sm, (54, 96)).astype(np.float32)
        diffs.append(0 if prev is None else float(np.mean(np.abs(g - prev))))
        prev = g; i += 1
    d = np.array(diffs)
    thr = max(12.0, d.mean() + 6 * d.std())
    cuts = [int(k) for k in np.where(d > thr)[0]]
    print("frames", i, "nguong", round(thr, 1), "diem cat:", cuts, [round(float(d[k]), 1) for k in cuts])
    json.dump({"n": i, "cuts": cuts}, open(os.path.join(os.path.dirname(out.rstrip("\\/")), "cuts.json"), "w"))
else:
    mdir, cj, outp = sys.argv[2], sys.argv[3], sys.argv[4]
    C = json.load(open(cj))
    edges = [0] + C["cuts"] + [C["n"]]
    res = []
    for a, b in zip(edges[:-1], edges[1:]):
        tops, lefts, rights, cxs = [], [], [], []
        for f in range(a, b, 3):
            m = cv2.imdecode(np.fromfile(os.path.join(mdir, f"a{f:05d}.png"), np.uint8), cv2.IMREAD_GRAYSCALE)
            if m is None:
                continue
            rows = np.where((m > 128).sum(axis=1) > 12)[0]
            if len(rows) == 0:
                continue
            top = int(rows[0])
            # đầu: dải 60 px (≈120 px khung 1080) dưới đỉnh đầu
            band = m[top + 20:top + 110] > 128
            cols = np.where(band.sum(axis=0) > 8)[0]
            if len(cols) == 0:
                continue
            tops.append(top * 2); lefts.append(int(cols[0]) * 2); rights.append(int(cols[-1]) * 2); cxs.append(int((cols[0] + cols[-1])))
        if not tops:
            continue
        r = {"f0": a, "f1": b, "top": int(np.percentile(tops, 10)), "top_med": int(np.median(tops)), "left": int(np.percentile(lefts, 10)), "right": int(np.percentile(rights, 90)), "cx": int(np.median(cxs))}
        r["shot"] = "C" if r["right"] - r["left"] > 380 else "W"
        res.append(r)
        print(r)
    json.dump(res, open(outp, "w"), indent=1)
