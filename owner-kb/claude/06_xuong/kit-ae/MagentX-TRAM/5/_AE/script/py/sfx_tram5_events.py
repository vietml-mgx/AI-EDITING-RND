# TRAM 5 · 3 PHƯƠNG ÁN SOUND DESIGN (Việt 16/11: "làm 3 bản sound design khác nhau cho t chọn … với những kiến thức đã học")
# Cùng 1 bộ mốc chuyển động (frame 30 fps, khớp Whisper + keyframe Phase 1/2), khác chất liệu + mật độ:
#   SFX1 · THƯA & NẶNG — gu Việt đo từ FINAL_1 (ít cú mà nặng: hit ≈ −4…−6 dBFS, riser −9…−12, whoosh nhỏ −16…−18, UI −20…−22, không rải tick theo chữ)
#   SFX2 · UI GIÒN — kiểu video sản phẩm Apple/SaaS: mọi pop/tem có tick/plop nhỏ, gõ phím, máy ảnh, trượt; hit nhẹ, chỉ 2 cú trầm (drop + 808)
#   SFX3 · ĐIỆN ẢNH — riser dài vào 2 drop, film thump nhiều lớp, reverse swell vào mỗi MG, glitch data cho pixel, máy chiếu cho ống ngắm, lấp lánh cho 14 tầng
# Nguyên tắc chung (TRAM 4 + 2 video Việt gửi): riser → hit (đỉnh riser đúng điểm), whoosh đỉnh = frame chuyển động nhanh nhất, texture UI/foley; 1 bảng âm thống nhất mỗi phương án.
# usage: python -I -X utf8 sfx_tram5_events.py <out_dir>  → ghi sfx1.json, sfx2.json, sfx3.json cho sfx_dung.py
import json, sys, os
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
F = lambda f: round(f / 30, 3)
W, I, R, U, G, S, FO, M, B, MU = '01 Whoosh & Transition/', '02 Impact & Boom/', '03 Riser & Suspense/', '04 UI & Click/', '05 Glitch & Static/', '06 Sci-Fi & Machine/', '07 Foley & Object/', '09 Magic & Sparkle/', '11 Bell & Reward/', '14 Music & Sting/'
# ---- mốc (frame) ----
HOOK_BUB = [3, 6, 9, 12, 15, 18]; PROMPT = 30; XW1 = 56; TILES = 64; AIMM = 83; KG = 219
DROP = 239; HI = 245; TRAM = 272; TIM = 277; SAO = 281; PILL = 282; XSPIN = 293; ZOOM1 = 312
LIKE = 352; TAP = 360; SHEET = 366; TYPE1 = (373, 386); REPLY = 386; GIU = 396; TOAST = 400; PUSHL = 413; PASTE = 422; TOAST2 = 426; GEN = 446; PUSHU = 457
TILE = [461, 467, 473, 479, 485, 491]; TEM = [468, 474, 480, 486, 492]; GOC = 509; PX1 = 526; SAU = 535
CARD2 = 552; DONTHUOC = 586; CHIP = 598; EXP = 612; ROW = [(617, 628), (640, 648)]; SHEET2 = 662; ICON = 663; KHOI = 673; NUT = 690; ZOOM2 = 694
CIRC2 = 700; TYPE2 = [(715, 726), (732, 750)]; SEND = 750; PX2 = 751; STAMPX = [784, 790]; CAUTRUC = 812
WHIP3 = 824; REC = 828; BRIEF = 848; BRIEF2 = 875; FACE = 919; GRID = 961; SUN = 1005; CARDOUT3 = 1047
A4 = [1058, 1082, 1084, 1112, 1136, 1143, 1146]; PX4 = 1164; DROPCARD = 1167; FRAME4 = 1172; CHIP4 = 1194; SL1 = (1221, 1236); LRED = 1238; SL2 = (1256, 1272); LMINT = 1272
WHIP4 = 1290; DUNGKHONG = 1310; DROP808 = 1328; RISE5 = 1332; ORBIT = (1334, 1378); MUOI4 = 1382; WHIP5 = 1412
TANG = 1442; LEVEL = [1456, 1459, 1462]; XW2 = 1537; COMBO = 1544; SWEEP = 1579; UUDAI = 1640; END = 1680

