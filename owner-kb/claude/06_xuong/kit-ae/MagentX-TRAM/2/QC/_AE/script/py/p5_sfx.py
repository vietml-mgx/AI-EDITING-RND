# PHASE 5 — SFX cho TRAM 2 từ kho G:\Duc Viet\SFX, theo gu SFX của Việt: THƯA mà NẶNG (vài cú trầm to ở cao trào; whoosh / tick nhỏ làm keo),
# cộng các lớp Việt hay chồng thêm ở clip 4 cú cắt: riser dài vào drop, tiếng flash cho cú chớp, click ở hộp nhãn, glitch vào B-roll, cú chặn → impact trước CTA.
# Mỗi cue: dò transient của file và đặt ĐÚNG frame (30 fps). Mức đặt theo ĐỈNH (dBFS) của từng cue vì không nghe được: TO −7…−9 · VỪA −12…−14 · NHỎ −17…−20.
# python p5_sfx.py <thư mục ra> <mix giọng+nhạc P1.wav> [tiền tố]
import os, sys, csv, shutil, subprocess, json
import numpy as np

sys.stdout.reconfigure(encoding="utf-8")
SFXROOT = r"G:\Duc Viet\SFX"; OUT = sys.argv[1]; MIXP1 = sys.argv[2]; PRE = sys.argv[3] if len(sys.argv) > 3 else "P5"
SR, FPS, DUR = 48000, 30, 55.8333; N = int(SR * DUR)
os.makedirs(OUT, exist_ok=True); os.makedirs(os.path.join(OUT, "SFX-da-dung"), exist_ok=True)
idx = {}
for d, _, fs in os.walk(SFXROOT):
    for f in fs:
        idx[f.lower()] = os.path.join(d, f)


def dec(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).astype(np.float64)


cache, bus, cues, used, missing = {}, np.zeros((N, 2)), [], set(), []


def cue(frame, name, peak_db, tier, why, dur=None, end=False, fade_out=0.06, fade_in=0.0, ss=None):
    p = idx.get(name.lower())
    if not p:
        missing.append(name); return
    if p not in cache:
        cache[p] = dec(p)
    y = cache[p].copy()
    if ss is not None:
        y = y[int(ss * SR):]
    m = np.abs(y).max(1); pk = m.max()
    if pk <= 0:
        return
    o = 0 if (end or ss is not None) else int(np.argmax(m > 0.25 * pk))
    if dur is not None:
        y = y[:o + int(dur * SR)]
    y *= 10 ** (peak_db / 20) / np.abs(y).max()
    fo, fi = int(fade_out * SR), int(fade_in * SR)
    if fo and len(y) > fo:
        y[-fo:] *= np.linspace(1, 0, fo)[:, None]
    if fi and len(y) > fi:
        y[:fi] *= np.linspace(0, 1, fi)[:, None]
    a = int(round(frame / FPS * SR)) - (len(y) if end else o)
    if a < 0:
        y = y[-a:]; a = 0
    y = y[:max(0, N - a)]
    bus[a:a + len(y)] += y; used.add(p)
    cues.append([frame, f"{frame / FPS:.3f}", os.path.basename(p), peak_db, tier, why])


