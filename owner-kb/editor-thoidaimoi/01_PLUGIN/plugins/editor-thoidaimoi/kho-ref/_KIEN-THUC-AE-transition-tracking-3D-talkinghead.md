# Kiến thức After Effects: transition · tracking · camera 3D · talking-head (học YouTube 15/11/2026)

Việt (15/11): "lên youtube học kỹ thêm về kỹ thuật cách transition / visual effect bằng after effect: tracking 3D, multicam tracking hay 3D camera hoặc cách các creator xịn edit talking head bằng after effect … nhớ phải học kỹ để cải thiện kỹ năng after effect".
Học **47 video** chia 4 nhánh. 45 video đọc hết transcript và xem hình bằng tờ khung; 2 video chỉ đọc transcript. Ghi chép chi tiết từng thẻ kỹ thuật, nguồn và mốc giây nằm ở `refs\_ae-hoc-youtube\`:

| Nhánh | File | Video | Nội dung chính |
|---|---|---|---|
| A | `A_tracking.md` + `A_tracking\` (10 tờ) | 11 | 3D Camera Tracker, Mocha AE thay màn hình, point tracker → Null, Face Tracking, Stabilize, chữ sau vật |
| B | `B_camera3D.md` + `B_camera3D\` (14 tờ) | 14 | camera 1/2 node, rig null, DOF, Advanced 3D (GLB/HDRI/shadow), projection, carousel, kính 3D, "multicam" / camera switch |
| C | `C_talkinghead.md` + `C_talkinghead\` (11 tờ) | 9 | quy trình editor talking-head (Iman / Hormozi / Joseph / Learn By Leo), Roto Brush 3, đầu vượt khung, caption 2 font, nhịp, sound design |
| D | `D_transition.md` + `D_transition\` (12 tờ) | 13 | smooth / seamless, speed graph, Motion Tile, Transform shutter, pound + shake, glitch / pixel / displacement, morph SaaS |

---

## 1. 15 luật vàng (gộp từ A1–A10, B1–B10, C1–C10, D1–D10)
1. **Tốc độ đạt đỉnh đúng frame cắt.**
   - Frame cắt là frame nhoè nhất.
   - Trước cắt: 6–8 frame tăng tốc. Sau cắt: 4–6 frame hãm.
   - Easy Ease (F9) ở key giữa làm tốc độ về 0 → khựng đúng chỗ cắt. Phải nâng tốc độ key giữa lên trong Speed Graph.
   - Trong kit đã làm đúng bằng mode "a"/"ao" (tới nơi ở 3,2–4,4× vận tốc trung bình) và "x" (đi ra cùng vận tốc đó). (D1, D3, B3)
2. **Blur chỉ có ở 2–4 frame quanh cắt và theo hướng chuyển động.**
   - Directional Blur: 90° cho chiều ngang, 0° cho chiều dọc.
   - Motion blur 180°.
   - Không dùng blur để che animation dở. (D4, B9)
3. **Không bao giờ lộ mép khung.** Dùng Motion Tile (Mirror Edges, Output 115–200 %) đặt trước Transform, hoặc phóng ≥ 105 %. Rung luôn nhỏ hơn biên phóng. (D5)
4. **Chuyển động đặt trên adjustment layer hoặc Null, không đặt trên footage.** Tracking data đổ vào Null rồi parent vào đó. (D6, A6, B2)
5. **Match cut khớp hướng, tốc độ, vị trí.** Thêm một nhịp lấy đà trước cú lao. Đổi hoặc giấu chi tiết ở frame nhanh nhất. (D7, D8)
6. **Lực đến từ decay.**
   - Vào mạnh rồi tắt nhanh; mỗi lần đổi chiều còn 35–40 % biên độ.
   - Bản premium: biên độ ≤ 4 % bề ngang khung, tắt trong ≤ 12 frame.
   - Chỉ dùng ở cú cắt có nghĩa, đi kèm SFX impact trầm, không rung layer chữ. (D9)
7. **Một hiệu ứng chính cộng một lớp phụ.** Glitch chỉ 3–6 frame, flash 1–2 frame. Không Deep Glow loè loẹt, không preset rẻ. (D10, C8)
8. **Camera để dẫn mắt.**
   - Animate nội dung trước, camera sau.
   - Mỗi cú máy một Null; cú sau bắt đầu *trước khi* cú trước dừng.
   - Tiêu cự 35–50 mm cho hình clean. (B1, B2, B4)
9. **Chiều sâu phải thật.**
   - Rải lớp theo Z và bù scale.
   - DOF dùng để kể chuyện: rack focus ~1 s mỗi nhịp, vật chính luôn nét.
   - Ánh sáng làm nên 3D: HDRI, shadow catcher, project 16 bpc chống vằn. (B5, B6, B8)
10. **Tách lớp người tạo chữ "đắt":** chữ / UI đứng sau người, đầu vượt khung card. Matte người đặt trên chữ. (C6, A-kỹ thuật 1)
11. **Hiệu ứng nào cũng có lý do từ lời:**
    - Ý mới → về mặt.
    - Mô tả → MG hoặc B-roll.
    - Câu chốt → punch-in.
    - Không gì tự hiện ra: phải đi vào khung hoặc có SFX. (C1, C4)
12. **Chữ phân cấp, ít chữ:** mỗi cụm 3–5 từ, 1 từ khoá to; chữ hiện *trước* giọng đọc một chút; cắt cụm đúng chỗ ngắt tự nhiên. (C3)
13. **Tracking: điểm tốt hơn điểm nhiều.**
    - Đọc Average Error trước khi tạo camera; mục tiêu < 1 px.
    - Ground plane từ ≥ 3 điểm không thẳng hàng.
    - Luôn dựng placeholder (Solid + Grid) trước. (A2–A5)
14. **Mặt phẳng là việc của Mocha.**
    - Track vỏ máy, loại phần màn hình bằng X+.
    - Vật che là layer nằm TRÊN.
    - Corner Pin lên solid cỡ comp, precomp "actual size". (A7, A8)
15. **Âm thanh là nửa video:**
    - Whoosh cho chuyển động, click cho xuất hiện.
    - Riser kết thúc đúng điểm cắt, hit tại cắt.
    - Mức: SFX ~ −10 dB, riser ~ −20 dB. (C7)

## 2. Công thức số đã chốt cho kit

### Pound + shake ở điểm cắt (D, đã dùng ở TRAM 4 lần 8 và test 15/11)
- **Lấy đà:** 3 frame cuối của A, scale 100 → 103–106 %, tăng tốc vào cắt.
- **Đập:** B bắt đầu ở đích × 1,06–1,12, hãm về đích trong 6 frame (mode "x").
- **Rung:** keyframe vị trí 36 → −13 (+2f) → +5 (+4f) → −2 (+6f) → 0 (+9f) px.
  - Bản expression đặt trên comp lồng ngoài: e^(−d/3,2) × biên 16/12 px.
  - Scale kèm theo: +4,5 % × e^(−d/4,5).
- **Directional Blur:** đỉnh 24 tại frame cắt, 12 ở −1, 5 ở +2, 0 ở +3. Mức 40 bị quá tay.

### "Camera switch" giả góc máy 2 trên talking-head (B "multicam" + C)
- Cắt cứng sang punch-in 118–125 % lấy tâm mặt, đặt mặt ở khoảng 35–40 % chiều cao khung.
- **Luật xưởng 8:** không zoom / push-in trượt lên người thật. Chỉ dùng cắt cứng. Muốn trôi máy 2.5D trên người thì Việt phải chọn riêng cho từng video.

### Rack focus (B)
- Focus Distance link theo layer: `length(thisComp.layer(n).transform.position, transform.position)`.
- Đổi vật nét bằng `ease(time, …)` khoảng 1 s mỗi nhịp.
- Trong kit: zoom 2000, aperture 500 thì thấy nhoè (200 gần như không thấy). Video gợi ý aperture tới 2500 cho nhoè mạnh.

### Nhịp talking-head dọc (C)
- 5 s đầu đổi hình mỗi 1,5–2 s; phần thân 3–4 s.
- Punch-in xen rộng / chặt mỗi 4–8 s.
- Caption 1–3 từ, 0,4–1 s mỗi cụm.
- MG lớn mỗi 6–10 s; A-roll ~50–60 %.

### Pixelate transition (D V5 + ref Facebook "Flow")
- Mosaic thô → mịn kèm Tint xanh lơ, bản sạch quét vào bằng Linear Wipe (feather ~260), 8 + 12 frame.
- Bản sạch hơn: Camera Lens Blur 0 → cao → 0.

## 3. Tự động hoá: matchName đã kiểm trên AE 2027 (15/11, `_ae_effects_2027.txt`)

**Chạy được bằng script:**

| Effect | matchName |
|---|---|
| 3D Camera Tracker | `ADBE 3D Tracker` (áp được, nhưng phân tích + Create Camera phải bấm tay) |
| Mocha AE | `mochaAECC` (giao diện riêng, làm tay) |
| Warp Stabilizer | `ADBE SubspaceStabilizer` |
| Motion Tile | `ADBE Tile` |
| Directional Blur | `ADBE Motion Blur` |
| Pixel Motion Blur | `ADBE OFMotionBlur` |
| CC Force Motion Blur | `CC Force Motion Blur` |
| Corner Pin | `ADBE Corner Pin` |
| Mosaic | `ADBE Mosaic` |
| Displacement Map | `ADBE Displacement Map` |
| Turbulent Displace | `ADBE Turbulent Displace` |
| Camera Lens Blur | `ADBE Camera Lens Blur` |
| CC Light Sweep | `CC Light Sweep` |
| Glitch (Mettle) | `Mettle SkyBox Digital Glitch` |
| Face Track Points | `Pseudo/ADBE Animal Head66` |
| Roto Brush | không có effect gọi bằng script (`ADBE Samurai` là bản cũ, obsolete) |

**Phải làm tay trong AE:**
- Roto Brush.
- Phân tích Track Motion / Face Track.
- Bước "Create Solid and Camera" của 3D Camera Tracker.
- Mocha.

**Làm thay bằng Python rồi đẩy keyframe vào AE (đã có công cụ, đã test 15/11):**
- **Matte người:** `setup\CLAUDE\scripts\rvm_onnx.py`. RVM resnet50 chạy DirectML, 162 frame 1080×1920 mất 14 s. Ra PNG xám, dùng làm **Luma** track matte cho bản sao footage đặt trên chữ.
- **Bám đầu:** `setup\CLAUDE\scripts\head_from_matte.py`, lấy đỉnh đầu + tâm dải đầu từ matte, lọc trượt 7 frame → JSON → `P_(null).setValuesAtTimes(ts, vs)`.
  - OpenCV 5 trong venv-vision không kèm Haar cascade.
  - MediaPipe bị Smart App Control chặn.
  - Nên lấy đầu từ matte là cách chắc nhất.
- **Còn mở:**
  - Planar track: ORB/AKAZE + `findHomography` → keyframe Corner Pin.
  - Solve camera bằng Blender (libmv) → .jsx.
  - Cả hai chưa thử.

**Bẫy script:**
- Parent layer vào Null đã có keyframe thì AE tính lệch theo giá trị Null tại comp time hiện tại.
- Expression offset nét đứt (Stroke Dashes → Offset) gán qua script bị lỗi.
- Đặt key time remap qua script bị chặn ("property is hidden"). Muốn giữ frame cuối của clip động thì nối ảnh frame cuối PNG có alpha.

## 4. Bài test 15/11
`G:\Duc Viet\setup\CLAUDE\xuong-thu\xuat\test_20261115_chu-sau-nguoi-bam-dau-pound.mp4`. Dài 5,4 s, A-roll TRAM 4 40,5–45,9 s. Script: `TRAM\4\_AE\script\jsx\test_aehoc.jsx`.
- Chữ "lỗi ở đâu?" đứng sau đầu Trâm: đặt trên đầu, dòng 2 lấn xuống sau tóc ~60 px để vẫn đọc được. Lấn sâu hơn thì đầu che mất chữ giữa.
- Thẻ kính "credit · thời gian" bám đầu.
- Cắt cứng punch-in 122 % kèm lấy đà, pound, rung, Directional Blur.
- Pill "input / prompt / model" bật theo lời, bám đầu 50 % (parallax).

## 5. Việc nâng cấp kit (đề xuất, làm khi có dự án)
1. **`kitTrack.jsx`:** hàm `nullFromJSON(path)`, `textBehind(person, matteSeq)`, `headFollow(layer, pct)`, `cornerPinFromJSON(path)`.
2. **`impactCut(layer, f, o)`:** đóng gói công thức pound + shake + directional blur (mục 2), có tham số mạnh / nhẹ. Thêm `motionTileRig(adj)` để rung không lộ mép mà không cần phóng.
3. **Kiểm speed graph tự động:** script đọc tốc độ ở mọi key "cắt" trong comp. Key nào tốc độ bằng 0 thì báo (luật D3).
4. **Matte card rig (D V4):** 1 slider 0–100 điều khiển card bo góc ↔ full khung, dùng cho mọi A-roll ↔ MG thay keyframe rời.
5. **Rack focus theo lời:** focus đổi đúng mốc từ ("Seedance" → nét cửa sổ Seedance).
6. **Advanced 3D kính (B Zammit):** extrusion 150, bevel convex 10, ~7 point light cường độ thấp. Làm hoàn toàn trong AE, thay cho render Blender.

## 6. Học thêm 17/11 (E1 Sharp Motion SaaS masterclass · E2 Reach script · E3 5 script AE) — chi tiết _ae-hoc-youtube\E1/E2/E3_*.md
1. **Một comp liền, phần tử sống xuyên cảnh** (thẻ chính, logo, mascot): đổi cảnh = phần tử biến hình / bay / phóng full rồi đổi nội dung bên trong, không cắt (E1 luật 2, 7, 8; dùng ở AIMM đoạn 1 v2 `d1_v2.jsx`).
2. **Chuông qua điểm chuyển:** key ±N quanh khung chuyển, influence 55/55 tốc độ 0 → đỉnh đúng khung chuyển (E1 luật 1). Ra = expo in (0,70 → 6,25×TB,16), vào = expo out (6,25×TB,16 → 0,70) (E3 luật 5). Tốc độ đỉnh / TB = 1/(1 − influence) (E2).
3. **Đường cong dùng chung cả video** (E3 luật 14): vào chỗ = 0.26,1,0.48,1 (26 % · 3,85×TB → 52 % · 0); dời = quart 76/76; slam qua cắt = scale 350 → 100 % trong 18 f, key đầu đúng khung cắt.
4. **Lướt ngang 2 bố cục:** bố cục cũ tăng tốc ra một phía + mờ, bố cục mới vào từ phía kia cùng tốc độ rồi hãm; chồng 3–5 khung, không để khung trống.
5. **Camera ảo = 2 null lồng** (Position ở trên, Scale ở dưới) để căn đỉnh độc lập (E1 luật 4). Lớp UI bám cú phóng của thẻ bằng biểu thức: P' = p + (v0 − p0)·k, S' = 100·k, k = s/s0.
6. **Morph mascot 3D → logo phẳng:** render Blender (lông mờ dần + khối dẹt + chuyển emission phẳng) rồi chồng X vector 2 khung cuối.
7. **Đo độ mượt sau render:** ffmpeg `tblend=all_mode=difference,signalstats` → YAVG mỗi khung; đột biến = > 2,5 × trung vị 6 khung quanh. Khung gần đứng (< 0,35) giữa đoạn chuyển động là lỗi (E2 luật 15).
