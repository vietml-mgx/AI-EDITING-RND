# TRAM 2 · "video AI càng mờ càng tốt" — ghi chú làm việc của Claude (14/11/2026)

## Việt giao (gom các lần nhắn)
- Làm bằng **After Effects**, trên **bản cắt thô của Việt** `TRAM\2\cat_tho.mp4` (2160×3840, 30 fps, 1675 frame = 55,83 s). Bản cắt thô Claude tự làm đã bị loại.
- Làm **giống clip Việt Mỏi Lưng "4 cú cắt"**: theo phase; **tự QC + chấm chéo để tự duyệt**; folder **QC trong TRAM\2**.
- **Mỗi phase giao 2 thứ:** (1) bản GHÉP hoàn chỉnh để xem thử, (2) LỚP ProRes riêng để Việt tự ghép với footage gốc.
- MG theo style MG dự án 4 cú cắt. Chữ theo style Việt Mỏi Lưng, **cách xếp / overlap học @ant.lon**, màu **MagentX** (#022A32 · trắng · #00F7A9). "Vừa clean vừa đậm style Việt Mỏi Lưng."
- B-roll / element thiếu: được quay màn hình Higgsfield (OBS); Higgsfield **≤ 20 credit, chỉ tạo ẢNH**. Không chọn được B-roll → **placeholder nền đen**.
- Nhạc: **tạo trên Suno của Việt**, có bản ưng thì báo để Việt tự duyệt + tự tải.
- `ads_VD AI CMCT_3.mp4` là bản của editor khác, Việt chưa ưng → KHÔNG dùng, không tham khảo.
- AE: Việt đã đóng, Claude tự mở và thao tác. Cần cài gì thì cài, báo lại sau.

## Thư mục
- Script (nguồn chính, bền): `QC\_AE\script\` (py\, jsx\, ae.ps1, cut_viet.json, words.json).
- File trung gian nặng: `C:\Users\ceomg\AppData\Local\Temp\viet-tram-work\` (v2\ = frame, matte, wav; ae\ = chỗ AE ghi tờ soát).
- KHÔNG dùng scratchpad của phiên (bị xoá 9:47 sáng 14/11 khi phiên khởi động lại).
- Element có sẵn của Việt: `MagentX\ELEMENTS\1108 (1)\` (tram_ai_pixel_hook / draft480_A / hd1080_B / draft_to_hd_wipe .mp4, card_seedance_480_vs_1080.png, higgsfield_seedance25_pricing.png, mixkit_*.mp4, markers\ = 16 ô kế hoạch half/full B-roll + MG).
- Font AE: `SFUFuturaBook` (Regular không nạp được; bản đổi tên nằm ở `setup\CLAUDE\fonts\SFUFuturaVML-Regular.ttf`, CHƯA cài: lệnh cài font bị chặn quyền) + `PlayfairDisplay-Italic`.

## Bản cắt của Việt — shot (frame @30) và lời
Điểm cắt hình: 109, 181, 392, 461, 812, 918, 1108, 1171, 1468, 1572. W = rộng (đầu y 704–1130, tâm x ≈ 520–600), C = cận (đỉnh đầu y ≈ 320–334, đầu x 290–850).
| Shot | Frame | Cỡ | Lời |
|---|---|---|---|
| 1 | 0–109 | W | video AI mà càng mờ lại càng tốt, nghe sai sai ha. |
| 2 | 109–181 | C | và hello, mình là trâm đến từ magentx, |
| 3 | 181–392 | W | thì hầu như lần gen đầu tiên nào của mình cũng fail, sai góc máy, sai diễn xuất, sai đủ thứ hết, kể cả lúc mình xài model xịn như seedance 2.5. |
| 4 | 392–461 | C | nên lần đầu cứ thử (ở) bản chất lượng thấp trước, |
| 5 | 461–812 | W | nhưng mà thử cũng phải đúng cách, chứ không thôi là mất tiền 2 lần á nha. · tại vì trước đây mình gen ở bản chất lượng thấp, ưng rồi thì gen lại bản full hd nhưng lại ra video khác hẳn, vừa mất tiền 2 lần mà bản mình thích mất tiêu luôn. |
| 6 | 812–918 | C | vậy nên anh hiếu chỉ mình chế độ bản nháp rẻ hơn khoảng 5 lần. |
| 7 | 918–1108 | W | mà bất ngờ là nó giữ gần như y nguyên cái bản nháp của mình luôn: góc máy, chuyển động, rồi diễn xuất. chỉ là nét hơn thôi. |
| 8 | 1108–1171 | C | nhưng mà chỉ nhiêu đó thôi thì chưa đủ. |
| 9 | 1171–1468 | W | bản nháp chỉ làm mỗi lần thử rẻ hơn, chứ không giúp mình thử ít đi. · vậy nên ở AI media mastery, anh hiếu không chỉ hướng dẫn bạn dùng tool hay copy prompt, mà giúp bạn hiểu lỗi nằm ở đâu. |
| 10 | 1468–1572 | C | sửa đúng chỗ, thử ít lần, thì vậy mới là tiết kiệm thiệt nha. |
| 11 | 1572–1675 | W | và hãy nhắn tin cho tụi mình để biết thêm thông tin nha. |

## Kế hoạch hình (kiểu clip VML: A-roll có chữ + MG full khung + B-roll)
| Giây | Loại | Nội dung |
|---|---|---|
| 0–3,6 | A + chữ | HOOK lockup 4 tầng (ant.lon L1); clip "HOOK mờ→nét" full khung cho 0–~1,9 s |
| 3,6–6,0 | A cận | hộp nhãn tên "trâm · magentx" |
| 6,1–8,1 | A + chữ | "lần gen đầu tiên / fail" |
| 8,2–10,7 | **MG1** | 3 thẻ "sai góc máy · sai diễn xuất · sai đủ thứ" |
| 10,8–13,1 | A + chữ | "model xịn / seedance 2.5" |
| 13,1–15,4 | A cận | hộp nhãn "chất lượng thấp trước" |
| 15,4–18,7 | A + chữ | "đúng cách" / "mất tiền 2 lần" |
| 18,8–26,9 | **MG2** | nháp → ưng → gen lại full hd → ra video KHÁC HẲN → mất tiền ×2 → bản thích mất tiêu (dùng tram_ai_draft480_A + tram_ai_hd1080_B) |
| 27,1–30,6 | A cận | hộp "chế độ bản nháp" + số "5×" Playfair khổng lồ sau đầu |
| 30,6–36,9 | **MG3** | nháp → nét GIỮ Y NGUYÊN (tram_ai_draft_to_hd_wipe) + checklist góc máy / chuyển động / diễn xuất + "chỉ là nét hơn" |
| 36,9–39,0 | A cận | hộp "chưa đủ" |
| 39,0–41,9 | **MG4** | "rẻ hơn" ≠ "ít đi" |
| 41,9–44,2 | A + chữ | lockup AI MEDIA MASTERY (logo ở MagentX\Typo) |
| 44,2–46,7 | **B-ROLL (nền đen chờ footage)** | anh Hiếu đang giảng / chỉ lỗi trên màn hình |
| 46,7–48,9 | **MG5** | bảng prompt dò ra dòng lỗi: "hiểu lỗi nằm ở đâu" |
| 48,9–52,4 | A cận | 3 hộp nhãn: sửa đúng chỗ · thử ít lần · tiết kiệm thiệt |
| 52,4–55,8 | A + chữ | CTA "nhắn tin cho tụi mình" |

## Cách giao (Việt ghép lớp lên footage gốc 4K)
- AE dựng ở 1080×1920 (30 fps). Lớp xuất ProRes rồi phóng 2× lên 2160×3840 để thả vào timeline 4K ở 100 %.
- Chữ A-roll: ProRes 4444 alpha, dài cả clip, đặt ở 0:00 (phần chữ sau đầu đã khoét sẵn theo matte).
- MG / B-roll: mỗi đoạn 1 file ProRes 422 HQ full khung + bảng timecode.
- Bản ghép xem thử: ffmpeg chồng các lớp lên cat_tho (1080×1920 H.264) + mix tiếng.

## Nhạc
- Tạm: `10_11\claude edit\Trap 145 - 4 cach cat A.m4a`, drop (13,62 s của bài) đặt ở frame 109 = 3,633 s; nhạc thấp hơn giọng 9,6 LU; mix −11,3 LUFS, đỉnh −1,0 dBFS (`py\p1_audio.py`).
- Suno (v6-mini, free): prompt A "Clean minimal trap instrumental, 146 BPM…" đã tạo 14/11 ("Tram ban nhap - trap sach A", 2 bản). Chờ phân tích + Việt duyệt, tự tải. Lưu ý: gói free không có quyền dùng thương mại.

## Cập nhật 14/11 (trưa)
- Nhạc CHỐT: Việt tự tải `QC\Tram ban nhap - trap sach A.m4a` (Suno v6-mini, 146,6 BPM, drop 26,39 s). Drop đặt ở frame 109 (3,633 s) → nhạc chạy từ 22,757 s của bài. 1 phách = 0,4093 s, 1 bar = 1,637 s.
- Việt QC TỪNG PHASE: làm xong phase nào gửi file (SendUserFile) báo phase đó.
- Đoạn MG / B-roll (frame): MG1 252–322 · MG2 591–812 · MG3 918–1108 · MG4 1171–1264 · BR1 (nền đen) 1326–1402 · MG5 1402–1468. B-roll hook B0: 26–53 (dưới lớp chữ).
- Lệnh: `ae.ps1` (Run-AE, QC, QCM) · jsx: t0_new → t2_chu → t3_mg · `render_p3.ps1` (aerender 6 comp + phóng 4K) · `ghep.ps1 -Out -Audio [-HookBroll]` (bản ghép) · py: p1_audio, p1_chart, p5_sfx, sheet_frames, sheet_any.
- KHÔNG chạy Run-AE trong lúc aerender đang chạy (script rơi vào instance khác → "không thấy comp").
- Ghép bằng ffmpeg overlay: phải `tpad=stop_mode=clone` cho lớp phủ, không thì rớt khung cuối (lộ 1 khung A-roll lạc).
- Glow (ADBE Glo2) kiểu Add làm mint #00F7A9 ngả cyan → đặt "Composite Original": 1 (On Top). Scale luôn cần mảng 3 phần tử trong K().
- Chấm chéo: P2 (agent độc lập) → đạt có điều kiện, đã sửa 7 lỗi vừa. P3: đang chờ.

## Việt feedback Phase 2 (14/11, sau khi xem lần 1) → lần 2
- Chê: mật độ chữ quá dày · chữ trắng quá nhỏ · "bỏ cái box đi xấu quá" · chưa đúng cách xếp của ant.lon (reel `ref@ant.lon\antlon_2026-11-03_DfSfE67Mrtf.mp4` = kỹ thuật chồng chữ + khoét viền).
- Luật mới: **chữ TO căn giữa khung**, chữ trắng nhỏ xếp **chéo 2 góc** (trên-trái + dưới-phải, hoặc ngược lại), **cả cụm gọn** không bành ngang; **không cần sub mọi chữ**.
- **Làm xong phase nào thì DỪNG cho Việt QC** (không làm trước phase sau). Chép lần 2 vào QC xong → **hỏi Việt kỹ về phase tiếp theo, Việt có lưu ý riêng**.
- Lần 2 (`t2_chu.jsx`, hàm `LK`): 14 cụm, chữ nhỏ 74 px, không hộp; cảnh cận dùng bóng đổ đậm 2 lớp (`nen: "bong"`); CTA `out: 0` = giữ tới frame cuối.
- Chồng chữ ant.lon chỉ ở HOOK: matte phải là **bản sao chính lớp chữ** (`copyToComp`) + stroke góc tròn (`lineJoin`), khoét TRƯỚC rồi mới glow (precomp "TOP H1" chứa "càng mờ" + matte đảo "KO H1").
  Lỗi đã gặp: tạo chữ matte bằng `txt()` riêng → lệch nửa bề ngang (tline căn theo mép mực, just "l") → khoét sai chỗ; matte đặt cùng lớp có glow → cắt cứng vào quầng sáng. Simple Choker không nở đúng số px.
- Việc giữ lại chờ Việt: P3 (MG đã render lại sau chấm chéo, chưa chép), P4, P5. Trước khi giao: sửa `ghep.ps1` trỏ sang `P2v2_chu_1080.mov`, dựng lại bản ghép bằng `powershell -File ghep.ps1` (gọi lồng trong render_p3.ps1 không chạy).

## Việt feedback Phase 2 lần 2 (14/11 chiều) → lần 3 + bắt đầu MG
- Chữ trắng SF Pro Display Bold sát nhau · chữ xanh Playfair + gaussian blur nhẹ "feather 50 %" + glow · không shadow mọi chữ · chồng chữ ant.lon cả clip ·
  chữ chỉ trên đầu ở hook, còn lại DƯỚI CẰM · animation chữ đa dạng (tìm "unique text animation").
- Lần 3 = `jsx\t2c_chu.jsx` (14 cụm, 18 chỗ khoét, 11 kiểu animation) → `PHASE 2 - chu A-roll\3\`. Font: SF Bold trong máy gắn weight 600 → AE thay Times;
  dùng `SFProDisplay-Semibold` + viền cùng màu 1,5 % cỡ chữ (đo ≈ Bold). Feather = Gaussian Blur 2,2 % cỡ chữ, Effect Opacity 50 %.
- MG: Việt bảo học playlist SaaS trước (notes ở `viet-motion\refs\_saas-ae-vong2\` + mục "Vòng 2" trong `_KIEN-THUC-saas-animation-AE.md`); cần ảnh thật / B-roll
  thì placeholder + liệt kê; được quay Higgsfield + ≤ 20 credit ảnh (chưa dùng: 0). Bám 16 marker `ELEMENTS\1108 (1)\markers`: chỉ 3 ô MG (05, 10, 11).
  → `jsx\kitSaaS.jsx` + `jsx\t3b_mg.jsx` (comp MGA_khac-han 591–731 · MGB_y-nguyen-net-hon 1010–1108 · MGC_re-hon-khac-it-di 1171–1264), render `render_p3b.ps1`
  → `PHASE 3 - MG\1\`. MG1 / MG5 cũ (comp MG1–MG5) không dùng nữa: theo marker đó là B-ROLL (Phase 4).

## Tiến độ
- [x] P0 phân tích bản cắt · [x] P1 nhạc (đã gửi Việt) · [x] P2 chữ lần 1 (Việt chê) · [x] P2 lần 2 (chép vào `PHASE 2 - chu A-roll\2\`, chờ Việt QC) · [~] P3 MG (render xong, CHỜ Việt dặn) · [~] P4 B-roll (hook + ô đen) · [~] P5 SFX + ghép
