# -*- coding: utf-8 -*-
r"""
shot_lengths.py — đo độ dài shot (nhịp cắt) bằng ffmpeg scdet → CSV shot + ASL/median/min/max; kiểm độ chính xác với cut đã biết.

PURPOSE
  Cho CUT LAB / RADAR / agent: đo nhịp của một video tham chiếu (reel, trailer) mà không cần NLE.
  Có chế độ --make-test để tự tạo video thử với các cut đã biết (ffmpeg lavfi), và --truth để chấm precision/recall.

INPUTS
  video                  file video (build ffmpeg Topaz 8.1 KHÔNG giải mã H.264/HEVC → dùng ProRes/VP9/AV1/MPEG-4/FFV1, hoặc ffmpeg full)
  --threshold T          ngưỡng scdet 0–100 (mặc định 10 = mặc định ffmpeg)
  --min-shot-frames N    gộp cut cách nhau < N frame (chống nháy/flash; mặc định 2)
  --truth FILE           file cut thật: mỗi dòng 1 số (giây, hoặc 'f123' = frame) — chấm điểm
  --tolerance-frames K   sai số chấp nhận khi chấm (mặc định 1 frame)
  --sweep                in bảng precision/recall theo nhiều ngưỡng (dùng lại điểm đã đo, không chạy ffmpeg lại)
  --contact-sheet PNG    ghép frame đầu mỗi shot thành 1 ảnh (ffmpeg select+tile)
  --make-test OUT        tạo video thử + OUT.truth.txt rồi thoát
  --ffmpeg / --ffprobe   đường dẫn (mặc định: $env:FFMPEG_PATH, rồi bản Topaz 8.1)
  --proxy-ffmpeg EXE     ffmpeg khác CÓ decoder H.264 (vd. Remotion n7.1) để tạo proxy ProRes 640 px trước, rồi Topaz scdet đo proxy
                         (Remotion: ...\xuong-thu\node_modules\@remotion\compositor-win32-x64-msvc\ffmpeg.exe)

OUTPUTS
  <out>.shots.csv   shot,start_s,end_s,dur_s,dur_frames,start_frame,end_frame,cut_score
  <out>.scores.csv  frame,time_s,score (điểm scdet mọi frame — để đổi ngưỡng không cần chạy lại)
  <out>.summary.json  fps, frames, shots, ASL, median, min, max, p10, p90, cuts/phút, (precision/recall/F1/MAE nếu có --truth)
  stdout: tóm tắt.

DEPENDENCIES
  Python 3.12.16 (stdlib only). ffmpeg/ffprobe 8.1 (C:\Program Files\Topaz Labs LLC\Topaz Video\) có filter scdet, select, tile.

USAGE (PowerShell)
  $py='D:\EDITOR-THOIDAIMOI\04_CAI-DAT\tools\python\cpython-3.12.16-windows-x86_64-none\python.exe'
  & $py shot_lengths.py --make-test D:\...\06_renders\synthetic-cuts.mkv
  & $py shot_lengths.py D:\...\synthetic-cuts.mkv --truth D:\...\synthetic-cuts.mkv.truth.txt --sweep --contact-sheet D:\...\sheet.png

KNOWN LIMITATIONS
  - scdet so khác biệt toàn khung giữa 2 frame liên tiếp: bỏ sót cut giữa hai cảnh giống màu/độ sáng; không bắt dissolve/fade (chuyển dần);
    có thể báo nhầm khi flash, đèn chớp, chuyển động camera rất nhanh. Luôn xem contact sheet.
  - Video có letterbox/khung UI cố định (screen recording) làm điểm thấp hơn → hạ ngưỡng.
  - Reel IG/TikTok tải về thường là H.264 → build Topaz không đọc được hình (NOT RUN trên reel thật).
"""
import argparse, csv, json, os, re, statistics, subprocess, sys, tempfile

TOPAZ = r"C:\Program Files\Topaz Labs LLC\Topaz Video"


def tool(name, override):
    if override:
        return override
    env = os.environ.get("FFMPEG_PATH") if name == "ffmpeg" else os.environ.get("FFPROBE_PATH")
    if env:
        return env
    return os.path.join(TOPAZ, name + ".exe")


