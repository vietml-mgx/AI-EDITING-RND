"""
sandbox_render.py — Render project Remotion KHI KHÔNG CÀI ĐƯỢC REMOTION (sandbox không internet).

Cơ chế: bundle chính code src/ của project bằng esbuild, thay gói 'remotion' bằng
remotion-shim.tsx (mô phỏng useCurrentFrame/spring/interpolate...), mở bằng Chromium
headless, chụp từng khung rồi ghép bằng FFmpeg — đúng cách Remotion render.

Lệnh:
  python3 sandbox_render.py info   --project P             # thời lượng, số khung, ước tính thời gian
  python3 sandbox_render.py snap   --project P --frames 30,120,300 --out /tmp/prev.jpg
  python3 sandbox_render.py render --project P --start 0 --end 300 --out /tmp/seg_000.mp4
  python3 sandbox_render.py concat --out final.mp4 /tmp/seg_000.mp4 /tmp/seg_300.mp4 ...
  (thêm --audio voice.mp3 hoặc --audio video-goc.mp4 cho concat để ghép âm thanh)

Lưu ý:
  - Mỗi lệnh render nên <= 300 khung (~100 giây). Tiến trình nền bị huỷ khi lệnh kết thúc,
    nên KHÔNG chạy nohup/&; hãy render từng đoạn rồi concat.
  - --props '{"srtFile":"captions.srt","backgroundVideo":"x.mp4","subjectMatte":"x-alpha.webm","durationSec":27.5}'
  - Video nền / matte được tách thành chuỗi ảnh trong .sandbox/frames/bg và .sandbox/frames/matte
    (tự tách từ public/ nếu chưa có). Có thể đặt sẵn PNG có alpha vào .sandbox/frames/matte/00000.png...
    chỉ cho những khung cần (khung nào thiếu = không có matte).
"""
import argparse
import glob
import json
import math
import os
import re
import shutil
import subprocess
import sys
import time
import urllib.parse
from pathlib import Path

HERE = Path(__file__).resolve().parent / "sandbox"
FPS, W, H = 30, 1080, 1920


def find_esbuild():
    roots = [npm_root(), os.path.expanduser("~/.npm-global/lib/node_modules"), *glob.glob("/home/*/.npm-global/lib/node_modules"),
             "/usr/lib/node_modules", "/usr/local/lib/node_modules"]
    cands = [shutil.which("esbuild")] + [c for r in roots if r for c in glob.glob(f"{r}/**/esbuild/bin/esbuild", recursive=True)]
    for c in cands:
        if c and os.path.exists(c):
            return c
    sys.exit("Không tìm thấy esbuild (cần: npm i -g esbuild, hoặc gói tsx/vite có sẵn esbuild).")


def npm_root():
    return subprocess.run(["npm", "root", "-g"], capture_output=True, text=True).stdout.strip()


def find_chrome():
    for pat in ["/opt/pw-browsers/chromium-*/chrome-linux/chrome", os.path.expanduser("~/.cache/ms-playwright/chromium-*/chrome-linux/chrome"),
                os.path.expanduser("~/.cache/puppeteer/chrome/*/chrome-linux64/chrome"),
                "/home/*/.cache/ms-playwright/chromium-*/chrome-linux/chrome", "/home/*/.cache/puppeteer/chrome/*/chrome-linux64/chrome"]:
        hits = sorted(glob.glob(pat))
        if hits:
            return hits[-1]
    return shutil.which("chromium") or shutil.which("google-chrome") or sys.exit("Không tìm thấy Chromium.")


def srt_last_ms(path: Path) -> int:
    times = re.findall(r"--> (\d+):(\d+):(\d+)[,.](\d+)", path.read_text(encoding="utf-8"))
    if not times:
        return 5000
    h, m, s, ms = map(int, times[-1])
    return ((h * 60 + m) * 60 + s) * 1000 + ms


def tail_sec(project: Path) -> float:
    m = re.search(r"tailSec:\s*([\d.]+)", (project / "src/theme.ts").read_text(encoding="utf-8"))
    return float(m.group(1)) if m else 1.4


def total_frames(project: Path, props: dict) -> int:
    if props.get("durationSec"):
        return round(props["durationSec"] * FPS)
    srt = project / "public" / props.get("srtFile", "captions.srt")
    return math.ceil((srt_last_ms(srt) / 1000 + tail_sec(project)) * FPS)


VIDEO_EXT = (".mp4", ".mov", ".webm", ".mkv", ".m4v")


def ensure_frames(project: Path, props: dict) -> dict:
    """Tách video nền/matte thành chuỗi ảnh (cache trong .sandbox/frames) và trả về manifest."""
    man = {}
    for key, prop, ext in (("bg", "backgroundVideo", "jpg"), ("matte", "subjectMatte", "png")):
        name = props.get(prop)
        if not name:
            continue
        d = project / ".sandbox" / "frames" / key
        if not d.exists() or not any(d.iterdir()):
            d.mkdir(parents=True, exist_ok=True)
            src = project / "public" / name
            dec = ["-c:v", "libvpx-vp9"] if key == "matte" and name.endswith(".webm") else []
            vf = f"fps={FPS},scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H}"
            print(f"Tách khung {name} -> {d} ...")
            subprocess.run(["ffmpeg", "-v", "error", *dec, "-i", str(src), "-vf", vf, *( ["-q:v", "3"] if ext == "jpg" else []),
                            "-start_number", "0", str(d / f"%05d.{ext}")], check=True)
        frames = sorted(int(f.stem) for f in d.glob(f"*.{ext}"))
        man[key] = {"src": name, "ext": ext, "frames": frames}
    return man


