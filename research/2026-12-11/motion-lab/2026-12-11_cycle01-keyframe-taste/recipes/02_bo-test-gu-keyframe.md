# Bộ test gu keyframe v1: thiết kế, runbook, kế hoạch contact sheet, tiêu chí chấm

- Lab: MOTION LAB · Ngày: 2026-12-11
- **TRẠNG THÁI: NOT RUN.** Script `keyframe-taste-test_v1.jsx` chưa từng chạy trong After Effects.
- **REPLICATE: NOT PERFORMED (owner: no AE).** Cầu nối Surehand không trả lời và có cửa sổ cấp phép Adobe đang mở; Director cấm đụng vào After Effects.
- Việc đã làm thay thế: kiểm cú pháp và chạy thử script trên **mô hình giả (mock)** viết bằng JavaScript ngoài After Effects. Kết quả mock ở `../notes/mock-dry-run_2026-12-11.txt`. Mock **không phải** bằng chứng L3.

## 1. Bộ test kiểm cái gì

Năm con số gu của owner đang ở mức L1 (xem `01_chuan-motion-nha.md` mục 1). Bộ test dựng 3 chuyển động, mỗi chuyển động 2 biến thể, để:
1. xác nhận dựng được đúng con số (việc của lab, khách quan, cho ra L3);
2. cho owner xem A/B và chốt gu (việc của owner, chủ quan).

Thông số chung: comp 1080×1920, 30 fps, nền #022A32, phần tử #00F7A9, chỉ hai màu này. Không có chữ. Không expression. Blur là **motion blur thật** của After Effects (Shutter Angle 180°, Shutter Phase −90°, 32 Samples Per Frame), một ngữ pháp blur duy nhất cho cả bộ.

Nhận diện không cần font: **1 chấm ở góc trên-trái = biến thể A, 2 chấm = biến thể B**. Thanh mảnh ở đáy khung lớn dần từ trái sang phải là thước thời gian.

### T1 · Ba card UI vào có stagger (comp `T1_stagger_A`, `T1_stagger_B`, 60 frame)

| Thông số | Giá trị | Nguồn của giá trị |
|---|---|---|
| Card | 840×240 px, bo 48, tâm y = 660 / 960 / 1260 | lab chọn; tâm thị giác y 0,40–0,52 theo HIEU4 |
| Quãng vào | 140 px từ dưới lên | lab chọn (SoftLand của HIEU4 là 60 px; lab tăng lên để vệt nhoè đo được) |
| Thời lượng | 10 frame | nhịp nhà v0: hãm tới frame 8–12 |
| Stagger | 3 frame: card 1 bắt đầu f6, card 2 f9, card 3 f12 | nhịp nhà v0: "thẻ 3 frame" |
| Scale | 94 → 100 %, trễ 1 frame | keyframe-easing mục 4 |
| Opacity | 0 → 100 % trong 2 frame | POP-IN gốc (f2 opacity 100 %). Lab chọn 2 frame để vệt nhoè không bị fade che |

| Biến thể | Easing của Position và Scale | Kỳ vọng tính toán |
|---|---|---|
| **A "bung expo"** | key đầu: influence RA 16 %, tốc độ 6,25 × trung bình (Position 2625 px/giây, Scale 125 %/giây). Key cuối: influence VÀO 70 %, tốc độ 0. Tương đương cubic-bezier(0.16, 1, 0.3, 1) | 70 % quãng ở frame 1,7 · 90 % ở frame 3,3 · quãng mỗi frame 69 → 36 → 18 → 9 px · vệt nhoè 25 → 12 → 6 px |
| **B "vao 18/85"** | key đầu: RA 18 %, tốc độ 0. Key cuối: VÀO 85 %, tốc độ 0. Tương đương cubic-bezier(0.18, 0, 0.15, 1) | 70 % quãng ở frame 3,7 · 90 % ở frame 5,9 · quãng mỗi frame 17 → 37 → 29 → 20 px (đỉnh ở frame thứ 2) · vệt nhoè 17 → 17 → 12 px |

Câu hỏi T1 trả lời: "vào 2–4 frame có nhoè" khớp với đường A hay đường B? Preset `vao` của skill (B) có đạt đúng gu không?

### T2 · Pop overshoot 108 % cạnh 115 % (comp `T2_pop_A`, `T2_pop_B`, 60 frame)

