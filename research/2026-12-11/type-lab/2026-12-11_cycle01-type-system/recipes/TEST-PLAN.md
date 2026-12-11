# TEST PLAN — 2 recipe của vòng 01 (TYPE LAB)

> **TRẠNG THÁI: NOT RUN.** Không dòng nào trong các file `recipes/*.jsx` và `*_run-spec.NOT-RUN.json` đã được chạy trong After Effects.
> **REPLICATE: DEFERRED (After Effects không dùng được đêm 2026-12-11).**
> Thứ duy nhất đã làm với script: (1) kiểm cú pháp bằng cách biên dịch trong JavaScript engine của agent; (2) kiểm chỉ có ký tự ASCII và không dùng cú pháp ngoài ES3 (`let`, `const`, arrow, template string, `map/forEach`); (3) **chạy khô logic với một After Effects giả (mock) viết tay** để bắt lỗi biến / thứ tự keyframe. Mock **không** chứng minh được match name, API hay hình ảnh là đúng. Đây không phải kết quả L3.

## 0. File
| File | Là gì |
|---|---|
| `TL01_random-flicker-reveal.jsx` | Script ExtendScript recipe 1 |
| `TL02_caption-1word-colorpop-slideup.jsx` | Script ExtendScript recipe 2 (3 biến thể × 2 bộ chữ = 6 comp) |
| `TL01_run-spec.NOT-RUN.json`, `TL02_run-spec.NOT-RUN.json` | Spec cho `_shared\tools\mcp-call.mjs`: `ae_status` → `ae_run_script` → các `ae_render_contact_sheet` → save lại. Cùng định dạng với spec smoke test của DIRECTOR. |
| `TEST-PLAN.md` | File này |

