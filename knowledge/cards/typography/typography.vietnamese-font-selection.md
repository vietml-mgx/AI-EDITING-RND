---
id: typography.vietnamese-font-selection
title: "Chọn font có tiếng Việt + cách kiểm không cần cài font"
category: typography
lab: TYPE LAB
version: 1
date: 2026-12-11
software: [any-nle, node, powershell]
difficulty: beginner
evidence_level: L3
rule_type: universal
tags: [font, vietnamese, glyph-coverage, cmap, ofl, license]
applies_to: [short-form-9x16, youtube-16x9, any]
inputs: [font-file-or-family-name, text-string]
outputs: [coverage-report, specimen-png]
related: [typography.house-type-system, typography.serif-italic-accent]
sources:
  - {url: "https://raw.githubusercontent.com/googlefonts/nam-files/main/subsets-input/vietnamese_unique-glyphs.nam", title: "Google Fonts — vietnamese_unique-glyphs.nam (111 mã)", accessed: 2026-12-11, supports: "danh sách ký tự bắt buộc"}
  - {url: "https://github.com/google/fonts", title: "google/fonts (file .ttf OFL, nhánh main)", accessed: 2026-12-11, supports: "file font để đọc cmap"}
  - {url: "file:///C:/Users/V2-M4/RND-EDITING/type-lab/research/2026-12-11_cycle02-type-cards/notes/tool_font-vi-coverage.js", title: "TYPE LAB tool: đọc bảng cmap (format 4/12)", accessed: 2026-12-11, supports: "phương pháp"}
  - {url: "file:///D:/r&d%20OpenClaw/EDITING%20LAB/01_TYPE-LAB/2026-12-11_cycle02-type-cards/06_renders/vi-specimen_15fonts.png", title: "Specimen render 15 font (GDI+ PrivateFontCollection)", accessed: 2026-12-11, supports: "bằng chứng hình"}
  - {url: "https://github.com/google/fonts/issues/3863", title: "google/fonts issue: Manrope removed Vietnamese", accessed: 2026-12-11, supports: "coverage có thể đổi theo phiên bản → phải kiểm lại file thật"}
---

# Chọn font có tiếng Việt

## 1. Tóm tắt 1 câu
Trước khi dùng một font cho chữ tiếng Việt, **đọc bảng cmap của chính file font** và yêu cầu **0/178 chữ cái có dấu bị thiếu**; render một chuỗi thử để thấy dấu không rơi sang font khác.

## 2. when_to_use
- Mọi font mới, mọi font thay thế, mọi preset caption có font cố định (Versely, vargHQ, ohneis, template CapCut).

## 3. when_not_to_use
- Video chỉ có tiếng Anh (vẫn nên kiểm nếu có tên riêng tiếng Việt).

## 4. parameters — kết quả kiểm 2026-12-11 (file từ google/fonts main)
| font | vai | thiếu / 178 chữ cái Việt | thiếu / 111 mã nam | mức |
|---|---|---|---|---|
| Jost | gần Futura nhất | **92** (ơ ư ả ạ ắ … thiếu) | 96 | L3 |
| League Spartan | thay Futura (đậm hơn) | 0 | 1 | L3 |
| Questrial | thay Futura (1 weight) | 0 | 0 | L3 |
| Josefin Sans | thay Futura (x-height thấp) | 0 | 1 | L3 |
| Be Vietnam Pro | sans thiết kế cho tiếng Việt | 0 | 1 | L3 |
| Inter | sans trung tính (R&D 001 closest match caption) | 0 | 1 | L3 |
| Montserrat | sans hình học phổ biến | 0 | 0 | L3 |
| Playfair Display / Italic | serif nhấn (hệ nhà) | 0 / 0 | 2 / 2 | L3 |
| Fraunces Italic | serif nhấn | 0 | 2 | L3 |
| Noto Serif Display Italic | serif nhấn | 0 | 0 | L3 |
| Instrument Serif Italic | serif "hot" (Versely, ohneis, vargHQ) | **96** | 100 | L3 |
| DM Serif Display Italic | serif | **98** | 102 | L3 |
| Anton | condensed (headline sau đầu) | 0 | 0 | L3 |
| Bebas Neue | condensed (R&D 001 đề xuất thay thế) | **92** | 96 | L3 |
- "thiếu 1–2 / 111 mã nam" ở các font đạt: là ký tự phụ ngoài 178 chữ cái (ví dụ dấu kết hợp riêng lẻ) — không ảnh hưởng chữ tiếng Việt dựng sẵn (precomposed). Mức L3 cho số đếm; ý nghĩa thực tế L2.
- Độ giống Futura của League Spartan / Questrial / Josefin: vẫn L1 (fontpair, learnui; lượt 1). Be Vietnam Pro "85 % giống Futura BT" theo fontalternatives.com (máy chấm, L1).

