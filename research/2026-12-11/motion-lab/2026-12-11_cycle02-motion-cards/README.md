---
title: "Thẻ kỹ thuật motion cho AI editing agent (lượt 2)"
lab: MOTION LAB
date: 2026-12-11
category: motion
software: ["After Effects 2025+ (KHÔNG mở — lệnh owner 2026-12-11)", "Premiere Pro", "DaVinci Resolve", "CapCut", "CSS/Lottie token", "ffmpeg 8.1 (bản Topaz) để đo"]
technique: [easing-library, house-timing, stagger, overshoot-limit, screen-recording-zoom, auto-zoom, zoom-transition, cursor, liquid-glass, apple-linear-pacing]
difficulty: intermediate
application: [saas-promo, short-form-9x16, youtube-16x9, product-launch]
status: submitted
evidence_level: L1
evidence_note: "5 thẻ chính L2; không có L3 — REPLICATE: NOT PERFORMED (owner: no AE)"
---

## 1. Research objective

Chuyển kiến thức lượt 1 (`../2026-12-11_cycle01-keyframe-taste`) thành **thẻ kỹ thuật theo `_shared/CARD_SCHEMA.md`** + luật nguyên tử (`rules.yaml`) + ví dụ (`examples.jsonl`) để AI agent áp dụng không cần người; đồng thời sửa điểm yếu QC lượt 1 (chưa đo frame, chưa đọc template thật).

Kết quả:

| Thẻ (`cards/`) | evidence_level | rule_type | Luật | Ví dụ |
|---|---|---|---|---|
| motion.easing-library-bezier-ae | L2 | universal | 29 (20 luật easing `unit: cubic-bezier` + 9 luật khác) | 5 |
| motion.house-timing-enter-hold-exit | L1 | owner-preference | 25 | 7 |
| motion.stagger-build-on | L2 | universal | 7 | 4 |
| motion.overshoot-pop-limit | L2 | universal | 8 | 5 |
| motion.screen-recording-smooth-zoom | L2 | genre-convention | 10 | 5 |
| motion.auto-zoom-from-click-log | L1 | genre-convention | 10 | 4 |
| motion.zoom-transition-cut-at-velocity-peak | L2 | genre-convention | 7 | 3 |
| motion.linear-style-launch-film | L2 | creator-specific | 8 | 3 |
| motion.apple-style-pacing | L1 | creator-specific | 5 | 2 |
| motion.liquid-glass-panel | L1 | genre-convention | 4 | 2 |
| motion.cursor-click-choreography | L1 | genre-convention | 5 | 2 |
| **Tổng 11 thẻ** | | | **118** (L2 41 · L1 76 · L0 1) | **42** |

Phân loại 118 luật: universal 22 · genre-convention 34 · owner-preference 48 · creator-specific 14.

Kiểm hợp lệ (2026-12-11, lượt hoàn tất): 11/11 thẻ đủ 16 khoá frontmatter + 9 mục thân bài đúng thứ tự; `rules.yaml`: 118 mục, mục nào cũng có id duy nhất, evidence_level, rule_type, source, card trỏ tới thẻ có thật (kiểm bằng script cấu trúc; máy không có trình phân tích YAML → chưa parse bằng thư viện YAML); `examples.jsonl`: 42 dòng JSON hợp lệ, đủ 6 khoá, id không trùng, card có thật. Không phải sửa thẻ nào.

Sửa định dạng lượt 2 (2026-12-11, sau validation-report của `build_corpus.py`): `rules.yaml` chuyển từ mapping (`easing_table`, `rules`) sang LIST phẳng 118 luật; 20 luật easing có `value: [x1, y1, x2, y2]` + `unit: "cubic-bezier"` (trước là khoá `cubic_bezier`); frontmatter README sửa cho YAML hợp lệ (`evidence_level` tách ghi chú sang `evidence_note`); thay từ mơ hồ trong thân thẻ bằng điều kiện/số. Không đổi nội dung kiến thức, giá trị hay mức bằng chứng. Kiểm lại bằng `build_corpus.py` (PyYAML) chế độ đọc, không ghi `_staging`.

## 2. Sources

- `sources.md`: 50 URL khác nhau (truy cập 2026-12-11) + mục A các phép đo/đọc file của lab. Nguồn lượt 1 (339 dòng) vẫn ở `../2026-12-11_cycle01-keyframe-taste/sources.md`.
- Văn bản trang đã đọc: `notes/web_batch1.md`, `notes/web_batch2.md`, `notes/web_batch3_autozoom.md`.
- Mỗi thẻ liệt kê nguồn riêng trong frontmatter (`sources:` có url, accessed, supports).

