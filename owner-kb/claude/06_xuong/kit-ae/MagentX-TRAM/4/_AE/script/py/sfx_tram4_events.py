# TRAM 4 · bản chốt · danh sách sự kiện SFX (sound design) → events.json cho sfx_dung.py
# Bảng âm duy nhất: họ "futuristic" của thư viện Việt (whoosh-futuristic-pass, *-futuristic-thump, futuristic-sub-fall, riser futuristic/airy/massive build,
# glitch data, ui interface tone) + vài chất liệu (check, bút, gõ phím, chuột, đồng hồ, lấp lánh).
# 3 lượt (học từ 2 video YouTube Việt gửi): riser → hit · chuyển động (whoosh đỉnh = frame cắt / chuyển động nhanh nhất) · texture (UI, data, foley).
# Mức: TẦNG A (hit lớn) đỉnh −4…−6 dBFS · riser −9…−12 · TẦNG B (UI/texture) −17…−22 · TẦNG C (whoosh nối) −16…−22.
import json, sys
F = lambda f: round(f / 30, 3)          # frame 30 fps → giây
E = []
def ev(t, f, pk, align='peak', tag='', tang='B', **k):
    d = dict(t=t, f=f, pk=pk, align=align, tag=tag, tang=tang); d.update(k); E.append(d)
R, I, W, U, G, S, FO, M, B, MU = '03 Riser & Suspense/', '02 Impact & Boom/', '01 Whoosh & Transition/', '04 UI & Click/', '05 Glitch & Static/', '06 Sci-Fi & Machine/', '07 Foley & Object/', '09 Magic & Sparkle/', '11 Bell & Reward/', '14 Music & Sting/'

# ---------- LƯỢT 3 · RISER + HIT ----------
# 1) HOOK: riser dâng suốt câu hook, đỉnh đúng lúc nói xong "...đâu nha" (3,95 s) → khoảng lặng ngắn + hút ngược → HIT đúng drop nhạc + cắt cảnh 4,30 s
ev(3.95, R + 'riser-airy-build-01.wav', -9, 'peak', 'hook riser (khi)', 'A', fo=0.05)
ev(3.95, R + 'riser-futuristic-build-01.wav', -12, 'peak', 'hook riser (sang)', 'A', fo=0.05)
ev(3.95, R + 'riser-sub-build-01.wav', -10, 'peak', 'hook riser (sub)', 'A', fi=0.8, fo=0.06, cut0=2.6)
ev(4.27, W + 'whoosh-reversed-breath-rush-01.mp3', -16, 'peak', 'hut nguoc vao drop', 'A', fo=0.03)
ev(4.30, I + 'impact-futuristic-sub-fall-02.wav', -5, 'peak', 'DROP · sub', 'A', fo=0.5, len=1.3)
ev(4.30, I + 'impact-mid-futuristic-thump-01.wav', -5, 'peak', 'DROP · thump', 'A', fo=0.3)
ev(4.30, S + 'scifi-light-data-zap-01.wav', -14, 'peak', 'DROP · lop cao', 'A')
ev(4.30, W + 'whoosh-futuristic-pass-02.wav', -18, 'peak', 'A-roll thu vao widget', 'C', fo=0.15)
# 2) A3 câu hỏi "…xịn nhất là xong hả ta?" → riser → HIT ở "Không" (cắt sang MG3 25,37)
ev(F(761) - 0.03, R + 'riser-massive-build-02.wav', -10, 'peak', 'riser cau hoi', 'A', fo=0.05)
ev(F(761) - 0.03, R + 'riser-sibilant-build-02.wav', -15, 'peak', 'riser cau hoi (sang)', 'A', fo=0.05)
ev(F(761), I + 'impact-mid-futuristic-thump-02.wav', -11, 'peak', 'HIT "Khong"', 'A', fo=0.3, len=0.7)
ev(F(761), I + 'impact-pure-sub-fall-01.wav', -10, 'peak', 'HIT "Khong" · sub', 'A')
ev(F(761), W + 'whoosh-futuristic-pass-05.wav', -18, 'peak', 'cat A3 → MG3', 'C')
# 3) A5 pill "input, prompt hay là model" → riser → HIT lộ logo AI Media Mastery (45,83)
ev(F(1375) - 0.03, R + 'riser-futuristic-build-01.wav', -10, 'peak', 'riser vao logo', 'A', fo=0.05)
ev(F(1375) - 0.03, R + 'riser-airy-build-04.wav', -13, 'peak', 'riser vao logo (khi)', 'A', fo=0.05)
ev(F(1375), I + 'impact-heavy-futuristic-thump-01.wav', -5, 'peak', 'HIT logo AIMM', 'A', fo=0.5, cut0=0.9, len=1.8)
ev(F(1375), I + 'impact-futuristic-sub-fall-02.wav', -7, 'peak', 'HIT logo AIMM · sub', 'A', fo=0.5, len=1.3)
ev(F(1375) + 0.15, M + 'magic-sparkle-magic-shimmer-01.mp3', -22, 'start', 'logo AIMM lap lanh', 'B', len=2.2, fo=0.8)
# 4) nhạc vào lại sau ô nghỉ (21,84): reverse swell + ✗ "input mờ"
ev(21.82, MU + 'music-reverse-swell-01.mp3', -13, 'peak', 'swell nhac vao lai', 'A', fo=0.05)
ev(21.86, I + 'impact-light-film-thump-03.wav', -11, 'peak', 'nhac vao lai · sub', 'A', fo=0.6, len=1.6)
# 5) CTA (nhạc nghỉ 50,26 → "Comment Mastery" 50,67): punch stop → impact
ev(F(1520), I + 'impact-mid-futuristic-thump-01.wav', -6, 'peak', 'CTA impact', 'A', fo=0.3, len=0.8)
ev(F(1520), I + 'impact-futuristic-sub-fall-02.wav', -10, 'peak', 'CTA impact · sub', 'A', fo=0.4, len=1.0)
# 6) kết: đuôi trầm sau "nha!"
ev(53.72, I + 'impact-light-film-thump-01.wav', -10, 'peak', 'ket · duoi tram', 'A', fo=0.5, len=0.66)
ev(53.72, M + 'magic-brief-twinkle-01.mp3', -21, 'peak', 'ket · lap lanh', 'B', fo=0.3, len=0.66)

