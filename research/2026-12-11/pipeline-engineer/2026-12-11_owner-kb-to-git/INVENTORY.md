# INVENTORY — Kho kiến thức owner (D:\claude + D:\EDITOR-THOIDAIMOI)

- Ngày kiểm kê: 2026-12-11 (Asia/Saigon) · Người làm: PIPELINE ENGINEER · Bước pipeline: 1 DISCOVER + 2 COLLECT (chỉ đọc).
- Nguồn: `D:\claude` (bản xuất 2026-11-16) và `D:\EDITOR-THOIDAIMOI` (kho chính 2026-12-08). Cả hai **chỉ đọc**: không sửa/di chuyển/xoá gì.
- **`D:\claude\_RIENG-TU` KHÔNG được liệt kê, mở hay đếm** (riêng tư). Mọi con số dưới đây đã loại thư mục này.
- Junction (đường tắt) không được đi theo, để không đếm trùng: `EDITOR-THOIDAIMOI\02_KIEN-THUC\kho-ref` (→ kho-ref trong 01_PLUGIN) và 2 junction Python trong `04_CAI-DAT\tools`.
- Công cụ (tự viết, PowerShell 5.1, chỉ đọc): `tools/inventory.ps1` → `tools/data/files.csv` (1 dòng/file); `tools/summarize.ps1` → `tree.csv`, `cats.csv`, `cats_top.csv`; `tools/classify.ps1` → `classified.csv`; `tools/scan.ps1` → `secret_findings.csv`. Phân loại theo phần mở rộng file (xem bảng nhóm cuối file).
- Mức bằng chứng: số đếm/dung lượng là **L3 (đo trực tiếp trên đĩa)**; phân loại A/B/C là đề xuất theo luật, cần owner duyệt.

## 1. Tổng quan

| Thư mục | Số file | Dung lượng (MB) |
|---|---:|---:|
| D:\claude (trừ _RIENG-TU) | 7,376 | 1,246.6 |
| D:\EDITOR-THOIDAIMOI | 256,452 | 45,392.89 |
| **Tổng** | **263,828** | **46,639.49** |

Nhận xét nhanh: hơn 97% dung lượng là runtime cài đặt (`EDITOR-THOIDAIMOI\04_CAI-DAT`: Python, Blender, venv, cache, model AI ~45 GB). Phần kiến thức dạng chữ chỉ cỡ vài chục MB.

## 2. Theo loại file

Nhóm loại: markdown (.md) · text-data (.txt/.json/.csv/.srt/.docx/.pdf…) · code (.py/.js/.ts/.tsx/.jsx/.ps1/.mjs…) · compiled-code (.pyc/.jsxbin/.map…) · image · video · audio · font · preset-lut (.ffx/.cube/.mogrt/.aex…) · nle-project (.aep/.prproj/.blend…) · archive (.zip/.7z/.skill/.whl…) · executable-lib (.exe/.msi/.dll/.pyd…) · ai-model (.pt/.safetensors/.onnx/.bin…) · other (không đuôi hoặc đuôi lạ: .br, .tcl, .pxd… gần như toàn bộ nằm trong runtime Python/Blender).

| Thư mục | Loại | Số file | MB |
|---|---|---:|---:|
| claude | archive | 13 | 24.88 |
| claude | audio | 2,391 | 790.28 |
| claude | code | 694 | 9.83 |
| claude | font | 104 | 33.81 |
| claude | image | 513 | 147.54 |
| claude | markdown | 658 | 7.86 |
| claude | nle-project | 5 | 1.53 |
| claude | other | 15 | 0.04 |
| claude | text-data | 2,964 | 85.58 |
| claude | video | 19 | 145.25 |
| EDITOR-THOIDAIMOI | ai-model | 331 | 15,481.4 |
| EDITOR-THOIDAIMOI | archive | 417 | 184.87 |
| EDITOR-THOIDAIMOI | audio | 352 | 193.12 |
| EDITOR-THOIDAIMOI | code | 169,258 | 1,903.85 |
| EDITOR-THOIDAIMOI | compiled-code | 32,875 | 2,428.42 |
| EDITOR-THOIDAIMOI | executable-lib | 2,157 | 11,857.31 |
| EDITOR-THOIDAIMOI | font | 894 | 83.61 |
| EDITOR-THOIDAIMOI | image | 10,470 | 3,950.43 |
| EDITOR-THOIDAIMOI | markdown | 7,231 | 54.86 |
| EDITOR-THOIDAIMOI | nle-project | 27 | 15.21 |
| EDITOR-THOIDAIMOI | other | 19,522 | 7,542.39 |
| EDITOR-THOIDAIMOI | preset-lut | 282 | 49.92 |
| EDITOR-THOIDAIMOI | text-data | 12,330 | 301.8 |
| EDITOR-THOIDAIMOI | video | 306 | 1,345.7 |

### 2b. Loại file theo thư mục cấp 1