Hai huy hiệu 300×300 px bo 64 trong cùng một khung: **bên trái (1 vạch bên dưới) đỉnh 108 %, bên phải (2 vạch) đỉnh 115 %**. Cả hai bắt đầu ở f6, scale từ 70 %.

| Biến thể | Key Scale | Easing | Opacity | Nguồn |
|---|---|---|---|---|
| **A "POP 5 frame"** | f6 = 70 → f9 = đỉnh → f11 = 100 | lên: RA 15 / VÀO 60 · lắng: RA 30 / VÀO 90 | 0 → 100 trong 2 frame | số frame: POP-IN luật xưởng (f0, f2, f3, f5) · easing: `KF.overshoot` trong kf.jsx |
| **B "PopOver 15 frame"** | f6 = 70 → f17 = đỉnh → f21 = 100 | lên: RA 15 / VÀO 90 · lắng: RA 30 / VÀO 85 | 0 → 100 trong 4 frame | HIEU4 preset 4 (đỉnh ở f11, về ở f15, "in 90/85"). Lab đổi điểm đầu từ 0 % thành 70 % để so công bằng với A |

Ghi chú trung thực: A và B khác cả **thời điểm key** lẫn influence. Lý do: trong pop 5 frame chỉ có 4 frame trung gian, đổi riêng influence gần như không nhìn ra (suy đoán của lab, chưa kiểm). Hai biến thể là hai công thức đang cùng tồn tại trong ghi chú của owner và mâu thuẫn nhau về thời gian lắng (2 frame so với 4–10 frame).

Giá trị dự đoán từng frame (tính toán):

| Frame sau khi bắt đầu | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| A, đỉnh 108 % | 70 | 89,1 | 103,7 | **108** | 101,3 | 100 |
| A, đỉnh 115 % | 70 | 92,7 | 109,9 | **115** | 102,4 | 100 |

Bề ngang huy hiệu đo trên PNG gốc: 300 px ở 100 % · **324 px ở 108 %** · **345 px ở 115 %**.

Câu hỏi T2 trả lời: 108 % có đúng là trần không? 115 % trông thế nào khi đặt cạnh? Pop nhanh 5 frame hay pop có lắng 15 frame hợp gu?

### T3 · Giữ + trôi 20 px/giây rồi ra trong 4 frame (comp `T3_hold-drift-exit_A`, `_B`, 75 frame)

Một card 840×480 px bo 56, tâm (540, 980) ở f0.

| Pha | Frame | Giá trị |
|---|---|---|
| Giữ + trôi | f0 → f60 | y 980 → 940: trôi lên đều **20 px/giây** = 0,667 px/frame |
| Ra | f60 → f64 | y 940 → 508: 432 px (0,4 × bề ngang, theo AccelExit của HIEU4), cùng hướng trôi |
| Opacity | f62 → f64 | 100 → 0 |

| Biến thể | Easing đoạn ra | Kỳ vọng tính toán |
|---|---|---|
| **A "tăng tốc"** | key f60: RA influence 70 %, tốc độ 20 px/giây (bằng tốc độ trôi, không khựng). Key f64: VÀO influence 10 %, tốc độ 6480 px/giây (2 × trung bình) | quãng mỗi frame 17 → 59 → 125 → 231 px, đỉnh ở frame cuối · vệt nhoè 18 → 43 → 87 px |
| **B "F9 đối chứng"** | key f60: RA 33,33 %, tốc độ 0. Key f64: VÀO 33,33 %, tốc độ 0 | quãng mỗi frame 68 → 149 → 149 → 68 px: khựng ở f60 rồi giật đi, hãm lại trước khi biến mất |

B là bản **cố ý sai** theo luật nhà, dùng làm đối chứng: nếu owner không phân biệt được A với B ở 4 frame thì quy tắc easing cho cú ra có thể đơn giản hoá.

Câu hỏi T3 trả lời: 20 px/giây trên một card nét có đọc ra "sống" không, hay nhìn như đứng rồi nhảy pixel? Ra 4 frame có đủ không? Chỗ nối trôi → ra có khựng không?

## 2. Runbook (làm theo thứ tự khi After Effects hoạt động lại)

