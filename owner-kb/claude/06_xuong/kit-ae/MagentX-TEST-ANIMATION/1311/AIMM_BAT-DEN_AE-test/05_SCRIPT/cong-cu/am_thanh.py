# Mix âm thanh BẬT ĐÈN: nhạc 144 BPM (đã cắt) + SFX từ kho G:\Duc Viet\SFX. Hai thế giới âm thanh theo brief:
# hồi 1 = âm thanh SỐ (click khô, gõ phím, ping, bíp lỗi, glitch) · từ lúc đèn bật = FOLEY phim trường (công tắc, giấy, vòng lens, màn trập, fader).
# Mỗi cue: transient của file được dò và đặt ĐÚNG frame (24 fps). Xuất: SFX riêng, mix, cue-list.csv, và chép SFX đã dùng.
import os, sys, csv, json, shutil, subprocess
import numpy as np, soundfile as sf, librosa

SFXROOT = r"G:\Duc Viet\SFX"; OUT = sys.argv[1]; SR = 48000; DUR = 40.0; N = int(SR * DUR)
idx = {}
for d, _, fs in os.walk(SFXROOT):
    for f in fs: idx[f.lower()] = os.path.join(d, f)
def find(name):
    if name.lower() in idx: return idx[name.lower()]
    c = sorted(k for k in idx if name.lower() in k)
    return idx[c[0]] if c else None
cache = {}
def load(path):
    if path not in cache:
        y, _ = librosa.load(path, sr=SR, mono=False)
        if y.ndim == 1: y = np.stack([y, y])
        cache[path] = y.T.astype(np.float64)
    return cache[path]
def onset(y):                       # mẫu đầu tiên vượt 25 % đỉnh
    m = np.abs(y).max(1); pk = m.max()
    return int(np.argmax(m > 0.25 * pk)) if pk > 0 else 0
bus = np.zeros((N, 2)); cues = []; used = set(); missing = []
def cue(frame, name, db, why, ss=None, dur=None, pitch=1.0, fade_out=0.03, fade_in=0.0, align=True, world="foley"):
    p = find(name)
    if not p: missing.append(name); return
    y = load(p)
    if pitch != 1.0: y = np.stack([librosa.resample(y[:, 0], orig_sr=int(SR * pitch), target_sr=SR), librosa.resample(y[:, 1], orig_sr=int(SR * pitch), target_sr=SR)]).T
    o = onset(y) if align else 0
    if ss is not None: y = y[int(ss * SR):]; o = 0
    if dur is not None: y = y[:o + int(dur * SR)]
    y = y.copy() * (10 ** (db / 20))
    fo = int(fade_out * SR); fi = int(fade_in * SR)
    if fo and len(y) > fo: y[-fo:] *= np.linspace(1, 0, fo)[:, None]
    if fi and len(y) > fi: y[:fi] *= np.linspace(0, 1, fi)[:, None]
    a = int(round(frame / 24 * SR)) - o
    if a < 0: y = y[-a:]; a = 0
    y = y[:max(0, N - a)]
    bus[a:a + len(y)] += y; used.add(p)
    cues.append([frame, "%.3f" % (frame / 24), os.path.basename(p), db, world, why])
D = "so"
# ---------- HỒI 1 · âm thanh số ----------
for i, f in enumerate(range(10, 160, 10)): cue(f, "cartoon-tiny-plop-0%d.wav" % (1 + i % 6), -15 + min(i, 8) * 0.6, "tab mới bật ra", world=D)
cue(18, "ui-pointer-tick-02.wav", -8, "click vào ô prompt", world=D)
cue(40, "ui-keys-typing-01.wav", -11, "gõ prompt phình to", dur=1.12, world=D)
for i, f in enumerate(range(70, 160, 10)):
    cue(f, "ui-pointer-tick-0%d.wav" % (1 + i % 4), -4, "click Generate lần %d" % (39 + i), world=D)
    if i > 0: cue(f + 3, "ui-computer-ping-01.mp3", -15 + i * 0.5, "kết quả mới hiện", pitch=1 + 0.02 * i, world=D)
