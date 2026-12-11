# TEXT PRESETS v1 — project "1108 (2)", timeline "TEXT PRESETS" (cài 2026-11-09 00:21)

Mở project → tab timeline **TEXT PRESETS** (30.5 s, 16:9). Track 1 = 10 compound mẫu (mỗi cái 2.6 s, cách 0.5 s);
track 2 = nhãn xám nhỏ dưới đáy (chỉ để đọc tên, không thuộc preset); track 0 = khung giữ chỗ vô hình.
**Lưu preset:** chuột phải compound "CLAUDE 0x …" → Save as preset (My Preset). Toàn bộ chuyển động nằm TRONG compound
(keyframe + animation của chữ bên trong), compound ngoài sạch (chỉ scale/vị trí + Fade Out + Blur viền như POUND của
Việt) → skill typo kéo vào, đổi chữ, scale, đặt vị trí thoải mái.
Rollback: `backups\20261109_002146_225_1108 (2)_79E6E89E\rollback.ps1`. Builder: `work\presets\build_presets.js`.

| # | tên | chữ mẫu | ý tưởng lấy từ | cách làm (bên trong compound) |
|---|---|---|---|---|
| 01 | CUBIC RISE | BÙNG NỔ (vàng, Glow 2) | reel 1/5: trượt lên 4–6 frame không nảy | PosY −0.06→0 trong 0.2 s **Cubic Out** + Alpha 0→1 0.1 s + anim **Blur Fade-In** 0.3 s |
| 02 | Z-PUSH | XUYÊN QUA (trắng) | reel 1/2: chữ bay xuyên camera khi chuyển cụm | Scale 0.85→1 (0.2 s Cubic Out) → trôi chậm 1→1.12 (Linear) → 1.12→2.8 trong 0.35 s cuối (**Ease In**) + Alpha tắt 4 frame cuối; anim Fade In |
| 03 | SLAM | CHỐT (vàng, Glow 2) | năng lượng POUND của Việt + "stamp" | Scale 2.2→0.93 (4 frame Cubic Out) →1.0 (Ease) + Rotation −10°→0 + rung ngang 4 frame (PosX ±0.012) |
| 04 | CASCADE | bạn có thể / TỰ LÀM | reel 1 "you can / build / your own" | dòng nhỏ trắng vào trước; dòng vàng to chui ra TỪ SAU dòng nhỏ (track dưới), trượt xuống 5 frame Cubic Out + Blur Fade-In; dòng nhỏ bị "đẩy" lên rồi về (Ease) |
| 05 | STACK WORDS | làm / LẠI / từ / ĐẦU | reel 5 "Lets try this again" | 4 dòng so le 0.15 s/từ; hướng vào luân phiên (trái → dưới → trái), từ khoá cuối bằng **Random Rise** từng ký tự |
| 06 | SPREAD WORDS | KHÔNG · AI · BÊN · CẠNH | reel 8 (điện ảnh tối giản) | 4 từ nhỏ đặt cố định trải ngang khung, hiện lần lượt (cut-on, không chuyển động), "AI" đỏ; tắt cùng lúc bằng Fade Out |
| 07 | TYPE CURSOR | GÕ TỪNG CHỮ + con trỏ vàng | reel 2/5 typewriter | anim **Step By Step** 0.8 s + con trỏ "\|" vàng nháy 8 frame bật/tắt (Alpha keyframe bật tắt tức thì) |
| 08 | FOCUS PULL | TẬP TRUNG (trắng) | reel 2 DOF / reel 12 defocus | Scale 1.35→1 (Cubic Out 0.37 s) + **Blur Fade-In**; ra: Scale 1.05→1.25 Ease In + **Text Fade** 0.3 s |
| 09 | COLOR PULSE | KHÁC BIỆT | reel 5 đổi trạng thái + màu đổi của Việt | Random Rise vào; tại 0.47 s đổi trắng→vàng trong 2 frame + nhịp Scale 1→1.12→1; **Glow 2 bật cùng lúc đổi màu** |
| 10 | SWING IN | MỖI NĂM (vàng, nghiêng −5°) | reel 2 "years" (overshoot) | vào từ dưới-phải theo cung: PosX 0.35→−0.05→0, PosY −0.25→0, Rotation −35°→−12°→−5° (Cubic Out rồi Ease) |

