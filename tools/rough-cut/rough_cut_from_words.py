# -*- coding: utf-8 -*-
r"""
rough_cut_from_words.py — áp luật cắt thô nhà (CUT LAB cut.rough-cut-house-rules, L1 owner) lên transcript có mốc từng từ.

PURPOSE   transcript (whisper_words.py → *.words.json) → danh sách đoạn GIỮ (cut-list) + EDL CMX3600 + báo cáo QC.
          Không đụng file media; chỉ đọc JSON, ghi CSV/EDL/JSON.
INPUTS    words.json  {"words":[{"word","start","end"}...]}
          --mode tight|natural   --lead 0.06 --tail-mid 0.17 --tail-end 0.24 --silence-min 0.35
          natural: --natural-min 0.7 --natural-keep 0.3 --natural-min-fragment 1.2
          --fps 25 (EDL timecode)  --fillers "uh,um,ờ,à,ừm,ừ"  --duration <s> (mặc định = end từ cuối + 0.5)
OUTPUTS   <out>.cutlist.csv (seg,in_s,out_s,dur_s,first_word,last_word,reason)  <out>.edl  <out>.cutlist.json (tham số + QC + thống kê)
DEPENDS   Python 3.12 stdlib.
USAGE     & $py rough_cut_from_words.py D:\...\harvard.words.json --mode tight --fps 25 --out D:\...\harvard.tight
LIMITS    - Không biết ngữ nghĩa: KHÔNG tự giữ "khoảng lặng có nghĩa" (trước punchline) — cần người/LLM đánh dấu (cut.hold-vs-cut).
          - Không xử lý nói hỏng/lặp câu (giữ lần sau) — cần LLM so câu.
          - Không dời điểm cắt tới frame waveform thấp nhất (bước 6 của thẻ CUT) — để NLE/bước sau.
          - Mốc từ của Whisper sai số vài chục ms → lead 0.06 s có thể cụt phụ âm đầu; nghe lại 10 điểm in.
"""
import argparse, csv, json, os, re, sys

END_PUNCT = re.compile(r"[.!?…。]$")


def tc(t, fps):
    f = int(round(t * fps))
    return f"{f // (3600 * fps):02d}:{(f // (60 * fps)) % 60:02d}:{(f // fps) % 60:02d}:{f % fps:02d}"


def plan(words, a, duration):
    fill = {x.strip().lower() for x in a.fillers.split(",") if x.strip()}
    ws = [w for w in words if re.sub(r"[^\w]", "", w["word"].lower()) not in fill]
    removed_fillers = len(words) - len(ws)
    gap_min = a.silence_min if a.mode == "tight" else a.natural_min
    runs, cur = [], [ws[0]]
    for prev, w in zip(ws, ws[1:]):
        if w["start"] - prev["end"] >= gap_min:
            runs.append(cur); cur = [w]
        else:
            cur.append(w)
    runs.append(cur)
    segs = []
    for r in runs:
        if a.mode == "tight":
            lead = a.lead
            tail = a.tail_end if END_PUNCT.search(r[-1]["word"]) else a.tail_mid
        else:
            lead = a.lead
            tail = max(a.natural_keep - a.lead, 0)
        segs.append({"in": max(0.0, r[0]["start"] - lead), "out": min(duration, r[-1]["end"] + tail),
                     "first": r[0]["word"], "last": r[-1]["word"], "words": len(r), "tail": tail})
    # natural: merge fragments shorter than min fragment into previous segment (= do not make that cut)
    if a.mode == "natural":
        merged = []
        for s in segs:
            if merged and (s["out"] - s["in"] < a.natural_min_fragment or merged[-1]["out"] - merged[-1]["in"] < a.natural_min_fragment):
                merged[-1]["out"] = s["out"]; merged[-1]["last"] = s["last"]; merged[-1]["words"] += s["words"]
            else:
                merged.append(s)
        segs = merged
    for p, s in zip(segs, segs[1:]):  # never overlap
        if s["in"] < p["out"]:
            mid = (p["out"] + s["in"]) / 2
            p["out"] = s["in"] = mid
    return segs, removed_fillers, len(runs)


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("words_json")
    ap.add_argument("--mode", choices=["tight", "natural"], default="tight")
    ap.add_argument("--lead", type=float, default=0.06)
    ap.add_argument("--tail-mid", type=float, default=0.17)
    ap.add_argument("--tail-end", type=float, default=0.24)
    ap.add_argument("--silence-min", type=float, default=0.35)
    ap.add_argument("--natural-min", type=float, default=0.7)
    ap.add_argument("--natural-keep", type=float, default=0.3)
    ap.add_argument("--natural-min-fragment", type=float, default=1.2)
    ap.add_argument("--fillers", default="uh,um,ờ,à,ừm,ừ,ơ")
    ap.add_argument("--fps", type=int, default=25)
    ap.add_argument("--duration", type=float)
    ap.add_argument("--clip-name", default="SOURCE")
    ap.add_argument("--out")
    a = ap.parse_args(argv)
    data = json.load(open(a.words_json, encoding="utf-8"))
    words = [w for w in data["words"] if w.get("word")]
    duration = a.duration or (words[-1]["end"] + 0.5)
    segs, nfill, nruns = plan(words, a, duration)
    out = a.out or os.path.splitext(a.words_json)[0] + "." + a.mode
    rows = []
    for i, s in enumerate(segs, 1):
        rows.append({"seg": i, "in_s": round(s["in"], 3), "out_s": round(s["out"], 3), "dur_s": round(s["out"] - s["in"], 3),
                     "first_word": s["first"], "last_word": s["last"], "words": s["words"]})
    with open(out + ".cutlist.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys())); w.writeheader(); w.writerows(rows)
    # EDL CMX3600, video+audio, cuts only
    rec = 0.0
    lines = [f"TITLE: rough-cut {a.mode}", "FCM: NON-DROP FRAME", ""]
    for i, s in enumerate(segs, 1):
        d = s["out"] - s["in"]
        lines.append(f"{i:03d}  AX       AA/V  C        {tc(s['in'], a.fps)} {tc(s['out'], a.fps)} {tc(rec, a.fps)} {tc(rec + d, a.fps)}")
        lines.append(f"* FROM CLIP NAME: {a.clip_name}")
        rec += d
    open(out + ".edl", "w", encoding="utf-8").write("\n".join(lines) + "\n")
    kept = sum(r["dur_s"] for r in rows)
    # QC: residual gaps + lead/tail checks (only meaningful for tight)
    resid = [round(b["in_s"] - p["out_s"], 3) for p, b in zip(rows, rows[1:])]
    qc = {"segments": len(rows), "kept_s": round(kept, 3), "source_s": round(duration, 3), "removed_s": round(duration - kept, 3),
          "removed_pct": round(100 * (duration - kept) / duration, 1), "fillers_removed": nfill,
          "min_segment_s": min(r["dur_s"] for r in rows), "residual_gaps_removed_s": resid}
    json.dump({"params": vars(a), "qc": qc, "segments": rows}, open(out + ".cutlist.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(json.dumps(qc, ensure_ascii=False))
    for r in rows:
        print(f"  {r['seg']:>2} {r['in_s']:>7.3f} → {r['out_s']:>7.3f} ({r['dur_s']:.3f} s)  {r['first_word']} … {r['last_word']}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