def build(project: Path, props: dict):
    sb = project / ".sandbox"
    out = sb / "build"
    if out.exists():
        shutil.rmtree(out)
    out.mkdir(parents=True)
    for f in ("remotion-shim.tsx", "entry.tsx"):
        shutil.copy(HERE / f, sb / f)
    shutil.copytree(project / "public", out, dirs_exist_ok=True, ignore=shutil.ignore_patterns(*[f"*{e}" for e in VIDEO_EXT]))
    man = ensure_frames(project, props)
    if man:
        (out / "__frames").mkdir()
        for key in man:
            os.symlink(project / ".sandbox" / "frames" / key, out / "__frames" / key)
    (out / "index.html").write_text(
        f'<!doctype html><html><head><meta charset="utf-8"><link rel="icon" href="data:,"><style>html,body{{margin:0;width:{W}px;height:{H}px;'
        f'overflow:hidden;background:#000}}#root{{position:relative;width:{W}px;height:{H}px;overflow:hidden}}</style></head>'
        f'<body><div id="root"></div><script>window.__FRAMES={json.dumps(man)}</script><script src="bundle.js"></script></body></html>',
        encoding="utf-8")
    env = {**os.environ, "NODE_PATH": npm_root()}
    r = subprocess.run([find_esbuild(), str(sb / "entry.tsx"), "--bundle", f"--outfile={out / 'bundle.js'}", "--jsx=automatic",
                        f"--alias:remotion={sb / 'remotion-shim.tsx'}", '--define:process.env.NODE_ENV="production"',
                        "--minify", "--log-level=warning"], env=env, capture_output=True, text=True)
    if r.returncode:
        sys.exit("Lỗi bundle:\n" + r.stderr)
    return out


def run_browser(project: Path, props: dict, a: str, b: int, out: str):
    root = build(project, props)
    frames = total_frames(project, props)
    port = 8000 + os.getpid() % 1000
    srv = subprocess.Popen([sys.executable, "-m", "http.server", str(port), "--bind", "127.0.0.1"], cwd=root,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        time.sleep(0.8)
        q = urllib.parse.urlencode({"fps": FPS, "w": W, "h": H, "frames": frames, "props": json.dumps(props)})
        env = {**os.environ, "PLAYWRIGHT_MODULE": os.path.join(npm_root(), "playwright"), "CHROME_PATH": find_chrome(),
               "W": str(W), "H": str(H), "FPS": str(FPS)}
        r = subprocess.run(["node", str(HERE / "render.cjs"), f"http://127.0.0.1:{port}/index.html?{q}", a, str(b), out], env=env)
        if r.returncode:
            sys.exit("Render lỗi.")
    finally:
        srv.terminate()


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("cmd", choices=["info", "snap", "render", "concat"])
    ap.add_argument("--project", type=Path)
    ap.add_argument("--props", default='{"srtFile":"captions.srt"}')
    ap.add_argument("--frames", default="30,150,300")
    ap.add_argument("--start", type=int, default=0)
    ap.add_argument("--end", type=int)
    ap.add_argument("--out")
    ap.add_argument("--audio")
    ap.add_argument("segments", nargs="*")
    a = ap.parse_intermixed_args()
    props = json.loads(a.props)

    if a.cmd == "info":
        n = total_frames(a.project, props)
        print(f"{n} khung = {n / FPS:.2f}s @ {FPS}fps. Ước tính render ~{n * 0.35 / 60:.1f} phút. Chia đoạn gợi ý (<=300 khung):")
        print("  " + "  ".join(f"[{s},{min(s + 300, n)})" for s in range(0, n, 300)))
    elif a.cmd == "snap":
        out = a.out or "/tmp/preview.jpg"
        run_browser(a.project, props, a.frames, 0, out)
        shots = [out.replace(".jpg", f"_{f}.jpg") for f in a.frames.split(",")]
        sheet = out.replace(".jpg", "_sheet.jpg")
        ins = sum((["-i", s] for s in shots), [])
        subprocess.run(["ffmpeg", "-v", "error", "-y", *ins, "-filter_complex",
                        f"hstack={len(shots)},scale={len(shots) * 360}:-1" if len(shots) > 1 else "scale=360:-1", sheet], check=True)
        print("Ảnh từng khung:", *shots, "\nẢnh ghép để xem nhanh:", sheet)
    elif a.cmd == "render":
        end = a.end or total_frames(a.project, props)
        run_browser(a.project, props, str(a.start), end, a.out)
        print("Xong đoạn", a.start, "->", end, ":", a.out)
    elif a.cmd == "concat":
        lst = Path(a.out).with_suffix(".txt")
        lst.write_text("".join(f"file '{os.path.abspath(s)}'\n" for s in a.segments))
        cmd = ["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(lst)]
        cmd += (["-i", a.audio, "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest"]
                if a.audio else ["-c", "copy"])
        subprocess.run(cmd + [a.out], check=True)
        lst.unlink()
        print("Đã ghép:", a.out)


if __name__ == "__main__":
    main()
