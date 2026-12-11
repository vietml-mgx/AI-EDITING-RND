# Nâng cấp kit AE theo luật SaaS vòng 2 (14/11/2026)

So luật S16–S80 (`refs\_KIEN-THUC-saas-animation-AE.md`, mục Vòng 2 b–c) với kit hiện có ở `G:\Duc Viet\MagentX\TRAM\2\QC\_AE\script\jsx\`: `kit.jsx` → `kit3.jsx` (hàm `K()` đặt vận tốc + influence ở từng key) → `kitT.jsx` → `kitSaaS.jsx`; `qc.jsx` lưu PNG. Đây chỉ là đề xuất, **chưa sửa kit**. Gu áp dụng: `refs\_GU-MG-SAAS.md`.

---

## 1. Kit đang làm được gì (đối chiếu luật)

| Luật | Hàm đang có | Mức |
|---|---|---|
| S16 graph theo vai | `K()` kiểu 'x' (bung, đỉnh ở đầu), 'a' (dồn, đỉnh ở cuối), 'e', 's', 'o', 'i' (kit3); `PRO["m"]` 80/80 (kitSaaS) | ĐÃ CÓ |
| S19 key giữa đi qua | `K()` kiểu 'c' (Continuous + auto bezier) | ĐÃ CÓ, chưa dùng làm mặc định |
| S20 không frame chết | `creep()` (scale %/s), `group(pct)`, `camS()` (push 100 → 104 + nảy 103 %) | CÓ cho Scale; chưa có drift cho Position / Rotation |
| S30 null stacking | `nstack()` | MỘT PHẦN: phải tự canh f0 cho chồng; mọi null kết thúc bằng key 'h' (tốc độ 0) |
| S43, S46 chữ theo từ | `reveal()` (kitT), `typeIn()` (kit3), `anMask` / `anRoll` / `anRise` / `anSmall`, `lockS`, `knockS` (kitSaaS) | ĐÃ CÓ |
| S45 typewriter | `typeIn(o.type)`: Range Start 0 → 100 tuyến tính | MỘT PHẦN: không con trỏ, không đặt theo ký tự/giây |
| S47 lộ chữ bằng matte | `anMask()` (trượt lên sau mặt nạ) | MỘT PHẦN |
| S50 con trỏ | `cursorS()` (−13°), `cursor3()`, `cursorPath()` (đường cong + nghiêng ≤ 14°), `cursorGo()` (đường cong) | ĐÃ CÓ |
| S51 click | `cursorGo()` 100 → 70 → 100 (2 + 3 f); `press()` / `presses()` | ĐÃ CÓ |
| S52 vật phản ứng | `pressN()` 100 → 94 → 101.5 → 100; `heartS()` đổi màu | MỘT PHẦN: vật không tối đi; thứ tự con trỏ → vật chưa có |
| S53 gợn click | gợn trong `cursorGo` (0 → 170 % / 9 f), `ripple3()` (13 f), `sparks3()` | ĐÃ CÓ |
| S55 container morph | chỉ có `rectSize()` (lấy thuộc tính), `boxLabel` (bung bằng Scale X) | CHƯA CÓ morph Size + Roundness |
| S56 thành phần UI | `ringS`, `tickS`, `toggleS`, `pillS`, `heartS`, `vcardS`, `cardRimS` | MỘT PHẦN: thiếu số đếm, bar chart, skeleton, highlight |
| S58–S60 nền | `bgS()` (16 bpc, ramp, 4 quầng blur xoay `time*9`, noise 4), `stage()`, `stage3()` | ĐÃ CÓ |
| S63 kính | `glassS()` (adjustment blur 30 + fill 42 % + viền 2 px 24 % + bóng 22 % / 0 / 150) | ĐÃ CÓ 1 kiểu |
| S64 viền sáng | `sweepS()` (CC Light Sweep quét ngang) | MỘT PHẦN: chưa có viền chạy quanh |
| S65 bóng | Drop Shadow trong `glassS`, `cursorS`, `boxLabel`; `shade()` | MỘT PHẦN: chưa có preset, bóng màu đen |
| S70 glow | `greenFx()` (mép mềm 50 % + glow loé 2.3 → 0.95), `kwIn()`, `softGlow()`, `txtGlow()` | ĐÃ CÓ |
| S36, S37 chuyển cảnh / che mối nối | `outFast()` (Directional Blur + tăng tốc), `landIn()` (nhoè → nét) | MỘT PHẦN: chưa có cặp A ra / B vào khớp tốc độ, chưa có blur spike / flash |
| S34 camera 3D | `camera()` (zoom 1870 ≈ 35 mm, DOF theo slider focusZ, rung bằng wiggle) | ĐÃ CÓ |
| S71 motion blur | `motionBlur = true` ở vài hàm (`cursor3`, `dial3`, `boxLabel`) | MỘT PHẦN: chưa bật đồng loạt |
| Soát | `qc.jsx` lưu PNG theo frame | MỘT PHẦN: chưa đo bằng số |

---

## 2. Lệch luật trong kit hiện tại (sửa nhỏ, nên làm trước)
1. **`popS()` bật 0 → 112 → 100**: vượt trần overshoot 108 % (CLAUDE.md xưởng; gu chiều sâu V2.6). Đề xuất tham số `os`, mặc định 106–108. `tickS()` cũng gọi `popS()`.
2. **`PRO["m"] = [0, 80, 0, 80]` và mọi move của `nstack()` kết thúc bằng key 'h'** → tốc độ về 0 ở cuối mỗi null. Null sau không bắt đầu trước khi null trước dừng thì có frame chết (S19, S30). Sửa bằng việc #2 + #8.
3. **`typeIn()`** chỉ đặt Ease Low 55; chuẩn SaaS là Ease High 25 / Ease Low 100 (S43). Giữ nếu Việt đã duyệt kiểu hiện tại.
4. **`camera()` có wiggle trên vị trí camera** (slider "rung": 8 px @0.4 Hz + 1.2 px @2 Hz). ⚖ wiggle ở S74: không wiggle camera. Với MG SaaS đặt `rung = 0` (suy ra); giữ cho hook kiểu ref 2 nếu Việt đã duyệt.
5. **`boxLabel()` (kitT)** gắn `shade()` cho dòng phụ + bóng hộp Opacity 90 (≈ 35 % nếu thang 0–255 như `glassS` đang dùng) / Distance 8 / Softness 40 → trái "không shadow cho chữ" (TRAM 2) và gắt hơn bóng SaaS 20 % / 0 / 150 (S65).
6. **Gợn click 9 f** trong `cursorGo` ngắn hơn nguồn (~20 f @30, RY7MtvhnMyA). Giữ được cho "snappy"; thêm tham số độ dài.

---

## 3. 24 việc nâng cấp, xếp theo giá trị
Mỗi việc: tên hàm đề xuất · giá trị · trạng thái — làm gì — mặc định — nguồn. Số frame tính @30 fps.

### 1. `NHIP` + `tf(n, fpsNguon)` · rất cao · CHƯA CÓ
- **Làm gì:** 1 object hằng số "nhịp nhà" cho cả video; mọi hàm đọc từ đây thay vì số cứng rải rác (`popS` 5 + 5, `cursorGo` 2 + 3, `pressN` 2 / 6 / 10, `camS` 3 / 12…). `tf()` quy số frame của nguồn sang fps project theo thời gian.
- **Mặc định:** `{ mv: 70, hold: 80, inN: 8, outN: 4, trans: 12, stag: 2, stagCard: 3, curLo: 70, curDn: 2, curUp: 3, pressLo: 94, os: 108, drift: 20, push: 104 }` (= bộ nhịp nhà v0 trong `_GU-MG-SAAS.md`).
- **Nguồn:** S17, S18; G5ui2VpZEJc, LF3h0mZbR-I, d8taJABaT54, wf31LDtmuuE, x18mEAYUIGk.

### 2. `chain(c, ls, px, py, moves, o)` (nâng `nstack`) · rất cao · MỘT PHẦN (`nstack`)
- **Làm gì:** null stacking tự động: null i+1 làm cha null i và tự bắt đầu ở GIỮA đoạn của null i khi `f0` không ghi; vào dùng 'x', ra 'a', di chuyển dùng influence `NHIP.mv` + key giữa 'c'; null ngoài cùng cộng drift (#8) để không về 0; log cảnh báo nếu giữa 2 null có khoảng trống.
- **Mặc định:** `o.overlap = 0.5`; 20 f mỗi cú; null sau bắt đầu sau 5 f, đi ngược chiều cho cú "văng rồi hãm" khi `o.counter = true`.
- **Nguồn:** S30, S31; YXOSnWXWo_I, GKnaC9rcQlo, VRpX57jdl2I, QmXThvJSwCY.

### 3. `peakF(prop, f0, f1)` · `cutAtPeak(layer, prop)` · `alignPeak(propA, propB)` · rất cao · CHƯA CÓ
- **Làm gì:** `peakF` đo `valueAtTime` từng frame, trả frame có tốc độ lớn nhất (cả thuộc tính không gian). `cutAtPeak` nhân đôi layer, đặt điểm ra / vào đúng đỉnh (như Ctrl+Shift+D) để đổi chữ, đổi con trỏ, đổi màu ở đỉnh. `alignPeak` dời mọi key của B để đỉnh trùng A.
- **Mặc định:** sai số 0 f; trả về log frame đỉnh để soát.
- **Nguồn:** S21, S35; r4o9bQTd5CA, BLUFOYXjKLA, 2C6LdssDoGQ, HRdweRE8_HM, 6AC8huip1kY, 7NVLnG3DCzs.

### 4. `transMG(c, nA, nB, f, o)` + `seam(c, f, kind)` · rất cao · MỘT PHẦN (`outFast`, `camS`, `landIn`)
- **Làm gì:** cặp chuyển cảnh chuẩn. nA tăng tốc ra ('a') theo hướng `dir` kết thúc đúng f; nB lao vào ('x') cùng hướng từ f, vận tốc đầu của B = vận tốc cuối của A (công thức `dB = dA·M/N` đã có ở `MatchCutTest` của xưởng Remotion). `seam` che mối nối: 'blur' = adjustment Fast Box Blur 0 → 30 → 0; 'flash' = Exposure / Glow 0 → 0.9 → 0; 'white' = solid trắng ngà.
- **Mặc định:** 12 f; đẩy 740 px hoặc scale 120; seam 4 f.
- **Nguồn:** S35–S37; d9WR9auQh6g, wf31LDtmuuE, 44o_BmTAohc, EGX4G2omDlg, 1MRYPWrKXOU, kY6Hz6zkgxA.

### 5. `clickS(c, cur, target, f, o)` · cao · MỘT PHẦN (`cursorGo`, `pressN`)
- **Làm gì:** gộp 1 cú click đầy đủ: con trỏ nén ở f → vật nén ở f+1 (thứ tự tự nhiên) → vật **tối đi** (Exposure / Tint hoặc Fill tối) rồi về; gợn tâm đúng điểm click (đã có). Tuỳ chọn: `o.sweep` CC Light Sweep chạy qua vật sau click; `o.next` layer kế tiếp trồi ra đúng f; `o.label` nhãn "+…" trồi lên + mờ.
- **Mặc định:** con trỏ 70 % (2 f xuống, 3 f lên); vật 94–96 %; tối 20 % trong 2 f, về trong 6–8 f; sweep 8 f.
- **Nguồn:** S51–S53; 1MRYPWrKXOU, Jccbzpicst8, Wu-utPlKHHs, Nu14O9ge-bU, GKnaC9rcQlo, YXOSnWXWo_I, PKzrVam6Nds.

### 6. `morphS(l, ks, o)` · cao · CHƯA CÓ
- **Làm gì:** container morph bằng key `Rectangle Size` + `Roundness` (không Scale) qua `K()`. `o.antic`: co 3 % + xoay ngược 2–3° trong 3 f trước khi nở. `o.tilt`: nghiêng −3° giữa đường rồi về 0. `o.lagY`: Y trễ X 2 f. `o.swap = [cũ, mới]`: đổi nội dung bằng opacity / matte đúng frame đỉnh.
- **Mặc định:** 8–12 f, graph 'x'; Roundness đi kèm Size (pill → thẻ → full khung Roundness 0).
- **Nguồn:** S55, S4, S7, S23; V6, VRpX57jdl2I, GKnaC9rcQlo, iqhcdoWrdZM, cXbcQuS2frM, pbFpqYPbg1o.

### 7. `qcMotion(comp, o)` · cao · CHƯA CÓ (`qc.jsx` chỉ lưu PNG)
- **Làm gì:** soát bằng số, xuất `qc_motion.txt` cạnh PNG: (a) frame mà mọi layer đứng yên; (b) key giữa có tốc độ 0 trên null / con trỏ / camera; (c) đỉnh tốc độ của các layer cùng nhóm lệch > 1 f; (d) shape có stroke / roundness mà Scale ≠ 100 %; (e) Scale > 108 % ở key overshoot; (f) Glow Intensity / Deep Glow Exposure vượt ngưỡng; (g) layer có key Position / Scale nhưng tắt motion blur; (h) project < 16 bpc.
- **Mặc định:** ngưỡng theo checklist 30 mục (mục c file kiến thức).
- **Nguồn:** checklist c; memory keyframe-gu-viet ("tự đo năng lượng chuyển động từng frame").

### 8. `driftS(l, v, o)` · cao · MỘT PHẦN (`creep`, `group`)
- **Làm gì:** "ease-out CỘNG drift": expression cộng vận tốc nhỏ sau key cuối cho Position (px/s), Rotation (°/s), Scale (%/s — đã có `creep`), để không bao giờ về 0.
- **Mặc định:** 20 px/s cho camera / cả khung; 60 px/s cho vật nhỏ khi có lớp neo đứng yên; hướng = hướng cú vào.
- **Nguồn:** S20; gu chiều sâu V2.3, V2.6; ElngAB36euY, EicGPYk7cFc.

### 9. `listS(c, items, o)` · cao · CHƯA CÓ
- **Làm gì:** cảnh "N cách / N bước": thẻ xếp dọc, thẻ mới vào ('x') thì đẩy cột lên 1 bước, thẻ trên cùng mờ dần; phần tử trong thẻ stagger 2 f; tuỳ chọn tự dồn chỗ khi 1 thẻ phóng to (kiểu GridLock).
- **Mặc định:** khoảng cách 150 px @1080; mỗi thẻ vào đúng frame từ nói; vào 8 f.
- **Nguồn:** S24, S56; Z11_SvXNemM (4 card cách 150 px, card cũ bị đẩy lên), vyoM6Bmv-CI, RyDlCtUxKII; mục 6 vòng 1.

### 10. `proxS(layers, focus, o)` · cao · CHƯA CÓ
- **Làm gì:** proximity không key: Scale / Opacity / Blur theo khoảng cách tới null focus (trục Y cho 9:16); dùng với #9 hoặc cuộn danh sách qua 1 vùng focus.
- **Mặc định (đề xuất nhẹ cho gu Việt):** R 300, Scale 112 → 85, Opacity 100 → 35, Blur 0 → 6. Tác giả: R 500, 120 → 60, 100 → 0; tự chỉnh 200 / 160 / 30.
- **Nguồn:** S32; d1BlxJvfPCg, uSZvgm65NBM, V3, V5; gu chiều sâu V2.1 (ref 056: opacity ±1 ~45 %, ±2 ~25 %, ±3 ~12 %).

### 11. `countS(c, name, from, to, f0, f1, o)` · cao · CHƯA CÓ
- **Làm gì:** số đếm: text + Slider Control; Source Text `Math.round()` hoặc `.toFixed(n)` + tiền tố / hậu tố + phân cách nghìn; anchor giữa để số không nhảy; key slider bằng `K()` 'x'; `o.over` vượt ~10 % rồi lùi (chỉ khi Việt duyệt).
- **Mặc định:** không bắt đầu từ 0 (from ≈ 15–30 % đích); dải đủ chậm để đọc; 1–2 s.
- **Nguồn:** S49; IBrgDq_96vA, lsJ_yMYdeJQ, 44o_BmTAohc, Wu-utPlKHHs, _pvHr5913Ns; gu chiều sâu V2.1 (counter 15 → 35 → 32 %).

### 12. `typeS(l, f0, o)` · vừa – cao · MỘT PHẦN (`typeIn`)
- **Làm gì:** typewriter theo ký tự/giây hoặc ép theo frame từ nói; con trỏ nháy bám cuối chữ bằng `sourceRectAtTime`, tắt 1 f trước khi gõ xong; `o.pauses` cho đoạn dừng giữa câu; `o.trail` animator 2 Fill mint chạy lệch (vệt màu); chữ căn trái.
- **Mặc định:** 12 ký tự/s.
- **Nguồn:** S45; 8pPk9c7eSM4, kCuo_hyPJ-4, r-AuNLNYdGQ, RE4e7ssCvKA, fTiP6Km-jbs.

### 13. `rimS(l, o)` · vừa · MỘT PHẦN (`sweepS`)
- **Làm gì:** viền sáng chạy quanh thẻ / pill: bản sao shape, tắt fill, stroke 2–3 px, Trim Paths 1 đoạn, Offset `time*k`, Round Cap, Taper; Glow ×3 màu mint. `o.cc`: dùng CC Light Sweep Cutout, Edge Thickness 2–4, Direction `time*30` + bản `+180`.
- **Mặc định:** đoạn 12 %, Taper 50, Glow radius 50 / 30 / 20, 1 vòng mỗi 2–3 s; chỉ sáng 1 đoạn, không bao hết thẻ.
- **Nguồn:** S64; IBrgDq_96vA, r-AuNLNYdGQ, M3y2H5to1mw, d1BlxJvfPCg, hHm3NVHBHBc.

### 14. `glassS(…, o.kind)` thêm kiểu · vừa · ĐÃ CÓ 1 kiểu
- **Làm gì:** giữ kiểu hiện tại ('mo'); thêm 'nhanh' (adjustment Fast Box Blur 5 + Transform 105 + CC Lens 350 + CA nhẹ; viền 0.5–1 px), '3lop' (adjustment Fast Box Blur 15 / fill 14–20 % / stroke 2), 'ccglass' (CC Glass Softness 25, Height 35, Ambient 200, Brightness −35, Gaussian 5; viền Overlay 40 %); bóng đổi sang màu tối của nền.
- **Nguồn:** S63; Z11_SvXNemM, E1sGbc8eSK8, C896WUsGAtw, wf31LDtmuuE, -vOouetMTno.

### 15. `shadowS(l, kind, o)` + `liftShadow(l, o)` · vừa · MỘT PHẦN
- **Làm gì:** preset bóng 'apple' 20 / 0 / 150 · 'panel' 10 / 1 / 230 · 'nut' 12 / 2 / 27 · 'the' 20 / 20 / 110; màu = teal tối pha nền thay vì #000506; `liftShadow` gắn Distance 0 → 100 và Opacity 0 → 45 theo độ nhấc (Z hoặc Scale).
- **Nguồn:** S65; YXOSnWXWo_I, EicGPYk7cFc, wZTi6NroBbc, hu06BPmKf2s, w80bcb_mtiU.

### 16. `hoverS(c, cur, target, o)` · vừa · CHƯA CÓ
- **Làm gì:** vùng sáng đi theo con trỏ: ellipse Fast Box Blur parent vào con trỏ làm track matte cho lớp trắng (sáng nền) + lớp viền glow; vật scale nhẹ khi con trỏ tới, về khi rời.
- **Mặc định:** ellipse 300 px, blur 60, lớp trắng 75 %; hover +2–3 %.
- **Nguồn:** S54; -vOouetMTno, um7FEfxzHoo, YXOSnWXWo_I.

### 17. `fanS(c, cards, o)` + `rackS(layers, f, n, o)` · vừa · CHƯA CÓ (`landIn` chỉ 1 layer)
- **Làm gì:** xoè card tạo chiều sâu: null 150 → 100; card ±10° scale 90 %, ±20° scale 70–80 %; anchor hạ thấp. Rack focus: card gần blur → 0, card xa giữ blur.
- **Mặc định:** card gần Gaussian 12 → 0 trong 20 f (fps nguồn không nói), card xa giữ 8.
- **Nguồn:** S68; wZTi6NroBbc, EicGPYk7cFc; gu chiều sâu 2.2.

### 18. `bgS()` nâng cấp · vừa · ĐÃ CÓ bản cơ bản
- **Làm gì:** `o.flood = [[f, màu]]`: màu brand "tràn vào" (key opacity / vị trí quầng mint) đúng frame vật xoay / click; `o.swapAt`: đổi nền vô hình = nhân đôi nền đổi màu, opacity 100 → 0 trùng cú camera; `o.dither`: Noise 1 chống banding; quầng lõi sáng "thở" ±20 %, chu kỳ ~3 s.
- **Nguồn:** S42, S58–S60; Hc2l_n2QjsU, kCuo_hyPJ-4, 5CvXz53QNn4; gu chiều sâu V2.1 (ref 055).

### 19. `finishS(c, o)` + `mbAll(c)` · vừa · MỘT PHẦN (`lookAroll`, motion blur lẻ)
- **Làm gì:** adjustment trên cùng với tuỳ chọn mép mờ (Fast Box Blur 8–13, mask tròn đảo, feather ~500 @1080 rộng), CC Vignette nhẹ, Noise mono. `mbAll` bật motion blur cho mọi layer có key Position / Scale / Rotation (kể cả trong precomp) + switch comp.
- **Mặc định:** chỉ bật Noise 4–7, tắt mép mờ / CA vì Việt grade lại trong CapCut (suy ra từ ref 107); shutter mặc định.
- **Nguồn:** S71, S73, S74; Z11_SvXNemM, um7FEfxzHoo, VPw2HPyvliI, _pvHr5913Ns.

### 20. `linkTo(dst, src, props)` + `ctrlS(c, name, sliders)` · vừa · MỘT PHẦN (`slider`, `ctrlNull`)
- **Làm gì:** expression nối Size / Roundness / Stroke Width / Trim của bản viền, bóng, kính vào 1 main shape; null điều khiển có slider tên đúng (expression đọc theo tên).
- **Nguồn:** S32; V1, V5, wf31LDtmuuE, iqhcdoWrdZM.

### 21. `matchS(A, B, f, o)` · vừa · CHƯA CÓ
- **Làm gì:** match shape: chép Size / Roundness / Position / màu cuối của A vào key đầu của B; graph B = gương của A (A 'a', B 'x'); `o.xfade`: cross-fade bản hiệu ứng ↔ bản sạch quanh điểm kết thúc, graph 95/95.
- **Mặc định:** xfade ±10 f @30 (nguồn ±20 f @60).
- **Nguồn:** S38; VPw2HPyvliI, GKnaC9rcQlo, VRpX57jdl2I, 1MRYPWrKXOU, 5T4cY895Lt4.

### 22. `markS(c, textLayer, words, o)` · vừa · CHƯA CÓ
- **Làm gì:** bôi / gạch từ khoá: line stroke cao bằng chữ (hoặc stroke 10 px) màu mint, Multiply / Screen, Trim 0 → 100 từng dòng lệch 3 f, đặt sau chữ, vào đúng frame từ nói.
- **Mặc định:** opacity 60 % (bôi) hoặc 13 % (marker mảnh); 6–8 f.
- **Nguồn:** S56; HRdweRE8_HM, 0I-WQh-ccUk, ZVl-pNZoTEs, BLUFOYXjKLA.

### 23. `textS(l, kind, f0, o)` · thấp – vừa · MỘT PHẦN (`typeIn`, `reveal`)
- **Làm gì:** preset animator cho chữ KHÔNG theo lời (nhãn UI, tiêu đề thẻ): 'saas' (Position Y 30 + Blur 10 + Opacity 0, Ramp Up, Ease High 25 / Low 100, Offset −100 → 100), 'track' (Tracking 20 + Blur 10 + Opacity 0), 'ethereal' (Scale 150 + Blur 40), 'weight' (variable font); thoát = Offset ngược. Chữ theo lời vẫn dùng `reveal()`.
- **Mặc định:** 12–20 f.
- **Nguồn:** S43, S44; FYJD8u14HDU, x18mEAYUIGk, IBrgDq_96vA, sZX-0JycXso, 8pPk9c7eSM4, uUWssfof2eE.

### 24. `wipeS(c, kind, f, o)` · thấp – vừa · CHƯA CÓ
- **Làm gì:** chuyển cảnh bằng vật: 'iris' mask tròn Expansion −50 → phủ khung trong 1 s, Feather 140; 'sao' sao 4 cánh xuyên Z làm alpha matte; 'lens' CC Lens Convergence 0 → 100, Center bám vật; 'vat' vật nhỏ phóng ×20–30 + blur 0 → 40 trong 8 f.
- **Nguồn:** S40; Z11_SvXNemM, iRkEN4doyeQ, wf31LDtmuuE; gu chiều sâu V2.4 (ref 054).

---

## 4. Cố ý KHÔNG đưa vào kit (lệch gu Việt hoặc nặng)
Chuyển cảnh chấm CC Ball Action + Block Dissolve, Gradient Wipe theo depth map + Colorama, ma trận ký tự ASCII, Posterize Time, chữ đổi màu mỗi 1–3 f, bounce Elastic nhiều nhịp (S41, S72, S29). Chỉ làm khi ref Việt gửi có DNA đó.

## 5. Thứ tự làm đề xuất
Sửa nhỏ ở mục 2 → #1 `NHIP` → #2 `chain` + #8 `driftS` → #3 công cụ đỉnh tốc độ → #7 `qcMotion` (để đo được trước khi làm tiếp) → #4 `transMG` → #5 `clickS` → #6 `morphS` → #9–#11 (danh sách, proximity, số đếm: hay dùng nhất cho "N cách" và số liệu của Việt Mỏi Lưng) → phần còn lại. Mỗi việc xong: test 5–10 s, soát tờ frame + `qcMotion`, rồi mới dùng vào dự án.