**Đồ thị dùng:** điểm keyframe dạng FreeCurveInOut + graphID trỏ preset đồ thị của CapCut (Cubic Out, Ease, Ease In) —
đúng như draft của Việt. Cubic Out = cubic-bezier(0.32, 0.94, 0.60, 1) (đo từ draft CLAUDE HỌC).
Animation chỉ dùng loại đã có trong draft của Việt (file effect có sẵn trên máy): Blur Fade-In, Fade In, Random Rise,
Step By Step, Text Fade, Fade Out.

**Chưa kiểm được trong CapCut (Claude không mở CapCut):** Scale/Rotation/Alpha keyframe trên CHỮ trong compound,
đồ thị gán graphID tự tạo. Nếu mẫu nào hiện sai/không chạy → báo số mẫu, Claude sửa; hoặc chạy rollback.ps1.
**Chưa làm được (cần Việt):** "Manifest" (reel 9) chưa có trong máy; Fisheye cần mẫu effect trong 1 draft.

---

# TEXT PRESETS v2 — timeline "TEXT PRESETS 2" (cài 2026-11-09 00:29, theo yêu cầu "keyframe nhiều hơn, sáng tạo hơn")
Rollback: `backups\20261109_002859_247_1108 (2)_0A5D9052\rollback.ps1`. Builder: `work\presets\build_presets2.js`
(+ `extract_fx.js` → `fx_lib.json`: effect/mask thật lấy từ snapshot của Việt).
**Kiến trúc an toàn hơn v1:** trong draft của Việt, keyframe trên CHỮ chỉ có Position + TextColor; Scale/Rotation/Alpha/
Mask chỉ có trên clip/compound. → v2: mỗi lớp chuyển động = 1 compound con (layer) chứa chữ; Scale/Rotation/Alpha/Mask
keyframe đặt lên compound con; effect (Glow 2, Camera Shake, Radial Blur 2, Chrome Blur) nằm trên track effect bên trong
preset, có keyframe tham số (effects_adjust_*). Compound ngoài vẫn sạch để lưu preset / skill đặt vị trí.
(v1 #02 #03 #08 #09 #10 dùng Scale/Rotation/Alpha thẳng trên chữ — nếu CapCut không chạy mấy cái đó thì dùng #20 #21
là bản làm lại an toàn.)

| # | tên | tính năng CapCut | keyframe |
|---|---|---|---|
| 11 | SHUTTER SPLIT "ĐỘT PHÁ" | 2 lớp + **mask Split** (1 thường, 1 đảo) + **Chrome Blur** + Glow 2 POUND | 2 nửa chữ bay vào từ 2 phía lệch 2 frame (PosX Cubic Out), chrome blur 0.12→0, cùng nhịp scale 1→1.06→1 khi khớp |
| 12 | NEON ON "ĐANG BẬT" | **Glow 2 có keyframe** luminance + size | opacity lớp nhấp nháy như bóng neon (9 điểm), glow chớp theo rồi "thở" chậm |
| 13 | IMPACT "DỪNG LẠI" | **Radial Blur 2** + **Camera Shake** (range giảm dần) + Glow 2 | Scale 3.2→0.94→1, xoay 6°→0, blur xoáy 0.8→0 |
| 14 | IRIS REVEAL "TẦM NHÌN" | **mask Circle** feather 0.15 | mask mở 0→0.75 (Cubic Out) rồi khép lại cuối (Ease In) + chữ nhích lên + lớp scale 1.15→1 |
| 15 | TWO-TONE WIPE "TỎA SÁNG" | 2 lớp vàng/trắng + **mask Rectangle** | mask mở từ giữa ra, lớp trắng trễ 4 frame → mép vàng chạy trước; ra thì khép ngược |
| 16 | ECHO TRAIL "LAN TỎA" | 4 lớp (2 bóng xám, chữ chính, bản vàng bùng) | bóng trễ 2/4 frame rồi tắt; lúc chạm: bản vàng phóng 1→1.5 + mờ dần |
| 17 | SLOT ROLL "10 → 1 TRIỆU" | **mask Rectangle làm cửa sổ** + Glow 2 | 4 chữ cuộn lên từng nấc (PosY Cubic Out), nấc cuối vượt rồi về + lớp nảy 1→1.12→1 |
| 18 | ARC TITLE | **chữ uốn cong (Curve 90°)** + Camera Shake nhẹ | dòng cong xoay vào −25°→0, chữ chính đập 1.6→0.96→1 |
| 19 | STAIRS ZIGZAG "mỗi ngày một chút là ĐỦ" | 6 lớp + **Chrome Blur nháy theo từng từ** | từ rơi zigzag 0.16 s/từ, mỗi từ pop 130 %→100 %, "ĐỦ" đập 220 % |
| 20 | Z-PUSH DOF | **Radial Blur 2** tăng dần lúc bay ra | bản an toàn của v1 #02 |
| 21 | SWING IN v2 | Chrome Blur khi quét + Glow 2 | bản an toàn của v1 #10 |