| Thư mục | Cấp 1 | Loại | Số file | MB |
|---|---|---|---:|---:|
| claude | (root files) | code | 1 | 0.01 |
| claude | (root files) | markdown | 5 | 0.07 |
| claude | (root files) | text-data | 1 | 1.25 |
| claude | _cong-cu | code | 4 | 0.02 |
| claude | _log | text-data | 9 | 1.03 |
| claude | _LUU-TRU | markdown | 4 | 0.03 |
| claude | 01_luat | code | 1 | 0 |
| claude | 01_luat | markdown | 9 | 0.06 |
| claude | 01_luat | text-data | 9 | 0.02 |
| claude | 02_skill | archive | 2 | 0.07 |
| claude | 02_skill | code | 88 | 0.43 |
| claude | 02_skill | font | 4 | 0.57 |
| claude | 02_skill | image | 29 | 0.04 |
| claude | 02_skill | markdown | 287 | 1.69 |
| claude | 02_skill | other | 5 | 0.02 |
| claude | 02_skill | text-data | 71 | 1.53 |
| claude | 03_memory | markdown | 50 | 0.24 |
| claude | 04_kien-thuc | archive | 6 | 0.29 |
| claude | 04_kien-thuc | code | 33 | 0.25 |
| claude | 04_kien-thuc | font | 1 | 0.16 |
| claude | 04_kien-thuc | image | 15 | 6.69 |
| claude | 04_kien-thuc | markdown | 74 | 1.51 |
| claude | 04_kien-thuc | other | 9 | 0.02 |
| claude | 04_kien-thuc | text-data | 26 | 25.02 |
| claude | 05_kho-ref | code | 1 | 0.01 |
| claude | 05_kho-ref | image | 426 | 124.65 |
| claude | 05_kho-ref | markdown | 166 | 1.58 |
| claude | 05_kho-ref | text-data | 115 | 0.14 |
| claude | 06_xuong | audio | 1 | 8.44 |
| claude | 06_xuong | code | 566 | 9.12 |
| claude | 06_xuong | font | 17 | 8.34 |
| claude | 06_xuong | image | 9 | 8.31 |
| claude | 06_xuong | markdown | 52 | 0.28 |
| claude | 06_xuong | nle-project | 5 | 1.53 |
| claude | 06_xuong | other | 1 | 0 |
| claude | 06_xuong | text-data | 2,696 | 52.81 |
| claude | 07_asset | archive | 5 | 24.52 |
| claude | 07_asset | audio | 2,390 | 781.84 |
| claude | 07_asset | font | 82 | 24.74 |
| claude | 07_asset | image | 34 | 7.86 |
| claude | 07_asset | markdown | 1 | 0 |
| claude | 07_asset | text-data | 37 | 3.78 |
| claude | 07_asset | video | 19 | 145.25 |
| claude | 08_hoi-thoai | markdown | 10 | 2.39 |
| EDITOR-THOIDAIMOI | (root files) | markdown | 1 | 0 |
| EDITOR-THOIDAIMOI | _log | text-data | 3 | 0 |
| EDITOR-THOIDAIMOI | 00_HUONG-DAN | markdown | 1 | 0.01 |
| EDITOR-THOIDAIMOI | 00_HUONG-DAN | text-data | 1 | 0.01 |
| EDITOR-THOIDAIMOI | 01_PLUGIN | code | 6 | 0.03 |
| EDITOR-THOIDAIMOI | 01_PLUGIN | image | 587 | 166.88 |
| EDITOR-THOIDAIMOI | 01_PLUGIN | markdown | 186 | 1.83 |
| EDITOR-THOIDAIMOI | 01_PLUGIN | text-data | 118 | 0.16 |
| EDITOR-THOIDAIMOI | 02_KIEN-THUC | image | 12 | 6.14 |
| EDITOR-THOIDAIMOI | 02_KIEN-THUC | markdown | 10 | 0.14 |
| EDITOR-THOIDAIMOI | 02_KIEN-THUC | other | 1 | 0 |
| EDITOR-THOIDAIMOI | 02_KIEN-THUC | text-data | 2 | 0.04 |
| EDITOR-THOIDAIMOI | 03_SETTING | markdown | 50 | 0.36 |
| EDITOR-THOIDAIMOI | 03_SETTING | text-data | 4 | 0.01 |
| EDITOR-THOIDAIMOI | 04_CAI-DAT | ai-model | 331 | 15,481.4 |
| EDITOR-THOIDAIMOI | 04_CAI-DAT | archive | 416 | 26.92 |
| EDITOR-THOIDAIMOI | 04_CAI-DAT | audio | 352 | 193.12 |
| EDITOR-THOIDAIMOI | 04_CAI-DAT | code | 169,249 | 1,903.81 |
| EDITOR-THOIDAIMOI | 04_CAI-DAT | compiled-code | 32,875 | 2,428.42 |
| EDITOR-THOIDAIMOI | 04_CAI-DAT | executable-lib | 2,157 | 11,857.31 |
| EDITOR-THOIDAIMOI | 04_CAI-DAT | font | 894 | 83.61 |
| EDITOR-THOIDAIMOI | 04_CAI-DAT | image | 9,871 | 3,777.42 |
| EDITOR-THOIDAIMOI | 04_CAI-DAT | markdown | 6,983 | 52.51 |
| EDITOR-THOIDAIMOI | 04_CAI-DAT | nle-project | 27 | 15.21 |
| EDITOR-THOIDAIMOI | 04_CAI-DAT | other | 19,521 | 7,542.39 |
| EDITOR-THOIDAIMOI | 04_CAI-DAT | preset-lut | 282 | 49.92 |
| EDITOR-THOIDAIMOI | 04_CAI-DAT | text-data | 12,202 | 301.58 |
| EDITOR-THOIDAIMOI | 04_CAI-DAT | video | 306 | 1,345.7 |
| EDITOR-THOIDAIMOI | 05_DONG-GOI | code | 3 | 0.01 |
| EDITOR-THOIDAIMOI | 06_PHAT-HANH | archive | 1 | 157.95 |

## 3. Cây thư mục cấp 1–3 (số file và MB tính đệ quy bên dưới)

Ghi chú: kho REF của `D:\claude\05_kho-ref` có 119 thư mục ref (`001_…` → `119_…`), mỗi thư mục = 1 file DNA `.md` + tờ frame (ảnh) + đôi khi transcript. Bản mới hơn (122 ref) nằm ở `EDITOR-THOIDAIMOI\01_PLUGIN\plugins\editor-thoidaimoi\kho-ref` (cấp 4, không hiện trong cây).

