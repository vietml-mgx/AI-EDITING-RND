# CapCut 9.7 (Windows) — cấu trúc draft & cách ghi an toàn

## Cấu trúc project (thư mục trong `G:\Duc Viet\setup\CapCut Drafts\<thư mục>`; tên thư mục ≠ tên hiển thị)
- `Timelines\project.json`: danh sách timeline (`timelines[]`: id, name, create/update_time µs, is_marked_delete) +
  `main_timeline_id`.
- `timeline_layout.json`: tab timeline (`dockItems[0].timelineIds/timelineNames`).
- `Timelines\<id>\draft_content.json` (+ `template-2.tmp` và `.bak` là bản sao giống hệt): nội dung timeline (JSON thường,
  không mã hoá). File `draft_content.json` ở gốc project = bản sao của timeline chính.
- Compound clip: segment video có `material_id` → `materials.videos` (đường dẫn ảo `Resources/combination/..`) và
  `extra_material_refs` → `materials.drafts` (type "combination") chứa **draft lồng nhau inline** + `draft_file_path` →
  `subdraft\<folder id>\{draft_content.json, sub_draft_config.json, draft_cover.jpg, video_effect\...}`.
- `draft_biz_config.json` có cài đặt theo timeline (tuỳ chọn, không cần thêm).

## My Preset (thư viện preset — CHỈ ĐỌC)
- `G:\Duc Viet\setup\Preset\JianyingPro Presets\Combination\Presets\<TÊN>\`: `<TÊN>.json` (meta: `id` = preset id, name),
  `<TÊN>.jpeg` (ảnh bìa), `preset_draft\draft_content.json` (+ `template-2.tmp`, `template.tmp`).
- `preset_draft\draft_content.json` = một timeline nhỏ có **đúng 1 segment compound** + các material của nó (videos,
  drafts có draft inline, speeds, canvases, placeholder_infos, sound_channel_mappings, material_colors, vocal_separations…).
  `draft_file_path` trong preset là đường dẫn tuyệt đối cũ (project lúc lưu preset) → khi "kéo" vào project phải tạo thư mục
  `subdraft\<id mới>` + đổi đường dẫn sang dạng `##_draftpath_placeholder_<PH>_##\subdraft\<id>\...`.
- CapCut đặt tên compound kéo từ preset là `<TÊN>##<preset id>`; `sub_draft_config.json` có `source: "preset"`.
- `CombinationPresetVirtualStore.json`: chỉ mục của thư viện (không cần đụng).
- Auto caption: text material `type: "subtitle"` trên track text (có thể có `words` = thời gian từng từ).

## Toạ độ & đơn vị
- `clip.transform.x/y`: 1.0 = nửa canvas; **y dương = lên** (ngược px màn hình). UI CapCut hiển thị = giá trị × 1920
  trong compound 1920² (0.1042 = "200").
- Thời gian µs. Speed compound: `source_timerange.duration = target × speed`.
- Compound 1920×1920 đặt vào 1080×1920 → hệ số fit 0.5625.
- Keyframe Bezier: tay nắm là độ lệch tuyệt đối (µs, giá trị).

## Bẫy đã gặp
- **Track video chính có "nam châm"** (draft_settings `timeline_use_close_gap=true`): khi mở project, khoảng trống trên
  track chính bị đóng → mọi thứ dồn trái. → luôn có 1 segment liền mạch trên track 0 (khung giữ chỗ vô hình).
- File copy từ snapshot mang thuộc tính read-only → chmod trước khi ghi đè.
- PowerShell 5.1 đọc .ps1 không BOM theo ANSI → script có tiếng Việt phải lưu UTF-8 **có BOM**.
- Media mới (video/ảnh chưa có trong project) có thể cần đăng ký trong `draft_meta_info.json` (draft_materials) — skill
  không thêm media mới, chỉ dùng lại media đã có trong project.
- `##_draftpath_placeholder_<PH>_##`: PH thấy trong mọi file của CLAUDE HỌC là `0E685133-…` (có vẻ là hằng số chung của
  CapCut/Jianying, chưa kiểm chứng) — build_typo.js lấy PH từ chính timeline nguồn để chắc chắn khớp.
- capcut-cli 0.33.1 đánh dấu 9.7 là "untested": chỉ dùng lệnh đọc để kiểm (`info`, `lint` không `--fix`, `tracks`).

## Quy trình ghi (install_typo.ps1)
1. CapCut đang chạy → chặn nếu bất kỳ file nào của project có giờ ghi sau lúc CapCut khởi động (tức là đã mở project đó).
2. Hash 2 file chỉ mục phải trùng lúc build (nếu khác → build lại từ trạng thái mới).
3. Backup 2 file chỉ mục + manifest toàn bộ file (đường dẫn, size, giờ ghi) vào `G:\Duc Viet\CLAUDE CODE\backups\<giờ>_<project>`.
4. robocopy thư mục mới với `/XC /XN /XO` (không bao giờ đè), rồi ghi 2 file chỉ mục.
5. So manifest: chỉ 2 file chỉ mục đổi, không mất file nào, số file mới đúng như build. Sai → báo + `rollback.ps1`.

## Lịch sử
- 2026-11-08: Timeline 03 "CLAUDE TEST" (id 42B2F1B5…) cài vào `1104-copy` bằng bản tiền thân của quy trình này — chỉ 2 file
  chỉ mục đổi, 30 file mới, Timeline 01/02 nguyên vẹn (so hash với snapshot).
