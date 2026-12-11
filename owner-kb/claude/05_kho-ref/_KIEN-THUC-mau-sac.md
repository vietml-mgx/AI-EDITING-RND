# Kiến thức: màu sắc cho motion (học 2026-11-09)

Nguồn (MIT): `dogfuntom/Awesome-Palette-Choice` (danh sách công cụ chọn bảng màu) · `meodai/poline` (thư viện tạo bảng màu bằng điểm neo, đã cài vào xưởng: `poline@0.13.1`, module `src/motion/palette.ts`).

## 1. poline trong xưởng — dùng thế nào
- **Ý tưởng:** đặt 2+ màu neo, poline vẽ một "đường" giữa chúng trong toạ độ cực (hue = góc, saturation = bán kính, lightness = trục z) rồi lấy màu dọc đường. Kết quả: dải màu cùng họ, chuyển mượt, không bị xám bùn ở giữa như trộn RGB.
- **Luôn truyền màu neo.** poline chỉ random khi không có neo → Remotion mất deterministic. `palette.ts` bắt buộc neo.
- API trong `src/motion/palette.ts`:
  - `ramp(anchors, n, shape)` → dải màu HSL (gồm 2 đầu neo) — làm bảng phụ cho 1 video.
  - `colorAt(anchors, t, shape)` → màu tại t (0–1) dọc hành trình — **đổi màu theo frame**: `colorAt(MAGENTX, progress(f, at, dur, IN_OUT))`.
  - `gradientCss(anchors, n, dir, shape, alpha)` → `linear-gradient(... in oklch ...)`.
  - `hsl(c, alpha)` → chuỗi CSS có alpha.
  - `MAGENTX = ['#022A32', '#00F7A9']`.
- **Hình dạng đường (`shape`):**
  - `cung` (mặc định): mỗi trục 1 hàm (sin / quadratic / linear) → **giữ hue gốc lâu rồi mới chuyển**. Với MagentX: teal đậm → cyan → mint (hue 190 → 185 → 182 → 179 → 175 → 169 → 161). Đẹp nhất cho gradient brand.
  - `thang`: 3 trục cùng hàm → đường thẳng; với MagentX hue nhảy nhanh sang xanh lá (190 → 172 → 166…), dễ bệt.
  - `em`: smoothstep → dồn màu về 2 đầu, giữa chuyển nhanh.
- **Ứng dụng trong animation (đã dùng ở `MotChu` v3):**
  - Quầng sáng nền "thở" **bằng màu** (t dao động 0.20–0.27, chu kỳ 7s) + quầng phụ (chu kỳ 5s) — chuyển động bằng ánh sáng, không vướng `driftOk`, chu kỳ số nguyên tố không trùng nhịp.
  - Pattern nền (hàng chữ khổng lồ, lưới chấm, chip) dùng **tông giữa** (t 0.45–0.75, alpha thấp) thay vì trắng/mint → nền cùng họ brand, có chiều sâu màu.
  - Bụi bokeh rải ngẫu nhiên-có-hạt-giống dọc nửa sáng của hành trình (t 0.72–1).
  - **Màu nhấn đặc (#00F7A9) vẫn chỉ cho điểm nhấn đã chốt**; poline lo các tông trung gian.
  - Có thể: đổi màu chữ/khối theo cảm xúc từng beat (vd teal lạnh → mint khi "đúng"), gradient động cho nền end card, bảng màu biểu đồ cùng họ (`closedLoop`, `numPoints`).
- **Cảnh giác:** đường giữa 2 màu bổ túc (vd đỏ ↔ xanh) có thể đi qua vùng lạ — xem `ramp()` trước (in ra hoặc làm tờ swatch) rồi mới dùng. Thêm neo thứ 3 để bẻ hướng.

## 2. Chọn bảng màu (Awesome-Palette-Choice)
Khi Việt chưa có màu hoặc cần phương án, gợi ý công cụ theo việc:
| Việc | Công cụ |
|---|---|
| Bảng màu thương hiệu/gradient/minh hoạ có AI gợi ý quanh 1 màu | Huemint (huemint.com) |
| Bảng màu học từ ảnh, phim, nghệ thuật (hợp gu điện ảnh) | Colormind (colormind.io) |
| Tạo nhanh, khoá màu, xuất mã | Coolors (coolors.co) |
| Hoà sắc theo bánh xe (bổ túc, tam giác, bộ bốn) | Adobe Color, Paletton (xem trước tốt nhất) |
| Dải màu có easing trên đường cong Bézier (giống tư duy poline) | ColorBox (colorbox.io) |
| Nhiều màu phân biệt rõ cho biểu đồ/dữ liệu | i want hue, Palx, ColorBrewer (bản đồ) |
| Không cần độc đáo, cần bộ màu chắc chắn | Open Color |
| Bảng màu nghệ thuật/pixel/LCH | CoMiGo palette generator |
- Lời khuyên nền tảng repo dẫn: **Refactoring UI – Building Your Color Palette**. Ý chính: một bảng màu dùng được cần **nhiều sắc độ cho mỗi màu** (xám 8–10 sắc, màu chính 5–10 sắc, vài màu nhấn), định sẵn từ đầu thay vì chế dần; xám nên **pha chút hue của brand** thay vì xám trơn. → Với poline: `ramp(MAGENTX, 8)` chính là bộ sắc độ teal–mint cho cả video.
- **Không tự gửi dữ liệu/ảnh của Việt lên các công cụ online**; chỉ gợi ý để Việt tự dùng.
