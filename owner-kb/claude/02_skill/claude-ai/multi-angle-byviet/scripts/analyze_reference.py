#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
analyze_reference.py — đọc video tham chiếu thành tài liệu cho skill multi-angle-byviet.

Việc script làm:
  1. Thông số: thời lượng, fps, độ phân giải, âm thanh, có vừa giới hạn Seedance 2.5 (≤30 s) không.
  2. Cú cắt có sẵn (scene cut): 0 cú cắt = một take liền (Mode A); có cú cắt = bản dựng (Mode B).
  3. Năng lượng chuyển động từng khung → đỉnh hành động (ứng viên "cut on action") và khoảng lặng.
  4. Đoạn có tiếng / lời thoại (ffmpeg silencedetect) → ứng viên cắt theo lượt thoại.
  5. Contact sheet có mốc thời gian (xem bằng công cụ view) + khung hình lẻ trong frames/.
  6. analysis.md + analysis.json: tóm tắt và bảng BEAT MAP khung xương để điền hành động.

Cách dùng:
  python3 analyze_reference.py VIDEO [--out DIR] [--fps auto|N] [--scene 0.30]
                                     [--cols 5] [--rows 6] [--thumb 384]
                                     [--noise -35] [--min-silence 0.25]

Cần: ffmpeg + ffprobe, Python 3 với opencv-python (cv2), numpy, Pillow.
"""
import argparse
import json
import math
import re
import statistics
import subprocess
import sys
from pathlib import Path

SEEDANCE_MAX_S = 30.0


def run(cmd):
    p = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    return p.returncode, p.stdout, p.stderr


# ---------------------------------------------------------------- thông số
def probe(video):
    code, out, err = run(["ffprobe", "-v", "error", "-print_format", "json",
                          "-show_format", "-show_streams", str(video)])
    if code != 0:
        sys.exit(f"[lỗi] ffprobe không đọc được file: {err.strip()}")
    data = json.loads(out or "{}")
    streams = data.get("streams", [])
    v = next((s for s in streams if s.get("codec_type") == "video"), None)
    a = next((s for s in streams if s.get("codec_type") == "audio"), None)
    if v is None:
        sys.exit("[lỗi] File không có luồng video.")
    dur = data.get("format", {}).get("duration") or v.get("duration") or 0
    rate = v.get("avg_frame_rate") or v.get("r_frame_rate") or "0/1"
    try:
        num, den = (rate.split("/") + ["1"])[:2]
        fps = float(num) / float(den) if float(den) else 0.0
    except ValueError:
        fps = 0.0
    rotation = 0
    for sd in v.get("side_data_list", []) or []:
        if "rotation" in sd:
            rotation = int(sd["rotation"])
    if not rotation and v.get("tags", {}).get("rotate"):
        rotation = int(v["tags"]["rotate"])
    return {
        "duration": round(float(dur), 3),
        "fps": round(fps, 3),
        "width": int(v.get("width") or 0),
        "height": int(v.get("height") or 0),
        "rotation": rotation,
        "video_codec": v.get("codec_name"),
        "has_audio": a is not None,
        "audio_codec": a.get("codec_name") if a else None,
    }


# ---------------------------------------------------------------- cú cắt có sẵn
def scene_cuts(video, thresh):
    _, _, err = run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(video), "-an",
                     "-vf", f"select='gt(scene,{thresh})',showinfo", "-f", "null", "-"])
    return sorted({round(float(m.group(1)), 3) for m in re.finditer(r"pts_time:\s*([0-9.]+)", err)})


# ---------------------------------------------------------------- âm thanh
def sound_intervals(video, duration, noise_db, min_silence):
    _, _, err = run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(video), "-vn",
                     "-af", f"silencedetect=noise={noise_db}dB:d={min_silence}", "-f", "null", "-"])
    starts = [max(0.0, float(x)) for x in re.findall(r"silence_start:\s*(-?[0-9.]+)", err)]
    ends = [float(x) for x in re.findall(r"silence_end:\s*([0-9.]+)", err)]
    silences = []
    for i, s in enumerate(starts):
        e = ends[i] if i < len(ends) else duration
        silences.append((round(s, 3), round(min(e, duration), 3)))
    sounds, cur = [], 0.0
    for s, e in silences:
        if s - cur > 0.08:
            sounds.append((round(cur, 3), round(s, 3)))
        cur = max(cur, e)
    if duration - cur > 0.08:
        sounds.append((round(cur, 3), round(duration, 3)))
    return silences, sounds


# ---------------------------------------------------------------- chuyển động + khung hình
def motion_and_frames(video, info, sample_fps, thumb_w, frames_dir):
    import cv2
    import numpy as np

    cap = cv2.VideoCapture(str(video))
    if not cap.isOpened():
        sys.exit("[lỗi] OpenCV không mở được video.")
    fps = cap.get(cv2.CAP_PROP_FPS) or info["fps"] or 25.0
    step = 1.0 / sample_fps
    next_t = 0.0
    times, energy, frames = [], [], []
    prev = None
    idx = 0
    while True:
        ok, frame = cap.read()
        if not ok:
            break
        t = idx / fps
        h0, w0 = frame.shape[:2]
        small = cv2.resize(frame, (160, max(1, round(160 * h0 / w0))), interpolation=cv2.INTER_AREA)
        gray = cv2.cvtColor(small, cv2.COLOR_BGR2GRAY).astype(np.float32)
        energy.append(0.0 if prev is None else float(np.mean(np.abs(gray - prev))) / 255.0)
        times.append(round(t, 3))
        prev = gray
        if t + 1e-6 >= next_t:
            th = cv2.resize(frame, (thumb_w, max(1, round(thumb_w * h0 / w0))), interpolation=cv2.INTER_AREA)
            path = frames_dir / f"t_{t:07.3f}.jpg"
            cv2.imwrite(str(path), th, [cv2.IMWRITE_JPEG_QUALITY, 88])
            frames.append((round(t, 3), path))
            while next_t <= t + 1e-6:
                next_t += step
        idx += 1
    cap.release()
    return times, energy, frames, fps


def moving_average(vals, win):
    if win <= 1 or len(vals) < 2:
        return list(vals)
    half = win // 2
    out = []
    for i in range(len(vals)):
        a, b = max(0, i - half), min(len(vals), i + half + 1)
        out.append(sum(vals[a:b]) / (b - a))
    return out


def action_peaks(times, smooth, cuts, min_gap=0.6, guard=0.25):
    usable = [v for t, v in zip(times, smooth) if all(abs(t - c) > guard for c in cuts)]
    if len(usable) < 5:
        return [], (statistics.median(usable) if usable else 0.0)
    med = statistics.median(usable)
    sd = statistics.pstdev(usable)
    thr = med + 0.75 * sd
    cands = []
    for i in range(1, len(smooth) - 1):
        t, v = times[i], smooth[i]
        if any(abs(t - c) <= guard for c in cuts):
            continue
        if v >= smooth[i - 1] and v > smooth[i + 1] and v > thr:
            cands.append((v, t))
    cands.sort(reverse=True)
    chosen = []
    for v, t in cands:
        if all(abs(t - u) >= min_gap for _, u in chosen):
            chosen.append((v, t))
    chosen.sort(key=lambda x: x[1])
    return [(round(t, 3), round(v, 4)) for v, t in chosen], med


def still_spans(times, smooth, cuts, med, min_len=0.5, guard=0.25):
    if not times:
        return []
    thr = med * 0.6
    spans, start = [], None
    for t, v in zip(times, smooth):
        quiet = v < thr and all(abs(t - c) > guard for c in cuts)
        if quiet and start is None:
            start = t
        elif not quiet and start is not None:
            if t - start >= min_len:
                spans.append((round(start, 3), round(t, 3)))
            start = None
    if start is not None and times[-1] - start >= min_len:
        spans.append((round(start, 3), round(times[-1], 3)))
    return spans


def split_points(duration, cuts, stills, max_len=SEEDANCE_MAX_S, min_len=12.0):
    """Gợi ý chỗ chia block ≤30 s: ưu tiên cú cắt có sẵn, rồi giữa khoảng lặng."""
    if duration <= max_len:
        return []
    cands = sorted(set(cuts) | {round((a + b) / 2, 3) for a, b in stills})
    points, start = [], 0.0
    while duration - start > max_len:
        window = [c for c in cands if start + min_len <= c <= start + max_len]
        p = max(window) if window else start + max_len
        points.append(round(p, 3))
        start = p
    return points


# ---------------------------------------------------------------- contact sheet
def load_font(size):
    from PIL import ImageFont
    for path in ("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
                 "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
                 "/usr/share/fonts/dejavu/DejaVuSans-Bold.ttf",
                 "/Library/Fonts/Arial Bold.ttf",
                 "C:/Windows/Fonts/arialbd.ttf"):
        try:
            return ImageFont.truetype(path, size)
        except OSError:
            continue
    try:
        return ImageFont.load_default(size=size)
    except TypeError:
        return ImageFont.load_default()


def nearest_index(frames, t):
    return min(range(len(frames)), key=lambda i: abs(frames[i][0] - t)) if frames else None


def contact_sheets(frames, cuts, peaks, out_dir, cols, rows):
    from PIL import Image, ImageDraw
    if not frames:
        return []
    font = load_font(18)
    w, h = Image.open(frames[0][1]).size
    bar = 28
    per = cols * rows
    peak_idx = {nearest_index(frames, t) for t, _ in peaks}
    sheets = []
    for si in range(0, len(frames), per):
        chunk = frames[si:si + per]
        nrows = math.ceil(len(chunk) / cols)
        sheet = Image.new("RGB", (cols * w, nrows * (h + bar)), (16, 16, 16))
        draw = ImageDraw.Draw(sheet)
        for i, (t, path) in enumerate(chunk):
            gi = si + i
            prev_t = frames[gi - 1][0] if gi > 0 else -1.0
            x, y = (i % cols) * w, (i // cols) * (h + bar)
            im = Image.open(path).convert("RGB")
            if im.size != (w, h):
                im = im.resize((w, h))
            sheet.paste(im, (x, y + bar))
            cut_here = any(prev_t < c <= t + 1e-6 for c in cuts)
            tags = (["CUT"] if cut_here else []) + (["PEAK"] if gi in peak_idx else [])
            label = f"{t:6.2f}s" + ("  " + " ".join(tags) if tags else "")
            color = (255, 90, 90) if cut_here else ((255, 210, 80) if "PEAK" in tags else (235, 235, 235))
            draw.text((x + 8, y + 4), label, fill=color, font=font)
            if cut_here:
                draw.rectangle([x, y + bar, x + w - 1, y + bar + h - 1], outline=(255, 70, 70), width=4)
        name = out_dir / f"contact_sheet_{si // per + 1:02d}.jpg"
        sheet.save(name, quality=88)
        sheets.append(name)
    return sheets


# ---------------------------------------------------------------- báo cáo
def fmt_spans(spans):
    return ", ".join(f"{a:.2f}–{b:.2f}" for a, b in spans) if spans else "không có"


def build_events(duration, cuts, peaks, stills, sounds):
    ev = [(0.0, "START")]
    ev += [(c, "CUT có sẵn") for c in cuts]
    ev += [(t, "PEAK chuyển động") for t, _ in peaks]
    ev += [(a, f"STILL {a:.2f}–{b:.2f}") for a, b in stills]
    for a, b in sounds:
        if a > 0.05:
            ev.append((a, "SOUND ON"))
        if b < duration - 0.05:
            ev.append((b, "SOUND OFF"))
    ev.append((duration, "END"))
    ev.sort(key=lambda x: x[0])
    merged = []
    for t, k in ev:
        if merged and abs(t - merged[-1][0]) <= 0.15:
            merged[-1] = (merged[-1][0], merged[-1][1] + " + " + k)
        else:
            merged.append((t, k))
    return merged


def write_report(out_dir, video, info, sample_fps, cuts, peaks, stills, silences, sounds,
                 splits, sheets, frames):
    dur = info["duration"]
    mode = ("Mode A — một take liền (không phát hiện cú cắt)" if not cuts
            else f"Mode B — bản dựng có {len(cuts)} cú cắt sẵn ({len(cuts) + 1} shot)")
    L = [f"# Phân tích video tham chiếu — {video.name}", "", "## Thông số"]
    L.append(f"- Thời lượng {dur:.3f} s · {info['fps']} fps · {info['width']}×{info['height']}"
             + (f" · xoay {info['rotation']}°" if info["rotation"] else "")
             + f" · âm thanh: {'có' if info['has_audio'] else 'không'}")
    L.append(f"- Chế độ gợi ý: **{mode}**")
    if dur <= SEEDANCE_MAX_S:
        L.append("- Seedance 2.5: vừa một lần tạo (video tham chiếu tổng ≤30 s; output 4–30 s).")
    else:
        L.append(f"- Seedance 2.5: **vượt 30 s** → chia block ≤30 s. Gợi ý ranh giới: "
                 f"{', '.join(f'{p:.2f} s' for p in splits)} (ưu tiên cú cắt có sẵn hoặc giữa khoảng lặng; "
                 "đặt ranh giới trùng một cú cắt đã lên kế hoạch).")
    L.append(f"- Contact sheet: {sample_fps:.2f} khung/giây → {len(frames)} khung, {len(sheets)} sheet.")
    L += ["", "## Cú cắt có sẵn"]
    L.append("- " + (", ".join(f"{c:.3f}" for c in cuts) + " s" if cuts else "Không có — video là một take liền."))
    if cuts:
        bounds = [0.0] + cuts + [dur]
        L.append("- Shot gốc: " + " · ".join(f"{i + 1}: {bounds[i]:.3f}–{bounds[i + 1]:.3f}"
                                            for i in range(len(bounds) - 1)))
    L += ["", "## Đỉnh chuyển động — ứng viên điểm cắt trên hành động"]
    L.append("- " + (", ".join(f"{t:.2f} s" for t, _ in peaks) if peaks else "không rõ đỉnh nào nổi bật"))
    L += ["", "## Khoảng lặng — ít chuyển động", "- " + fmt_spans(stills)]
    L += ["", "## Âm thanh"]
    if info["has_audio"]:
        L.append("- Đoạn có tiếng: " + fmt_spans(sounds))
        L.append("- Khoảng im: " + fmt_spans(silences))
        L.append("- Điểm bắt đầu một đoạn có tiếng thường là đầu một câu thoại → ứng viên cắt sang người nói "
                 "hoặc người nghe. Kiểm lại bằng tai trước khi chốt.")
    else:
        L.append("- Video không có âm thanh.")
    L += ["", "## Contact sheet"]
    for s in sheets:
        L.append(f"- `{s.name}` — xem bằng công cụ view. Nhãn đỏ CUT = có cú cắt ngay trước khung; "
                 "nhãn vàng PEAK = đỉnh chuyển động.")
    L.append("- Khung lẻ: thư mục `frames/` (tên file = mốc giây). Cần soi kỹ một đoạn: chạy lại với `--fps 6`.")
    L += ["", "## BEAT MAP — khung xương để điền",
          "Điền mỗi dòng sau khi xem contact sheet. Thêm dòng cho mọi thay đổi trạng thái đạo cụ, "
          "lượt thoại, cái chạm, cái nhìn đổi hướng.", "",
          "| t (s) | Tín hiệu | Khung gần nhất | Ai làm gì | Trạng thái đạo cụ | Ánh mắt / thoại |",
          "|---|---|---|---|---|---|"]
    for t, kind in build_events(dur, cuts, peaks, stills, sounds):
        i = nearest_index(frames, t)
        fname = frames[i][1].name if i is not None else ""
        L.append(f"| {t:.3f} | {kind} | {fname} |  |  |  |")
    L += ["", "## Bước tiếp theo",
          "1. View từng contact sheet, điền BEAT MAP (đây là đồng hồ của cả prompt).",
          "2. Dựng WORLD MAP: vật neo, chỗ ngồi theo mặt đồng hồ, vị trí máy gốc, hướng nắng, "
          "những gì video gốc không cho thấy.",
          "3. Lên angle plan → ghi plan.json → chạy `screen_map.py plan.json` để kiểm trái/phải, "
          "phía sáng/bóng, góc mặt, trục 180°."]
    (out_dir / "analysis.md").write_text("\n".join(L) + "\n", encoding="utf-8")
    payload = {
        "video": str(video), "info": info, "suggested_mode": "A" if not cuts else "B",
        "sample_fps": sample_fps, "scene_cuts": cuts,
        "action_peaks": [{"t": t, "energy": e} for t, e in peaks],
        "still_spans": stills, "sound_intervals": sounds, "silence_intervals": silences,
        "split_suggestions": splits, "contact_sheets": [str(s) for s in sheets],
        "frames": [{"t": t, "file": str(p)} for t, p in frames],
    }
    (out_dir / "analysis.json").write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")


# ---------------------------------------------------------------- main
def main():
    ap = argparse.ArgumentParser(description="Phân tích video tham chiếu cho multi-angle-byviet")
    ap.add_argument("video")
    ap.add_argument("--out", default=None, help="thư mục kết quả (mặc định: <tên video>_analysis)")
    ap.add_argument("--fps", default="auto", help="số khung/giây cho contact sheet; auto ≈ 60 khung cho cả video")
    ap.add_argument("--scene", type=float, default=0.30, help="ngưỡng phát hiện cú cắt của ffmpeg (0–1)")
    ap.add_argument("--cols", type=int, default=5)
    ap.add_argument("--rows", type=int, default=6)
    ap.add_argument("--thumb", type=int, default=384, help="chiều rộng mỗi khung trong contact sheet (px)")
    ap.add_argument("--noise", type=float, default=-35.0, help="ngưỡng im lặng (dB)")
    ap.add_argument("--min-silence", type=float, default=0.25, help="độ dài tối thiểu của một khoảng im (s)")
    args = ap.parse_args()

    video = Path(args.video)
    if not video.exists():
        sys.exit(f"[lỗi] Không thấy file: {video}")
    out = Path(args.out) if args.out else Path.cwd() / f"{video.stem}_analysis"
    frames_dir = out / "frames"
    frames_dir.mkdir(parents=True, exist_ok=True)

    info = probe(video)
    dur = info["duration"]
    if args.fps == "auto":
        sample_fps = max(0.5, min(4.0, 60.0 / dur)) if dur > 0 else 2.0
    else:
        sample_fps = float(args.fps)

    cuts = scene_cuts(video, args.scene)
    times, energy, frames, fps = motion_and_frames(video, info, sample_fps, args.thumb, frames_dir)
    if dur <= 0 and times:
        dur = info["duration"] = round(times[-1] + 1.0 / fps, 3)
    smooth = moving_average(energy, max(1, round(fps * 0.3)))
    peaks, med = action_peaks(times, smooth, cuts)
    stills = still_spans(times, smooth, cuts, med)
    silences, sounds = (sound_intervals(video, dur, args.noise, args.min_silence)
                        if info["has_audio"] else ([], []))
    splits = split_points(dur, cuts, stills)
    sheets = contact_sheets(frames, cuts, peaks, out, args.cols, args.rows)
    write_report(out, video, info, sample_fps, cuts, peaks, stills, silences, sounds, splits, sheets, frames)

    print(f"[xong] {video.name}: {dur:.3f} s · {info['fps']} fps · {info['width']}x{info['height']} · "
          f"{'có' if info['has_audio'] else 'không có'} âm thanh")
    print(f"  cú cắt có sẵn: {len(cuts)} → {'Mode A (một take)' if not cuts else 'Mode B (bản dựng)'}")
    print(f"  đỉnh chuyển động: {len(peaks)} · khoảng lặng: {len(stills)} · đoạn có tiếng: {len(sounds)}")
    if splits:
        print(f"  VƯỢT 30 s → gợi ý chia tại: {', '.join(f'{p:.2f}' for p in splits)} s")
    for s in sheets:
        print(f"  contact sheet: {s}")
    print(f"  báo cáo: {out / 'analysis.md'}")


if __name__ == "__main__":
    main()
