# PHASE 1 — nhạc nền cho bản cắt thô của Việt. Theo công thức mức âm Việt đã duyệt ở clip "4 cách cắt" (P1v3):
#   drop thật của bài đặt đúng 1 mốc trên video · lúc nói nhạc thấp hơn giọng ~9,6 LU (đã tính duck nhẹ) · mix −11,3 LUFS · đỉnh ≤ −1 dBFS.
# python p1_audio.py <video cắt thô> <nhạc> <giây drop trên video> <giây drop trong bài> <thư mục ra> [tiền tố]
# Ra: <pre>_nhac_khop-drop_muc-goc.wav (chỉ căn thời gian) · <pre>_nhac_da-dat-muc.wav (đặt dưới TIẾNG GỐC của video ở 0 dB là đúng mức)
#     <pre>_mix_giong+nhac.wav (bản nghe thử, giọng nén nhẹ + limiter) · <pre>_so-do.json
import subprocess, sys, re, os, json

VID, MUS, T_DROP, M_DROP, OUT = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4]), sys.argv[5]
PRE = sys.argv[6] if len(sys.argv) > 6 else "P1"
DELTA, TARGET, CEIL = 9.6, -11.3, 0.89
os.makedirs(OUT, exist_ok=True)


def run(args):
    r = subprocess.run(args, capture_output=True, text=True, encoding="utf-8", errors="replace")
    if r.returncode != 0:
        print("LOI ffmpeg:", r.stderr[-1200:]); sys.exit(1)
    return r.stderr


def lufs(path):
    e = run(["ffmpeg", "-hide_banner", "-nostats", "-i", path, "-af", "ebur128=peak=true", "-f", "null", "-"])
    tail = e[e.rfind("Summary:"):]
    return float(re.search(r"I:\s+(-?[\d.]+) LUFS", tail).group(1)), float(re.search(r"Peak:\s+(-?[\d.]+) dBFS", tail).group(1))


def ff(inp, af, outp, extra=None):
    run(["ffmpeg", "-v", "error", "-y"] + inp + (["-af", af] if af else []) + (extra or []) + ["-c:a", "pcm_s24le", outp])


dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", VID], capture_output=True, text=True).stdout.strip())
off = M_DROP - T_DROP
T = lambda n: rf"{OUT}\_{n}.wav"
ff(["-i", VID], None, T("giong"), ["-vn", "-ac", "2", "-ar", "48000"])
fade = f"afade=t=in:d=0.04,afade=t=out:st={dur - 1.6:.3f}:d=1.6"
raw = rf"{OUT}\{PRE}_nhac_khop-drop_muc-goc.wav"
ff(["-ss", f"{off:.3f}", "-i", MUS, "-t", f"{dur:.3f}"], fade, raw, ["-ac", "2", "-ar", "48000"])
iv, pv = lufs(T("giong")); im, pm = lufs(raw)
# duck rất nhẹ theo giọng (≈2 dB lúc nói) rồi chỉnh để nhạc (đã duck) thấp hơn giọng đúng DELTA
run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-i", T("giong"), "-filter_complex",
     "[0:a][1:a]sidechaincompress=threshold=0.03:ratio=1.35:attack=25:release=320:makeup=1[md]", "-map", "[md]", "-c:a", "pcm_s24le", T("duck")])
idk, _ = lufs(T("duck"))
g = (iv - DELTA) - idk
stem = rf"{OUT}\{PRE}_nhac_da-dat-muc.wav"
ff(["-i", T("duck")], f"volume={g:.2f}dB", stem)
# bản nghe thử: giọng nén nhẹ (giảm đỉnh, bù lại đúng độ lớn gốc) + nhạc → −11,3 LUFS, limiter oversample
ff(["-i", T("giong")], "highpass=f=70,acompressor=threshold=-24dB:ratio=3:attack=6:release=110:knee=5:makeup=1", T("giongc"))
ic, pc = lufs(T("giongc"))
ff(["-i", T("giongc")], f"volume={iv - ic:.2f}dB", T("giongm"))
run(["ffmpeg", "-v", "error", "-y", "-i", T("giongm"), "-i", stem, "-filter_complex", "[0:a][1:a]amix=inputs=2:normalize=0[m]", "-map", "[m]", "-c:a", "pcm_s24le", T("pre")])
ip, pp = lufs(T("pre"))
mix = rf"{OUT}\{PRE}_mix_giong+nhac.wav"
g2 = TARGET - ip
for _ in range(2):   # limiter làm tụt độ lớn một chút → bù 1 vòng
    ff(["-i", T("pre")], f"volume={g2:.2f}dB,aresample=192000,alimiter=limit={CEIL}:attack=2:release=60:level=disabled,aresample=48000", mix)
    ix, px = lufs(mix)
    g2 += TARGET - ix
ims, _ = lufs(stem)
rep = {"video_s": round(dur, 3), "drop_video_s": T_DROP, "drop_bai_s": M_DROP, "nhac_bat_dau_tu_giay_cua_bai": round(off, 3),
       "giong_goc_LUFS": iv, "giong_goc_dinh_dBFS": pv, "giong_nen_dinh_dBFS": round(pc + iv - ic, 1), "nhac_tho_LUFS": im,
       "nhac_da_dat_LUFS": ims, "nhac_thap_hon_giong_LU": round(iv - ims, 1), "mix_LUFS": ix, "mix_dinh_dBFS": px}
json.dump(rep, open(rf"{OUT}\{PRE}_so-do.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(json.dumps(rep, ensure_ascii=False, indent=1))
for n in ("giong", "duck", "giongc", "giongm", "pre"):
    os.remove(T(n))