def probe(ffprobe, video):
    out = subprocess.run([ffprobe, "-v", "error", "-select_streams", "v:0", "-count_frames",
                          "-show_entries", "stream=r_frame_rate,avg_frame_rate,nb_read_frames,codec_name,width,height:format=duration",
                          "-of", "json", video], capture_output=True, text=True)
    if out.returncode != 0:
        raise SystemExit("ffprobe failed: " + out.stderr[-500:])
    j = json.loads(out.stdout)
    st = j["streams"][0]
    num, den = st.get("avg_frame_rate", "0/1").split("/")
    fps = float(num) / float(den) if float(den) else 0.0
    if not fps:
        num, den = st["r_frame_rate"].split("/")
        fps = float(num) / float(den)
    return {"fps": fps, "frames": int(st.get("nb_read_frames") or 0), "codec": st.get("codec_name"),
            "width": st.get("width"), "height": st.get("height"), "duration": float(j["format"].get("duration") or 0)}


def scores(ffmpeg, video):
    """Run scdet once (threshold 0 → no gating) and return [(frame, time, score)] for every frame."""
    tmp = tempfile.mkdtemp(prefix="scdet-")
    log = "scd.txt"
    cmd = [ffmpeg, "-hide_banner", "-nostats", "-i", os.path.abspath(video), "-map", "0:v:0", "-vf",
           f"scdet=threshold=100,metadata=mode=print:file={log}", "-f", "null", "-"]
    p = subprocess.run(cmd, cwd=tmp, capture_output=True, text=True)
    if p.returncode != 0:
        raise SystemExit("ffmpeg scdet failed (H.264/HEVC input on Topaz build?):\n" + p.stderr[-800:])
    rows, cur = [], None
    with open(os.path.join(tmp, log), encoding="utf-8", errors="replace") as f:
        for line in f:
            m = re.match(r"frame:(\d+)\s+pts:\S+\s+pts_time:(\S+)", line)
            if m:
                cur = [int(m.group(1)), float(m.group(2)), None]
                rows.append(cur)
                continue
            m = re.match(r"lavfi\.scd\.score=(\S+)", line.strip())
            if m and cur is not None:
                cur[2] = float(m.group(1))
    try:
        os.remove(os.path.join(tmp, log)); os.rmdir(tmp)
    except OSError:
        pass
    return [(f, t, s if s is not None else 0.0) for f, t, s in rows]


def detect(rows, threshold, min_gap):
    cuts = []
    for f, t, s in rows:
        if f == 0 or s < threshold:
            continue
        if cuts and f - cuts[-1][0] < min_gap:
            if s > cuts[-1][2]:
                cuts[-1] = (f, t, s)  # keep the stronger one
            continue
        cuts.append((f, t, s))
    return cuts


def shots_from(cuts, total_frames, fps):
    starts = [(0, 0.0)] + [(c[0], c[2]) for c in cuts]
    shots = []
    for i, (sf, sc) in enumerate(starts):
        ef = starts[i + 1][0] if i + 1 < len(starts) else total_frames
        shots.append({"shot": i + 1, "start_frame": sf, "end_frame": ef, "dur_frames": ef - sf,
                      "start_s": round(sf / fps, 4), "end_s": round(ef / fps, 4), "dur_s": round((ef - sf) / fps, 4),
                      "cut_score": round(sc, 3)})
    return shots


def stats(shots, fps, total_frames):
    d = [s["dur_s"] for s in shots]
    q = statistics.quantiles(d, n=10) if len(d) >= 2 else [d[0]] * 9
    dur = total_frames / fps
    return {"shots": len(d), "asl_s": round(sum(d) / len(d), 3), "median_s": round(statistics.median(d), 3),
            "min_s": round(min(d), 3), "max_s": round(max(d), 3), "p10_s": round(q[0], 3), "p90_s": round(q[-1], 3),
            "cuts_per_min": round((len(d) - 1) / dur * 60, 2) if dur else None,
            "asl_frames": round(sum(s["dur_frames"] for s in shots) / len(shots), 2)}