## 3. Technical explanation (observed vs inferred)

Chi tiết nằm trong mục 9 `observed_vs_inferred` của từng thẻ. Năm phát hiện chính:

1. **Zoom transition đặt đỉnh tốc độ đúng frame cắt** — nửa ra expo-in (100→110 trong 9 fr, 110→300 trong 3 fr), nửa vào tiếp tục cùng hướng zoom-in 50→100 % hiển thị bằng expo-out trong 21 fr; tổng 33 fr @29,97; Brightness +15 đúng frame cắt. *Quan sát*: giá trị key đọc từ .prproj + đo năng lượng preview khớp. **L2** (2 template, chưa khái quát).
2. **Overshoot đo theo % quãng đường, không theo % scale**: mặc định ≤ 8 % quãng → pop 70→100 % chạm 102,4 % (không phải 108 %). Mixkit 209 vượt 30 % quãng = ví dụ phản chứng. **L2**.
3. **Bảng easing cubic-bezier ↔ AE**: influence RA = x1×100, VÀO = (1−x2)×100 (khớp bảng IBM Carbon, **L2**); công thức speed = (y1/x1)×TB là suy ra, chưa readback AE (**L1**).
4. **Smooth zoom màn hình**: 1,5–2×, 12–24 fr @30 S-curve, tới đích trước click 8–15 fr, giữ ≥ 2 s, số zoom < số click. **L2** (nhiều nguồn độc lập).
5. **ffmpeg Topaz đọc được H.264 khi ép `-c:v h264_cuvid`** (h264_qsv / h264_amf lỗi) — sửa giả định lượt 1 "không đo được frame". **L3 cho phép đo công cụ** (2 file), không phải L3 kỹ thuật motion.

Suy đoán (chưa kiểm): nhịp "nhà" VÀO bung – GIỮ trôi – RA tăng tốc là owner-preference L1; thuật toán auto-zoom từ log click là thiết kế của lab dựa trên tài liệu Screen Studio/Cap/Remotion, chưa chạy (L1).

## 4. Evidence

- Đọc/đo template Mixkit: `notes/template-structure-report.md` (8 template: 5 .aep, 2 .prproj, 1 .drp).
  - .aep (578/579/600/608/609): chỉ đọc được tên hiệu ứng và expression nhúng (Ease and Wizz "inExpo", Directional Blur, Motion Tile Mirror Edges, Card Wipe, CC Glass); **không** đọc được giá trị key (chunk nhị phân RIFX). Chuỗi thô: `notes/aep_strings_*.txt`.
  - .prproj 131/209: gzip → XML 114 MB → đọc được toàn bộ keyframe (tick, giá trị, influence, speed).
  - .drp 746: chỉ đọc được FPS = 24; timeline trong FieldsBlob nhị phân.
  - Không có file .mogrt nào trong 8 template.