for f in (93, 113, 133, 153): cue(f, "ui-interface-access-denied-01.mp3", -9, "pill lỗi", world=D)
cue(150, "glitch-data-shuffle-dropout-01.wav", -5, "glitch đỉnh hỗn loạn", world=D)
cue(154, "glitch-brief-broken-burst-01.wav", -6, "glitch", world=D)
cut = int(160 / 24 * SR); fz = int(0.012 * SR); bus[cut - fz:cut] *= np.linspace(1, 0, fz)[:, None]; bus[cut:] = 0      # cắt sạch tại blackout
# ---------- BƯỚC NGOẶT ----------
t = np.arange(N) / SR
room = np.cumsum(np.random.RandomState(7).randn(N)) ; room = room - np.convolve(room, np.ones(2400) / 2400, "same"); room = room / np.abs(room).max() * 10 ** (-38 / 20)
env = np.clip((t - 160 / 24) / 0.05, 0, 1) * np.clip((200 / 24 - t) / 0.2, 0, 1); bus += (room * env)[:, None]
cue(170, "foley-light-switch-01.mp3", 2, "công tắc đèn", dur=0.7)
hum = (np.sin(2 * np.pi * 100 * t) * 0.6 + np.sin(2 * np.pi * 200 * t) * 0.3 + np.sin(2 * np.pi * 300 * t) * 0.1) * 10 ** (-27 / 20)
env = np.clip((t - 170 / 24) / 0.08, 0, 1) * np.clip((204 / 24 - t) / 0.35, 0, 1); bus += (hum * env)[:, None]
cues.append([170, "%.3f" % (170 / 24), "(tổng hợp) hum đèn tungsten 100 Hz + room tone", -27, "foley", "đèn bật, im lặng trước khi nhạc vào"])
# ---------- HỒI 2–3 · foley phim trường ----------
cue(214, "whoosh-lens-rush-01.mp3", -7, "máy đẩy vào preview (dồn tới lúc tràn khung)", align=False)
cue(240, "impact-mid-film-thump-10.wav", -6, "thước phim tràn khung")
amb = find("ambience-coffee-house-daytime-01.mp3")
if amb:
    y = load(amb)[SR * 3:SR * 3 + N] * 10 ** (-13 / 20); yy = np.zeros((N, 2)); yy[:len(y)] = y
    e1 = np.clip((t - 200 / 24) / 1.6, 0, 1) * 0.35 + np.clip((t - 238 / 24) / 0.15, 0, 1) * 0.65; e1 *= (t < 280 / 24) * 1.0
    e2 = np.clip((t - 452 / 24) / 0.4, 0, 1) * np.clip((500 / 24 - t) / 0.8, 0, 1) * 0.8
    bus += yy * (e1 + e2)[:, None]; used.add(amb)
    cues.append([200, "%.3f" % (200 / 24), os.path.basename(amb), -13, "thế giới Ayni", "ambience quán: mở lúc breakout (200–280) và khi bước Final xong (452–500)"])