Điều kiện: After Effects 2027 mở bình thường, không còn hộp thoại nào; panel Surehand MCP hiện chấm xanh; Edit › Preferences › Scripting & Expressions › bật "Allow Scripts to Write Files and Access Network".

1. Kiểm `D:\r&d OpenClaw\EDITING LAB\_AE-LOCK.txt`. Nếu có và mới hơn 45 phút: dừng, ghi `REPLICATE: NOT PERFORMED (owner: no AE) (AE busy: <lab>)`. Nếu không: tạo file, ghi `motion-lab` + giờ bắt đầu.
2. Gọi `ae_status`. Ghi lại phiên bản AE và tên project đang mở vào `RUN-LOG.md`.
3. Nếu project đang mở có thay đổi chưa lưu và không phải của lab: **dừng**, báo Director. Script cũng tự kiểm điều này và trả về `ABORT`.
4. Chạy `keyframe-taste-test_v1.jsx` bằng `ae_run_script` (hoặc File › Scripts › Run Script File…). Không thao tác tay trong AE lúc script chạy.
5. Đọc chuỗi trả về. Dòng đầu phải bắt đầu bằng `OK | 6 comp test + 3 sheet`. Nếu là `LOI:` hoặc `ABORT:` thì ghi nguyên văn vào RUN-LOG, không chạy lại mù.
6. Chờ tới khi đủ 3 file PNG trong `06_renders\` (After Effects có thể ghi trễ vài chục giây).
7. Mở `…_readback.txt`. So với `../notes/mock-dry-run_2026-12-11.txt` theo mục 4.1 dưới đây.
8. Xem 3 tờ contact sheet bằng `view_image`. Chấm theo mục 4.1.
9. Render bản xem cho owner (mục 3.3).
10. Ghi `RUN-LOG.md` trong folder Vault: các bước, kết quả, lỗi, điều chưa kiểm. Cập nhật `_MANIFEST.md`.
11. Xoá `_AE-LOCK.txt` của mình, kể cả khi thất bại.

Những điểm script **chưa được kiểm trong AE thật** (rủi ro đã biết):

| Điểm | Rủi ro | Cách xử lý khi gặp |
|---|---|---|
| `CompItem.saveFrameToPng` | Hàm này **không có** trong trang CompItem của After Effects Scripting Guide lab tải ngày 2026-12-11. Ghi chú của owner nói nó chạy được trên AE 2025–2027 và ghi file trễ | Nếu lỗi: đặt `SAVE_SHEETS: false`, dùng `ae_render_frame` trên 3 comp `SHEET_…` ở thời điểm 0, hoặc `ae_render_contact_sheet` |
| Motion blur trong comp lồng | Chưa rõ `saveFrameToPng` có render motion blur của comp lồng không | So 1 ô trên sheet với `ae_render_frame` trực tiếp của comp gốc cùng frame |
| Match name shape (`ADBE Vector Shape - Rect`…) | Lấy theo trí nhớ về API, mock không kiểm được | Lỗi sẽ hiện ở dòng `LOI: … @dong N` |
| `Project.dirty` | Có thể không tồn tại ở bản cũ. Script đã bọc try/catch | — |
| Tốc độ đầu khác 0 trên Position | AE có thể hiểu tốc độ theo cách khác công thức ở `01` mục 3.3 | Readback từng frame sẽ lệch khỏi bảng dự đoán → ghi lại, sửa công thức |
| Surehand trên AE 2027 | Surehand công bố thử trên 2025/2026 | Ghi mọi hành vi lạ |

## 3. Kế hoạch render contact sheet

### 3.1 Script tự dựng 3 tờ ngay trong After Effects

Mỗi tờ là một comp `SHEET_…`. Mỗi ô là comp test được lồng vào, thu 25 % (270×480 px), dời `startTime` để ở thời điểm 0 của tờ nó hiện đúng frame cần soi. **Hàng lẻ là biến thể A, hàng chẵn ngay dưới là biến thể B, cùng cột là cùng frame.** Khe 6 px.

| Tờ | Frame được soi | Lưới | Kích thước |
|---|---|---|---|
| `SHEET_T1_stagger` | 4 → 24, từng frame (21 frame) | 7 cột × 6 hàng | 1938×2922 px |
| `SHEET_T2_pop` | 4 → 23, từng frame (20 frame) | 5 cột × 8 hàng | 1386×3894 px |
| `SHEET_T3_hold-drift-exit` | 0, 10, 20, 30, 40, 50 rồi 56 → 67 từng frame (18 frame) | 6 cột × 6 hàng | 1662×2922 px |

File ra (trong Download Vault, không vào workspace, không vào Git):

```
D:\r&d OpenClaw\EDITING LAB\02_MOTION-LAB\2026-12-11_cycle01-keyframe-taste\
  02_projects\2026-12-11_motion-lab_keyframe-taste-test_v1.aep
  06_renders\2026-12-11_motion-lab_ktt-v1_SHEET_T1_stagger.png
  06_renders\2026-12-11_motion-lab_ktt-v1_SHEET_T2_pop.png
  06_renders\2026-12-11_motion-lab_ktt-v1_SHEET_T3_hold-drift-exit.png
  06_renders\2026-12-11_motion-lab_ktt-v1_readback.txt     (key + giá trị từng frame + bản đồ ô → frame)