- Đo preview: `notes/energy_131.txt`, `notes/energy_209.txt` (YAVG hiệu frame = proxy tốc độ); 209: tăng tốc 9–11 fr tới cắt, 4 điểm trũng cách 5-4-3 fr khớp key 7→12→16→19; 131: 11 fr tăng, 17–19 fr lắng, không nảy. Preview 59,94 fps nhưng mỗi frame nội dung lặp 2 lần → nội dung 29,97 fps.
- Contact sheet: `frames/mixkit-131_f36-106_even_6x6.png`, `frames/mixkit-209_f36-106_even_6x6.png`.
- XML giải nén (3 file, 230 MB) đã chuyển sang Vault: `D:\r&d OpenClaw\EDITING LAB\02_MOTION-LAB\2026-12-11_cycle02-motion-cards\02_projects\` (SHA-256 trong `_MANIFEST.md` ở đó).

## 5. Reproduction instructions

Mỗi thẻ có mục 5 `steps` đánh số và mục 4 `parameters` (giá trị + đơn vị + fps). Đọc keyframe .prproj (lặp lại được, không cần Premiere):
1. Mở .prproj như gzip (.NET `GZipStream`) → ghi XML.
2. Regex các khối `<Keyframes>`; mỗi key = `tick, giá trị, 5, kiểu nội suy, tốc độ vào, influence vào, tốc độ ra, influence ra`.
3. Đổi tick → giây: ÷ 254 016 000 000; → frame: ÷ `FrameRate` của sequence (29,97 fps = 8 475 667 200 tick/frame).
Đo preview: lệnh ffmpeg ở `notes/template-structure-report.md` §0.

**REPLICATE: NOT PERFORMED (owner: no AE).**

## 6. Software & plugin requirements

- Mọi thẻ dựng được bằng hiệu ứng native (Transform, Directional Blur, Motion Tile, Fast Box Blur, CC Glass, Card Wipe, Replicate/Mirror trong Premiere). Ease and Wizz chỉ là script sinh expression — expression đã nhúng chạy không cần cài.
- Đo: ffmpeg 8.1 bản Topaz (`C:\Program Files\Topaz Labs LLC\Topaz Video\ffmpeg.exe`), PowerShell. Không cài phần mềm mới.
- Template: Mixkit Video Templates Free License (miễn phí); file nằm trong `09_PRESETS`, không có trong bài nộp, không đưa lên Git.
- **Preset mới lượt này: không có.** 11 preset (8 Mixkit + 3 bộ token Material 3 / Carbon / Fluent 2) đã tải ở lượt 1 và đã có trong `_DANH-SACH-PRESET.md`.

## 7. Practical applications

Xem mục 2 `when_to_use` và mục 3 `when_not_to_use` của từng thẻ. Thứ tự AI nên đọc: easing-library → house-timing → stagger → overshoot → smooth-zoom → auto-zoom → zoom-transition → cursor → liquid-glass → apple/linear pacing.

### Sửa theo QC lượt 1 (`07_DIRECTOR\reports\2026-12-11_QC-round1.md`, phần MOTION)

| Điểm QC | Đã làm ở lượt 2 | Còn thiếu |
|---|---|---|
| Yếu: chưa xem video nào | Xem + đo 2 preview Mixkit (131, 209) bằng contact sheet 6×6 và năng lượng theo frame | Chưa đo video SaaS thật (Linear/Apple/Screen Studio) — các thẻ đó vẫn dựa trên chữ |
| Yếu: chưa đo frame (tưởng không có ffmpeg) | Tìm ra `-c:v h264_cuvid` giải mã được H.264 trên ffmpeg Topaz; đo 2 file | hevc_cuvid / av1 chưa thử |
| Sửa: đo frame preview/video công khai bằng ffmpeg Topaz | Đã làm với preview Mixkit; thêm đọc thẳng keyframe .prproj (chính xác hơn đo pixel) | Chưa tải video YouTube/Vimeo để đo |
| Tốt: phát hiện lệch overshoot 108 % | Thành thẻ `motion.overshoot-pop-limit` (giới hạn theo % quãng, 102,4 %) + ví dụ phản chứng Mixkit 209 | Chưa render AE để xác nhận cảm nhận |
| Chung: chưa ở dạng thẻ cho AI | 11 thẻ đủ schema + 118 luật YAML + 42 ví dụ JSONL | 6/11 thẻ mới L1 |

## 8. Limitations & unresolved questions

- Không có L3 kỹ thuật motion: không mở AE (lệnh owner); số "% quãng theo frame" và công thức speed AE là tính toán.
- Không đọc được giá trị key trong .aep (cần parser RIFX) và timeline .drp (FieldsBlob).
- Đo năng lượng frame là proxy tốc độ, phụ thuộc chi tiết ảnh và blur.
- Kết luận zoom transition dựa trên 2 template cùng nhà Mixkit → chưa khái quát cho mọi transition.
- Mixkit preview khai báo 59,94 fps nhưng nội dung 29,97 — số frame trong thẻ tính theo nội dung.
- `rules.yaml` chỉ kiểm bằng script cấu trúc, chưa parse bằng thư viện YAML.
- Lượt hoàn tất này không tìm kiếm web mới (theo brief).

## 9. Handoffs (qua THE DIRECTOR)

- **PIPELINE ENGINEER**: (a) cập nhật hướng dẫn thu thập — H.264 đọc được bằng `-c:v h264_cuvid` trên ffmpeg Topaz; (b) viết parser RIFX đọc keyframe .aep và đọc FieldsBlob .drp; (c) kiểm `rules.yaml`/`examples.jsonl` bằng parser YAML/JSON-schema thật; (d) thuật toán auto-zoom (`motion.auto-zoom-from-click-log`) sẵn sàng để viết thành script.
- **SOUND LAB**: điểm đồng bộ SFX của zoom transition — woosh dồn 9–12 fr trước cắt, đỉnh (impact/flash) đúng frame cắt; với bản nảy, tick nhỏ tại các đỉnh nảy cách 5-4-3 fr; click UI tại frame nhấn của cursor (thẻ cursor).
- **CUT LAB**: khi nào dùng zoom transition vs cắt cứng (Linear dùng cắt cứng ≈ 12 cut/phút) — quyết định biên tập thuộc CUT.
- **TYPE LAB**: thẻ easing-library dùng chung token easing cho chữ chạy; nên tham chiếu thay vì định nghĩa lại.
