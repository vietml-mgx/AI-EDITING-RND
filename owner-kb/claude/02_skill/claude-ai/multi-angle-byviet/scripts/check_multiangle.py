#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
check_multiangle.py — kiểm lỗi một prompt multi-angle trước khi giao (multi-angle-byviet).

Kiểm:
  LỖI      placeholder <<<...>>> · tên hãng máy/ống/phim · mốc thời gian đứt, chồng, lệch thời lượng
  CẢNH BÁO ký tự ngoặc Seedance 2.5 dành riêng ( ) < > { } 【 】 · số shot / số cú cắt khai báo không
           khớp · thiếu câu khóa (thời gian, chạy lại, thế giới, trạng thái, đếm) · nhiều câu phủ định ·
           từ vi phạm luật góc máy của tác giả (chính diện, đặt giữa, đối xứng, nhìn ống kính) · shot thiếu
           BACKGROUND / ống kính / neo diễn xuất gốc · từ phá khóa thời gian · tag @ dùng mà không khai báo
           hoặc khai báo mà không dùng · thiếu khối OUTPUT, FIRST FRAME, POSITIVE CONSTRAINTS
  THÔNG TIN số shot, độ dài shot, số ký tự

Cách dùng:
  python3 check_multiangle.py prompt.txt [--duration 30]
  cat prompt.txt | python3 check_multiangle.py -
