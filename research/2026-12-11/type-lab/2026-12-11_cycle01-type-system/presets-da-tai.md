# Phần E — Preset chữ / caption miễn phí đã tải (2026-12-11)

Quy tắc theo `D:\r&d OpenClaw\EDITING LAB\09_PRESETS\README.md` (đã đọc trước khi tải): 1 folder / preset, tên `<Tên preset> - <Loại> - <Nguồn>`, file gốc giữ nguyên tên, README.md trong folder, 1 dòng trong `_DANH-SACH-PRESET.md`. Chỉ nguồn chính chủ, miễn phí, không cần đăng nhập. **Không file nào được mở trong AE / Premiere** (owner: không dùng AE) → mô tả cấu trúc lấy từ trang nguồn + chuỗi văn bản đọc trong file (.aep/.ffx là định dạng RIFX; .mogrt là zip có definition.json).

## E1. Đã tải (6 preset + 1 link template)

| # | Folder trong 09_PRESETS | File | License | Hợp style @ant.lon | Dùng để |
|---|---|---|---|---|---|
| E1 | `01_After-Effects\Flicker Text - Text Animation - Woodpunchs Graphics` | .zip → .aep (+ 1 ảnh Unsplash) | Free (trang tác giả) | **CAO** | So với TL01 Random Flicker Reveal: cách **Wiggly Selector**. File có `ADBE Text Randomize Order`, `ADBE Text Random Seed`, `ADBE Text Wiggly Selector`, `ADBE Text Range Type2`, `ADBE Glo2`. |
| E2 | `01_After-Effects\Flickering Text - Text Animation - FreeVisuals` | Flicker.ffx | Free for personal & commercial use (trang item) | **CAO** | Cách **Expression Selector + Slider** cho flicker. |
| E3 | `01_After-Effects\Cinematic Fading Text - Title - Mixkit 626` | .zip → .aep | Mixkit Video Templates Free License | TRUNG BÌNH | nhịp fade của title |
| E4 | `01_After-Effects\Business Drop Heading - Text Animation - Mixkit 737` | .zip → Story_Urban.aep | Mixkit Free | TRUNG BÌNH | story dọc tối giản, chữ fade + drop |
| E5 | `02_Premiere-Pro\Drop Text Title - Title - Mixkit 240` | .zip → .mogrt + preview .mp4 | Mixkit Free | TRUNG BÌNH | mẫu MOGRT tối giản để team học Essential Graphics / Properties |
| E6 | `02_Premiere-Pro\Bold Title With A Solid Rhombus - Title - Mixkit 11` | .zip → .mogrt + preview .mp4 | Mixkit Free | THẤP–TB | MOGRT hiện từng cụm từ; cần font **ObjektivMk2-XBold** (không có thì Premiere thay font) |
| E7 | `03_CapCut\Text Behind Subject - Template Link - CapCut Juswa19` | **chỉ README + link** | điều khoản template CapCut | **CAO** (kỹ thuật) | text behind subject; cần đăng nhập CapCut để dùng |

SHA-256 và kích thước từng file: README trong từng folder. Đường dẫn gốc: `D:\r&d OpenClaw\EDITING LAB\09_PRESETS\`.
Phụ: bản tải thử đầu tiên của Mixkit 626 qua browser còn một bản sao ở thư mục tải tạm của browser agent (`C:\Users\V2-M4\AppData\Local\Temp\openclaw\downloads\mixkit-626.zip`) — không xoá (quy tắc không xoá bản gốc); DIRECTOR/PIPELINE dọn nếu cần.

## E2. Không tải (và vì sao)
| Nguồn | Lý do |
|---|---|
| Enchanted Media — 20 Text Animations (Gumroad) | cần nhập email/checkout Gumroad; điều khoản: ghi công + không host lại. Lead cho owner tự tải. |
| Studio Blou MotionType | cần đăng nhập |
| Motion Island 10 free text presets | trang không hiện link qua fetch; chưa mở browser — lead |
| Captions Gen (18 preset caption) | là plugin phải cài → lệnh "không cài phần mềm"; handoff PIPELINE |
| Motion Array Flicker Titles, SpotlightFX, Envato | trả phí / cần tài khoản |
| vfxdownload.com, aedownload.com | **trang lậu** (chia sẻ item Videohive) — loại, không mở |
| CapCut template (mọi template) | không có file tải; chỉ dùng trong app sau đăng nhập → chỉ lưu link (E7) |

## E3. Nhận xét nhanh (SUY ĐOÁN, L0–L1)
- Free preset phổ biến trên web **thiên về title / lower third / transition**, rất ít preset **caption 1 từ tối giản kiểu @ant.lon**. Hai preset flicker (E1, E2) là phần giá trị nhất cho TYPE LAB vì cho thấy **3 cách dựng khác nhau** cho cùng hiệu ứng (Seed keyframe — TL01; Wiggly — E1; Expression — E2).
- Với caption 1 từ + color-pop, nguồn hợp pháp tốt nhất vẫn là **tự dựng** (TL02) hoặc **Premiere Single Word captions** (chính thức) + Track Style; active-word highlight cần MOGRT/AE.
- Khi AE được phép lại: mở E1, E2, bấm **U / UU** (mẹo Adobe W1) để đọc keyframe & giá trị thật → đưa vào TEST-PLAN làm tham chiếu thứ 2 cho TL01.
