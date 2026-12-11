# Preset miễn phí đã tải (phần F) — dùng để học gì

- Lab: MOTION LAB · Ngày tải: 2026-12-11 · Vị trí: `D:\r&d OpenClaw\EDITING LAB\09_PRESETS\` (đã đọc `09_PRESETS\README.md` trước khi tải; mỗi folder có README; đã thêm 11 dòng vào `_DANH-SACH-PRESET.md`).
- Chỉ nguồn miễn phí + có license rõ: **Mixkit Video Templates Free License** (dùng thương mại được, không cần ghi công, không bán lại template như sản phẩm độc lập) và **Apache-2.0 / MIT** cho token.
- REPLICATE: NOT PERFORMED (owner: no AE). **Chưa mở** file .aep/.prproj/.drp nào → chưa biết keyframe, plugin, phiên bản tối thiểu. Mọi "học được gì" là kế hoạch.

## 1. Danh sách

| Folder | Phần mềm | Loại | Học gì (kế hoạch) | Liên quan bài |
|---|---|---|---|---|
| `01_After-Effects\Zoom In And Up - Transition - Mixkit 578` | AE | Transition | zoom-in + đẩy lên có motion blur: đọc Scale/Position key, influence, shutter | 04 (ra tăng tốc), 05 E1 |
| `01_After-Effects\Upwards Swipe Motion Blur - Transition - Mixkit 600` | AE | Transition | swipe dọc + blur, hợp 9:16 | T3 trong bộ test |
| `01_After-Effects\Simple Swipe - Transition - Mixkit 579` | AE | Transition | swipe ngang baseline → A/B với 600 để thấy blur đóng góp gì | 04 mục 1 dòng 12 |
| `01_After-Effects\Liquid Shape - Transition - Mixkit 608` | AE | Transition | shape wipe dạng lỏng (shape layer) | 2D motion |
| `01_After-Effects\Grid Grow - Transition - Mixkit 609` | AE | Transition | lưới có stagger → so với stagger 3 fr của nhịp nhà v0 | 04 dòng 10 |
| `02_Premiere-Pro\Zoom Transition - Transition - Mixkit 131` | Premiere | Transition | zoom chuyển cảnh không cần AE | 05 E1 |
| `02_Premiere-Pro\Zoom Bounce - Transition - Mixkit 209` | Premiere | Transition | zoom có nảy → đo mức overshoot so với ≤ 8 % quãng | 04 mục 4 |
| `04_DaVinci-Resolve\Motion Blur Swipe - Transition - Mixkit 746` | Resolve | Transition | swipe + blur trong Resolve | T3 |
| `06_Khac\Material 3 Motion Tokens - Easing Preset - Google Material Web` | mọi phần mềm | Easing Preset | bảng easing/duration/spring chuẩn → gõ vào Keyframe Velocity | 04 mục 2–3 |
| `06_Khac\Carbon Motion Tokens - Easing Preset - IBM Carbon` | mọi phần mềm | Easing Preset | productive/expressive; có bảng đổi AE | 04 mục 2 |
| `06_Khac\Fluent 2 Motion Tokens - Easing Preset - Microsoft FluentUI` | mọi phần mềm | Easing Preset | decelerateMax, easyEase (= F9) | 04 mục 2 |

## 2. Cách dùng token easing trong After Effects (không cần plugin)

1. Chọn đường cong trong bảng ở `recipes/04_kiem-cheo-nguon-ngoai.md` mục 2 (đã đổi sẵn ra influence + tốc độ).
2. Chọn key đầu → chuột phải → Keyframe Velocity → Outgoing: Influence = x1 × 100; Speed = (y1/x1) × (quãng ÷ thời gian). Ví dụ M3 emphasized decelerate, cú 300 px trong 10 fr (= 900 px/s TB): Influence 5 %, Speed 14 × 900 = 12 600 px/s.
3. Key cuối → Incoming: Influence = (1 − x2) × 100; Speed = ((1 − y2)/(1 − x2)) × TB (thường 0).
4. Kết quả đúng: Graph Editor (Speed Graph) cho đỉnh tốc độ ở **frame đầu** rồi đuôi dài về 0. Nếu đỉnh nằm giữa → quên nhập Speed ở bước 2.
5. Premiere / Resolve không nhập số influence được như AE; kéo tay cầm Bezier theo hình dạng đó (lab chưa kiểm tay cầm tương đương, L0).

## 3. Chú ý

- Hai template Premiere chứa stock footage Mixkit (~270 MB/bộ kể cả bản giải nén). Có thể xoá thư mục `extracted\assets` nếu thiếu chỗ (zip gốc vẫn còn) — việc xoá do THE DIRECTOR quyết.
- Template 578 và 579 kèm file SFX woosh (.wav) — thuộc cùng license Mixkit; đã báo SOUND LAB trong handoff.
- Leads chưa tải (lý do ở `../sources.md` mục 5): ToolsForMotion Liquid Glass (miễn phí, phải cài plugin), Ease and Wizz/EaseCopy (aescripts, cần đăng nhập), các repo GitHub không license.