# ---------- LƯỢT 1 · CHUYỂN ĐỘNG (whoosh đỉnh = frame cắt) ----------
CUT = [(244, 'whoosh-futuristic-pass-02.wav', -16, 'widget bay len → the Tram'), (316, 'whoosh-futuristic-pass-03.wav', -17, 'the → A2'),
       (461, 'whoosh-futuristic-pass-04.wav', -16, 'A2 → MG2'), (584, 'whoosh-futuristic-pass-06.wav', -17, 'S4 → S5 (no o mat)'),
       (671, 'whoosh-futuristic-pass-01.wav', -16, 'MG2 → A3'), (884, 'whoosh-futuristic-pass-08.wav', -16, 'A4 → MG4'),
       (1215, 'whoosh-futuristic-pass-02.wav', -16, 'MG4 → A5'), (1520, 'whoosh-futuristic-pass-03.wav', -18, 'MG5 → A6 (CTA)')]
for f, w, pk, tag in CUT: ev(F(f), W + w, pk, 'peak', tag, 'C', fo=0.15)
ev(F(514), W + 'whoosh-lens-rush-01.mp3', -18, 'peak', 'iris S3 → S4', 'C', fo=0.15)
ev(F(839), W + 'whoosh-lens-rush-01.mp3', -15, 'peak', 'MG3 lao toi → A4 (zoom)', 'C', fo=0.15)
ev(F(839), I + 'impact-mid-futuristic-thump-02.wav', -12, 'peak', 'MG3 → A4 cham', 'B', fo=0.3)
ev(F(831), W + 'whoosh-motion-graphic-glide-01.wav', -19, 'peak', 'camera MG3 lao toi', 'C', fo=0.2)
ev(F(993), G + 'glitch-data-dropout-01.wav', -15, 'peak', 'pixel Seedance → Omni', 'C')
ev(F(993), W + 'whoosh-futuristic-whoosh-02.wav', -19, 'peak', 'pixel · whoosh', 'C')
ev(F(1097), G + 'glitch-data-shuffle-dropout-01.wav', -15, 'peak', 'pixel/vuot Omni → Kling', 'C')
ev(F(1097), W + 'whoosh-swipe-01.wav', -18, 'peak', 'vuot ngang', 'C')