def read_truth(path, fps):
    out = []
    for line in open(path, encoding="utf-8"):
        s = line.split("#")[0].strip()
        if not s:
            continue
        out.append(int(s[1:]) if s.lower().startswith("f") else round(float(s) * fps))
    return sorted(out)


def score_truth(cut_frames, truth, tol):
    used, tp, errs = set(), 0, []
    for t in truth:
        best = None
        for i, c in enumerate(cut_frames):
            if i in used or abs(c - t) > tol:
                continue
            if best is None or abs(c - t) < abs(cut_frames[best] - t):
                best = i
        if best is not None:
            used.add(best); tp += 1; errs.append(abs(cut_frames[best] - t))
    fp, fn = len(cut_frames) - tp, len(truth) - tp
    p = tp / (tp + fp) if tp + fp else 0.0
    r = tp / (tp + fn) if tp + fn else 0.0
    f1 = 2 * p * r / (p + r) if p + r else 0.0
    missed = [t for t in truth if all(abs(c - t) > tol for c in cut_frames)]
    false = [c for i, c in enumerate(cut_frames) if i not in used]
    return {"tp": tp, "fp": fp, "fn": fn, "precision": round(p, 3), "recall": round(r, 3), "f1": round(f1, 3),
            "mae_frames": round(sum(errs) / len(errs), 3) if errs else None, "missed_truth_frames": missed, "false_cut_frames": false}


# Synthetic test: (lavfi source, frames). Chosen to include hard cases (see README).
SEGMENTS = [
    ("testsrc2=s=640x360:r=25", 50, "testsrc2 (moving pattern)"),
    ("smptebars=s=640x360:r=25", 12, "SMPTE bars 0.48 s"),
    ("mandelbrot=s=640x360:r=25", 31, "mandelbrot (continuous zoom = in-shot motion)"),
    ("rgbtestsrc=s=640x360:r=25", 75, "rgbtestsrc 3.0 s"),
    ("color=c=red:s=640x360:r=25", 5, "red flash 5 f = 0.2 s"),
    ("gradients=s=640x360:r=25:speed=0.05", 40, "moving gradients"),
    ("testsrc=s=640x360:r=25", 25, "testsrc 1.0 s"),
    ("color=c=0x202020:s=640x360:r=25", 20, "dark grey 0x20"),
    ("color=c=0x2a2a2a:s=640x360:r=25", 20, "dark grey 0x2a (LOW-CONTRAST cut, hard)"),
    ("life=s=640x360:r=25:mold=10:ratio=0.3:death_color=#101010:life_color=#e0e0e0", 30, "game of life (busy motion)"),
]


def make_test(ffmpeg, out):
    args = [ffmpeg, "-hide_banner", "-y"]
    for src, n, _ in SEGMENTS:
        args += ["-f", "lavfi", "-i", f"{src},trim=end_frame={n},setpts=PTS-STARTPTS"]
    parts = "".join(f"[{i}:v]format=yuv420p,setsar=1[v{i}];" for i in range(len(SEGMENTS)))
    concat = "".join(f"[v{i}]" for i in range(len(SEGMENTS))) + f"concat=n={len(SEGMENTS)}:v=1:a=0[out]"
    args += ["-filter_complex", parts + concat, "-map", "[out]", "-r", "25", "-c:v", "mpeg4", "-q:v", "3", out]
    p = subprocess.run(args, capture_output=True, text=True)
    if p.returncode != 0:
        raise SystemExit(p.stderr[-1500:])
    f, lines = 0, ["# truth cut frames @25 fps for " + os.path.basename(out)]
    for i, (_, n, label) in enumerate(SEGMENTS):
        if i:
            lines.append(f"f{f}  # {f/25:.2f} s -> {label}")
        f += n
    open(out + ".truth.txt", "w", encoding="utf-8").write("\n".join(lines) + "\n")
    print(f"made {out}: {f} frames, {len(SEGMENTS)} shots, truth {out}.truth.txt")