else: missing.append("ambience-coffee-house")
cue(252, "foley-cubes-tumbler-chink-01.mp3", -12, "đá trong ly (micro-action)", dur=0.7, fade_out=0.15)
cue(282, "whoosh-quick-spool-back-01.mp3", -8, "đứng hình, lùi máy")
cue(297, "whoosh-tape-rewind-01.mp3", -11, "kéo playhead tua về v0", dur=0.72, fade_out=0.12)
for f in (305, 308, 310, 313): cue(f, "foley-photo-tick-01.mp3", -13, "đổi phiên bản khi tua")
for k in range(4): cue(320 + 40 * k + 2, "whoosh-firm-glide-brief-%02d.wav" % (3 + k * 2), -11, "panel bước %d đáp" % (k + 1))
cue(338, "foley-sheet-push-01.mp3", -7, "01 brief: kéo bố cục (giấy trượt)")
cue(365, "ui-lens-aperture-tick-01.wav", -11, "02 visual: khóa character")
cue(375, "foley-film-lens-wind-01.mp3", -7, "02 visual: kéo đèn (vòng chỉnh lens)", dur=0.6, fade_out=0.1)
cue(408, "foley-quick-scrawl-01.mp3", -8, "03 motion: vẽ tay đường máy", dur=0.68, fade_out=0.08)
cue(424, "foley-aperture-snap-01.mp3", -8, "03 motion: màn trập")
cue(450, "whoosh-firm-glide-slowing-03.wav", -9, "04 final: rê puck màu (fader)")
cue(478, "bell-tiny-right-ding-01.mp3", -11, "04 final: export 100%")
cue(482, "whoosh-whoosh-pass-26.wav", -6, "card v4 bay vào thư viện (whip)")
cue(496, "impact-pure-light-sub-01.wav", -4, "card đáp vào lưới")
cue(521, "whoosh-light-glide-slowing-03.wav", -8, "lưới tách ra như tấm màn")
cue(563, "foley-sheet-push-01.mp3", -11, "card UNDERSTONE trượt vào")
cue(600, "glitch-trimmed-cut-01.mp3", -13, "bóng 50 tab nháy lại")
for i, f in enumerate((620, 630, 640, 650)): cue(f, "ui-lens-spin-tick-01.wav", -7, "nút L%d sáng lime" % (i + 1), pitch=1 + 0.09 * i)
cue(668, "whoosh-whoosh-pass-26.wav", -7, "whip xuống L1")
cue(682, "impact-pure-light-sub-01.wav", -6, "nút L1 nở thành card")
cue(800, "ui-lens-aperture-tick-01.wav", -8, "nút CTA hiện")
cue(880, "ui-desk-pointer-press-01.mp3", 0, "CÚ CLICK DUY NHẤT", dur=0.5)
cue(880, "impact-mid-film-thump-10.wav", -3, "hit cuối cùng nhạc")
sf.write(os.path.join(OUT, "BATDEN_SFX_rieng.wav"), np.clip(bus, -1, 1), SR, subtype="PCM_24")
mus, _ = sf.read(os.path.join(OUT, "BATDEN_nhac_144bpm_40s.wav"), always_2d=True)
m = np.zeros((N, 2)); m[:min(N, len(mus))] = mus[:N]
duck = np.ones(N); duck[int(0):cut] = 10 ** (-3 / 20)                       # hồi 1: nhạc lùi 3 dB để tiếng click số nổi
mix = m * duck[:, None] * 10 ** (-1.5 / 20) + bus
sf.write(os.path.join(OUT, "_mix_raw.wav"), mix / max(1.0, np.abs(mix).max() / 0.98), SR, subtype="PCM_24")
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", os.path.join(OUT, "_mix_raw.wav"), "-af", "loudnorm=I=-14:TP=-1:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True)
js = json.loads(r.stderr[r.stderr.rindex("{"):r.stderr.rindex("}") + 1]); gain = -14 - float(js["input_i"])
dst = os.path.join(OUT, "BATDEN_MIX_nhac+SFX_-14LUFS.wav")
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", os.path.join(OUT, "_mix_raw.wav"), "-af", "volume=%.2fdB,alimiter=limit=0.82:attack=2:release=60:level=disabled" % gain, "-ar", "48000", "-c:a", "pcm_s24le", dst], check=True)
r2 = subprocess.run(["ffmpeg", "-hide_banner", "-i", dst, "-af", "loudnorm=I=-14:TP=-1:print_format=json", "-f", "null", "-"], capture_output=True, text=True)
j2 = json.loads(r2.stderr[r2.stderr.rindex("{"):r2.stderr.rindex("}") + 1])
os.remove(os.path.join(OUT, "_mix_raw.wav"))
ud = os.path.join(OUT, "SFX-da-dung"); os.makedirs(ud, exist_ok=True)
for p in used: shutil.copy2(p, ud)
cues.sort(key=lambda r: r[0])
with open(os.path.join(OUT, "cue-list.csv"), "w", newline="", encoding="utf-8-sig") as f:
    w = csv.writer(f); w.writerow(["frame (24 fps)", "giây", "file", "gain dB", "thế giới âm thanh", "để làm gì"]); w.writerows(cues)
print(json.dumps({"cues": len(cues), "used": len(used), "missing": missing, "in_I": js["input_i"], "gain": round(gain, 2), "out_I": j2["input_i"], "out_TP": j2["input_tp"]}, ensure_ascii=False))