Mã thoát: 1 nếu có LỖI, 0 nếu chỉ có cảnh báo hoặc sạch.
"""
import argparse
import re
import sys

NUM_WORDS = {w: i for i, w in enumerate(
    "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen "
    "sixteen seventeen eighteen nineteen twenty".split())}
NUM_RE = r"(\d{1,2}|" + "|".join(NUM_WORDS) + r")"

BRANDS = ["ARRI", "Alexa", "Panavision", "Cooke", "Zeiss", "Leica", "Kodak", "Fujifilm", "Fuji",
          "Vision3", "Portra", "Ektachrome", "CineStill", "Blackmagic", "Hasselblad", "Canon", "Nikon",
          "Sony", "Panasonic", "Lumix", "GoPro", "DJI", "iPhone", "Helios", "Angenieux", "Angénieux",
          "Sigma", "Tokina", "IMAX", "Komodo", "V-Raptor"]

PIPE_HDR = re.compile(r"^\s*(\d{1,2})\s*\|\s*(\d+(?:\.\d+)?)\s*[-–—]\s*(\d+(?:\.\d+)?)\s*"
                      r"(?:s|sec|secs|seconds)?\s*(?:\||$)", re.I)
TIME_HDR = re.compile(r"^\s*\[?(\d+(?:\.\d+)?)\s*[-–—]\s*(\d+(?:\.\d+)?)\]?\s*(?:s|sec|secs|seconds)\b(.*)$", re.I)
SHOT_NUM = re.compile(r"SHOT\s*(\d{1,2})", re.I)
SECTION = re.compile(r"^[A-Z][A-Z0-9 &/:,'\-—–]{3,}$")

LOCKS = {
    "khóa thời gian (output t = reference t)": r"reference time|output time|same moment|simultaneous",
    "chặn chạy lại diễn xuất ở cú cắt": r"restart|mid-action|joins? the performance|nothing restarts",
    "khóa thế giới (vị trí thật ≠ vị trí màn hình)": r"physical (place|position)|belong\w* to the world|screen position",
    "khóa trạng thái đạo cụ qua cú cắt": r"object states?|states?[^.]{0,40}(cut|continu)",
    "đếm chính xác số người / vật": r"\bexactly\s+" + NUM_RE + r"\b",
}

PROJECT_WORDS = [
    (r"\bfrontal\b|\bhead-on\b|facing the camera", "góc chính diện"),
    (r"\bcent(?:ered|red)\b|\bdead cent(?:er|re)\b", "đặt giữa khung"),
    (r"symmetr", "đối xứng"),
    (r"into the (?:lens|camera)|(?:toward|towards|at) the camera", "nhìn vào ống kính / máy"),
]

TIME_BREAK = r"slow[- ]?motion|speed ramp|time-?lapse|hyperlapse|bullet time|freeze|rewind|reverse playback"
NEGATION = r"\b(no|not|never|without|zero|only|nor)\b"
QUALITY_SPAM = r"\b8K\b|\b4K\b|masterpiece|ultra[- ]?HD|hyper[- ]?detailed|best quality|award[- ]winning"
LENS = r"field of view|°|\bdegree|\bmm\b|wide-angle|wide angle|telephoto|long lens|macro|\blens\b"
PERF = r"\bfollow\b|\boriginal\b|reference|@\w+"


def read_text(path):
    if path == "-":
        return sys.stdin.read()
    with open(path, encoding="utf-8") as fh:
        return fh.read()


def to_int(tok):
    tok = tok.lower()
    return int(tok) if tok.isdigit() else NUM_WORDS.get(tok)


def parse_shots(lines):
    shots = []
    for i, ln in enumerate(lines):
        m = PIPE_HDR.match(ln)
        if m:
            shots.append({"line": i, "num": int(m.group(1)), "a": float(m.group(2)), "b": float(m.group(3)),
                          "raw_a": m.group(2), "raw_b": m.group(3)})
            continue
        m = TIME_HDR.match(ln)
        if m:
            n = SHOT_NUM.search(m.group(3) or "")
            shots.append({"line": i, "num": int(n.group(1)) if n else None, "a": float(m.group(1)),
                          "b": float(m.group(2)), "raw_a": m.group(1), "raw_b": m.group(2)})
    for k, sh in enumerate(shots):
        end = shots[k + 1]["line"] if k + 1 < len(shots) else len(lines)
        for j in range(sh["line"] + 1, end):
            if SECTION.match(lines[j].strip()) and not PIPE_HDR.match(lines[j]) and not TIME_HDR.match(lines[j]):
                end = j
                break
        sh["text"] = "\n".join(lines[sh["line"]:end])
    return shots


def sentences(text):
    return [s.strip() for s in re.split(r"(?<=[.!?])\s+|\n+", text) if s.strip()]


def main():
    ap = argparse.ArgumentParser(description="Kiểm prompt multi-angle")
    ap.add_argument("file")
    ap.add_argument("--duration", type=float, default=None, help="thời lượng output (s) nếu prompt không ghi")
    args = ap.parse_args()
    text = read_text(args.file)
    lines = text.splitlines()
    errors, warns, infos, oks = [], [], [], []

    # ---------- placeholder, brand, brackets
    ph = re.findall(r"<<<[^>]*>>>", text)
    if ph:
        errors.append(f"Placeholder {sorted(set(ph))} ×{len(ph)} — đổi về tag @ (V3 6.1) và gửi bảng đối chiếu.")
    found_brands = sorted({b for b in BRANDS if re.search(r"(?<![\w-])" + re.escape(b) + r"(?![\w-])", text)})
    if found_brands:
        errors.append(f"Tên hãng trong prompt: {', '.join(found_brands)} — mô tả kết quả quang học thay vì tên (V3 0.13).")
    reserved = {c: text.count(c) for c in "()<>{}【】" if text.count(c)}
    if reserved:
        warns.append("Ký tự Seedance 2.5 dành riêng — ( ) nhạc, < > hiệu ứng âm thanh, { } thoại, 【 】 phụ đề: "
                     + ", ".join(f"'{c}'×{n}" for c, n in reserved.items()) + " — thay bằng dấu phẩy, hai chấm, gạch ngang.")

    # ---------- shots & timecodes
    shots = parse_shots(lines)
    first_hdr = shots[0]["line"] if shots else len(lines)
    head = "\n".join(lines[:first_hdr])
    declared = args.duration
    if declared is None:
        vals = [float(x) for x in re.findall(r"(\d+(?:\.\d+)?)[\s-]*(?:second|seconds|sec)\b", head)]
        vals = [v for v in vals if 3 <= v <= 120]
        declared = max(vals) if vals else None
    if not shots:
        errors.append("Không tìm thấy tiêu đề shot có mốc thời gian (dạng 'NN | 0.000–2.500 seconds | ...' "
                      "hoặc '[0.0–2.5]s — SHOT 1 — ...').")
    else:
        nums = [s["num"] for s in shots]
        if all(n is not None for n in nums) and nums != list(range(nums[0], nums[0] + len(nums))):
            errors.append(f"Số thứ tự shot không liên tục: {nums}")
        if abs(shots[0]["a"]) > 1e-6:
            errors.append(f"Shot đầu bắt đầu ở {shots[0]['a']} s, không phải 0.")
        for k in range(len(shots) - 1):
            if abs(shots[k]["b"] - shots[k + 1]["a"]) > 0.0005:
                errors.append(f"Mốc đứt/chồng giữa shot {shots[k]['num']} (hết {shots[k]['b']}) "
                              f"và shot {shots[k + 1]['num']} (bắt đầu {shots[k + 1]['a']}).")
        for s in shots:
            if s["b"] <= s["a"]:
                errors.append(f"Shot {s['num']}: mốc kết thúc ≤ mốc bắt đầu.")
        if declared is not None and abs(shots[-1]["b"] - declared) > 0.0005:
            errors.append(f"Mốc cuối {shots[-1]['b']} s ≠ thời lượng khai báo {declared} s.")
        precs = {len(x.split(".")[1]) if "." in x else 0 for s in shots for x in (s["raw_a"], s["raw_b"])}
        if len(precs) > 1:
            warns.append(f"Mốc thời gian dùng nhiều độ chính xác khác nhau {sorted(precs)} chữ số thập phân — thống nhất một kiểu.")
        durs = [(s["num"], round(s["b"] - s["a"], 3)) for s in shots]
        short = [f"{n} ({d} s)" for n, d in durs if d < 1.2]
        long_ = [f"{n} ({d} s)" for n, d in durs if d > 8.0]
        if short:
            warns.append("Shot dưới 1.2 s dễ bị model nuốt: " + ", ".join(short))
        if long_:
            warns.append("Shot dài hơn 8 s — với multi-angle nên tách hoặc kiểm lý do: " + ", ".join(long_))
        dmin = min(durs, key=lambda z: z[1])
        dmax = max(durs, key=lambda z: z[1])
        infos.append(f"{len(shots)} shot · {shots[0]['a']:.3f}→{shots[-1]['b']:.3f} s · trung bình "
                     f"{(shots[-1]['b'] - shots[0]['a']) / len(shots):.2f} s · ngắn nhất shot {dmin[0]} ({dmin[1]} s)"
                     f" · dài nhất shot {dmax[0]} ({dmax[1]} s)")
        m = re.search(NUM_RE + r"\s+(?:camera\s+)?(?:shots|setups)\b", head, re.I)
        if m and to_int(m.group(1)) not in (None, len(shots)):
            warns.append(f"Khai báo {m.group(1)} shot nhưng đếm được {len(shots)} tiêu đề shot.")
        m = re.search(NUM_RE + r"\s+(?:clean\s+)?(?:hard\s+)?cuts\b", head, re.I)
        if m and to_int(m.group(1)) not in (None, len(shots) - 1):
            warns.append(f"Khai báo {m.group(1)} cú cắt nhưng {len(shots)} shot cần {len(shots) - 1} cú cắt.")
        hard = len(re.findall(r"hard cut", "\n".join(s["text"] for s in shots[1:]), re.I))
        if hard < len(shots) - 1:
            warns.append(f"Chỉ {hard}/{len(shots) - 1} shot (từ shot 2) mở bằng 'Hard cut' hoặc kiểu cắt rõ ràng.")
        miss_bg = [str(s["num"]) for s in shots if not re.search(r"\bBACKGROUND\b", s["text"])]
        if miss_bg:
            warns.append("Shot thiếu dòng BACKGROUND (V3 6.4): " + ", ".join(miss_bg))
        miss_lens = [str(s["num"]) for s in shots if not re.search(LENS, s["text"], re.I)]
        if miss_lens:
            warns.append("Shot không ghi ống kính / FOV: " + ", ".join(miss_lens))
        miss_perf = [str(s["num"]) for s in shots if not re.search(PERF, s["text"], re.I)]
        if miss_perf:
            warns.append("Shot không neo vào diễn xuất của video gốc (follow / original / @tag): " + ", ".join(miss_perf))

    # ---------- lock phrases
    for name, pat in LOCKS.items():
        if re.search(pat, text, re.I):
            oks.append(f"Có câu {name}.")
        else:
            warns.append(f"Thiếu câu {name}.")

    # ---------- negatives
    allowed_tail = r"music|subtitle|narration|voice-?over|watermark|logo|on-screen text|\btext\b|cloned|duplicated|added words"
    negs = [s for s in sentences(text)
            if re.match(r"^(?:[-•]\s*)?(Do not|Don't|Never|No |Avoid|Without)\b", s)
            and not (re.search(allowed_tail, s, re.I) and len(s.split()) <= 12)]
    if len(negs) >= 3:
        warns.append(f"{len(negs)} câu mở bằng phủ định — V3 0.7: viết khẳng định, phủ định chỉ là đuôi khóa ngắn; "
                     "Seedance 2.5 chỉ chắc ăn với phủ định cho phụ đề và âm thanh. Ví dụ: "
                     + " | ".join(n[:70] for n in negs[:4]))

    # ---------- project angle rules
    for pat, label in PROJECT_WORDS:
        hits = []
        for s in shots or []:
            if re.search(pat, s["text"], re.I):
                hits.append(str(s["num"]))
        rest = re.findall(pat, head, re.I)
        if hits or rest:
            where = ("shot " + ", ".join(hits)) if hits else "phần đầu"
            warns.append(f"Từ '{label}' ở {where} — luật tác giả: chỉ giữ nếu chủ ý (ghi rõ lý do trong ghi chú giao hàng).")

    # ---------- time-breaking words, quality spam
    tb = [s for s in sentences(text) if re.search(TIME_BREAK, s, re.I) and not re.search(NEGATION, s, re.I)]
    if tb:
        warns.append("Từ phá khóa thời gian (slow motion, freeze, timelapse…) không kèm phủ định: "
                     + " | ".join(t[:70] for t in tb[:3]))
    qs = sorted(set(re.findall(QUALITY_SPAM, text, re.I)))
    if qs:
        warns.append(f"Tính từ chất lượng rỗng: {', '.join(qs)} — để độ phân giải ở cài đặt, không ở prompt.")

    # ---------- tags
    tags_all = set(re.findall(r"@[A-Za-z0-9_]+", text))
    defined = set()
    in_ref = False
    for ln in lines:
        st = ln.strip()
        if SECTION.match(st):
            in_ref = "REFERENCE" in st.upper()
            continue
        if in_ref and st.startswith("@"):
            defined.add(re.match(r"@[A-Za-z0-9_]+", st).group(0))
    if tags_all:
        undefined = sorted(t for t in tags_all if defined and t not in defined)
        if undefined:
            warns.append("Tag dùng nhưng không khai báo ở REFERENCE: " + ", ".join(undefined))
        body = "\n".join(s["text"] for s in shots) if shots else text
        unused = sorted(t for t in defined if t not in body)
        if unused:
            warns.append("Tag khai báo nhưng không shot nào gọi tên: " + ", ".join(unused)
                         + " — gọi tag ngay trong shot nơi nhân vật / vật đó xuất hiện để mỗi shot tự đủ.")
        oks.append("Tag: " + ", ".join(sorted(tags_all)))

    # ---------- blocks
    first = next((ln.strip() for ln in lines if ln.strip()), "")
    if "OUTPUT" not in first.upper():
        warns.append("Prompt không mở bằng khối OUTPUT — NON-NEGOTIABLE (V3 0.5).")
    if not re.search(r"VERY FIRST FRAME", text, re.I):
        warns.append("Thiếu câu 'THE VERY FIRST FRAME OF THE CLIP IS THIS:' ở shot 1 (V3 6.4).")
    if not re.search(r"POSITIVE CONSTRAINTS", text):
        warns.append("Thiếu khối POSITIVE CONSTRAINTS ở cuối (V3 8.6).")
    infos.append(f"{len(text):,} ký tự · {len(text.split()):,} từ")

    # ---------- report
    name = "stdin" if args.file == "-" else args.file
    print(f"== check_multiangle — {name} ==")
    print(f"❌ LỖI ({len(errors)})")
    for e in errors:
        print("  - " + e)
    print(f"⚠️  CẢNH BÁO ({len(warns)})")
    for w in warns:
        print("  - " + w)
    print("ℹ️  THÔNG TIN")
    for i in infos:
        print("  - " + i)
    if oks:
        print("✅ ĐẠT")
        for o in oks:
            print("  - " + o)
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