| Đường dẫn | Cấp | Số file | MB |
|---|---:|---:|---:|
| claude\_cong-cu | 1 | 4 | 0.02 |
| claude\_log | 1 | 9 | 1.03 |
| claude\_LUU-TRU | 1 | 4 | 0.03 |
| claude\_LUU-TRU\skill-da-xoa | 2 | 3 | 0.03 |
| claude\_LUU-TRU\skill-da-xoa\viet-edit-cinematic | 3 | 1 | 0.01 |
| claude\_LUU-TRU\skill-da-xoa\viet-edit-fb-ads | 3 | 1 | 0.01 |
| claude\_LUU-TRU\skill-da-xoa\viet-edit-talking-head | 3 | 1 | 0.02 |
| claude\01_luat | 1 | 19 | 0.08 |
| claude\01_luat\CLAUDE-CODE | 2 | 4 | 0.02 |
| claude\01_luat\CLAUDE-CODE\.claude | 3 | 1 | 0.01 |
| claude\01_luat\CLAUDE-CODE\work | 3 | 2 | 0.01 |
| claude\01_luat\setup-claude | 2 | 2 | 0 |
| claude\01_luat\user-claude | 2 | 1 | 0 |
| claude\01_luat\viet-motion | 2 | 5 | 0.03 |
| claude\01_luat\viet-motion-ngoai | 2 | 3 | 0 |
| claude\01_luat\viet-motion-ngoai\.claude | 3 | 1 | 0 |
| claude\01_luat\xuong-thu | 2 | 4 | 0.02 |
| claude\02_skill | 1 | 486 | 4.35 |
| claude\02_skill\claude-ai | 2 | 130 | 1.63 |
| claude\02_skill\claude-ai\_goc-file-skill | 3 | 2 | 0.07 |
| claude\02_skill\claude-ai\_synced-manifest | 3 | 1 | 0.02 |
| claude\02_skill\claude-ai\anamorphic-look | 3 | 1 | 0.01 |
| claude\02_skill\claude-ai\character-sheet-prompt | 3 | 2 | 0.02 |
| claude\02_skill\claude-ai\cinematic-ai-video-prompting | 3 | 1 | 0.02 |
| claude\02_skill\claude-ai\color-grade-byviet | 3 | 8 | 0.15 |
| claude\02_skill\claude-ai\director-byviet | 3 | 1 | 0.02 |
| claude\02_skill\claude-ai\higgsfield-acting-skill | 3 | 1 | 0.01 |
| claude\02_skill\claude-ai\higgsfield-fight-scene | 3 | 56 | 0.38 |
| claude\02_skill\claude-ai\higgsfield-prompt-engine | 3 | 1 | 0.01 |
| claude\02_skill\claude-ai\higgsfield-timed-prompts | 3 | 1 | 0.02 |
| claude\02_skill\claude-ai\kinetic-captions | 3 | 34 | 0.66 |
| claude\02_skill\claude-ai\multi-angle-byviet | 3 | 10 | 0.17 |
| claude\02_skill\claude-ai\shotlist-builder | 3 | 9 | 0.05 |
| claude\02_skill\claude-ai\suno-prompting-byviet | 3 | 2 | 0.02 |
| claude\02_skill\claude-code | 2 | 65 | 0.47 |
| claude\02_skill\claude-code\testi-byviet | 3 | 15 | 0.09 |
| claude\02_skill\claude-code\viet-moi-lung | 3 | 9 | 0.15 |
| claude\02_skill\claude-code\viet-roughcut-capcut | 3 | 6 | 0.04 |
| claude\02_skill\claude-code\viet-typo-capcut | 3 | 35 | 0.2 |
| claude\02_skill\remotion | 2 | 291 | 2.25 |
| claude\02_skill\remotion\remotion-best-practices | 3 | 147 | 1.13 |
| claude\02_skill\remotion\remotion-captions | 3 | 6 | 0.02 |
| claude\02_skill\remotion\remotion-create | 3 | 5 | 0 |
| claude\02_skill\remotion\remotion-docs | 3 | 3 | 0 |
| claude\02_skill\remotion\remotion-interactivity | 3 | 5 | 0.02 |
| claude\02_skill\remotion\remotion-license | 3 | 3 | 0 |
| claude\02_skill\remotion\remotion-maps | 3 | 32 | 0.47 |
| claude\02_skill\remotion\remotion-markup | 3 | 68 | 0.58 |
| claude\02_skill\remotion\remotion-multimedia | 3 | 6 | 0.01 |
| claude\02_skill\remotion\remotion-render | 3 | 4 | 0 |
| claude\02_skill\remotion\remotion-saas | 3 | 6 | 0.01 |
| claude\02_skill\remotion\remotion-studio | 3 | 3 | 0 |
| claude\02_skill\remotion\remotion-upgrade | 3 | 3 | 0 |
| claude\03_memory | 1 | 50 | 0.24 |
| claude\03_memory\CLAUDE-CODE | 2 | 16 | 0.03 |
| claude\03_memory\CLAUDE-CODE-viet-motion | 2 | 32 | 0.21 |
| claude\03_memory\CLAUDE-CONTENT | 2 | 2 | 0 |
| claude\04_kien-thuc | 1 | 164 | 33.93 |
| claude\04_kien-thuc\content | 2 | 10 | 0.18 |
| claude\04_kien-thuc\content\_data | 3 | 4 | 0.06 |
| claude\04_kien-thuc\drive-claude-knowledge | 2 | 2 | 0.09 |
| claude\04_kien-thuc\notes-capcut | 2 | 23 | 6.31 |
| claude\04_kien-thuc\notes-capcut\hybrid | 3 | 16 | 6.19 |
| claude\04_kien-thuc\notes-cong-cu | 2 | 13 | 0.49 |
| claude\04_kien-thuc\tai-lieu-goc-viet | 2 | 116 | 26.86 |
| claude\04_kien-thuc\tai-lieu-goc-viet\AI EDITING BY VIET | 3 | 42 | 0.24 |
| claude\04_kien-thuc\tai-lieu-goc-viet\byviet | 3 | 2 | 0.07 |
| claude\04_kien-thuc\tai-lieu-goc-viet\FILE MD MOTION GRAPHIC | 3 | 1 | 0.04 |
| claude\04_kien-thuc\tai-lieu-goc-viet\Tài liệu hướng dẫn | 3 | 9 | 25.04 |
| claude\04_kien-thuc\tai-lieu-goc-viet\talking-head-reels | 3 | 28 | 0.91 |
| claude\04_kien-thuc\tai-lieu-goc-viet\voiceover-glass-reel | 3 | 19 | 0.11 |
| claude\05_kho-ref | 1 | 708 | 126.37 |
| claude\05_kho-ref\_ae-hoc-youtube | 2 | 51 | 6.07 |
| claude\05_kho-ref\_ae-hoc-youtube\A_tracking | 3 | 10 | 1.27 |
| claude\05_kho-ref\_ae-hoc-youtube\B_camera3D | 3 | 14 | 1.73 |
| claude\05_kho-ref\_ae-hoc-youtube\C_talkinghead | 3 | 11 | 1.31 |
| claude\05_kho-ref\_ae-hoc-youtube\D_transition | 3 | 12 | 1.62 |
| claude\05_kho-ref\_cong-cu | 2 | 1 | 0.01 |
| claude\05_kho-ref\_luot | 2 | 40 | 22.46 |
| claude\05_kho-ref\_saas-ae | 2 | 11 | 0.91 |
| claude\05_kho-ref\_saas-ae-vong2 | 2 | 18 | 0.41 |
| claude\05_kho-ref\_so-goc-may | 2 | 5 | 0.51 |
| claude\05_kho-ref\001_motion-inspiration-2025 | 2 | 1 | 0 |
| claude\05_kho-ref\002_money-decisions-vang-den | 2 | 3 | 0.16 |
| claude\05_kho-ref\003_earnedits-khoa-hoc-motion | 2 | 3 | 0.2 |
| claude\05_kho-ref\004_million-shine-giay-sang | 2 | 3 | 0.22 |
| claude\05_kho-ref\005_life-bieu-tuong-anh-sang | 2 | 3 | 0.12 |
| claude\05_kho-ref\006_collage-giay-vo-do-den | 2 | 3 | 0.25 |
| claude\05_kho-ref\007_earnedits-let-them-copy | 2 | 3 | 0.18 |
| claude\05_kho-ref\008_apple-style-ui-app | 2 | 3 | 0.13 |
| claude\05_kho-ref\009_insiderforce-explainer-trang | 2 | 3 | 0.16 |
| claude\05_kho-ref\010_johnbucog-footage-chu-3d | 2 | 5 | 0.54 |
| claude\05_kho-ref\011_samjohn-khung-chia-o | 2 | 5 | 0.6 |
| claude\05_kho-ref\012_destroying-moon-ai-tai-lieu | 2 | 3 | 0.23 |
| claude\05_kho-ref\013_gucci-brand-story | 2 | 3 | 0.3 |
| claude\05_kho-ref\014_microsoft-quantum-news | 2 | 2 | 0.18 |
| claude\05_kho-ref\015_shapes-qua-cau-kinh-logo | 2 | 2 | 0.08 |
| claude\05_kho-ref\016_al-ries-positioning-toi-gian | 2 | 3 | 0.13 |
| claude\05_kho-ref\017_johnbucog-kling-ai-film | 2 | 3 | 0.21 |
| claude\05_kho-ref\018_samjohn-tutorial-mg-claude | 2 | 3 | 0.21 |
| claude\05_kho-ref\019_just-create-kinetic-quote | 2 | 6 | 0.43 |
| claude\05_kho-ref\020_green-motion-bg-mem | 2 | 3 | 0.18 |
| claude\05_kho-ref\021_flowz-match-cut | 2 | 5 | 0.46 |
| claude\05_kho-ref\022_shapes-hr-saas-khoi-mau | 2 | 5 | 1.11 |
| claude\05_kho-ref\023_island-ruy-bang-lien-mach | 2 | 4 | 2.16 |
| claude\05_kho-ref\024_maily-bay-qua-trang-web | 2 | 4 | 1.7 |
| claude\05_kho-ref\025_google-workspace-lien-mach-2d | 2 | 4 | 0.86 |
| claude\05_kho-ref\026_x-grok-ui-morph-den | 2 | 3 | 0.6 |
| claude\05_kho-ref\027_secureframe-toi-teal-kinh | 2 | 4 | 2.66 |
| claude\05_kho-ref\028_vi-fintech-vat-ban-giao-3d | 2 | 3 | 0.99 |
| claude\05_kho-ref\029_bleap-den-xanh-dien-serif | 2 | 3 | 0.89 |
| claude\05_kho-ref\030_heygrow-cat-nhip-doi-nen | 2 | 4 | 1.56 |
| claude\05_kho-ref\031_shopify-ad-doc | 2 | 4 | 1.28 |
| claude\05_kho-ref\032_apple-music-moolah-giu-vat-doi-nen | 2 | 4 | 1.5 |
| claude\05_kho-ref\033_menta-feed-pill-zoom-chu | 2 | 4 | 1.06 |
| claude\05_kho-ref\034_instagram-kem-den-do | 2 | 4 | 1.33 |
| claude\05_kho-ref\035_lyric-giay-xe-chu-khong-lo | 2 | 2 | 0.77 |
| claude\05_kho-ref\036_hud-tracking-den-trang | 2 | 2 | 1.01 |
| claude\05_kho-ref\037_tuong-tv-crt | 2 | 2 | 0.96 |
| claude\05_kho-ref\038_don-sac-scanline-glitch | 2 | 2 | 0.96 |
| claude\05_kho-ref\039_xanh-than-chu-glow-dof-chen-talking | 2 | 2 | 1.02 |
| claude\05_kho-ref\040_3d-kinh-pastel-anh-cua-so | 2 | 3 | 1.48 |
| claude\05_kho-ref\041_toi-than-vat-tu-phat-sang-cam | 2 | 3 | 1 |
| claude\05_kho-ref\042_chu-suong-mu-blur-tung-ky-tu | 2 | 3 | 1.5 |
| claude\05_kho-ref\043_vat-no-tung-phong-pastel-dof | 2 | 3 | 1.54 |
| claude\05_kho-ref\044_teal-vong-sang-mo-hoa-dan-duong | 2 | 3 | 1.34 |
| claude\05_kho-ref\045_logo-macro-chu-phat-sang-navy-dao | 2 | 3 | 1.55 |
| claude\05_kho-ref\046_poster-parallax-cutout-dof-but-vang | 2 | 3 | 1.76 |
| claude\05_kho-ref\047_san-pham-macro-dof-tach-lop | 2 | 4 | 2.6 |
| claude\05_kho-ref\048_chu-tan-tu-quy-dao-tren-footage | 2 | 3 | 1.33 |
| claude\05_kho-ref\049_teal-kinh-chip-macro-anh-sang-trong | 2 | 4 | 2.54 |
| claude\05_kho-ref\050_kinh-xanh-studio-chu-neo-qua-cat | 2 | 3 | 1.17 |
| claude\05_kho-ref\051_navy-giai-thich-ai-the-kinh-3d | 2 | 3 | 0.65 |
| claude\05_kho-ref\052_tablet-kinh-dashboard-dot-mau-dof | 2 | 3 | 1.99 |
| claude\05_kho-ref\053_den-aqua-tro-ly-ai-luoi-o-mo | 2 | 3 | 1.58 |
| claude\05_kho-ref\054_xanh-la-saas-ai-sao-quet-vong-pill | 2 | 3 | 1.53 |
| claude\05_kho-ref\055_qua-cau-nhiet-morph-tho-vong-sang | 2 | 3 | 0.93 |
| claude\05_kho-ref\056_danh-sach-tu-cuon-pill-kinh-tren-anh | 2 | 3 | 1.07 |
| claude\05_kho-ref\057_the-kinh-mo-tren-hoa-van-song | 2 | 2 | 1.36 |
| claude\05_kho-ref\058_chia-doi-ui-tren-nguoi-duoi-chu-1-tu | 2 | 2 | 0.75 |
| claude\05_kho-ref\059_the-bo-mem-tren-den-chu-xep-tang-cinematic | 2 | 2 | 0.86 |
| claude\05_kho-ref\060_icon-3d-noi-canh-nguoi-noi-cong-cu-ai | 2 | 2 | 1.16 |
| claude\05_kho-ref\061_trang-editorial-the-xep-doc-phong-van | 2 | 2 | 0.83 |
| claude\05_kho-ref\062_trang-ios-footage-thu-the-chu-1-tu | 2 | 2 | 0.8 |
| claude\05_kho-ref\063_phong-van-toi-chu-hoi-rai-quanh-nguoi | 2 | 2 | 1.17 |
| claude\05_kho-ref\064_phu-de-3-tang-mint-xanh-dam-thuong-hieu | 2 | 2 | 1.19 |
| claude\05_kho-ref\065_agency-ai-chu-trai-the-xanh-dien-clip-ai | 2 | 2 | 1.21 |
| claude\05_kho-ref\066_video-essay-ui-tren-nen-xanh-reu-so-khong-lo | 2 | 2 | 0.79 |
| claude\05_kho-ref\067_vong-sang-sau-dau-punch-in-chu-ho-phach | 2 | 2 | 1 |
| claude\05_kho-ref\068_earnedits-they-cant-copy-you | 2 | 21 | 2.01 |
| claude\05_kho-ref\069_ig-camera-chu-cong-3d-ai-footage | 2 | 11 | 1.37 |
| claude\05_kho-ref\070_barsolmedia-chu-cong-quanh-nguoi-cutout-do-trang | 2 | 4 | 0.61 |
| claude\05_kho-ref\071_barsolmedia-vong-chu-quay-quanh-nguoi-ban-do-cham | 2 | 4 | 0.64 |
| claude\05_kho-ref\072_imzache-creativity-is-dead-khung-trong-khung-chu-3d | 2 | 4 | 0.43 |
| claude\05_kho-ref\073_imzache-what-is-your-story-ke-chuyen-ai-chu-quy-dao | 2 | 4 | 0.49 |
| claude\05_kho-ref\074_rabinnfx-120000-clip-lich-su-serif-do-nen-trang | 2 | 4 | 0.36 |
| claude\05_kho-ref\075_anja-delusional-capacity-chu-do-viet-tay-sau-nguoi | 2 | 4 | 0.52 |
| claude\05_kho-ref\076_sajibpaul-chu-vang-khong-lo-trong-canh-not-cheapest | 2 | 4 | 0.58 |
| claude\05_kho-ref\077_kkasnoreal-spec-ad-iphone-ai-chu-cong-do-trang | 2 | 5 | 1.23 |
| claude\05_kho-ref\078_kkasnoreal-talking-head-ai-dao-dien-khong-prompt | 2 | 4 | 0.83 |
| claude\05_kho-ref\079_rostishka-spec-ad-ai-logitech-cuon-chuot-the-gioi-cuon | 2 | 4 | 0.69 |
| claude\05_kho-ref\080_tetiana-quy-trinh-quang-cao-ai-bacha-chia-doi-den-trang | 2 | 4 | 0.96 |
| claude\05_kho-ref\081_yusrattention-vogue-arabia-ai-masthead-neo-qua-cat | 2 | 4 | 1.03 |
| claude\05_kho-ref\082_kkasnoreal-shape-tuyen-ngon-dao-dien-ai-chu-khong-lo | 2 | 5 | 0.83 |
| claude\05_kho-ref\083_kkasnoreal-ti-ho-mentito-omni-cung-canh-doi-the-gioi | 2 | 4 | 0.75 |
| claude\05_kho-ref\084_taion-decode-vi-sao-video-ai-trong-gia-panel-serif | 2 | 4 | 0.9 |
| claude\05_kho-ref\085_qmike-proper-londoner-bts-phim-cat-theo-nhip | 2 | 6 | 1.29 |
| claude\05_kho-ref\086_photovirus-ekaiva-bts-whip-dong-ho-chuong | 2 | 5 | 0.89 |
| claude\05_kho-ref\087_taion-decode-02-wan-vs-seedance-chi-phi-the-gia | 2 | 4 | 0.56 |
| claude\05_kho-ref\088_apple-creator-studio-chu-dien-nghia | 2 | 4 | 0.17 |
| claude\05_kho-ref\089_tuong-man-hinh-tv-moi-man-1-noi-dung | 2 | 2 | 0.18 |
| claude\05_kho-ref\090_apple-clean-futuristic-widget-vong-tien-do | 2 | 2 | 0.06 |
| claude\05_kho-ref\091_apple-typo-motion-tu-tach-icon-giua-sang-toi | 2 | 2 | 0.03 |
| claude\05_kho-ref\092_apple-ui-wallet-morph-icon-faceid-the-ban-do | 2 | 2 | 0.07 |
| claude\05_kho-ref\093_apple-ae-pill-dynamic-island-graph-keyframe | 2 | 3 | 0.16 |
| claude\05_kho-ref\094_apple-ui-chat-bubble-sang-widget-toi | 2 | 2 | 0.04 |
| claude\05_kho-ref\095_apple-liquid-glass-vien-thuoc-doi-chu | 2 | 2 | 0.08 |
| claude\05_kho-ref\096_apple-fitness-plus-the-chu-xen-footage | 2 | 2 | 0.08 |
| claude\05_kho-ref\097_iphone-chu-thich-ky-thuat-thuoc-nam | 2 | 2 | 0.05 |
| claude\05_kho-ref\098_frameset-rung-thong-san-anh | 2 | 6 | 0.76 |
| claude\05_kho-ref\099_frameset-talking-head-teal-toi | 2 | 4 | 0.16 |
| claude\05_kho-ref\100_frameset-tay-ban-phim-dem | 2 | 3 | 0.19 |
| claude\05_kho-ref\101_frameset-nguoc-sang-vien-toc | 2 | 3 | 0.14 |
| claude\05_kho-ref\102_frameset-san-pham-macro-vien-sang | 2 | 3 | 0.13 |
| claude\05_kho-ref\103_frameset-nguoi-nho-canh-bao-la | 2 | 3 | 0.16 |
| claude\05_kho-ref\104_gakuyen-rotating-match-cut-xoay-quanh-nguoi | 2 | 4 | 0.74 |
| claude\05_kho-ref\105_berrox-graphic-match-mat-trang-khoa-vi-tri | 2 | 2 | 0.13 |
| claude\05_kho-ref\106_kkasnoreal-osmo-pocket-that-noi-dai-bang-ai | 2 | 3 | 0.42 |
| claude\05_kho-ref\107_STYLE-CA-NHAN-VIET_VML-10-11 | 2 | 11 | 2.03 |
| claude\05_kho-ref\108_shivansh-manh-vo-ghep-keo-lui | 2 | 3 | 0.23 |
| claude\05_kho-ref\109_laputa-ai-spec-ad-kinh-pov-tron | 2 | 2 | 0.11 |
| claude\05_kho-ref\110_tal-dudkin-one-take-doi-the-gioi-tay-che-ong | 2 | 3 | 0.14 |
| claude\05_kho-ref\111_ocean-bottle-vat-quet-qua-ong-kinh | 2 | 3 | 0.16 |
| claude\05_kho-ref\112_tseily-brand-edit-tu-dong-vai-chu-serif-retro | 2 | 5 | 0.54 |
| claude\05_kho-ref\113_yuyenwng-chuoi-match-cut-hinh-tron-mat | 2 | 2 | 0.1 |
| claude\05_kho-ref\114_kaia-coach-phim-nhat-ky-chu-vang-condensed | 2 | 2 | 0.13 |
| claude\05_kho-ref\115_kaye-cua-mo-sang-the-gioi-ai | 2 | 2 | 0.14 |
| claude\05_kho-ref\116_kaye-fable52-talking-head-mg-editorial | 2 | 2 | 0.12 |
| claude\05_kho-ref\117_samjohn-doi-thoai-sang-montage-chu-roi-thua | 2 | 3 | 0.17 |
| claude\05_kho-ref\118_antlon-he-chu-talking-head-kien-thuc-editor | 2 | 6 | 0.54 |
| claude\05_kho-ref\119_bhavya-curve-text-3d-track-ae | 2 | 9 | 1.35 |
| claude\05_kho-ref\REF@ANTLON | 2 | 143 | 5.01 |
| claude\05_kho-ref\REF@ANTLON\sheets | 3 | 25 | 4.81 |
| claude\05_kho-ref\REF@ANTLON\transcript | 3 | 113 | 0.17 |
| claude\06_xuong | 1 | 3,347 | 88.83 |
| claude\06_xuong\capcut-tools | 2 | 2,377 | 49.48 |
| claude\06_xuong\capcut-tools\tools | 3 | 4 | 0.01 |
| claude\06_xuong\capcut-tools\work | 3 | 2,373 | 49.46 |
| claude\06_xuong\kit-ae | 2 | 641 | 9.88 |
| claude\06_xuong\kit-ae\MagentX-TEST-ANIMATION | 3 | 114 | 0.91 |
| claude\06_xuong\kit-ae\MagentX-TRAM | 3 | 356 | 3.31 |
| claude\06_xuong\kit-ae\viet-work | 3 | 171 | 5.66 |
| claude\06_xuong\runtime-manifest | 2 | 13 | 0.01 |
| claude\06_xuong\setup-claude | 2 | 35 | 0.19 |
| claude\06_xuong\setup-claude\fonts | 3 | 1 | 0.07 |
| claude\06_xuong\setup-claude\scripts | 3 | 32 | 0.12 |
| claude\06_xuong\viet-motion | 2 | 79 | 25.54 |
| claude\06_xuong\viet-motion-ngoai | 2 | 3 | 0.03 |
| claude\06_xuong\viet-motion\briefs | 3 | 2 | 0 |
| claude\06_xuong\viet-motion\public | 3 | 31 | 25.03 |
| claude\06_xuong\viet-motion\scripts | 3 | 4 | 0.01 |
| claude\06_xuong\viet-motion\src | 3 | 32 | 0.33 |
| claude\06_xuong\xuong-thu | 2 | 199 | 3.68 |
| claude\06_xuong\xuong-thu\blender | 3 | 22 | 1.64 |
| claude\06_xuong\xuong-thu\briefs | 3 | 2 | 0 |
| claude\06_xuong\xuong-thu\scripts | 3 | 10 | 0.04 |
| claude\06_xuong\xuong-thu\src | 3 | 155 | 1.82 |
| claude\07_asset | 1 | 2,568 | 987.99 |
| claude\07_asset\font | 2 | 85 | 26.47 |
| claude\07_asset\font\MagentX-font | 3 | 85 | 26.47 |
| claude\07_asset\logo-magentx | 2 | 17 | 98.83 |
| claude\07_asset\preset-capcut | 2 | 60 | 45.34 |
| claude\07_asset\preset-capcut\Adjust | 3 | 1 | 0 |
| claude\07_asset\preset-capcut\BeautyBody | 3 | 3 | 0.4 |
| claude\07_asset\preset-capcut\BeautyFace | 3 | 11 | 0.75 |
| claude\07_asset\preset-capcut\Combination | 3 | 45 | 44.19 |
| claude\07_asset\sfx | 2 | 2,405 | 817.35 |
| claude\07_asset\sfx\MagentX-sfx | 3 | 61 | 60.1 |
| claude\07_asset\sfx\SFX | 3 | 2,344 | 757.25 |
| claude\08_hoi-thoai | 1 | 10 | 2.39 |
| claude\08_hoi-thoai\CLAUDE-CODE | 2 | 5 | 0.45 |
| claude\08_hoi-thoai\CLAUDE-CODE-viet-motion | 2 | 3 | 1.89 |
| claude\08_hoi-thoai\CLAUDE-CONTENT | 2 | 1 | 0.04 |
| EDITOR-THOIDAIMOI\_log | 1 | 3 | 0 |
| EDITOR-THOIDAIMOI\00_HUONG-DAN | 1 | 2 | 0.02 |
| EDITOR-THOIDAIMOI\01_PLUGIN | 1 | 897 | 168.9 |
| EDITOR-THOIDAIMOI\01_PLUGIN\.claude-plugin | 2 | 1 | 0 |
| EDITOR-THOIDAIMOI\01_PLUGIN\plugins | 2 | 896 | 168.9 |
| EDITOR-THOIDAIMOI\01_PLUGIN\plugins\editor-thoidaimoi | 3 | 896 | 168.9 |
| EDITOR-THOIDAIMOI\02_KIEN-THUC | 1 | 25 | 6.32 |
| EDITOR-THOIDAIMOI\02_KIEN-THUC\kho-ref | 2 | 1 | 0 |
| EDITOR-THOIDAIMOI\02_KIEN-THUC\notes-capcut | 2 | 23 | 6.31 |
| EDITOR-THOIDAIMOI\02_KIEN-THUC\notes-capcut\hybrid | 3 | 16 | 6.19 |
| EDITOR-THOIDAIMOI\03_SETTING | 1 | 54 | 0.37 |
| EDITOR-THOIDAIMOI\03_SETTING\claude-user | 2 | 2 | 0 |
| EDITOR-THOIDAIMOI\03_SETTING\du-an-CLAUDE-CODE | 2 | 2 | 0.01 |
| EDITOR-THOIDAIMOI\03_SETTING\du-an-CLAUDE-CODE\.claude | 3 | 1 | 0.01 |
| EDITOR-THOIDAIMOI\03_SETTING\memory | 2 | 48 | 0.34 |
| EDITOR-THOIDAIMOI\03_SETTING\xuong-viet-motion | 2 | 1 | 0.01 |
| EDITOR-THOIDAIMOI\04_CAI-DAT | 1 | 255,466 | 45,059.3 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\ae-plugins | 2 | 24 | 26.59 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\ae-plugins\aex | 3 | 4 | 12.34 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\ae-plugins\docs | 3 | 5 | 3.04 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\ae-plugins\downloads | 3 | 5 | 10.78 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\ae-plugins\presets | 3 | 8 | 0.43 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\cache | 2 | 48,362 | 14,321.41 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\cache\demucs-out | 3 | 2 | 16.88 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\cache\dl | 3 | 48 | 15.22 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\cache\hf | 3 | 58 | 7,684.26 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\cache\npm | 3 | 98 | 53.87 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\cache\numba | 3 | 55 | 2.07 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\cache\pip | 3 | 758 | 579.07 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\cache\uv | 3 | 47,343 | 5,970.04 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\fonts | 2 | 1 | 0.07 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\models | 2 | 17 | 8,038.66 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\models\mediapipe | 3 | 1 | 3.58 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\models\phowhisper-large | 3 | 11 | 5,890.81 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\models\rvm | 3 | 2 | 116.78 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\models\sam2 | 3 | 2 | 484.49 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\models\whisper | 3 | 1 | 1,542.99 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\notes | 2 | 15 | 0.51 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\repos | 2 | 37,003 | 1,568.36 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\repos\adobe-agent-skills | 3 | 60 | 2.49 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\repos\ahujasid__mcp-for-blender | 3 | 79 | 2.23 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\repos\berlinify__motion-lab | 3 | 350 | 2.9 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\repos\ByteDance-Seed__Depth-Anything-3 | 3 | 181 | 24.23 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\repos\CPJKU__beat_this | 3 | 44 | 6.18 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\repos\DepthAnything__Video-Depth-Anything | 3 | 65 | 118.85 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\repos\diffusionstudio__core | 3 | 133 | 8.33 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\repos\facebookresearch__sam2 | 3 | 588 | 61.76 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\repos\heygen-com__hyperframes | 3 | 9,944 | 316.85 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\repos\iart-ai__motion-skills | 3 | 124 | 2.12 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\repos\joeseesun__opus-video-prompts | 3 | 20 | 0.08 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\repos\JohnHeibel__ClaudeAnimationBase | 3 | 18 | 7.53 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\repos\kumoproductions__mcp-aftereffects | 3 | 154 | 1.49 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\repos\lemomo-ai__lemo-opuscar | 3 | 2,521 | 102.95 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\repos\LobzyJay__motion-design-with-claude-and-codex | 3 | 79 | 4.45 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\repos\motion-design-skills | 3 | 47 | 4.19 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\repos\mylxsw__cinematic-video-skill | 3 | 33 | 0.17 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\repos\nextlevelbuilder__ui-ux-pro-max-skill | 3 | 792 | 22.6 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\repos\nexu-io__openmotion | 3 | 12,092 | 139.17 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\repos\patch-gg__pixelfx | 3 | 313 | 13.56 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\repos\pmndrs__react-postprocessing | 3 | 144 | 1.02 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\repos\pmndrs__react-three-rapier | 3 | 121 | 0.98 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\repos\sarpstar__cinecode | 3 | 172 | 15.18 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\repos\Vincentwei1021__mg-styles-15 | 3 | 389 | 572.59 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\repos\Vincentwei1021__video-shotcraft | 3 | 1,221 | 50.93 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\repos\VisualxIntelligence__motion-tools-and-skills | 3 | 6,612 | 83.94 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\repos\yihui-dev__awesome-opus5-5-videos | 3 | 707 | 1.6 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\scripts | 2 | 82 | 0.33 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\scripts\xct7 | 3 | 44 | 0.11 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\surehand | 2 | 2 | 3.48 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\tools | 2 | 53,008 | 2,778.56 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\tools\blender | 3 | 7,000 | 956.65 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\tools\npm-global | 3 | 29 | 30.49 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\tools\python | 3 | 28,134 | 1,089.41 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\tools\python-tts | 3 | 16,694 | 658.52 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\tools\uv | 3 | 3 | 30.99 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\tools\uv-tools | 3 | 1,148 | 12.49 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\venv-da3 | 2 | 35,768 | 1,249.81 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\venv-da3\Lib | 3 | 35,723 | 1,245.57 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\venv-da3\Scripts | 3 | 42 | 4.22 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\venv-da3\share | 3 | 2 | 0.01 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\venv-depth | 2 | 18,940 | 4,732.06 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\venv-depth\Lib | 3 | 18,910 | 4,731.39 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\venv-depth\Scripts | 3 | 24 | 0.66 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\venv-depth\share | 3 | 2 | 0.01 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\venv-vision | 2 | 37,072 | 1,367.08 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\venv-vision\Lib | 3 | 37,026 | 1,362.95 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\venv-vision\Scripts | 3 | 43 | 4.12 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\venv-vision\share | 3 | 2 | 0.01 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\xuong-thu | 2 | 25,170 | 10,972.37 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\xuong-thu\.tmp | 3 | 4 | 0 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\xuong-thu\blender | 3 | 22 | 1.64 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\xuong-thu\briefs | 3 | 2 | 0 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\xuong-thu\node_modules | 3 | 19,162 | 6,610.79 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\xuong-thu\public | 3 | 1,020 | 2,521.74 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\xuong-thu\qa | 3 | 4,738 | 1,062.34 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\xuong-thu\scripts | 3 | 11 | 0.04 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\xuong-thu\src | 3 | 160 | 1.87 |
| EDITOR-THOIDAIMOI\04_CAI-DAT\xuong-thu\xuat | 3 | 41 | 773.77 |
| EDITOR-THOIDAIMOI\05_DONG-GOI | 1 | 3 | 0.01 |
| EDITOR-THOIDAIMOI\06_PHAT-HANH | 1 | 1 | 157.95 |