## 1. Điều kiện trước khi chạy (theo AGENTS.md §5c)
1. DIRECTOR xác nhận After Effects và cầu nối Surehand dùng lại được; không còn cửa sổ cấp phép Adobe.
2. Tạo `D:\r&d OpenClaw\EDITING LAB\_AE-LOCK.txt` ghi `type-lab` + giờ bắt đầu. Nếu file đã có và mới hơn 45 phút: dừng, ghi `REPLICATE: DEFERRED (AE busy: <lab>)`.
3. Project đang mở phải đã lưu. Script tự kiểm: nếu project có item mà chưa lưu, script **dừng và không tạo gì** (`status: "ABORTED…"`).
4. Font: cài **SFU Futura Regular** và **Playfair Display (Regular + Italic)** vào tài khoản Windows của agent theo đường được DIRECTOR / owner cho phép. Kiểm registry ngày 2026-12-11: **chưa có** cả hai. Nếu chạy khi chưa cài, script dùng Inter / Georgia, trả `houseFontOK: false`; lần chạy đó chỉ kiểm được **cơ chế animation**, không kiểm được style nhà.
5. Thư mục đích đã có sẵn: `D:\r&d OpenClaw\EDITING LAB\01_TYPE-LAB\2026-12-11_cycle01-type-system\02_projects\` và `06_renders\`.

## 2. Cách chạy
```
node C:\Users\V2-M4\RND-EDITING\_shared\tools\mcp-call.mjs  recipes\TL01_run-spec.NOT-RUN.json  <vault>\logs\tl01.out.json
node C:\Users\V2-M4\RND-EDITING\_shared\tools\mcp-call.mjs  recipes\TL02_run-spec.NOT-RUN.json  <vault>\logs\tl02.out.json
```
Chạy TL01 trước, đọc kết quả, rồi mới chạy TL02. `mcp-call.mjs` không dừng khi một lệnh lỗi, nên phải đọc `isError` của từng lệnh. Sau khi xong: xoá lock file, ghi `RUN-LOG.md` trong thư mục Vault, thêm từng file vào `_MANIFEST.md`.

Nếu dùng thẳng MCP `surehandAe`: `ae_run_script` với `code` = nội dung file `.jsx` + dòng `return TL01_RESULT;` (hoặc `TL02_RESULT`).

## 3. Những chỗ trong script CHƯA có bằng chứng (kiểm đầu tiên khi chạy)
| Chỗ | Vì sao chưa chắc | Script xử lý thế nào |
|---|---|---|
| Match name `ADBE Text Randomize Order` | **Không có** trong trang match name Text Layer của After Effects Scripting Guide (đã đọc 2026-12-11). Viết theo trí nhớ: L0. `ADBE Text Random Seed`, `ADBE Text Percent Start`, `ADBE Text Range Advanced`, `ADBE Text Opacity` thì **có** trên trang đó: L1. | Thử match name, rồi thử tên hiển thị "Randomize Order"; nếu cả hai hỏng thì báo lỗi kèm danh sách property thật. Kết quả luôn trả `advancedDump` (tên + matchName + giá trị của mọi property trong Advanced). |
| Thứ tự tham số Glow (`ADBE Glo2-0002/0003/0004`) và đơn vị Glow Threshold | Viết theo trí nhớ: L0. Trang match name chỉ xác nhận `ADBE Glo2`. | Glow bọc trong try/catch; Threshold đặt theo % của `maxValue`; trả lại giá trị đọc được. Glow lỗi không làm hỏng phần còn lại. |
| `setTrackMatte()` trên AE 2027, một solid tắt video vẫn làm matte | Tài liệu có API này (L1). Chưa thử trên máy này. | Chỉ biến thể C dùng. Kết quả trả `hasTrackMatte`. |
| Đặt `inPoint` rồi `outPoint` cho text layer | Hành vi cắt layer chưa thử trên AE 2027. | Kết quả trả `inFrame` / `outFrame` đọc lại. |
| Tên font nhà trong `app.fonts` | Không biết PostScript name của SFU Futura trên máy này. | Tìm theo family chứa "sfu futura" / "futura" + style Regular, rồi Book; trả tên thật đã dùng. |
| Surehand trên AE 2027 | Nhà phát triển chỉ công bố test trên 2025 / 2026. | Ghi mọi hành vi lạ vào RUN-LOG. |

---

## 4. RECIPE 1 — Random Flicker Reveal

### 4.1 Khi nào dùng / không dùng
- **Dùng:** tiêu đề 1–3 từ ở đầu tutorial / hook, nền tối, muốn cảm giác "bật đèn" hoặc "glitch nhẹ" mà vẫn sạch. Creator gốc dùng cho title "randomize text flicker" (R&D 001, reel R09).
- **Không dùng:** phụ đề thân bài (người xem phải đọc ngay); câu dài hơn khoảng 15 ký tự mỗi dòng; nền sáng (glow mất tác dụng). Với tiếng Việt: dấu thuộc cùng ký tự với chữ cái nên hiện cùng lúc; vẫn phải nhìn frame thật để chắc không có lúc chữ thiếu dấu gây đọc sai (tiêu chí F-9).

### 4.2 Các bước làm tay (để editor làm không cần script)
Comp 1080×1920, 30 fps.
1. Tạo text layer dòng 1 (Playfair Display, chữ thường, tracking −30). Tạo text layer dòng 2 (SFU Futura Regular, chữ thường, tracking −20).
2. Trên mỗi layer: `Animate ▸ Opacity`. Đặt **Opacity = 0 %** trong Animator 1.
3. Mở `Range Selector 1`. Đặt keyframe **Start = 0 %** ở frame bắt đầu, **Start = 100 %** sau đó 14 frame (dòng 1) hoặc 24 frame (dòng 2). End để 100 %.
4. Mở `Advanced`. **Randomize Order = On**.
5. Keyframe **Random Seed**: 0 ở frame bắt đầu → 15 ở frame kết thúc (dòng 2: 0 → 25). Khoảng 1 bước mỗi frame.
6. Dòng 2 bắt đầu sau dòng 1 **10 frame**.
7. Tuỳ chọn: `Effect ▸ Stylize ▸ Glow`.

Giá trị trong script (đọc lại bằng mock, khớp với giá trị đặt):
| Layer | Start 0 % | Start 100 % | Random Seed | Vị trí tâm | Bề rộng tối đa |
|---|---|---|---|---|---|
| dòng 1 "randomize" (serif) | frame 6 | frame 20 | 0 → 15 | y = 24 % H (461 px) | 70 % W |
| dòng 2 "text flicker" (sans) | frame 16 | frame 40 | 0 → 25 | y = 31 % H (595 px) | 52 % W |

Nguồn của từng giá trị:
- Bước 2–5: **L2** (tutorial của creator trên giao diện AE @4–23 s + frame kết quả, R&D 001).
- 14 frame / 24 frame / lệch 10 frame: **L1** (R&D 001 đo frame). Xem lại strip hôm nay: dòng 1 xong ở 1.84 s, dòng 2 đã đủ chữ ở 2.51 s → dòng 2 có thể chỉ 20 frame. Khoảng hợp lệ: 20–24.
- Random Seed 0 → 25 cho dòng 2, vị trí 24 % / 31 %, bề rộng 70 % / 52 %: **SUY ĐOÁN (TYPE LAB)**, ước lượng bằng mắt trên strip.
- Glow Threshold 60 %, Radius 25, Intensity 1: **L0** (đoán từ R&D 001).
- Smoothness, Shape, Based On: để mặc định của AE vì tutorial không nhắc. Script không đổi và trả lại giá trị thật.

### 4.3 Frame render
Mỗi comp (`REF` và `VI`) ra 3 contact sheet vào `06_renders\`:
| Sheet | Frame | Mục đích |
|---|---|---|
| `..._line1_f05-21_every-frame.png` | 5, 6, …, 21 (17 ô, 6 cột) | xem từng frame của dòng 1: có nhấp nháy thật không |
| `..._line2_f15-43_step2.png` | 15, 17, …, 43 (15 ô, 5 cột) | dòng 2 từ lúc bắt đầu đến ổn định |
| `..._match-ref-grid_12cells.png` | 5, 8, 11, 14, 18, 21, 25, 28, 31, 35, 38, 41 (12 ô, 6 cột) | **cùng lưới** với 12 ô đầu của strip tham chiếu |

### 4.4 Frame tham chiếu của R&D 001
`research\2026-12-11_antlon-creator-typography\frames\dense_Dfz1IqqsJka_b.jpg` (reel R09, lưới 6 cột, mỗi ô cách nhau 0,11 s ≈ 3,3 frame). Dùng 12 ô đầu: 1.40 s → 2.62 s.

Quy đổi: frame comp ≈ 6 + (t_ref − 1,45) × 30. Mốc 1,45 s là ước lượng lúc dòng 1 bắt đầu (ở 1.40 s chưa có chữ, ở 1.51 s đã có 2 chữ). Sai số ±2 frame.

Đếm bằng mắt trên strip tham chiếu (ĐÃ QUAN SÁT hôm nay; chữ rất nhỏ nên số đếm có thể lệch ±1):
| Ô tham chiếu | "randomize" (9 chữ) | "text flicker" (11 chữ) | Frame comp tương ứng |
|---|---|---|---|
| 1.40 s | 0 | 0 | 5 |
| 1.51 s | 2 ("r", "i") | 0 | 8 |
| 1.62 s | 5 ("r", "a" mờ, "m", "z", "e") | 0 | 11 |
| 1.73 s | 7 ("rand", "miz"; **"e" đã tắt lại**) | 0 | 14 |
| 1.84 s | 9 | 2 | 18 |
| 1.96 s | 9 | 4 | 21 |
| 2.07 s | 9 | 4 | 25 |
| 2.18 s | 9 | 6 | 28 |
| 2.29 s | 9 | 8 | 31 |
| 2.40 s | 9 | 9 | 35 |
| 2.51 s | 9 | 11 | 38 |
| 2.62 s | 9 | 11 | 41 |

### 4.5 Tiêu chí đạt
| # | Tiêu chí | Cách kiểm | Đạt khi |
|---|---|---|---|
| F-1 | Font | `fonts`, `fontOnLayer` trong kết quả | Không có cảnh báo FONT MISMATCH; không layer nào là Times. Muốn ký "style nhà": `houseFontOK = true`. |
| F-2 | Keyframe đọc lại | `startKeys`, `seedKeys`, `animatorOpacity` | Đúng bảng 4.2: dòng 1 [6 → 0, 20 → 100], seed [6 → 0, 20 → 15]; dòng 2 [16 → 0, 40 → 100], seed [16 → 0, 40 → 25]; opacity animator = 0. |
| F-3 | Randomize Order thật sự bật | `advancedDump` | Property Randomize Order có giá trị 1 (On). |
| F-4 | Trước khi bắt đầu | frame 5 | Không thấy ký tự nào. |
| F-5 | **Có nhấp nháy** (điểm khác biệt với reveal thường) | sheet every-frame, frame 6–20 | Có ít nhất 1 ký tự **hiện ở một frame rồi tắt ở một frame sau** trước khi dòng hoàn tất (tham chiếu: "e" có ở 1.62 s, mất ở 1.73 s). Nếu ký tự chỉ hiện dần và không bao giờ tắt lại: **KHÔNG ĐẠT** (seed không đổi). |
| F-6 | Nhịp hiện chữ | sheet match-ref-grid so với bảng 4.4 | Số ký tự nhìn thấy ở mỗi ô lệch không quá ±2 so với tham chiếu. Chỉ so **số lượng**, không so ký tự nào (thứ tự ngẫu nhiên khác nhau là đúng). |
| F-7 | So le hai dòng | sheet line2 | Dòng 2 chưa có ký tự nào trước frame 16; dòng 1 đủ chữ từ frame 20. |
| F-8 | Ổn định sau khi xong | frame 41 và 43 | Hai frame giống nhau, đủ chữ, không còn nhấp nháy. |
| F-9 | Tiếng Việt (comp VI) | sheet của comp VI | Không ký tự nào hiện thiếu dấu; dấu không bị cắt; `fontHasAllGlyphs = true`. |
| F-10 | Bố cục và độ đọc | `inkWidthPctOfW`, `inkHeightPctOfH` | Dòng 1 rộng ≤ 70 % W, dòng 2 ≤ 52 % W; ghi lại chiều cao chữ theo % H. Không có ngưỡng chốt: đây là số để owner duyệt. |
| F-11 | Glow | nhìn frame 41 | Có quầng sáng quanh chữ nhưng lòng chữ ("o", "a", "e") không bị lấp. Tiêu chí chủ quan; giá trị glow là L0. Gu nhà: "glow sát chữ, lan ít". |

Chưa kiểm được bằng bộ test này: chữ trên footage thật, độ tương phản trên nền sáng, bản xuất video (chỉ render frame tĩnh), cảm giác khi xem ở tốc độ thật.

---

## 5. RECIPE 2 — Caption 1 từ + color-pop + slide-up

### 5.1 Khi nào dùng / không dùng
- **Dùng:** talking-head 9:16 nói nhanh; mỗi lần 1 từ ở ngực; color-pop cho **từ nhấn**, không phải mọi từ.
- **Không dùng:** câu có thuật ngữ dài cần đọc trọn; video chậm, cảm xúc; khi mặt người nằm ở vùng y 55–62 % (phải dời xuống dưới cằm trước). Không cho slide-up với từ ngắn hơn 4 frame nếu test R-6 cho thấy khó đọc.
- Đây là **bản ghép** (xem `doi-chieu-rnd001.md` mục K-1): color-pop theo số đo của R&D 001; slide-up theo ghi chú tutorial của owner và gu keyframe nhà.

### 5.2 Các bước làm tay
Comp 1080×1920, 30 fps. Mỗi từ một text layer, in-point = lúc từ được nói, out-point = in-point của từ kế.
1. Chữ: SFU Futura Regular, chữ thường, trắng, tracking −20, canh giữa, tâm chữ ở **y = 58 % H (1114 px)**. Cỡ font 64 px (script sẽ đo cap height thật).
2. Từ nhấn: Playfair Display, cỡ **2,5×** (160 px), tracking −30.
3. **Biến thể A (hard cut):** không keyframe.
4. **Biến thể B (slide-up + fade):** Position Y từ **+40 px** về đúng chỗ trong **3 frame**, keyframe đến có ease-in 85 %; Opacity 0 → 100 trong **2 frame**; trong lúc giữ chữ trôi lên **15 px/giây**; bật motion blur, shutter 180°. Từ ngắn hơn 6 frame: slide = nửa thời lượng từ.
5. **Biến thể C (slide-up có crop):** như B nhưng không fade; thêm một solid làm **Alpha Matte** cho từng từ, mép dưới solid nằm dưới chân chữ 8 px, để chữ "mọc lên" từ sau một đường cắt.
6. **Color-pop** bằng effect Fill, keyframe **Hold**:
   - kiểu "về trắng": frame +0 màu nhấn tối · frame +1 màu nhấn sáng · frame +3 trắng;
   - kiểu "về màu nhấn" (từ chốt câu): frame +0 màu nhấn pha trắng · frame +1 màu tối · frame +3 màu nhấn.
7. Từ cuối câu: ra trong **4 frame** (Opacity 100 → 0, trôi lên thêm 30 px). Các từ khác bị từ sau thay bằng cut.

Giá trị script sinh ra cho bộ chữ VI (đọc lại bằng mock):
| Từ | Font | Cỡ | Vào (frame) | Ra | Position Y (B, C) | Màu Fill (Hold) |
|---|---|---|---|---|---|---|
| đừng | sans | 64 | 6 | 13 | 6: 1153,6 → 9: 1113,6 → 13: 1111,6 | — |
| **bao giờ** | serif | 160 | 13 | 31 | 13: 1153,6 → 16: 1113,6 → 31: 1106,1 | 13: #01916E · 14: #00F7A9 · 16: #FFFFFF |
| cắt | sans | 64 | 31 | 38 | tương tự | — |
| khi | sans | 64 | 38 | 44 | tương tự | — |
| chưa | sans | 64 | 44 | 51 | tương tự | — |
| hết | sans | 64 | 51 | 58 | tương tự | — |
| câu | sans | 64 | 58 | 80 | 58: 1153,6 → 61: 1113,6 → 76: 1106,1 → 80: 1076,1 | 58: #80FBD4 · 59: #017C62 · 61: #00F7A9 |

Bộ chữ REF ("here's", "an", "easy", "way"; vào ở frame 6, 12, 16, 22; ra ở 12, 16, 22, 28) dùng bước màu +0 / +2 / +4 với #251599 → #4900FF → #FFFFFF để khớp lưới lấy mẫu 2 frame của strip tham chiếu. **Sắc độ xanh trong bộ REF là ước lượng (L0)**; chỉ so số bước và thời điểm, không so màu.

Nguồn của từng giá trị:
- Vị trí y 58 %: owner 55–62 % (L1) và R&D 001 57–65 % (L2).
- Cỡ 2,5×: owner (L1), R&D 001 2,5–4× (L2).
- 3 bước màu trong ≈ 4 frame: R&D 001 (L2), xem lại hôm nay trên strip R09.
- Slide 40 px / 3 frame / fade 2 frame / drift 15 px/s / ra 4 frame: lấy trong khoảng **gu keyframe của owner** (vào 2–4 frame, trôi 10–30 px/s, ra 3–5 frame — CHỐT về gu, chưa L3). Con số cụ thể 40 px là **SUY ĐOÁN (TYPE LAB)**.
- Crop (biến thể C), shutter 180: ghi chú của owner từ tutorial của creator (L1).
- Thời lượng từng từ tiếng Việt (6–7 frame): SUY ĐOÁN, nằm trong khoảng 3–9 frame R&D 001 đo.
- Màu tối / màu pha: TYPE LAB tự tính bằng cách pha màu nhấn với nền #022A32 hoặc trắng. SUY ĐOÁN.

### 5.3 Frame render (mỗi biến thể A, B, C)
| Sheet | Comp | Frame | Mục đích |
|---|---|---|---|
| `..._vi_<bt>_entry_f05-20_every-frame.png` | VI | 5…20 (16 ô, 8 cột) | "đừng" vào; đổi sang "bao giờ" ở frame 13; color-pop 13 / 14 / 16 |
| `..._vi_<bt>_tail_f56-63_f74-81.png` | VI | 56…63 và 74…81 | "câu" vào + pop kiểu "về màu nhấn"; ra ở 76–80 |
| `..._ref_<bt>_match-ref-grid_f06-28_step2.png` | REF | 6, 8, …, 28 (12 ô, 6 cột) | **cùng lưới** với 12 ô đầu của strip tham chiếu R09 |
| `..._ref_<bt>_f05-20_every-frame.png` | REF | 5…20 | xem từng frame |

### 5.4 Frame tham chiếu của R&D 001
| File trong `research\2026-12-11_antlon-creator-typography\frames\` | Ô | Dùng để so |
|---|---|---|
| `dense_Dfz1IqqsJka_a.jpg` (R09, mỗi ô 0,067 s = 2 frame) | 0.00 → 0.74 s (12 ô đầu) | color-pop "về trắng": "Here's" tối (0.00) → sáng (0.07) → trắng (0.13); "an" tối (0.20) → sáng (0.27), **chưa kịp trắng**; "easy" tối (0.34) → sáng (0.40) → trắng (0.47); "way" sáng (0.54) → trắng (0.60, 0.67) |
| `dense_DW4RO3nDZOB_a.jpg` (R01) | 1.80 → 2.14 s (hàng 3) | color-pop "về màu nhấn": "editors" nhạt sáng (1.80) → tối (1.87, 1.94) → xanh ổn định (2.00) |
| `dense_DW4RO3nDZOB_a.jpg` (R01) | 1.47 → 1.60 s | trạng thái vào của chữ nhỏ: "paid" xám mờ (1.54) → trắng (1.60) |
| `dense_Dfux6HHMNtg_b.jpg` (R10) | 17.14 → 18.03 s | chữ đơn to: "all" mờ → "my" → "custom" → "presets" mờ (17.85) → trắng (18.03) |
| `dense_Dfux6HHMNtg_a.jpg` (R10) | 1.20 → 1.60 s | title stack trượt lên so le ≈ 4 frame (chưa xem lại hôm nay; mô tả theo R&D 001) |

### 5.5 Tiêu chí đạt
| # | Tiêu chí | Cách kiểm | Đạt khi |
|---|---|---|---|
| R-1 | Font | như F-1 | như F-1; từ nhấn dùng serif, các từ khác dùng sans |
| R-2 | Keyframe đọc lại | `positionKeys`, `opacityKeys`, `popKeys`, `inFrame`, `outFrame` | Đúng bảng 5.2 (sai số 0,1 px; frame đúng tuyệt đối) |
| R-3 | Mỗi frame chỉ 1 từ | sheet entry, biến thể A và B | Không frame nào thấy 2 từ cùng lúc; không frame trống giữa hai từ |
| R-4 | Color-pop "về trắng" | REF match-ref-grid đặt cạnh strip R09 | Chuỗi trạng thái theo ô trùng tham chiếu: tối, sáng, trắng cho "here's", "easy"; "an" không có ô trắng; "way" tối / sáng rồi trắng. Lệch tối đa 1 ô. |
| R-5 | Color-pop "về màu nhấn" | VI tail, frame 58–61 | 3 trạng thái khác nhau nhìn thấy được ở 58, 59–60, 61+; từ frame 61 màu không đổi nữa |
| R-6 | Slide-up có đọc được không | VI entry, biến thể B so với A | Ở frame **vào + 3** chữ đã nét và đứng đúng vị trí. Với "khi" (6 frame) còn ≥ 3 frame chữ đứng yên. Nếu chữ còn nhoè ở frame vào + 3: **KHÔNG ĐẠT**, giảm slidePx hoặc slideFrames. |
| R-7 | Crop (C) | VI entry biến thể C, frame 6–8 và 13–15 | Phần chữ dưới đường cắt không hiện; không thấy solid matte; `hasTrackMatte = true` |
| R-8 | Trôi khi giữ | `positionKeys` của "bao giờ" | Y giảm 7,5 px giữa frame 16 và 31 (15 px/s). Nằm trong gu nhà 10–30 px/s. |
| R-9 | Ra của từ cuối | VI tail, frame 76–80 | Mờ dần hết trong 4 frame; frame 81 trống |
| R-10 | Tiếng Việt | mọi sheet VI | Dấu của "đừng", "giờ", "cắt", "chưa", "hết", "câu" đủ và không bị cắt, kể cả ở biến thể C (đường cắt nằm dưới, nhưng dấu nặng / chân chữ "g" phải còn nguyên khi chữ đã đứng yên) |
| R-11 | Vị trí và vùng an toàn | `positionKeys`, `inkWidthPctOfW` | Tâm chữ y = 1114 ± 45 px (nằm trong 55–62 % H); mọi từ rộng ≤ 86 % W; không chữ nào dưới y 1540 |
| R-12 | Cỡ chữ (trả lời K-2) | `capHeightCaptionPx`, `capHeightCaptionPctOfH` | Không có ngưỡng: ghi số đo cap height ở cỡ 64 px và so với 2 % H (owner) và 3–4 % H (R&D 001). Kèm ảnh để owner chọn. |
| R-13 | So với gu nhà | B và C | Vào trong 2–4 frame, có nhoè (motion blur) ở frame vào + 1; ra trong 3–5 frame. Đúng định nghĩa gu keyframe của owner. |

Kết quả mong đợi **không** phải "biến thể nào cũng đạt". Mục tiêu là có 3 sheet đặt cạnh nhau để owner và DIRECTOR chọn biến thể làm chuẩn nhà, kèm số liệu R-6 và R-12.

## 6. Sau khi chạy (để lên L3 theo AGENTS.md §5c mục 5)
1. `.aep` trong `02_projects\` (2 file).
2. Contact sheet trong `06_renders\` (6 + 12 file).
3. Giá trị đọc lại từ project: file `*.out.json` của `mcp-call.mjs`.
4. Ghi chú đặt cạnh tham chiếu: bảng F-1…F-11 và R-1…R-13 điền Đạt / Không đạt, kèm ảnh.
5. `RUN-LOG.md` trong thư mục Vault: bước, kết quả, lỗi, phần chưa kiểm.
6. Cập nhật `_MANIFEST.md` của Vault và `assets-manifest.md` của bài nộp.