def contact_sheet(ffmpeg, video, shots, png):
    sel = "+".join(f"eq(n\\,{s['start_frame']})" for s in shots)
    cols = min(6, len(shots))
    rows = (len(shots) + cols - 1) // cols
    vf = f"select='{sel}',scale=240:-2,tile={cols}x{rows}:padding=4:color=white"
    p = subprocess.run([ffmpeg, "-hide_banner", "-y", "-i", video, "-vf", vf, "-frames:v", "1", "-fps_mode", "vfr", png], capture_output=True, text=True)
    if p.returncode != 0:
        print("contact sheet failed:", p.stderr[-400:])


def main(argv=None):
    ap = argparse.ArgumentParser(description="Shot lengths via ffmpeg scdet")
    ap.add_argument("video", nargs="?")
    ap.add_argument("--threshold", type=float, default=10.0)
    ap.add_argument("--min-shot-frames", type=int, default=2)
    ap.add_argument("--truth")
    ap.add_argument("--tolerance-frames", type=int, default=1)
    ap.add_argument("--sweep", action="store_true")
    ap.add_argument("--contact-sheet")
    ap.add_argument("--out")
    ap.add_argument("--make-test")
    ap.add_argument("--ffmpeg")
    ap.add_argument("--ffprobe")
    ap.add_argument("--proxy-ffmpeg")
    a = ap.parse_args(argv)
    ff, fp = tool("ffmpeg", a.ffmpeg), tool("ffprobe", a.ffprobe)
    if a.make_test:
        make_test(ff, a.make_test)
        return 0
    if not a.video:
        ap.error("video required")
    src_video = a.video
    if a.proxy_ffmpeg:
        proxy = os.path.join(tempfile.mkdtemp(prefix="proxy-"), "proxy.mov")
        p = subprocess.run([a.proxy_ffmpeg, "-hide_banner", "-v", "error", "-y", "-i", a.video, "-map", "0:v:0", "-vf", "scale=640:-2",
                            "-c:v", "prores_ks", "-profile:v", "0", proxy], capture_output=True, text=True)
        if p.returncode != 0:
            raise SystemExit("proxy failed: " + p.stderr[-600:])
        a.video = proxy
    info = probe(fp, a.video)
    rows = scores(ff, a.video)
    total = info["frames"] or len(rows)
    cuts = detect(rows, a.threshold, a.min_shot_frames)
    shots = shots_from(cuts, total, info["fps"])
    st = stats(shots, info["fps"], total)
    base = a.out or src_video
    with open(base + ".shots.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=["shot", "start_s", "end_s", "dur_s", "dur_frames", "start_frame", "end_frame", "cut_score"])
        w.writeheader(); w.writerows(shots)
    with open(base + ".scores.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f); w.writerow(["frame", "time_s", "score"]); w.writerows(rows)
    summary = {"video": os.path.abspath(src_video), "analysed_file": a.video, "probe": info, "threshold": a.threshold, "min_shot_frames": a.min_shot_frames, "stats": st}
    if a.truth:
        truth = read_truth(a.truth, info["fps"])
        summary["truth"] = {"file": a.truth, "cuts": truth, "tolerance_frames": a.tolerance_frames,
                            "score": score_truth([c[0] for c in cuts], truth, a.tolerance_frames)}
        if a.sweep:
            sw = []
            for t in [1, 2, 3, 5, 7.5, 10, 15, 20, 30, 40, 50]:
                c = [x[0] for x in detect(rows, t, a.min_shot_frames)]
                s = score_truth(c, truth, a.tolerance_frames)
                sw.append({"threshold": t, "cuts": len(c), "precision": s["precision"], "recall": s["recall"], "f1": s["f1"]})
            summary["sweep"] = sw
        # truth-based stats for comparison
        tshots = shots_from([(t, 0, 0) for t in truth], total, info["fps"])
        summary["truth_stats"] = stats(tshots, info["fps"], total)
    if a.contact_sheet:
        contact_sheet(ff, a.video, shots, a.contact_sheet)
        summary["contact_sheet"] = a.contact_sheet
    json.dump(summary, open(base + ".summary.json", "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    print(json.dumps(summary, ensure_ascii=False, indent=1))
    return 0


if __name__ == "__main__":
    sys.exit(main())
