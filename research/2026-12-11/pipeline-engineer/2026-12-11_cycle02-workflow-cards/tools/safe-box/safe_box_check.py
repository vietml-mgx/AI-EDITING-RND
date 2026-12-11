# -*- coding: utf-8 -*-
r"""
safe_box_check.py — kiểm bbox chữ (layer cần đọc) có nằm trong vùng an toàn 9:16 không.

PURPOSE  QC tự động cho agent trước khi xuất video dọc. Số lấy từ thẻ TYPE LAB typography.safe-zone-9x16 (L2 ads, L2 organic).
INPUTS   layout.json: {"width":1080,"height":1920,"platform":"ads-union|meta-ads|tiktok-ads|youtube-ads|organic","layers":[{"name","x","y","w","h","must_read":true}]}
         (x,y = góc trên trái ở frame lớn nhất của animation; px của khung thật — tự quy đổi nếu khung khác 1080×1920)
OUTPUTS  stdout + <layout>.safe-check.json: mỗi layer PASS/FAIL + cạnh vi phạm + px vi phạm.
DEPENDS  Python 3.12 stdlib.
USAGE    & $py safe_box_check.py layout.json      |   & $py safe_box_check.py --self-test
LIMITS   Chỉ kiểm hình chữ nhật trục thẳng; không tính chữ xoay/scale theo thời gian (đưa bbox lớn nhất vào); organic không có số chính thức của nền tảng (owner + vargHQ).
"""
import json, sys

# Boxes on 1080x1920: (left, top, right, bottom) of the ALLOWED area. Source: TYPE LAB typography.safe-zone-9x16 (2026-12-11).
BOXES = {
    "ads-union":   (120, 288, 888, 1248),   # worst case Meta/TikTok/YouTube ads (L2)
    "meta-ads":    (65, 269, 1015, 1248),   # 14 % top, 35 % bottom, 6 % sides (L2); right column 21 % W x 40 % H not modelled
    "tiktok-ads":  (120, 240, 960, 1260),   # 240 top, 660 bottom, 120 sides (L1)
    "youtube-ads": (48, 288, 888, 1248),    # 288/672/48/192 (L2)
    "organic":     (0, 0, 918, 1536),       # avoid bottom 20 % (y>1536) and right 15 % (x>918) (L2 owner+vargHQ)
}
EDGE_MIN_PX = 60  # vargHQ: >= 60 px from frame edge


def check(layout):
    W, H = layout.get("width", 1080), layout.get("height", 1920)
    sx, sy = 1080 / W, 1920 / H
    L, T, R, B = BOXES[layout.get("platform", "ads-union")]
    res = []
    for ly in layout["layers"]:
        if not ly.get("must_read", True):
            continue
        x0, y0 = ly["x"] * sx, ly["y"] * sy
        x1, y1 = x0 + ly["w"] * sx, y0 + ly["h"] * sy
        v = {}
        if x0 < max(L, EDGE_MIN_PX): v["left"] = round(max(L, EDGE_MIN_PX) - x0)
        if y0 < max(T, EDGE_MIN_PX): v["top"] = round(max(T, EDGE_MIN_PX) - y0)
        if x1 > min(R, 1080 - EDGE_MIN_PX): v["right"] = round(x1 - min(R, 1080 - EDGE_MIN_PX))
        if y1 > min(B, 1920 - EDGE_MIN_PX): v["bottom"] = round(y1 - min(B, 1920 - EDGE_MIN_PX))
        res.append({"name": ly["name"], "pass": not v, "violations_px_at_1080x1920": v})
    return res


def self_test():
    T = [
        ("subtitle y 1056-1190 ads-union PASS", {"platform": "ads-union", "layers": [{"name": "sub", "x": 192, "y": 1056, "w": 696, "h": 134}]}, True),
        ("L9 lockup y 154-230 ads FAIL top", {"platform": "ads-union", "layers": [{"name": "l9", "x": 300, "y": 154, "w": 480, "h": 76}]}, False),
        ("L9 lockup organic PASS", {"platform": "organic", "layers": [{"name": "l9", "x": 300, "y": 154, "w": 480, "h": 76}]}, True),
        ("CTA y 1500 ads FAIL bottom", {"platform": "ads-union", "layers": [{"name": "cta", "x": 200, "y": 1500, "w": 600, "h": 100}]}, False),
        ("CTA y 1500 organic PASS (<=1536)", {"platform": "organic", "layers": [{"name": "cta", "x": 200, "y": 1400, "w": 600, "h": 100}]}, True),
        ("720x1280 scaled subtitle PASS", {"width": 720, "height": 1280, "platform": "ads-union", "layers": [{"name": "sub", "x": 128, "y": 704, "w": 464, "h": 89}]}, True),
        ("full-width text ads FAIL sides", {"platform": "ads-union", "layers": [{"name": "w", "x": 40, "y": 900, "w": 1000, "h": 100}]}, False),
    ]
    ok = 0
    for name, lay, exp in T:
        r = check(lay)[0]["pass"]
        ok += r == exp
        print(("PASS " if r == exp else "FAIL ") + name)
    print(f"{ok}/{len(T)} PASS")
    return 0 if ok == len(T) else 1


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "--self-test":
        sys.exit(self_test())
    p = sys.argv[1]
    lay = json.load(open(p, encoding="utf-8"))
    r = check(lay)
    json.dump(r, open(p + ".safe-check.json", "w", encoding="utf-8"), indent=1)
    for x in r:
        print(("PASS " if x["pass"] else "FAIL ") + x["name"] + " " + json.dumps(x["violations_px_at_1080x1920"]))
    sys.exit(0 if all(x["pass"] for x in r) else 1)