def build(opt):
    E = []
    def ev(t, f, pk, align='peak', tag='', tang='B', **k):
        d = dict(t=t, f=f, pk=pk, align=align, tag=tag, tang=tang); d.update(k); E.append(d)
    if opt == 1:
        # ===== SFX1 · THƯA & NẶNG =====
        ev(F(PROMPT), I + 'impact-mid-futuristic-thump-01.wav', -6, 'peak', 'hook · PROMPT đập', 'A', fo=0.3, len=0.9)
        ev(F(PROMPT), I + 'impact-pure-sub-fall-01.wav', -9, 'peak', 'hook · PROMPT sub', 'A', fo=0.3, len=1.0)
        ev(F(DROP) - 0.02, R + 'riser-airy-build-01.wav', -10, 'peak', 'riser vào drop (khí)', 'A', fo=0.05)
        ev(F(DROP) - 0.02, R + 'riser-futuristic-build-01.wav', -12, 'peak', 'riser vào drop (sáng)', 'A', fo=0.05)
        ev(F(DROP) - 0.08, W + 'whoosh-reversed-breath-rush-01.mp3', -16, 'peak', 'hút ngược vào drop', 'A', fo=0.03)
        ev(F(DROP), I + 'impact-futuristic-sub-fall-02.wav', -5, 'peak', 'DROP · sub', 'A', fo=0.5, len=1.3)
        ev(F(DROP), I + 'impact-heavy-futuristic-thump-01.wav', -6, 'peak', 'DROP · thump (vòng tròn nở)', 'A', fo=0.4, cut0=0.9, len=1.4)
        ev(F(TRAM), I + 'impact-light-film-thump-03.wav', -12, 'peak', '"Trâm" pound', 'B', fo=0.3, len=0.6)
        ev(F(KHOI), I + 'impact-mid-futuristic-thump-02.wav', -9, 'peak', '"khỏi được?"', 'A', fo=0.3, len=0.7)
        ev(F(CAUTRUC), I + 'impact-mid-futuristic-thump-01.wav', -10, 'peak', '"cấu trúc"', 'A', fo=0.3, len=0.7)
        ev(F(DROP808) - 0.02, R + 'riser-massive-build-02.wav', -10, 'peak', 'riser "khác hẳn nhau…" → 808', 'A', fo=0.05)
        ev(F(DROP808) - 0.02, R + 'riser-sibilant-build-02.wav', -15, 'peak', 'riser 808 (sáng)', 'A', fo=0.05)
        ev(F(DROP808), I + 'impact-heavy-futuristic-thump-01.wav', -5, 'peak', '808 · thẻ anh Hiếu mở', 'A', fo=0.5, cut0=0.9, len=1.6)
        ev(F(DROP808), I + 'impact-futuristic-sub-fall-02.wav', -7, 'peak', '808 · sub', 'A', fo=0.5, len=1.2)
        ev(F(MUOI4), I + 'impact-mid-futuristic-thump-02.wav', -9, 'peak', '"14 tầng" slam', 'A', fo=0.3, len=0.7)
        ev(F(MUOI4) + 0.1, M + 'magic-brief-twinkle-01.mp3', -21, 'start', '"14 tầng" lấp lánh', 'B', len=1.2, fo=0.5)
        ev(F(UUDAI), I + 'impact-mid-futuristic-thump-01.wav', -6, 'peak', 'CTA "ưu đãi"', 'A', fo=0.3, len=0.8)
        ev(F(UUDAI), I + 'impact-futuristic-sub-fall-02.wav', -10, 'peak', 'CTA sub', 'A', fo=0.4, len=1.0)
        ev(F(UUDAI) + 0.05, M + 'magic-sparkle-magic-shimmer-01.mp3', -22, 'start', 'CTA viền mint quét', 'B', len=1.6, fo=0.6)
        ev(F(END), I + 'impact-light-film-thump-01.wav', -11, 'peak', 'kết · đuôi trầm', 'A', fo=0.4, len=0.3)
        # whoosh nối (mỗi cú cắt 1 tiếng, −16…−18)
        for f, w, pk, tag in [(XW1, 'whoosh-futuristic-pass-02.wav', -17, 'X hook → A'), (ZOOM1, 'whoosh-lens-rush-01.mp3', -17, 'zoom xuyên T1 → TikTok'), (PUSHL, 'whoosh-futuristic-pass-04.wav', -18, 'TikTok → Higgsfield'),
                              (PUSHU, 'whoosh-futuristic-pass-06.wav', -18, 'Create → History'), (PX1, 'whoosh-futuristic-pass-03.wav', -18, 'pixel → A'), (CARD2, 'whoosh-futuristic-pass-01.wav', -17, 'thẻ mở → đơn thuốc'),
                              (ZOOM2, 'whoosh-lens-rush-01.mp3', -17, 'zoom xuyên nút → T2'), (PX2, 'whoosh-futuristic-pass-05.wav', -18, 'pixel → A'), (WHIP3, 'whoosh-futuristic-pass-08.wav', -16, 'lướt → ống ngắm'),
                              (CARDOUT3, 'whoosh-futuristic-pass-02.wav', -17, 'thẻ bay lên → A'), (PX4, 'whoosh-futuristic-pass-07.wav', -18, 'pixel → 2 output'), (WHIP4, 'whoosh-futuristic-pass-09.wav', -16, 'lướt → A5'),
                              (WHIP5, 'whoosh-futuristic-pass-10.wav', -16, 'lướt → CTA'), (XW2, 'whoosh-futuristic-pass-03.wav', -17, 'X → CTA cuối')]:
            ev(F(f), W + w, pk, 'peak', tag, 'C', fo=0.15)
        for f in [PX1, PX2, PX4]: ev(F(f), G + 'glitch-crisp-dropout-09.wav', -22, 'peak', 'pixel · gợn số', 'C')
        # texture rất ít: chỉ chỗ có tay bấm
        for f, w, tag in [(TAP, 'ui-pointer-tick-01.wav', 'chạm bình luận'), (PASTE, 'ui-pointer-tick-02.wav', 'dán prompt'), (GEN, 'ui-interface-key-tick-01.wav', 'bấm Generate'), (NUT, 'ui-pointer-tick-03.wav', 'bấm "Tự kê đơn"')]:
            ev(F(f), U + w, -21, 'peak', tag, 'B')
        ev(F(TOAST), U + 'ui-plop-notification-01.mp3', -24, 'start', 'toast "Đã sao chép"', 'B', len=0.6, fo=0.3)
    if opt == 2:
        # ===== SFX2 · UI GIÒN (Apple/SaaS) =====
        ev(F(DROP) - 0.02, R + 'riser-airy-build-03.wav', -13, 'peak', 'riser ngắn vào drop', 'A', fo=0.05)
        ev(F(DROP), I + 'impact-pure-sub-curve-02.wav', -8, 'peak', 'DROP · sub gọn', 'A', fo=0.3, len=0.8)
        ev(F(DROP), U + 'ui-card-tick-01.mp3', -15, 'peak', 'DROP · tick thẻ tròn', 'B')
        ev(F(DROP808) - 0.02, R + 'riser-futuristic-build-02.wav', -13, 'peak', 'riser ngắn vào 808', 'A', fo=0.05)
        ev(F(DROP808), I + 'impact-pure-sub-curve-02.wav', -8, 'peak', '808 · sub gọn', 'A', fo=0.3, len=0.8)
        ev(F(PROMPT), I + 'impact-light-film-thump-16.wav', -12, 'peak', 'PROMPT đập (nhẹ)', 'A', fo=0.3, len=0.5)
        for f, tag in [(KHOI, '"khỏi được?"'), (CAUTRUC, '"cấu trúc"'), (MUOI4, '"14 tầng"'), (UUDAI, '"ưu đãi"')]: ev(F(f), I + 'impact-light-film-thump-03.wav', -12, 'peak', tag + ' (nhẹ)', 'A', fo=0.3, len=0.5)
        # bong bóng comment hook: plop nhỏ lần lượt
        for k, f in enumerate(HOOK_BUB): ev(F(f), U + ('ui-classic-chat-plop-01.mp3' if k % 2 == 0 else 'ui-message-plop-ding-01.mp3'), -24, 'start', 'hook · bong bóng ' + str(k + 1), 'B', len=0.35, fo=0.15, pan=(-0.3 if k % 2 else 0.3))
        # pop / tem / chip: tick giòn
        POPS = [(HI, 'ui-pointer-twin-tick-01.mp3', 'sticker hi!'), (TIM, 'ui-light-tick-01.wav', 'tim'), (PILL, 'ui-light-tick-02.wav', 'pill MagentX'), (XSPIN, 'ui-lens-spin-tick-01.wav', 'X xoay'),
                (LIKE, 'ui-pointer-tick-04.wav', 'tim like'), (REPLY, 'ui-light-tick-01.wav', 'reply hiện'), (CHIP, 'ui-tick-mark-01.mp3', 'chip "của người khác"'), (ICON, 'ui-light-tick-02.wav', 'icon !'),
                (CIRC2, 'ui-pointer-twin-tick-01.mp3', 'tròn Trâm T2'), (CHIP4, 'ui-tick-mark-01.mp3', 'chip "cùng 1 ảnh input"'), (LRED, 'ui-flint-twin-tick-01.wav', 'nhãn đi xin'), (LMINT, 'ui-flint-twin-tick-02.wav', 'nhãn phân tầng'), (TANG, 'ui-tick-mark-01.mp3', '"tặng kèm"')]
        for f, w, tag in POPS: ev(F(f), U + w, -21, 'peak', tag, 'B')
        for f in TILE: ev(F(f), U + 'ui-light-tick-01.wav', -24, 'peak', 'ô gen bật', 'B')
        for f in TEM: ev(F(f), G + 'glitch-brief-broken-burst-02.wav', -25, 'peak', 'tem "không giống"', 'B')
        for k, (a, b) in enumerate(ROW): ev(F(b), U + 'ui-tick-mark-01.mp3', -21, 'peak', 'tag "khác" ' + str(k + 1), 'B')
        for f in LEVEL: ev(F(f), U + 'ui-card-tick-01.mp3', -23, 'peak', 'thẻ level', 'B')
        # chạm / bấm / thông báo
        for f, w, tag in [(TAP, 'ui-pointer-tick-01.wav', 'chạm bình luận'), (GIU, 'ui-pointer-tick-02.wav', 'nhấn giữ'), (PASTE, 'ui-pointer-tick-03.wav', 'dán'), (GEN, 'ui-interface-key-tick-01.wav', 'Generate'), (NUT, 'ui-pointer-tick-04.wav', 'Tự kê đơn'), (SEND, 'ui-pointer-tick-01.wav', 'gửi')]:
            ev(F(f), U + w, -18, 'peak', tag, 'B')
        ev(F(TOAST), U + 'ui-plop-notification-01.mp3', -20, 'start', 'toast "Đã sao chép"', 'B', len=0.7, fo=0.3)
        ev(F(TOAST2), U + 'ui-message-plop-ding-01.mp3', -21, 'start', 'toast "đã dán prompt"', 'B', len=0.7, fo=0.3)
        ev(F(GOC), U + 'ui-check-mark-02.mp3', -21, 'start', '"video gốc" sáng viền', 'B', len=0.8, fo=0.3)
        ev(F(SHEET2) - 0.2, U + 'ui-shopping-app-whoosh-01.mp3', -19, 'peak', 'sheet iOS trượt lên', 'C', fo=0.2)
        ev(F(SHEET), U + 'ui-shopping-app-whoosh-01.mp3', -20, 'peak', 'khung bình luận trượt lên', 'C', fo=0.2)
        # gõ phím (đúng khoảng gõ, không rải theo từng chữ: 1 file gõ / đoạn)
        for (a, b), pk in [(TYPE1, -23), ((715, 726), -22), ((732, 750), -21)] + [(r, -23) for r in ROW]:
            ev(F(a), U + 'ui-keys-typing-01.wav', pk, 'start', 'gõ phím ' + str(a), 'B', len=round((b - a) / 30 + 0.05, 2), fo=0.06)
        # đếm credit 36 → 4
        for k in range(12): ev(F(466 + k * 4), U + 'ui-basic-tick-01.mp3', -27, 'start', 'đếm credit', 'B')
        # máy quay (ống ngắm)
        ev(F(REC), U + 'ui-brief-pip-01.mp3', -24, 'start', 'REC bíp', 'B', len=0.35, fo=0.15)
        ev(F(FACE), FO + 'foley-phone-aperture-01.mp3', -19, 'peak', 'khung mặt bắt nét', 'B')
        ev(F(GRID), U + 'ui-lens-aperture-tick-01.wav', -20, 'peak', 'lưới 1/3', 'B')
        ev(F(SUN), M + 'magic-sparkle-shine-ding-01.mp3', -22, 'start', 'nguồn sáng', 'B', len=1.0, fo=0.4)
        # thanh trượt
        for (a, b) in [SL1, SL2]: ev(F((a + b) // 2), W + 'whoosh-swipe-01.wav', -19, 'peak', 'thanh trượt', 'C', fo=0.15)
        # chuyển cảnh: whoosh mảnh giòn
        for f, w, tag in [(XW1, 'whoosh-firm-glide-brief-02.wav', 'X hook'), (ZOOM1, 'whoosh-firm-glide-speeding-01.wav', 'zoom T1'), (PUSHL, 'whoosh-firm-glide-brief-04.wav', 'đẩy trái'), (PUSHU, 'whoosh-firm-glide-brief-05.wav', 'đẩy lên'),
                          (CARD2, 'whoosh-firm-glide-brief-01.wav', 'thẻ mở'), (ZOOM2, 'whoosh-firm-glide-speeding-02.wav', 'zoom nút'), (WHIP3, 'whoosh-firm-glide-twin-01.wav', 'lướt ống ngắm'), (CARDOUT3, 'whoosh-firm-glide-brief-03.wav', 'thẻ bay'),
                          (FRAME4, 'whoosh-firm-glide-brief-11.wav', 'khung so sánh trồi'), (WHIP4, 'whoosh-firm-glide-twin-02.wav', 'lướt A5'), (DROP808, 'whoosh-firm-glide-brief-06.wav', 'thẻ Hiếu'), (WHIP5, 'whoosh-firm-glide-twin-03.wav', 'lướt CTA'), (XW2, 'whoosh-firm-glide-brief-02.wav', 'X CTA')]:
            ev(F(f), W + w, -18, 'peak', tag, 'C', fo=0.1)
        for f in [PX1, PX2, PX4]: ev(F(f), G + 'glitch-brief-broken-burst-04.wav', -20, 'peak', 'pixel', 'C')
        ev(F(UUDAI) + 0.05, M + 'magic-sparkle-shine-ding-01.mp3', -21, 'start', 'CTA viền mint', 'B', len=1.2, fo=0.5)
    if opt == 3:
        # ===== SFX3 · ĐIỆN ẢNH / HYBRID =====
        ev(F(PROMPT) - 0.02, W + 'whoosh-reversed-breath-rush-01.mp3', -15, 'peak', 'hút vào PROMPT', 'A', fo=0.03)
        ev(F(PROMPT), I + 'impact-heavy-film-thump-03.wav', -6, 'peak', 'PROMPT · film thump', 'A', fo=0.5, len=1.2)
        ev(F(DROP) - 0.02, R + 'riser-film-tension-lift-01.mp3', -11, 'end', 'riser điện ảnh vào drop', 'A', cut0=10.5, len=7.5, fi=1.0, fo=0.04)
        ev(F(DROP) - 0.02, R + 'riser-massive-build-03.wav', -11, 'peak', 'riser massive vào drop', 'A', fo=0.05)
        ev(F(DROP), I + 'impact-heavy-massive-thump-02.wav', -4, 'peak', 'DROP · massive thump', 'A', fo=0.6, len=1.6)
        ev(F(DROP), I + 'impact-futuristic-sub-fall-01.wav', -7, 'peak', 'DROP · sub dài', 'A', fo=0.6, len=1.3)
        ev(F(DROP) + 0.05, M + 'magic-sparkle-discovery-01.mp3', -22, 'start', 'DROP · lấp lánh vòng tròn', 'B', len=1.6, fo=0.6)
        ev(F(TRAM), I + 'impact-mid-film-thump-10.wav', -11, 'peak', '"Trâm"', 'B', fo=0.3, len=0.6)
        # vào mỗi MG: reverse swell kéo tới frame cắt
        for f, tag in [(CARD2, 'đơn thuốc'), (WHIP3, 'ống ngắm'), (PX4, '2 output')]: ev(F(f), MU + 'music-reverse-swell-01.mp3', -16, 'peak', 'swell vào ' + tag, 'C', fo=0.05)
        ev(F(KHOI), I + 'impact-heavy-film-thump-05.wav', -8, 'peak', '"khỏi được?"', 'A', fo=0.4, len=0.9)
        ev(F(CAUTRUC), I + 'impact-mid-film-thump-12.wav', -8, 'peak', '"cấu trúc"', 'A', fo=0.4, len=0.9)
        ev(F(DROP808) - 0.02, R + 'riser-massive-build-04.wav', -10, 'peak', 'riser "khác hẳn nhau" → 808', 'A', fo=0.05)
        ev(F(DROP808) - 0.02, R + 'riser-sibilant-build-04.wav', -14, 'peak', 'riser 808 (sáng)', 'A', fo=0.05)
        ev(F(DROP808), I + 'impact-heavy-massive-thump-05.wav', -4, 'peak', '808 · massive thump', 'A', fo=0.6, len=1.6)
        ev(F(DROP808), I + 'impact-futuristic-sub-fall-02.wav', -7, 'peak', '808 · sub', 'A', fo=0.5, len=1.2)
        ev(F(RISE5), M + 'magic-sparkle-ascending-01.mp3', -20, 'start', '14 thẻ xoắn bay lên', 'B', len=1.6, fo=0.5)
        ev(F(MUOI4), I + 'impact-heavy-film-thump-07.wav', -7, 'peak', '"14 tầng"', 'A', fo=0.5, len=1.0)
        ev(F(MUOI4), M + 'magic-chime-shimmer-01.mp3', -19, 'start', '"14 tầng" ánh', 'B', len=1.4, fo=0.6)
        ev(F(UUDAI) - 0.02, MU + 'music-reverse-swell-01.mp3', -15, 'peak', 'swell vào "ưu đãi"', 'A', fo=0.05)
        ev(F(UUDAI), I + 'impact-heavy-film-thump-09.wav', -6, 'peak', 'CTA · film thump', 'A', fo=0.5, len=1.1)
        ev(F(UUDAI) + 0.05, M + 'magic-sparkle-magic-shimmer-01.mp3', -19, 'start', 'CTA viền mint quét', 'B', len=1.8, fo=0.6)
        ev(F(END), I + 'impact-light-film-thump-02.wav', -9, 'peak', 'kết', 'A', fo=0.4, len=0.3)
        # máy chiếu chạy nền suốt ống ngắm (rất nhỏ) + máy ảnh bắt nét
        ev(F(WHIP3) + 0.1, S + 'scifi-film-projector-01.mp3', -30, 'start', 'nền máy chiếu (ống ngắm)', 'B', len=7.2, fi=0.5, fo=0.8)
        ev(F(FACE), FO + 'foley-phone-aperture-01.mp3', -18, 'peak', 'bắt nét mặt', 'B')
        ev(F(SUN), M + 'magic-revive-swell-01.mp3', -20, 'start', 'nắng chiều vào', 'B', len=1.6, fo=0.6)
        # glitch data cho mỗi pixel
        for f, w in [(PX1, 'glitch-data-dropout-01.wav'), (PX2, 'glitch-data-dropout-02.wav'), (PX4, 'glitch-data-shuffle-dropout-02.wav')]:
            ev(F(f), G + w, -15, 'peak', 'pixel · glitch data', 'C'); ev(F(f), M + 'magic-pixel-warp-01.mp3', -20, 'peak', 'pixel · warp', 'C')
        for f in TEM: ev(F(f), G + 'glitch-brief-broken-burst-0' + str(1 + f % 5) + '.wav', -23, 'peak', 'tem không giống', 'B')
        # whoosh điện ảnh (đậm hơn)
        for f, w, pk, tag in [(XW1, 'whoosh-futuristic-pass-12.wav', -15, 'X hook'), (ZOOM1, 'whoosh-lens-rush-01.mp3', -14, 'zoom T1'), (PUSHL, 'whoosh-futuristic-pass-14.wav', -16, 'đẩy trái'), (PUSHU, 'whoosh-futuristic-pass-16.wav', -16, 'đẩy lên'),
                              (ZOOM2, 'whoosh-lens-rush-01.mp3', -15, 'zoom nút'), (WHIP3, 'whoosh-futuristic-pass-15.wav', -14, 'lướt ống ngắm'), (CARDOUT3, 'whoosh-futuristic-pass-17.wav', -15, 'thẻ bay'),
                              (WHIP4, 'whoosh-futuristic-pass-18.wav', -14, 'lướt A5'), (WHIP5, 'whoosh-futuristic-pass-19.wav', -14, 'lướt CTA'), (XW2, 'whoosh-futuristic-pass-20.wav', -15, 'X CTA')]:
            ev(F(f), W + w, pk, 'peak', tag, 'C', fo=0.2)
        for (a, b) in [SL1, SL2]: ev(F((a + b) // 2), W + 'whoosh-motion-graphic-glide-01.wav', -18, 'peak', 'thanh trượt', 'C', fo=0.2)
        for f, w, tag in [(TAP, 'ui-pointer-tick-01.wav', 'chạm'), (GEN, 'ui-interface-key-tick-01.wav', 'Generate'), (NUT, 'ui-pointer-tick-03.wav', 'Tự kê đơn')]: ev(F(f), U + w, -21, 'peak', tag, 'B')
    # ---- bù mức theo tầng (đo lần 1 bằng sfx_qc_muc: mix TRAM 5 nhỏ hơn TRAM 4) → mục tiêu so với giọng+nhạc: hit ≈ −3,7 dB · UI ≈ −17 · whoosh ≈ −16
    GAIN = {1: {'A': -7.6, 'B': -4.2, 'C': -4.3}, 2: {'A': -2.8, 'B': 4.0, 'C': 0.0}, 3: {'A': -5.6, 'B': -3.4, 'C': -4.2}}
    for e in E:
        e['pk'] = round(e['pk'] + GAIN[opt][e['tang']], 1)
        if e['tag'].startswith('kết'): e['pk'] -= 8            # cuối clip giọng đã tắt → đo tương đối rất to
        if abs(e['t'] - F(WHIP4)) < 0.01: e['pk'] -= 5          # 43,0 s nhạc nghỉ bass → whoosh nổi
        if opt == 2 and (e['tag'].startswith('hook · bong bóng') or e['tag'].startswith('DROP · tick')): e['pk'] -= 6
        if opt == 3 and e['tag'] == 'X hook': e['pk'] -= 4
    return E
for o in (1, 2, 3):
    json.dump({"dur": 56.3, "sr": 48000, "lib": "G:/Duc Viet/SFX", "events": build(o)}, open(os.path.join(OUT, f"sfx{o}.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(o, len(build(o)), "su kien")