# ---------- LƯỢT 2 · TEXTURE (UI / data / foley) ----------
# hook
ev(F(67) + 0.08, W + 'whoosh-light-glide-brief-01.wav', -22, 'peak', 'the A1 roi xuong', 'C')
ev(F(67) + 0.12, U + 'ui-one-interface-tone-02.wav', -21, 'peak', 'the A1 cham', 'B')
ev(F(103) + 0.02, U + 'ui-wrong-answer-tone-01.mp3', -21, 'peak', 'nhan "chua dep"', 'B', fo=0.2)
# MG1
ev(F(129 + 27), U + 'ui-stepped-interface-tone-01.wav', -20, 'start', '"phan nho" bat len', 'B')
ev(F(129 + 28), S + 'scifi-light-data-zap-01.wav', -21, 'start', 'donut chay', 'B')
ev(F(129 + 52), U + 'ui-one-interface-tone-04.wav', -21, 'peak', 'dong "phan lon"', 'B')
ev(F(129 + 69), U + 'ui-pip-02.wav', -20, 'start', 'dau "?"', 'B')
ev(F(129 + 91) + 0.03, U + 'ui-card-tick-01.mp3', -19, 'peak', 'sticker "it ai de y"', 'B', fo=0.2)
# thẻ Trâm
ev(F(244 + 6), U + 'ui-pip-01.wav', -19, 'start', 'bong bong hello', 'B')
ev(F(244 + 10), M + 'magic-brief-twinkle-01.mp3', -22, 'start', 'sao lap lanh', 'B', len=1.0, fo=0.4)
ev(F(244 + 32) + 0.05, U + 'ui-title-appear-01.mp3', -17, 'peak', 'sticker ten Tram', 'B', fo=0.4)
ev(F(244 + 37), U + 'ui-pip-03.wav', -22, 'start', 'tim', 'B')
ev(F(244 + 52) + 0.02, M + 'magic-sparkle-shine-ding-01.mp3', -18, 'start', 'sticker logo MagentX', 'B', fo=0.3)
# A2 đẹp / xấu + 3 pill
ev(F(329) + 0.1, W + 'whoosh-light-glide-brief-02.wav', -22, 'peak', 'the dep roi', 'C')
ev(F(338) + 0.1, W + 'whoosh-light-glide-brief-02.wav', -22, 'peak', 'the xau roi', 'C', pan=0.3)
ev(F(333) + 0.02, U + 'ui-check-mark-02.mp3', -18, 'peak', 'dau ✓ dep', 'B', fo=0.3)
ev(F(342) + 0.02, U + 'ui-wrong-answer-tone-01.mp3', -19, 'peak', 'dau ✗ xau', 'B', fo=0.2)
for k, f in enumerate([386, 416, 445]): ev(F(f), U + 'ui-one-interface-tone-02.wav', -18, 'start', 'pill A2 ' + str(k + 1), 'B', st=2 * k)
# MG2 S3 polaroid
ev(F(484) + 0.1, W + 'whoosh-light-glide-brief-03.wav', -20, 'peak', 'polaroid video bay vao', 'C')
ev(F(461 + 18), FO + 'foley-object-pencil-writing-01.mp3', -24, 'start', 'mui ten ve', 'B', cut0=0.3, len=0.5, fi=0.03, fo=0.1)
ev(F(501) + 0.02, U + 'ui-error-alert-01.mp3', -18, 'peak', 'sticker "kem"', 'B', fo=0.3)
# MG2 S4 thiếu sheet
ev(F(528), U + 'ui-card-tick-01.mp3', -19, 'peak', 'sticker "thieu"', 'B', fo=0.2)
for k, f in enumerate([549, 558, 565]): ev(F(f) + 0.05, U + 'ui-one-interface-tone-03.wav', -20, 'start', 'the canh ' + str(k + 1), 'B', st=k, pan=(k - 1) * 0.35)
for k, f in enumerate([568, 573]): ev(F(f), U + 'ui-pip-02.wav', -23, 'start', 'sticker ≠ ' + str(k + 1), 'B', st=-2)
# MG2 S5 cùng model khác input
ev(F(617), U + 'ui-stepped-interface-tone-04.wav', -21, 'start', 'chip Seedance 2.5', 'B')
ev(F(641), U + 'ui-pip-01.wav', -23, 'start', 'anh input net', 'B')
ev(F(647) + 0.02, U + 'ui-check-mark-02.mp3', -18, 'peak', '✓ input net', 'B', fo=0.3)
ev(F(655) + 0.02, U + 'ui-wrong-answer-tone-01.mp3', -19, 'peak', '✗ input mo', 'B', fo=0.2)
# A3
ev(F(683), U + 'ui-one-interface-tone-06.wav', -16, 'start', 'cong tac anh input', 'B')
ev(F(706) + 0.1, W + 'whoosh-light-glide-brief-04.wav', -22, 'peak', 'danh sach model roi', 'C')
for k, f in enumerate([716, 726, 736]): ev(F(f) + 0.05, U + 'ui-pointer-tick-01.wav', -18, 'start', 'dong chon ' + str(k + 1), 'B')
ev(F(746), U + 'ui-pip-03.wav', -20, 'start', 'bong "?"', 'B')
# MG3
ev(F(818), U + 'ui-title-appear-01.mp3', -21, 'peak', '"xin nhat"', 'B', fo=0.3)
ev(F(824), W + 'whoosh-swipe-01.wav', -16, 'peak', 'gach do vuong mien', 'B')
# A4 3 chip
for k, f in enumerate([846, 851, 856]): ev(F(f) + 0.05, U + 'ui-one-interface-tone-01.wav', -20, 'start', 'chip model ' + str(k + 1), 'B', st=2 * k)
# MG4 Seedance
ev(F(884 + 12), U + 'ui-pip-02.wav', -23, 'start', 'chip 1080p', 'B')
for f, tag in [(914, '✓ giu mat'), (961, '✓ 30 giay')]: ev(F(f) + 0.02, U + 'ui-check-mark-02.mp3', -20, 'peak', tag, 'B', fo=0.3)
ev(F(984), R + 'riser-airy-build-02.wav', -21, 'peak', 'thanh thoi luong chay', 'B', fo=0.05)
ev(F(985), B + 'bell-tiny-right-ding-01.mp3', -21, 'start', 'thanh day "30 giay"', 'B')
# MG4 Omni
ev(F(884 + 126), U + 'ui-pip-02.wav', -23, 'start', 'chip 4K', 'B')
ev(F(1033) + 0.02, U + 'ui-check-mark-02.mp3', -20, 'peak', '✓ thoai tieng Viet', 'B', fo=0.3)
ev(F(1036), U + 'ui-futuristic-interface-01.mp3', -22, 'start', 'song am', 'B')
ev(F(1075) + 0.02, U + 'ui-check-mark-02.mp3', -20, 'peak', '✓ nghe that', 'B', fo=0.3)
# MG4 Kling
ev(F(1097) + 0.35, W + 'whoosh-futuristic-whoosh-03.wav', -22, 'peak', 'Kling xoay nguoi', 'C')
ev(F(884 + 232), U + 'ui-pip-02.wav', -23, 'start', 'chip Kling', 'B')
ev(F(1126) + 0.02, U + 'ui-check-mark-02.mp3', -20, 'peak', '✓ chuyen dong manh', 'B', fo=0.3)
ev(F(1149), U + 'ui-card-tick-01.mp3', -19, 'peak', 'sticker "gia mem hon"', 'B', fo=0.2)
ev(F(1178) + 0.02, U + 'ui-check-mark-02.mp3', -20, 'peak', '✓ test nhieu ban', 'B', fo=0.3)
# A5 credit / thời gian / thẻ lỗi
ev(F(1249) + 0.1, W + 'whoosh-light-glide-brief-01.wav', -22, 'peak', 'the credit roi', 'C')
ev(F(1252), U + 'ui-machine-keys-several-ticks-01.wav', -21, 'start', 'so credit chay 1', 'B')
ev(F(1264), U + 'ui-machine-keys-several-ticks-01.wav', -22, 'start', 'so credit chay 2', 'B')
ev(F(1256), U + 'ui-pip-03.wav', -20, 'start', 'chip −120', 'B')
ev(F(1261) + 0.1, W + 'whoosh-light-glide-brief-02.wav', -22, 'peak', 'the thoi gian roi', 'C', pan=0.3)
ev(F(1262), FO + 'foley-object-fast-clock-ticking-01.mp3', -21, 'start', 'kim dong ho quay', 'B', cut0=1.1, len=0.9, fi=0.05, fo=0.2)
ev(F(1290) + 0.08, W + 'whoosh-light-glide-brief-04.wav', -22, 'peak', '2 the bay ra', 'C')
ev(F(1296) + 0.1, W + 'whoosh-futuristic-whoosh-01.wav', -20, 'peak', 'the loi vao', 'C')
ev(F(1301), U + 'ui-error-alert-01.mp3', -9, 'peak', 'THE LOI LAT DO', 'A', fo=0.3)
ev(F(1301), I + 'impact-mid-futuristic-thump-01.wav', -8, 'peak', 'the loi · pound', 'A', fo=0.3)
ev(F(1301), G + 'glitch-crisp-dropout-02.wav', -14, 'peak', 'the loi · glitch', 'A')
for k, f in enumerate([1322, 1342, 1360]): ev(F(f), U + 'ui-one-interface-tone-02.wav', -16, 'start', 'pill A5 ' + str(k + 1), 'B', st=2 * k)
# MG5
ev(F(1375 + 28) + 0.1, W + 'whoosh-light-glide-brief-03.wav', -22, 'peak', 'the ho so anh Hieu', 'C')
ev(F(1375 + 37), U + 'ui-title-appear-01.mp3', -21, 'peak', 'ten "anh Hieu"', 'B', fo=0.3)
for k, f in enumerate([1437, 1471, 1496]): ev(F(f) + 0.12, U + 'ui-check-mark-02.mp3', -19, 'peak', '✓ hang ' + str(k + 1), 'B', fo=0.3, st=2 * k)
ev(F(1503), M + 'magic-sparkle-shine-ding-01.mp3', -19, 'start', 'logo MagentX', 'B', fo=0.3)
# A6 CTA
ev(F(1532), U + 'ui-keys-typing-01.wav', -18, 'start', 'go "Mastery"', 'B', len=0.55, fo=0.08)
ev(F(1554) + 0.1, W + 'whoosh-light-glide-brief-02.wav', -22, 'peak', 'nut link roi', 'C')
ev(F(1556) + 0.1, U + 'ui-cursor-move-01.mp3', -23, 'start', 'con tro di', 'B')
ev(F(1567), U + 'ui-desk-pointer-press-01.mp3', -14, 'peak', 'BAM nut link', 'B', len=0.3)
ev(F(1567) + 0.02, U + 'ui-one-interface-tone-05.wav', -19, 'start', 'bam · tone', 'B')
ev(F(1572) + 0.1, U + 'ui-pip-01.wav', -25, 'start', 'mui ten nay', 'B', st=-3)

# mức theo tầng (đo QC lần 1 so với mix giọng+nhạc: A +3 dB, C −10 dB → hạ về gu Việt: hit ≈ −3 dB, whoosh ≈ −18 dB) + chỉnh lẻ tiếng UI to
TG = {'A': -9.0, 'B': -6.0, 'C': -11.5}
LE = {'dong "phan lon"': -6, 'nhan "chua dep"': -8, 'ten "anh Hieu"': -4, '"xin nhat"': -3, 'the A1 cham': -3, 'sticker ten Tram': -2, 'BAM nut link': -2}
for e in E:
    e['pk'] = round(e['pk'] + TG[e['tang']] + LE.get(e['tag'], 0) + (-3 if e['tag'].startswith('✓ hang') else 0), 1)
cfg = {"dur": 54.4, "sr": 48000, "lib": "G:/Duc Viet/SFX", "events": sorted(E, key=lambda e: e['t'])}
json.dump(cfg, open(sys.argv[1], 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(E), 'su kien ->', sys.argv[1])