---

# TEXT PRESETS v3 — MINIMAL — timeline "TEXT PRESETS 3" (cài 2026-11-09 00:40)
Rollback: `backups\20261109_004040_422_1108 (2)_5D587E21\rollback.ps1`. Builder: `work\presets\gen_v3.js` → sinh
`build_presets3.js` từ lõi v2 + `presets3_defs.js` (sửa preset trong defs rồi chạy lại gen_v3).
Theo luật Việt: Futura Regular + Bold CapCut · trắng + 1 nhấn vàng · blur viền (compound ngoài) + Glow 2 nhẹ (size 0.07)
hoặc gradient · keyframe Cubic Out / lò xo Apple 4 điểm (frame 0/4/9/13) · **layout: khoá mép + căn giữa CẢ CỤM theo
khung bao mực chữ** · **timing: mọi chữ vào xong ≤ 0.7 s, đứng đọc ≥ 1.8 s, rồi mới Fade Out** (3.0 s/mẫu).

| # | tên | layout | chuyển động / tính năng |
|---|---|---|---|
| 31 | LOCKUP DOT "điều quan trọng nhất / TẬP TRUNG." | 2 dòng khoá mép TRÁI, căn giữa khối; dấu chấm vàng = nhấn duy nhất | chữ to lò xo Apple + Blur Fade-In; dòng nhỏ trượt từ trái 0.2 s sau; chấm vàng pop 0→1.3→1 |
| 32 | GRADIENT GLOW "TỎA SÁNG" | chữ to + nhãn nhỏ căn giữa | gradient trắng→vàng = bản vàng dưới mask Split feather 0.6, đường mask trôi chậm suốt 3 s; scale 1.12→1 + Blur Fade-In |
| 33 | OVERLAP FADE "NGAY / BẮT ĐẦU" | chữ vàng to phía sau, chữ trắng nhỏ đè chân | **kỹ thuật overlap của Việt**: mask chữ nhật cạnh dưới ngay trên chữ trắng, feather 0.25 → chữ sau tan mềm; chữ trước lò xo vào sau 0.3 s |
| 34 | WIPE LINE "BẢN LĨNH / không cần ồn ào" | căn giữa, nhãn vàng nhỏ | mask chữ nhật mở từ giữa (feather 0.08 = mép mềm như blur viền), nhãn trồi lên sau |
| 35 | SPRING WORDS "ÍT NHƯNG CHẤT" | 1 dòng, cả dòng căn giữa, từ cuối vàng | mỗi từ lò xo Apple lệch 3 frame + Blur Fade-In |
| 36 | SHINE SWEEP "CAO CẤP" | 1 từ vàng | dải sáng trắng (mask Filmstrip xoay 70°, feather 0.3) quét qua 1 lần sau khi chữ vào xong |
| 37 | PREMIUM RIM "tối giản / ĐẲNG CẤP" | khoá mép trái | viền trắng 1 px (shadow trắng, blur 0) + vùng sáng trắng mềm (mask Circle feather 0.7) góc trên-trái |
| 38 | STACK LEFT "mỗi ngày / TIẾN LÊN / MỘT CHÚT" | 3 dòng khoá mép trái, leading sát | từng dòng trồi lên lệch 0.12 s + Blur Fade-In, dòng cuối vàng |

---

# TEXT PRESETS 4 (12 mẫu, chữ thường, chữ phụ 60 %) — 00:47 · backup `20261109_004754_157_…_8E18C7A9`
# TEXT PRESETS 5 (chuẩn Việt) — 09:53 · backup `20261109_095333_485_1108 (2)_C8A5C610` · `presets5_defs.js`
Việt chê v1–v4: "layout rời rạc, không đẹp — xem lại ref và preset của t làm tiêu chuẩn". Đo lại từ đồ của Việt:
- **HAO_AI_CAP_2_clean.mp4** (`work\ref\crops\sheet4.jpg`): chữ phụ trắng ĐỨNG, ~55–60 %, ngồi SÁT trên chữ chính (chân
  chạm/đan dấu chữ chính), thụt ~0.1 em từ mép trái chữ chính; chữ chính VÀNG **IN NGHIÊNG** đậm; chữ thường; cụm nhỏ gọn
  cạnh đầu, không có khoảng hở.
