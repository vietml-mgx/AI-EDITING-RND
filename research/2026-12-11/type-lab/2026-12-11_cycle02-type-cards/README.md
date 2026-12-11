---
title: "TYPE LAB lượt 2 — Bộ thẻ typography + caption cho AI"
lab: TYPE LAB
date: 2026-12-11
category: typography
software: [premiere-pro, capcut, after-effects-2025+ (chỉ tài liệu), davinci-resolve (chỉ tài liệu), remotion, node, powershell]
status: submitted
evidence_level: L2
cycle: R&D 02
---

# TYPE LAB — lượt 2: bộ thẻ typography + caption

> REPLICATE (AE/Premiere/CapCut): NOT PERFORMED (owner: no AE). Phép thử duy nhất có chạy: **kiểm glyph tiếng Việt của 15 font (đọc cmap + render GDI+, không cài font)** → L3 cho kết quả font.
Pipeline: DISCOVER ✅ · COLLECT ✅ (22 truy vấn, 20 fetch, 15 font OFL vào Vault) · ANALYZE ✅ · REPLICATE: chỉ font test · DOCUMENT ✅ (12 thẻ) · REPORT ✅ · PUBLISH: Director/owner.

## 1. Research objective
A. Chuyển lượt 1 + R&D 001 thành thẻ CARD_SCHEMA cho AI. B. Sửa QC: fps 25 vs 30; đính chính K-1, K-2; thử dấu tiếng Việt không cần cài font. C. Deepen tín hiệu RADAR #1 "chữ gắn vào không gian" + kinetic captions ohneis/Versely/vargHQ. D. ≥ 30 ví dụ.

## 2. Sources
[sources.md](sources.md): 17 nguồn chính thức (2 lỗi fetch), 19 thứ cấp, ~20 lead chưa đọc, 10 ref kho owner, 4 bài lab. Raw: `notes/*.json`.

## 3. Technical explanation — thẻ đã làm (12)
| thẻ | rule_type | mức |
|---|---|---|
| [typography.house-type-system](cards/typography.house-type-system.md) | owner-preference | L1 |
| [typography.caption-single-word](cards/typography.caption-single-word.md) (có đính chính K-1, K-2, fps) | creator-specific | L2 |
| [typography.color-pop-active-word](cards/typography.color-pop-active-word.md) | creator-specific | L2 |
| [typography.random-flicker-reveal](cards/typography.random-flicker-reveal.md) | universal | L2 |
| [typography.text-behind-subject](cards/typography.text-behind-subject.md) | genre-convention | L2 |
| [typography.serif-italic-accent](cards/typography.serif-italic-accent.md) | genre-convention | L2 (font L3) |
| [typography.safe-zone-9x16](cards/typography.safe-zone-9x16.md) | universal | L2 (TikTok L1) |
| [typography.vietnamese-font-selection](cards/typography.vietnamese-font-selection.md) | universal | **L3** |
| [typography.space-anchored-text](cards/typography.space-anchored-text.md) | genre-convention | L2 |
| [typography.curved-text-3d-track](cards/typography.curved-text-3d-track.md) | creator-specific | L1 |
| [typography.kinetic-captions-mixed-font](cards/typography.kinetic-captions-mixed-font.md) | creator-specific | L1 |
| [typography.caption-chunking-mode](cards/typography.caption-chunking-mode.md) | universal | L1 |
Kèm: [rules.yaml](rules.yaml) **57 luật** · [examples.jsonl](examples.jsonl) **36 ví dụ** (22 hypothetical, 14 có nguồn).

### Bảng "sửa theo QC" (B)
Mọi giây là số đo gốc (R&D 001 đo bằng giây trên luồng IG; CUT LAB: luồng = 25 fps). Frame = giây × fps, làm tròn.
| mục | đã ghi trước | giây | @25 | @30 | ghi vào thẻ |
|---|---|---|---|---|---|
| caption 1 từ / từ | "3–9 frame (@30)" | 0,10–0,30 | 3–8 | 3–9 | caption-single-word |
| color-pop R09 "Here's" | "3 frame" / lượt 1 "≈ 4 frame" | 0,12–0,13 | **3** | 4 | color-pop |
| color flicker R01 "editors" | "≈ 6 frame" | 0,20 | **5** | 6 | color-pop |
| flash từ phụ | 1–2 frame | 0,04–0,08 | 1–2 | 1–2 | color-pop |
| flicker "randomize" | "≈ 14 frame" | 0,45 | **11** | 14 | random-flicker |
| flicker "text flicker" | "≈ 24 frame" | 0,8 | **20** | 24 | random-flicker (khớp lead "có thể 20 f") |
| slide-up stagger / dòng | "≈ 4 frame" | 0,13 | 3 | 4 | — (owner ghi creator nói "4 frame": nếu timeline creator 25 fps = 0,16 s, khớp ±1 f) |
| slide-up tổng | "≈ 12 frame" | 0,4 | 10 | 12 | — |
| list wipe | 12–27 frame | 0,4–0,9 | 10–23 | 12–27 | — |
| list dịch lên | ≈ 20 frame | 0,67 | 17 | 20 | — |
| dissolve số / count-up | 6 / 15 frame | 0,2 / 0,5 | 5 / 13 | 6 / 15 | — |
| build title | 0,4–0,8 s | 0,4–0,8 | 10–20 | 12–24 | — |
| defocus nền (L0) | 8–10 frame | 0,27–0,33 | 7–8 | 8–10 | text-behind-subject |
| K-1 trạng thái vào | "hard cut" | ≤ 0,07–0,20 | 2–5 | 2–6 | caption-single-word (đính chính) |
| K-2 cỡ phụ đề | "cap ≈ 3–4 % H" | — | — | — | 2 bậc: 2 % H và 6–8 % H (đính chính) |
| K-3 vùng trên | "tránh 250 px" (L0) | — | — | — | thay bằng 288 px (hộp ads hợp nhất, L2) |
Không đổi (fps của nguồn khác đã rõ): POUND CapCut @30 (đo preset owner); Remotion KC 9/8 frame (mặc định template); gu keyframe owner 2–4 / 3–5 frame (fps dự án owner không ghi → giữ, đánh dấu).

