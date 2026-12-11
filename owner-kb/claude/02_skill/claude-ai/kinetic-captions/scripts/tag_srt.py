"""
tag_srt.py — Chuẩn hoá SRT có sẵn (Whisper, CapCut, Premiere...) để Remotion dựng chữ động.

Làm 3 việc:
  1. Tách cue nhiều chữ (SRT theo câu) thành từng từ, chia thời gian theo độ dài chữ.
  2. Giữ ranh giới câu: chèn khoảng lặng >= 260ms giữa hai cue gốc => Remotion hiểu là sang "trang" mới.
  3. Gắn thẻ từ khoá: --key "vài dòng code" -> <i>…</i>,  --depth "Remotion" -> <b>…</b>

Ví dụ:
  python3 tag_srt.py --in whisper.srt --out public/captions.srt \\
      --key "vài dòng code" --key "lời nói" --depth "Remotion"
  python3 tag_srt.py --in capcut.srt --out public/captions.srt --keys-file keywords.txt

keywords.txt: mỗi dòng một cụm; dòng bắt đầu bằng "!" là từ khoá chiều sâu (ví dụ: !Remotion).
Chỉ gắn theo ngữ cảnh: đặt phần cần gắn trong [ ] — "mang [AI]" chỉ gắn chữ AI đứng sau "mang".
Khớp từ không phân biệt hoa thường và bỏ qua dấu câu, nhưng PHÂN BIỆT dấu tiếng Việt.
"""
import argparse
import re
from pathlib import Path

PAGE_GAP_MS = 260


def to_ms(t):
    hms, ms = t.strip().replace(".", ",").split(",")
    h, m, s = map(int, hms.split(":"))
    return ((h * 60 + m) * 60 + s) * 1000 + int(ms)


def ts(ms):
    ms = max(0, round(ms))
    h, ms = divmod(ms, 3_600_000)
    m, ms = divmod(ms, 60_000)
    s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"


def norm(w):
    return re.sub(r"[^\wÀ-ỹđĐ]", "", w).lower()


def read_cues(text):
    cues = []
    for block in re.split(r"\n\s*\n", text.replace("\r", "").strip()):
        lines = block.strip().split("\n")
        ti = next((i for i, l in enumerate(lines) if "-->" in l), None)
        if ti is None:
            continue
        a, b = lines[ti].split("-->")
        body = re.sub(r"<[^>]+>", "", " ".join(lines[ti + 1:])).strip()
        if body:
            cues.append([to_ms(a), to_ms(b), body.split()])
    return cues


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--in", dest="src", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--key", action="append", default=[], help="cụm từ khoá (lặp lại được)")
    ap.add_argument("--depth", action="append", default=[], help="từ khoá chiều sâu (lặp lại được)")
    ap.add_argument("--keys-file")
    args = ap.parse_args()

    keys, depths = list(args.key), list(args.depth)
    if args.keys_file:
        for line in Path(args.keys_file).read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if line:
                (depths if line.startswith("!") else keys).append(line.lstrip("!").strip())

    cues = read_cues(Path(args.src).read_text(encoding="utf-8"))
    words = []  # [start, end, text, style]
    for ci, (start, end, toks) in enumerate(cues):
        nxt = cues[ci + 1][0] if ci + 1 < len(cues) else None
        if nxt is not None and nxt - end < PAGE_GAP_MS and len(toks) > 1:
            end = max(start + 120 * len(toks), nxt - PAGE_GAP_MS)  # tạo khoảng lặng => trang mới
        total = sum(len(t) for t in toks) or 1
        cur = start
        for t in toks:
            d = (end - start) * len(t) / total
            words.append([cur, cur + d, t, "n"])
            cur += d

    normed = [norm(w[2]) for w in words]
    missing = []
    for phrases, style in ((keys, "i"), (depths, "b")):
        for ph in phrases:
            toks = ph.replace("[", " [ ").replace("]", " ] ").split()
            target, mark, inside = [], [], "[" not in toks
            for t in toks:
                if t in "[]":
                    inside = t == "["
                    continue
                target.append(norm(t))
                mark.append(inside)
            hits = [i for i in range(len(words) - len(target) + 1) if normed[i:i + len(target)] == target]
            if not hits:
                missing.append(ph)
            for i in hits:
                for k in range(len(target)):
                    if mark[k]:
                        words[i + k][3] = style

    out = []
    for i, (a, b, t, st) in enumerate(words, 1):
        body = f"<i>{t}</i>" if st == "i" else f"<b>{t}</b>" if st == "b" else t
        out.append(f"{i}\n{ts(a)} --> {ts(b)}\n{body}\n")
    Path(args.out).parent.mkdir(parents=True, exist_ok=True)
    Path(args.out).write_text("\n".join(out), encoding="utf-8")
    print(f"{len(cues)} cue gốc -> {len(words)} từ. Đã ghi {args.out}")
    if missing:
        print("⚠ Không tìm thấy trong lời thoại (kiểm tra chính tả/dấu):", ", ".join(missing))


if __name__ == "__main__":
    main()
