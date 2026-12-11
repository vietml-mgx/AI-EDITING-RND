"""
make_srt.py — Chuyển kịch bản (script.txt) thành phụ đề cho Remotion.

Đầu ra:
  public/captions.srt          SRT theo TỪNG TỪ (word-level) -> Remotion đọc để dựng chữ
  public/captions_phrases.srt  SRT theo CÂU (phrase-level)   -> dùng cho CapCut/Premiere nếu cần

Quy ước đánh dấu trong SRT word-level:
  <i>từ</i>  = từ khoá (chữ to, nghiêng, phát sáng)
  <b>từ</b>  = từ khoá chiều sâu (chữ khổng lồ nằm sau người nói)
  Khoảng lặng >= 250ms giữa hai từ = sang "trang" chữ mới
  -> Quy ước này giống hệt dữ liệu Whisper xuất ra, nên khi có giọng thật
     bạn chỉ cần thay file captions.srt là Remotion tự dựng lại.

Cách chạy:
  python3 make_srt.py --script script.txt --out public/captions.srt --duration 25
  python3 make_srt.py --script script.txt --out public/captions.srt --rate 4.3   # không ép thời lượng
"""
import argparse
import re
from pathlib import Path


# Số âm tiết khi đọc các từ tiếng Anh / viết tắt (tiếng Việt: 1 chữ = 1 âm tiết)
SYLLABLES = {
    "kinetic": 3, "typography": 4, "after": 2, "effects": 2,
    "keyframe": 2, "srt": 3, "remotion": 3, "code": 1, "file": 1, "video": 2,
}

LEAD_IN = 0.35      # giây im lặng trước câu đầu
TAIL = 1.40         # giây giữ chữ cuối trước khi hết video
PAGE_PAUSE = 0.38   # nghỉ giữa các trang (phải > 0.25 để Remotion nhận ra trang mới)
LONG_PAUSE = 0.80   # nghỉ dài: kết thúc dòng bằng "//" trong script.txt


def syllables(word: str) -> int:
    w = re.sub(r"[^\wÀ-ỹ]", "", word.lower())
    if w in SYLLABLES:
        return SYLLABLES[w]
    if re.search(r"[À-ỹđ]", w) or len(w) <= 4:
        return 1
    return max(1, len(re.findall(r"[aeiouy]+", w)))


def parse_line(line: str):
    """'chỉ với [vài dòng code]' -> [('chỉ','n'),('với','n'),('vài','i'),...]"""
    tokens = []
    for m in re.finditer(r"\[([^\]]+)\]|\{([^}]+)\}|(\S+)", line):
        if m.group(1):
            tokens += [(w, "i") for w in m.group(1).split()]
        elif m.group(2):
            tokens += [(w, "b") for w in m.group(2).split()]
        else:
            tokens.append((m.group(3), "n"))
    return tokens


def ts(sec: float) -> str:
    ms = max(0, round(sec * 1000))
    h, ms = divmod(ms, 3_600_000)
    m, ms = divmod(ms, 60_000)
    s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--script", default="script.txt")
    ap.add_argument("--out", default="public/captions.srt", help="SRT theo từng từ cho Remotion")
    ap.add_argument("--duration", type=float, help="ép tổng thời lượng video (giây)")
    ap.add_argument("--rate", type=float, default=4.3, help="âm tiết/giây khi không có --duration")
    args = ap.parse_args()

    lines = [l.strip() for l in Path(args.script).read_text(encoding="utf-8").splitlines()
             if l.strip() and not l.lstrip().startswith("#")]
    long_after = [l.endswith("//") for l in lines]
    pages = [parse_line(l.rstrip("/ ").strip()) for l in lines]

    total_syl = sum(syllables(w) for p in pages for w, _ in p)
    pauses = [LONG_PAUSE if long_after[i] else PAGE_PAUSE for i in range(len(pages) - 1)]
    if args.duration:
        speech_time = args.duration - LEAD_IN - TAIL - sum(pauses)
        unit = speech_time / total_syl  # giây cho mỗi âm tiết
    else:
        unit = 1 / args.rate
        args.duration = LEAD_IN + TAIL + sum(pauses) + total_syl * unit
    rate = 1 / unit
    print(f"{len(pages)} trang, {total_syl} âm tiết, tốc độ đọc {rate:.2f} âm tiết/giây")
    if not 3.2 <= rate <= 5.5:
        print("⚠ Tốc độ đọc không tự nhiên — hãy thêm/bớt chữ hoặc đổi --duration")

    words_srt, phrase_srt = [], []
    t, idx = LEAD_IN, 1
    for pi, page in enumerate(pages):
        page_start = t
        for w, style in page:
            d = syllables(w) * unit
            text = f"<i>{w}</i>" if style == "i" else f"<b>{w}</b>" if style == "b" else w
            words_srt.append(f"{idx}\n{ts(t)} --> {ts(t + d)}\n{text}\n")
            idx += 1
            t += d
        clean = " ".join(w for w, _ in page)
        phrase_srt.append(f"{pi + 1}\n{ts(page_start)} --> {ts(t)}\n{clean}\n")
        if pi < len(pages) - 1:
            t += pauses[pi]

    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    phrases = out.with_name(out.stem + "_phrases.srt")
    out.write_text("\n".join(words_srt), encoding="utf-8")
    phrases.write_text("\n".join(phrase_srt), encoding="utf-8")
    print(f"Lời thoại kết thúc ở {t:.2f}s, video dài {args.duration:.2f}s")
    print(f"Đã ghi {out} và {phrases}")


if __name__ == "__main__":
    main()
