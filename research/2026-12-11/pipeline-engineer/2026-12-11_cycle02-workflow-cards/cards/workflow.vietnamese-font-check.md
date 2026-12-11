---
id: workflow.vietnamese-font-check
title: "Kiểm font có đủ chữ tiếng Việt (cmap) + ảnh mẫu, không cài font"
category: workflow
lab: PIPELINE ENGINEER
version: 1
date: 2026-12-11
software: [node-24, powershell-5.1-system-drawing]
difficulty: beginner
evidence_level: L3
rule_type: universal
tags: [typography, vietnamese, font, qc, diacritics]
applies_to: [short-form-9x16, youtube-16x9, saas-promo, talking-head]
inputs: [font-files-ttf-otf]
outputs: [coverage-table, coverage-json, specimen-png]
related: [typography.vietnamese-font-selection, typography.house-type-system]
sources:
  - {url: "local: type-lab/research/2026-12-11_cycle02-type-cards/notes/tool_font-vi-coverage.js", title: "TYPE LAB — script gốc đọc cmap + tải font OFL từ google/fonts", accessed: 2026-12-11, supports: "thuật toán cmap; kết quả 15 font để đối chiếu"}
  - {url: "local: type-lab/research/2026-12-11_cycle02-type-cards/notes/tool_render-vi-specimen.ps1", title: "TYPE LAB — render câu thử bằng PrivateFontCollection", accessed: 2026-12-11, supports: "cách render không cài font"}
  - {url: "https://learn.microsoft.com/en-us/typography/opentype/spec/cmap", title: "OpenType spec — cmap (format 4, 12)", accessed: 2026-12-11, supports: "định dạng bảng cmap (fetch lỗi TLS lần này; đã dùng làm tham chiếu ở TYPE LAB)"}
---

# Kiểm font tiếng Việt

## 1. Tóm tắt 1 câu
Chạy `node vi-font-check.js <font hoặc thư mục>`: font chỉ được dùng cho chữ tiếng Việt khi thiếu **0/178** ký tự (89 thường + 89 hoa có dấu); ảnh mẫu GDI+ chỉ để nhìn vị trí dấu, KHÔNG dùng để kết luận đủ/thiếu vì GDI+ tự mượn glyph từ font khác.

## 2. when_to_use
- Trước khi đưa font mới vào template/caption có tiếng Việt.
- Khi agent chọn font thay thế (ví dụ thay SFU Futura thương mại bằng font OFL).

## 3. when_not_to_use
- File .ttc / .woff / .woff2 → công cụ báo lỗi; giải nén/convert trước (chưa có công cụ).
- Chữ chỉ tiếng Anh → không cần.

## 4. parameters
| tên | giá trị | đơn vị | mức | nguồn |
|---|---|---|---|---|
| bộ ký tự kiểm | 178 (aăâbcdđeêghiklmnoôơpqrstuưvxy + 5 thanh, thường + hoa) | ký tự | L3 | script |
| dấu tổ hợp | U+0300, 0301, 0303, 0309, 0323 (báo riêng, không bắt buộc) | — | L3 | script |
| điều kiện PASS | vi_missing = 0 | — | L3 | — |
| đối chiếu với TYPE LAB | 15/15 font cùng kết quả (Jost 92, Bebas Neue 92, DM Serif Display Italic 98, Instrument Serif Italic 96 thiếu; 11 font đủ) | — | L3 | 2026-12-11 |
| thời gian | 0,10 s cho 18 file | s | L3 | đo |

## 5. steps
1. `node tools\vi-font-check\vi-font-check.js <thư mục font> --json <Vault>\06_renders\vi-check.json`.
2. Loại mọi font FAIL khỏi danh sách cho chữ tiếng Việt (được giữ cho chữ Latin không dấu nếu cần).
3. Với font PASS mới: `powershell -File Render-ViSpecimen.ps1 -Fonts "<f1>,<f2>" -Out <png>` → nhìn: dấu không chạm dòng trên ở line-height của template, dấu kép (ẳ, ỗ, ự) không chồng lấn.
4. Kiểm cuối trong NLE/CapCut với đúng cỡ chữ và line-height của template (công cụ không thay được bước này).

## 6. qc_checks
- Bảng có đủ dòng cho mọi file; không dòng ERROR nào bị bỏ qua.
- Font dùng cho chữ Việt: vi_missing = 0.
- Ảnh mẫu: 100 % dấu nhìn thấy; không ô vuông "tofu".

## 7. failure_modes
| lỗi | dấu hiệu | sửa |
|---|---|---|
| Tin ảnh mẫu GDI+ | Jost (thiếu 92) vẫn hiện "Ừ, Ở, ơ" trong ảnh | GDI+ thay glyph từ font khác — chỉ tin cmap |
| Font .ttc (vd. cambria.ttc) | ERROR "TTC collection not supported" | dùng font .ttf tương ứng |
| Variable font | GDI+ chỉ vẽ instance mặc định | xem trong NLE ở đúng weight |
| Mang font thương mại vào repo | vi phạm license | chỉ kiểm tại chỗ, không copy (SFU Futura, SF Pro) |

## 8. examples
1. Jost[wght].ttf → FAIL 92/178 (thiếu ơ ư ả ạ …) → không dùng cho caption Việt. Lý do: cmap (L3, khớp TYPE LAB).
2. Be Vietnam Pro Regular → PASS 0/178, ảnh mẫu dấu rõ → ứng viên thay font info. Lý do: L3.
3. Fraunces Italic → PASS 0/178 nhưng thiếu dấu tổ hợp U+0309 → vẫn dùng được (chữ dựng sẵn đủ); nếu nguồn chữ là NFD (dấu tách) thì chuẩn hoá NFC trước (giả định).

## 9. observed_vs_inferred
- QUAN SÁT (L3): bảng 18 file (15 font TYPE + arial + segoeui + 1 ttc lỗi), ảnh mẫu 4 font trong Vault 06_PIPELINE/2026-12-11_cycle02-workflow-cards/06_renders.
- QUAN SÁT: GDI+ fallback che glyph thiếu (nhìn ảnh Jost).
- SUY ĐOÁN: chuẩn hoá NFC tránh lỗi font thiếu dấu tổ hợp — chưa thử.
