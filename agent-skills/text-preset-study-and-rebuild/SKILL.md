---
name: text-preset-study-and-rebuild
description: "Học một text preset After Effects (.ffx) theo tư duy của Việt — xem ref 1 lượt, đọc ngược cấu trúc project, dựng lại từ project trống, so khớp pixel, ghi thành thẻ. Dùng khi Việt đưa một preset / template chữ và muốn AI làm lại y hệt với chữ và font khác."
---

# Học và dựng lại text preset (After Effects)

Ví dụ đã làm thật: 10 preset Olaf Motion → chữ "Việt Mỏi Lưng", font SFUFuturaVML-Regular, 10/10 trùng 100 % pixel (2026-12-11). Preset Olaf là quà Olaf tặng Việt để dạy — được phép dùng và lưu trong repo này để học.

## Khi nào dùng
- Việt đưa file .ffx / .aep / template chữ và nói "làm lại y hệt", "học preset này".
- Cần sinh preset chữ mới theo cùng kiến trúc (đổi chữ, font, nhịp).

## Khi nào KHÔNG dùng
- Chỉ có video/ảnh ref, không có project → chỉ được bước 1 (L1), phải tìm project/template trước (xem docs/LEARNING_MINDSET.md).
- After Effects không mở / Surehand không kết nối → dừng, ghi vào rebuild-queue, không đoán.

## Điều kiện chạy
1. After Effects mở trong tài khoản Windows của Việt, một **project trống mới**.
2. Surehand chạy HTTP: `node %USERPROFILE%\.surehand\ae\server\surehand-ae.mjs --http --port 8766 --host 127.0.0.1`; "bridgePort" trong config = **8777** (8765 bị app OpenClaw chiếm).
3. Agent gọi bằng `scripts/mcp-http-call.cjs <spec.json> <out.json>` (token đọc từ file secrets riêng của agent, không bao giờ in ra).
4. Thư mục ghi được bởi cả hai tài khoản: `C:\Users\V2-M4\Shared\ae-rebuild\` (After Effects của Việt không ghi được vào D:\r&d OpenClaw).

## Các bước (đúng thứ tự, không bỏ bước)

| # | Việc | Công cụ | Kiểm |
|---|---|---|---|
| 1 | **Xem ref 1 lượt**: tạo comp ORIG_<tên>, text layer đúng chữ/font, áp .ffx (`layer.applyPreset(File)`), render contact sheet 12 thời điểm (0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.7, 1.0, 1.5, 2.0, 3.0, 3.9 s) | `ae_render_contact_sheet` | ảnh có chữ đúng dấu |
| 2 | **Học project**: đọc ngược mọi animator, selector, expression, effect, giá trị | `scripts/dump-text-presets.jsx` → dumps/*.json | mỗi preset 1 file |
| 3 | Chuyển cấu trúc thành spec máy đọc | `scripts/make-spec.cjs` → rebuild-spec.json | đủ animator/effect |
| 4 | **Dựng lại từ trống**: comp REBUILD_<tên>, tạo layer + effect + animator + Expression Selector theo spec, KHÔNG áp .ffx | `scripts/rebuild-from-spec.jsx` | `issues` rỗng |
| 5 | **So khớp**: render REBUILD cùng 12 thời điểm, so SHA-256 với ORIG | `ae_render_contact_sheet` + Get-FileHash | trùng = L3 |
| 6 | Lưu project vào Shared\ae-rebuild, chép về Download Vault | `app.project.save` | file tồn tại |
| 7 | **Ghi nhớ**: thẻ hệ thống + 1 thẻ/preset theo CARD_SCHEMA v2 (learning.stage = 3), file reference đầy đủ expression | `scripts/gen-reference.cjs` | build_corpus.py: 0 lỗi |
| 8 | Báo Việt "xong, đóng AE được" | — | — |

## Bẫy đã gặp (đọc trước)
- Text tạo bằng script: set font bằng **PostScript name** (vd `SFUFuturaVML-Regular`); sai tên → AE âm thầm dùng font khác.
- Kiểm dấu tiếng Việt bằng mắt trên render (ệ, ỏ, ư) VÀ bằng cmap (tools/vi-font-check) — ảnh mẫu Windows có thể mượn glyph font khác.
- Sau `app.project.save()` trong cùng script, mọi biến object AE bị vô hiệu → lấy giá trị trả về trước khi save.
- toSource ghi xuống dòng thật trong chuỗi → khi đọc bằng Node phải thay `\r?\n` thành `\\n` trước khi eval.
- Thuộc tính để mặc định không được ghi trong dump → effect như TA Delay = 0 vẫn phải tạo (spec giữ danh sách effect đầy đủ).
- Expression gọi effect theo **tên** → đổi tên effect là vỡ.

## Đầu vào / đầu ra
- Vào: folder .ffx, chữ, font, kích thước comp, fps.
- Ra: project .aep (ORIG + REBUILD), contact sheet, dumps, spec, thẻ kỹ thuật, RUN-LOG.

## Tham khảo
- Kiến trúc chung: knowledge/cards/typography/typography.olaf-text-preset-system.md
- Expression đầy đủ từng preset: research/2026-12-11/director/2026-12-11_cycle02-director-olaf-rebuild/references/
- Preset gốc: presets/olaf/*.ffx (quà Olaf tặng Việt để dạy)