- Draft CLAUDE HỌC: chữ vàng bold 63/67, nghiêng 17/67 (bản HAO mới hơn: nghiêng hết); chữ trắng đứng. Template của skill
  lấy nhầm 1 chữ chính không nghiêng → đã sửa: `MAIN_ITALIC`.
v5 = 10 cụm "lockup" (61 pound · 62 push up · 63 overlap fade lockup · 64 color change · 65 slide · 66 word by word ·
67 three tier · 68 gradient · 69 shine · 70 soft wipe), main em ≈ 100 px trên 1080p, cả khối căn giữa.
Lỗi v1–v4 rút ra: khoảng hở chữ phụ–chính kiểu poster (0.3–0.6 em) = rời rạc; chữ chính đứng thẳng; chữ quá to.

⚠ **Lỗi lõi phát hiện 09:55:** makeLayer ghi italic/font/shadow vào style SAU khi đã lưu `tm.content` → mất. Ảnh hưởng:
TEXT PRESETS 5 (không nghiêng), v3 #37 / v4 #47 (viền shadow). Đã sửa trong `build_presets2.js` (lõi chung) → cài
**TEXT PRESETS 5b (chuẩn Việt, đã sửa nghiêng)** 09:57 · backup `20261109_095759_004_…_D144F64E` (đã kiểm: 14 chữ chính nghiêng).

# MG MẪU — 09:58 · backup `20261109_095808_874_1108 (2)_90763BAB` · `mg_defs.js` → `build_mg.js` (--w 1080 --h 1920)
Khung **9:16**, nền **MAGENTX_BACK_1** của Việt (đọc từ thư viện, copy vào project, không ghi thư viện). Hình khối = "████"
(Segoe UI Symbol) trong compound + mask bo góc (cách tutorial Apple). Chữ theo chuẩn v5 (lockup, nghiêng, chữ thường).
| # | mẫu | học từ | chuyển động |
|---|---|---|---|
| M1 | card stack (quay / dựng / đăng) | reel 3 card pop, reel 10 | 3 thẻ trắng bo góc nghiêng ±4°, pop so le 0.13 s, chớp vàng 2 frame → trắng, scale 0.6→1.04→1, trôi lên chậm |
| M2 | color card | reel 2 thẻ đỏ, reel 1 circle reveal | thẻ VÀNG full khung mở bằng mask Circle từ góc dưới-trái (Ease In 0.35 s), lockup đen đậm rơi xuống, khép vòng về góc trên-phải |
| M3 | counter 0 → 1.000.000 | reel 2 counter | số đổi mỗi 2 frame theo đồ thị Cubic In-Out đo từ reel Joel, chữ "lượt xem" ngồi trên, số nảy khi về đích |
| M4 | a-roll window | reel 5/10 half B-roll | khung xám bo góc (ô giữ chỗ A-roll — mở compound thay footage), tiêu đề lockup trên, pill vàng "bước 1" lò xo vào |
| M5 | pill list | reel 5 nhãn pill | 3 pill trắng có chấm vàng rơi vào lần lượt (lò xo, cách 0.15 s), tiêu đề "3 thứ / cần học" |

**Phối màu có chủ đích (rút từ Apple-style, Pinterest, gradient tutorial):**
- 60-30-10: nền/footage 60 · chữ trung tính (trắng / off-white) 30 · **1 màu nhấn 10 %** (vàng MagentX #F4C70F) chỉ cho 1 từ
  / 1 dấu chấm / 1 nhãn mỗi cụm.
- Màu nhấn có LÝ DO: từ khoá, con số, lời kêu gọi. Không tô màu cho đẹp.
- Lấy màu từ chính cảnh quay (eyedropper) cho gradient/nhấn phụ → hợp tông footage.
- Gradient cùng họ màu (trắng → vàng, navy → periwinkle), không trộn 2 màu bão hoà đối nghịch.
- Đỏ / màu nóng thứ 2 chỉ cho cảnh báo/chi tiết rất nhỏ.

Đơn vị mask (đọc từ draft Việt + thư viện pyJianYingDraft): centerX/Y chuẩn hoá ±1 = mép, width/height = tỉ lệ cỡ
clip → các mask v2 đều đặt tâm 0 nên không phụ thuộc đơn vị tâm.