# ---------------- CUE LIST (frame @30 trên timeline cat_tho) ----------------
# HOOK → DROP
cue(109, "riser-airy-build-02.wav", -13, "vừa", "riser dâng suốt hook, dứt đúng cú drop / cắt sang cảnh cận", end=True, dur=None, fade_in=0.6, fade_out=0.02)
cue(26, "whoosh-light-glide-brief-09.wav", -19, "nhỏ", "chữ 'càng mờ' vào")
cue(109, "impact-heavy-film-thump-01.wav", -9, "to", "DROP: cắt sang 'và hello'")
cue(127, "ui-confirm-key-01.mp3", -17, "nhỏ", "hộp nhãn tên bung")
cue(238, "impact-deep-thud-01.mp3", -11, "vừa", "chữ 'fail' đập xuống")
# MG1: 3 dấu sai
cue(252, "whoosh-firm-glide-brief-03.wav", -15, "nhỏ", "vào MG1")
cue(252, "glitch-crisp-dropout-01.wav", -15, "nhỏ", "dấu sai 1 (góc máy)")
cue(274, "glitch-crisp-dropout-03.wav", -15, "nhỏ", "dấu sai 2 (diễn xuất)")
cue(296, "glitch-crisp-dropout-05.wav", -14, "nhỏ", "dấu sai 3 (đủ thứ)")
cue(362, "ui-confirm-key-02.mp3", -17, "nhỏ", "thẻ tag 'seedance 2.5'")
cue(427, "ui-confirm-key-01.mp3", -18, "nhỏ", "hộp 'chất lượng thấp'")
cue(490, "whoosh-light-glide-brief-10.wav", -19, "nhỏ", "chữ 'đúng cách'")
cue(533, "foley-change-fall-chink-01.wav", -14, "vừa", "'mất tiền 2 lần' (A-roll)", dur=0.9)
# MG2
cue(591, "whoosh-firm-glide-brief-06.wav", -14, "nhỏ", "vào MG2, thẻ bản nháp bật ra")
cue(632, "magic-brief-twinkle-01.mp3", -16, "nhỏ", "'ưng rồi': tim + viền mint", dur=1.0)
cue(653, "ui-pointer-tick-02.wav", -11, "vừa", "bấm nút 'gen lại'")
cue(667, "whoosh-light-glide-brief-12.wav", -15, "nhỏ", "thẻ full hd bật ra")
cue(706, "impact-heavy-film-thump-03.wav", -9, "to", "'khác hẳn': dấu ≠ đập vào giữa 2 thẻ")
cue(735, "foley-change-fall-chink-02.wav", -13, "vừa", "credit 1 bay mất", dur=0.8)
cue(746, "foley-change-fall-chink-04.wav", -13, "vừa", "credit 2 bay mất", dur=0.8)
cue(789, "glitch-audio-dropout-01.mp3", -14, "vừa", "bản mình thích 'mất tiêu': thẻ tan", dur=1.0)
# cảnh cận: chế độ bản nháp, số 5
cue(848, "ui-confirm-key-03.mp3", -17, "nhỏ", "hộp 'chế độ bản nháp'")
cue(897, "impact-heavy-film-thump-05.wav", -9, "to", "số 5 to bật ra sau đầu")
cue(897, "magic-chime-shimmer-01.mp3", -19, "nhỏ", "ánh mint của số 5", dur=1.2)
# MG3
cue(918, "whoosh-firm-glide-brief-08.wav", -14, "nhỏ", "vào MG3")
cue(970, "whoosh-light-glide-speeding-01.wav", -15, "nhỏ", "vạch quét nháp → nét")
cue(1016, "ui-check-chime-01.mp3", -17, "nhỏ", "tích 'góc máy'", dur=0.6)
cue(1038, "ui-check-chime-01.mp3", -17, "nhỏ", "tích 'chuyển động'", dur=0.6)
cue(1056, "ui-check-chime-01.mp3", -16, "nhỏ", "tích 'diễn xuất'", dur=0.8)
cue(1083, "foley-lens-flash-shot-01.mp3", -11, "vừa", "'nét hơn': vệt sáng quét qua thẻ (tiếng flash)")
cue(1147, "ui-confirm-key-02.mp3", -17, "nhỏ", "hộp 'chưa đủ'")
# MG4 (cảnh sáng)
cue(1171, "whoosh-light-glide-brief-14.wav", -15, "nhỏ", "vào MG4")
cue(1211, "bell-change-touch-01.mp3", -16, "nhỏ", "đồng credit co lại ('rẻ hơn')", dur=0.8)
cue(1251, "impact-deep-thud-01.mp3", -12, "vừa", "'ít đi'")
# AIMM + B-roll + MG5
cue(1289, "impact-heavy-film-thump-07.wav", -9, "to", "logo AI MEDIA MASTERY")
cue(1326, "glitch-brief-broken-burst-01.wav", -13, "vừa", "glitch vào B-roll")
cue(1402, "whoosh-firm-glide-brief-10.wav", -14, "nhỏ", "vào MG5")
cue(1416, "ui-lens-spin-tick-01.wav", -19, "nhỏ", "vạch dò chạy qua các dòng prompt", dur=0.8)
cue(1441, "ui-confirm-key-01.mp3", -11, "vừa", "khoá vào dòng 'lỗi'")
# 3 hộp cuối + CTA
cue(1470, "ui-confirm-key-01.mp3", -17, "nhỏ", "hộp 'sửa đúng chỗ'")
cue(1497, "ui-confirm-key-02.mp3", -17, "nhỏ", "hộp 'thử ít lần'")
cue(1541, "ui-confirm-key-03.mp3", -15, "nhỏ", "hộp 'tiết kiệm thiệt'")
cue(1572, "riser-brief-lift-01.mp3", -15, "vừa", "dâng ngắn trước CTA", end=True, fade_in=0.3, fade_out=0.02)
cue(1572, "impact-heavy-film-thump-02.wav", -8, "to", "CTA: 'nhắn tin'")

# ---------------- XUẤT ----------------
pk = np.abs(bus).max()
if pk > 0.93:
    bus *= 0.93 / pk


def wav(path, y):
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "pcm_s24le", path], stdin=subprocess.PIPE)
    p.communicate(y.astype(np.float32).tobytes())


sfx = os.path.join(OUT, f"{PRE}_SFX_track.wav"); wav(sfx, bus)
mix = os.path.join(OUT, f"{PRE}_MIX_giong+nhac+sfx.wav")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", MIXP1, "-i", sfx, "-filter_complex",
                "[0:a][1:a]amix=inputs=2:normalize=0,aresample=192000,alimiter=limit=0.89:attack=2:release=60:level=disabled,aresample=48000[m]", "-map", "[m]", "-c:a", "pcm_s24le", mix], check=True)
with open(os.path.join(OUT, f"{PRE}_cue-list.csv"), "w", newline="", encoding="utf-8-sig") as f:
    w = csv.writer(f); w.writerow(["frame", "giây", "file", "đỉnh dBFS", "tầng", "để làm gì"])
    for c in sorted(cues, key=lambda r: r[0]):
        w.writerow(c)
for p in used:
    shutil.copy2(p, os.path.join(OUT, "SFX-da-dung", os.path.basename(p)))


def lufs(path):
    import re
    e = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", path, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True, encoding="utf-8", errors="replace").stderr
    t = e[e.rfind("Summary:"):]
    return float(re.search(r"I:\s+(-?[\d.]+) LUFS", t).group(1)), float(re.search(r"Peak:\s+(-?[\d.]+) dBFS", t).group(1))


rep = {"so_cue": len(cues), "thieu_file": missing, "SFX_track_LUFS_dinh": lufs(sfx), "MIX_LUFS_dinh": lufs(mix), "P1_mix_LUFS_dinh": lufs(MIXP1)}
json.dump(rep, open(os.path.join(OUT, f"{PRE}_so-do.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(json.dumps(rep, ensure_ascii=False, indent=1))