### Phát hiện mới
1. **Bốn font hay được gợi ý KHÔNG có tiếng Việt**: Jost (thiếu 92/178), Instrument Serif (96), DM Serif Display (98), **Bebas Neue (92 — R&D 001 từng đề xuất)**. Đạt 0/178: League Spartan, Questrial, Josefin Sans, Be Vietnam Pro, Inter, Montserrat, Playfair (+Italic), Fraunces Italic, Noto Serif Display Italic, Anton. **L3** (đo).
2. **Hộp an toàn ads 9:16 hợp nhất x 120–888, y 288–1248** (Meta 14/35/6 %, TikTok 240/660/120, YouTube 288/672/48/192). Lockup L9 (y 8–12 %) của hệ nhà rơi vào vùng bị che khi chạy ads; luật ads FB cũ của owner (y 240–1680) nới hơn chuẩn Meta 2026. **L2** (TikTok L1).
3. **Organic đáy y ≈ 1536–1540**: số của owner khớp số vargHQ trong ±4 px. **L2**.
4. **Bảng chọn tracker cho chữ gắn không gian** (máy tĩnh → không track; mặt phẳng → planar + corner pin; máy 3D → 3D Camera Tracker; vật → point track / CapCut Motion tracking); Premiere chỉ track mask, không track chữ. **L2** (tài liệu chính thức).
5. **Hai quy ước serif italic ngược nhau** (vargHQ: từ đang nói → italic; Versely Editorial: nền italic, từ đang nói → sans) và **xung đột** "1 từ thân bài" của owner với khuyến nghị trợ năng (single-word chỉ cho hook/≤ 20 s). **L1** → owner quyết.

## 4. Evidence
- Font test: `notes/tool_font-vi-coverage.js` (node, đọc cmap format 4/12) → `D:\r&d OpenClaw\EDITING LAB\01_TYPE-LAB\2026-12-11_cycle02-type-cards\03_fonts-test\_coverage.json` (kèm SHA-256 15 file); `notes/tool_render-vi-specimen.ps1` (GDI+ PrivateFontCollection, không cài font) → `D:\r&d OpenClaw\EDITING LAB\01_TYPE-LAB\2026-12-11_cycle02-type-cards\06_renders\vi-specimen_15fonts.png` (bản sao: `evidence/vi-specimen_15fonts.png`).
- Web raw: `notes/web-search-c2-batch1.json`, `batch2.json`, `notes/web-fetch-c2-batch1.json`.

## 5. Reproduction instructions
Mỗi thẻ có mục steps + qc_checks. Font test: `node notes/tool_font-vi-coverage.js "<thư-mục>"` rồi `powershell -File notes/tool_render-vi-specimen.ps1 -Dir "<thư-mục>" -Out "<png>" -TextFile notes/vi-test-string.txt`.

## 6. Software & plugin requirements
Node 24 (có sẵn), Windows PowerShell 5.1 + System.Drawing (có sẵn). Premiere v26.5+ (Object Mask), CapCut desktop, AE (3D Camera Tracker, Mocha AE đi kèm), Resolve Fusion — chỉ tài liệu. Font: 15 file OFL từ google/fonts (Vault, không vào Git).

## 7. Practical applications
AI agent dùng: caption-chunking-mode → caption-single-word / color-pop / serif-italic → vietnamese-font-selection → safe-zone-9x16 → (tuỳ) text-behind-subject / space-anchored-text / curved-text-3d-track.

## 8. Limitations
- Không dựng thử trong NLE; mọi số frame đo bằng mắt trên luồng nén (±1 frame).
- Trang Meta Ads Guide (400) và trang TikTok safe zone chưa đọc trực tiếp; fooh.com ghi YouTube 234/366 px — khác Koldflux, chưa giải.
- Chưa xem reel gốc @ohneis652; style ohneis lấy qua template của bên thứ ba.
- Render GDI+ fallback font thay vì hiện ô vuông; hành vi AE/CapCut khi thiếu glyph chưa kiểm.
- Không tải preset mới trong lượt này.
- Câu hỏi mới cho owner: **TL-7** luật ads FB (y 240–1680) có cập nhật theo Meta 2026 (y 269–1248) không? **TL-8** giữ "1 từ thân bài" hay chuyển group sau hook như chuẩn trợ năng?

## 9. Handoffs
- **PIPELINE:** đóng gói 2 tool font (cmap + specimen) thành công cụ chung; kiểm hành vi thiếu glyph trong AE/CapCut khi được phép; tự động kiểm bbox chữ vs hộp an toàn.
- **MOTION LAB:** tracker (3D camera / planar) cho tín hiệu RADAR #1 — dựng thử khi có phần mềm.
- **RADAR:** tìm reel gốc @ohneis652 và 2 hiệu ứng @editbymmh; kiểm số YouTube 234/366 (fooh) vs 288/672.
- **CUT LAB:** nhịp 1,2–1,85 s/cảnh ở refs 070/071/082 (chữ world-locked ra theo cú máy).
- **DIRECTOR:** ghi đính chính K-1, K-2, fps vào R&D 001 (lab không sửa file đã duyệt); chuyển TL-7, TL-8 cho owner.