## 5. steps (phương pháp không cần cài font)
1. Lấy file .ttf/.otf (Google Fonts: `https://raw.githubusercontent.com/google/fonts/main/ofl/<thư-mục>/<file>.ttf`; đặt vào Download Vault, không đưa vào Git).
2. Chạy `node notes/tool_font-vi-coverage.js <thư-mục-đích>`: script đọc bảng `cmap` (format 4 và 12) và so với (a) 111 mã trong `vietnamese_unique-glyphs.nam`, (b) 178 chữ cái tiếng Việt thường + hoa. Xuất `_coverage.json` (kèm SHA-256 file).
3. Chạy `powershell -File notes/tool_render-vi-specimen.ps1 -Dir … -Out … -TextFile notes/vi-test-string.txt`: nạp font bằng **System.Drawing PrivateFontCollection** (chỉ trong tiến trình, không cài vào Windows) và vẽ chuỗi "người việt — ẳ ẵ ặ ể ễ ộ ổ ỗ ữ ự ỹ Ỷ Đ ơ ư · 0123".
4. Xem PNG: dòng đạt có mọi ký tự cùng một nét chữ; dòng trượt có ký tự có dấu rơi sang font hệ thống (khác nét rõ).
5. Ghi kết quả + license (OFL) vào bảng font.

## 6. qc_checks
- viMissing = 0 trong `_coverage.json`.
- Trên specimen, các ký tự ẳ ẵ ặ ể ễ ộ ổ ỗ ữ ự ỹ cùng nét với "người việt".
- Sau khi dựng trong NLE: đọc lại tên font của layer (AE: `textDocument.font`) — không phải Times New Roman / Arial.

## 7. failure_modes
- Tin vào trang "fonts like Futura" mà không kiểm → Jost vỡ dấu.
- Font biến thiên (variable) render ở instance mặc định (Noto Serif Display ra nét Thin) → chỉ dùng render để kiểm glyph, không để chấm độ đậm.
- GDI+ tự fallback nên không thấy ô vuông "tofu" → phải nhìn sự khác nét, hoặc tin số cmap.
- Font cập nhật làm mất tiếng Việt (issue Manrope) → kiểm lại mỗi khi tải phiên bản mới.

## 8. examples
1. Cần font gần Futura cho câu Việt → Jost bị loại (thiếu 92), chọn League Spartan hoặc Questrial. Lý do: cmap L3.
2. Preset Versely "Editorial" (Instrument Serif) cho video Việt → đổi serif sang Playfair Display Italic. Lý do: Instrument thiếu 96/178.
3. Headline sau đầu kiểu condensed → Anton (đủ) thay Bebas Neue (thiếu 92). Lý do: cmap L3.

## 9. observed_vs_inferred
- Quan sát / đo (L3): cmap 15 file; render 15 dòng (06_renders/vi-specimen_15fonts.png), chạy 2026-12-11 trong tài khoản agent, không cài font.
- Suy đoán: hành vi fallback của After Effects / CapCut khi thiếu glyph (có thể hiện ô vuông thay vì fallback) — chưa kiểm.