```

Bản đồ "hàng, cột → comp, frame" nằm ở cuối file readback, vì tờ sheet không có chữ.

### 3.2 Frame gốc để đo pixel (full-res)

Dùng `ae_render_frame` ở độ phân giải đầy đủ, lưu vào `04_frames\`:

| Comp | Frame | Đo gì |
|---|---|---|
| `T1_stagger_A`, `_B` | 7, 8, 9, 16 | vị trí mép trên card 1, chiều dài vệt nhoè |
| `T2_pop_A` | 9 và 11 | bề ngang huy hiệu ở đỉnh (324 / 345 px) và khi lắng (300 px) |
| `T2_pop_B` | 17 và 21 | như trên |
| `T3_…_A`, `_B` | 30, 31, 60, 61, 62, 63 | dịch chuyển 0,67 px giữa f30 và f31; vệt nhoè khi ra |
| mọi comp | 0 | màu nền đo ra phải là #022A32, phần tử #00F7A9 (sai lệch ≤ 1 mức mỗi kênh) |

### 3.3 Bản xem cho owner (gu phải xem khi đang chạy, không xem ảnh tĩnh)

- Trước khi render bản này: đặt `SHOW_RULER: false` trong CONFIG rồi chạy lại vào project mới, để thước không gây nhiễu.
- 6 file MP4 H.264, 1080×1920, 30 fps, mỗi file lặp chuyển động 3 lần, lưu `06_renders\`.
- Thêm 3 file ghép đôi A | B cạnh nhau (mỗi bên 540×960 trong khung 1080×960) để so trực tiếp.
- Owner xem trên điện thoại, tốc độ thật, không tua chậm ở lượt đầu.
- Bản MP4 là preview nhẹ. Không render chất lượng cao khi owner chưa yêu cầu.

## 4. Tiêu chí "con số của owner đúng / cần chỉnh"

Hai tầng, chấm riêng. Tầng 1 lab tự chấm. Tầng 2 chỉ owner chấm.

### 4.1 Tầng 1 · Dựng có đúng con số không (khách quan → điều kiện để ghi L3)

| # | Kiểm | Đạt khi |
|---|---|---|
| K1 | Số key, frame của key, giá trị key trong readback | khớp tuyệt đối với bảng ở mục 1 |
| K2 | Influence và tốc độ đọc lại | influence lệch ≤ 0,1; tốc độ lệch ≤ 1 % |
| K3 | Giá trị từng frame đọc lại so với file mock | Position lệch ≤ 0,5 px; Scale lệch ≤ 0,2 % |
| K4 | T2: bề ngang huy hiệu trên PNG full-res | 324 ± 2 px và 345 ± 2 px ở frame đỉnh; 300 ± 1 px khi lắng |
| K5 | T3: tốc độ trôi | y giảm 0,667 ± 0,01 px mỗi frame trong readback, đều từ f0 tới f60 |
| K6 | Motion blur hiện trên sheet | T1-A frame đầu có vệt 25 ± 6 px; T3-A frame 63 có vệt 87 ± 15 px |
| K7 | Màu | nền #022A32, phần tử #00F7A9, lệch ≤ 1 mức mỗi kênh |
| K8 | Không có expression, không key Linear ngoài layer RULER | soát bằng `ae_audit_easing` hoặc `audit-keys.jsx` |

Đạt cả K1–K8 thì kết luận được ghi: "**công thức dựng tái tạo đúng con số: L3**". Điều đó **chưa** nói con số hợp gu.
Nếu K3 lệch: công thức đổi influence ↔ bezier ở `01` mục 3.3 sai ở đâu đó → sửa tài liệu trước, không ép số.

### 4.2 Tầng 2 · Con số có đúng gu không (owner chấm)

Cách hỏi: mỗi cặp A/B hỏi đúng một câu, owner trả lời A, B, hoặc "không cái nào" kèm một dòng lý do. Hỏi kiểu đánh số có mặc định, theo cách owner muốn làm việc.

| Con số gốc | Test | **ĐÚNG** (giữ nguyên, nâng lên L4 sau khi dùng trong video thật) khi | **CẦN CHỈNH** khi | Chỉnh thế nào |
|---|---|---|---|---|
| Vào 2–4 frame có nhoè | T1 | owner chọn A hoặc B và không chê "chậm" hay "giật" | chọn "không cái nào"; hoặc chê A giật, B ì | A giật → thử influence RA 16 % với tốc độ đầu 4 × trung bình. B ì → `vao_manh` 10/92. Nếu cả hai chậm → rút còn 8 frame |
| Preset `vao` 18/85 có đạt gu | T1 | owner chọn B hoặc "như nhau" | owner chọn A rõ ràng | ghi vào chuẩn: cú vào UI dùng "bung expo", `vao` chỉ cho cú mềm |
| Stagger 3 frame | T1 | owner không nhận xét gì về độ lệch | chê "rời rạc" hoặc "dính cục" | rời rạc → 2 frame; dính → 4 frame; thử kiểu không đều 3, 2 |
| Overshoot ≤ 108 % | T2 | ở cả A và B, owner chọn bên trái (108 %) | chọn bên phải (115 %); hoặc nói 108 % vẫn "trẻ con" | chọn 115 % → hỏi lại phạm vi (chỉ cho huy hiệu / số?). Chê 108 % → thử 104 % và 102,4 % (= 8 % quãng đường) |
| Thời gian lắng của pop | T2 | owner chọn một trong A, B | "không cái nào" | thử bản giữa: đỉnh ở frame 4, về ở frame 9 |
| Trôi 10–30 px/giây | T3 | owner thấy card "sống", không thấy rung / nhảy pixel; và `nangluong.py` không tính đoạn giữ là khung chết | thấy "đứng" hoặc rung; hoặc `nangluong.py` báo đoạn giữ > 15 % khung gần đứng | nâng lên 30–40 px/giây (≥ 1 px/frame); hoặc giữ vị trí, thêm scale creep 0,5–1 % |
| Ra 3–5 frame tăng tốc | T3 | owner chọn A | chọn B hoặc "như nhau"; hoặc chê "cụt" | "như nhau" → đơn giản hoá luật: ra 4 frame, bắt buộc có nhoè, easing tuỳ. "Cụt" → thử 5–6 frame |
| ~2 cú/giây | ngoài bộ test v1 | — | — | cần T4: một đoạn UI 4 giây có 8 cú; đo `nangluong.py` trên chính ref của owner. Đề xuất cho vòng sau |

Cách ghi kết quả: một bảng "con số · lựa chọn của owner · nguyên văn nhận xét · quyết định". Chỉ khi owner đã chọn mới sửa `01_chuan-motion-nha.md` từ v0.1 lên v1.0.

### 4.3 Đo bổ sung bằng công cụ của owner

`E\01_PLUGIN\plugins\editor-thoidaimoi\skills\dung-mg-ae\scripts\nangluong.py` đo cú/giây, % khung gần đứng và p90 trên file MP4. Chạy trên 6 MP4 (chỉ đọc script, không sửa, không copy). Ghi 3 số cho mỗi file. Chưa chạy ở vòng này vì chưa có MP4.

## 5. Điều bộ test v1 không trả lời

- Không kiểm blur dạng effect đặt key (Gaussian / Directional Blur). Chỉ kiểm motion blur thật.
- Không kiểm trên footage người thật, không có nhạc, không có SFX.
- Không kiểm ở 24 fps (ghi chú của owner nói 24 fps cần motion blur thật, 8 mẫu, màn trập 180°).
- Không kiểm chữ.
- Gu là của một người. Kết quả tầng 2 không khái quát cho khán giả.