## 4. Phân loại (tóm tắt — chi tiết và lý do trong PUSH-PLAN.md)

| Nhóm | Ý nghĩa | Số file | MB |
|---|---|---:|---:|
| **A** | Kiến thức đưa lên được (đã copy vào `_staging\owner-kb`) | 1.911 | 18,63 |
| A bị giữ lại | 3 bản của `CLAUDE HỌC.md` chứa email cá nhân → chuyển sang B | 3 | ~0,1 |
| **B** | Cần owner quyết (memory, hội thoại, dữ liệu kênh, ảnh/transcript reel creator khác, ảnh footage, PDF, draft CapCut…) | 5.134 (+3) | 2.872 |
| **C** | Không đưa lên (asset thương mại, runtime/model/cache, node_modules, file >50 MB, bundle build, zip…) | 219.777 | 42.180 |
| **R** | Repo bên thứ ba (27 thư mục zip giải nén trong `04_CAI-DAT\repos`) → submodule, không copy | 37.003 | 1.568 |
| **Tổng** | | **263.828** | **~46.640** |

Dữ liệu từng file: `tools/data/classified.csv` (Root, RelPath, Ext, Bytes, Class, Reason).

## 5. Repo git có sẵn trong 2 thư mục

- Quét toàn bộ (trừ `_RIENG-TU`): **không có repo git thật nào**. Kết quả duy nhất là file rỗng `D:\EDITOR-THOIDAIMOI\04_CAI-DAT\cache\uv\sdists-v10\.git` (0 byte, file đánh dấu của cache `uv`, không phải repo) → không có remote/branch/commit để ghi.
- `04_CAI-DAT\repos\` chứa 27 repo dạng **zip đã giải nén** (không có `.git`). Danh sách, license, clone: xem PUSH-PLAN.md §4.

## 6. Quét bí mật (nhóm A + B, chỉ file chữ, < 5 MB)

- Công cụ: `tools/scan.ps1` (regex; giá trị luôn bị che). Kết quả đầy đủ (file + dòng, đã che): `tools/data/secret_findings.csv`; tóm tắt: `tools/data/secret_summary.csv`.
- Phạm vi: 4.959 file chữ, 3.952 phát hiện.

| Loại | Nhóm A (hit / file) | Nhóm B (hit / file) | Đánh giá |
|---|---|---|---|
| Private key, token API (Anthropic/OpenAI/AWS/Google/GitHub/HF/Replicate/Slack), JWT, cookie | **0 / 0** | 0 / 0 | Sạch |
| Gán kiểu `apiKey = …` (≥12 ký tự) | 0 / 0 | 8 / 8 | Tất cả trong `D:\claude\02_skill\remotion\…` (voiceover.md L36, remotion-docs SKILL.md/REFERENCE.md L15, maptiler RiverReveal.tsx L22). Là ví dụ trong tài liệu Remotion công khai, có thể là key mẫu thật → **không đưa lên** (nhóm này đã ở B). |
| Email | 19 / 13 | 57 / 8 | A: 16 hit là handle Instagram dạng `…@ant.lon` (không phải email thật, dương tính giả); **3 hit là gmail cá nhân** ở `04_kien-thuc\notes-capcut\CLAUDE HỌC.md` L399 (+ 2 bản sao: `tai-lieu-goc-viet\AI EDITING BY VIET\notes\CLAUDE HỌC.md`, `EDITOR-THOIDAIMOI\02_KIEN-THUC\notes-capcut\CLAUDE HỌC.md`) → **đã loại khỏi staging**. B: hội thoại 08_hoi-thoai (gmail cá nhân + handle), 1 email bên thứ ba trong `content\_data\data_ig.md` L402. |
| Số điện thoại VN | 4 / 4 | 4 / 4 | Tất cả nằm trong JSON draft CapCut (`viet-typo-capcut\templates\sec\template.json`, `…\draft_content.json`) — khả năng cao là ID số dài, không phải SĐT (L0, chưa xác minh). |
| Đường dẫn chứa tên user Windows | 469 / 338 | 3.391 / 853 | Gần như toàn bộ là `C:\Users\c***\…` (tài khoản Windows cũ của owner) + 7 placeholder. Nhiều nhất ở `06_xuong\kit-ae` (360 hit). Không phải bí mật, nhưng lộ tên tài khoản máy → owner quyết (xem PUSH-PLAN §6). |

## 7. Những gì KHÔNG kiểm được / giới hạn

- Phân loại theo đuôi file + đường dẫn; chưa mở từng ảnh để xác định ảnh nào owner tự chụp, ảnh nào của creator khác.
- Quét bí mật bằng regex: có thể sót bí mật dạng lạ (không có tiền tố chuẩn) và có dương tính giả. Không quét file nhị phân (.docx, .pdf, ảnh).
- `D:\claude\_RIENG-TU` không được mở theo quy tắc — không có số liệu.
