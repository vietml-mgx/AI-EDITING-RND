# 013 · Gucci brand story (EarnEdits — kể chuyện thương hiệu)

- **Nguồn:** https://www.pinterest.com/pin/1086986060084753981/ (tìm từ pin liên quan của 001) · EarnEdits · xem ngày 2026-11-09
- **Loại:** brand story/case study 46.6s theo voice-over, kết bán project AE · **Khung:** 9:16
- **Tag:** sang, full-khung, nen-theo-chu-de (mây, sọc, vải, tủ locker, bàn làm việc), chu-hoa-condensed-trang, cutout-sticker, counter-lat-so, bao-cu, highlight-but-da, giay-ghi-chu, bang-dinh-vang, the-mau-dac, caption-nho-pill, vat-the-that, ke-chuyen, case-study, brand-story, cta
- **Tờ frame:** `sheet-tong.jpg` (32 frame), `sheet-chinh.jpg` (1.6 · 10.5 · 15.0 · 28.5 · 37.5s)

## DNA
1. **Mỗi câu một "bàn dựng" có chủ đề**, nền là ảnh chất liệu thật hợp ý: phố nhìn từ trên + mây (1990s), cọc vali giấy (hàng rẻ), sọc xanh đỏ Gucci, trời mây (thời trang), **sọc xanh trắng** (chân dung), báo cũ, tủ locker xanh (bảng điểm doanh số), bàn làm việc + lịch + laptop (quyết định), bảng kẹp giấy, nền cam đặc, khăn picnic đỏ (CTA).
2. **Tiêu đề:** chữ hoa **condensed cực đậm trắng** (kiểu Anton/Druk) chiếm gần hết bề ngang, có bóng mềm; vật thể (khinh khí cầu Gucci, vali) **xuyên qua/che một phần chữ** → chữ và vật đan lớp.
3. **Người thật cắt nền** (sticker) đứng giữa nền sọc + **counter số lật kiểu bảng điểm** ("33 / YEARS OLD") + tên viết tay vàng.
4. **Bằng chứng giấy tờ:** báo in đen trắng có câu được **tô highlight cam** từng dòng theo voice; giấy ghi chú dán tủ có chữ đỏ viết tay ("SALES ↑ Ray", "$230 million → $3 billion"), dấu A+ khoanh; nhãn **băng dính vàng viền đen nét đứt** ("IT SAID YES TO EVERYTHING").
5. **Caption:** dòng phụ đề nhỏ trắng trong **pill đen mờ** cố định giữa dưới, chạy theo voice suốt video (khác chữ tiêu đề).
6. **Footage tư liệu:** cảnh lưu trữ (Gucci Archive), túi, cửa hàng — tối, ấm, chữ serif trắng mảnh đè lên.
7. **Nhịp:** đổi bàn dựng khoảng 1.5–3s; vật thể bay vào/trượt vào với bóng thật; push-in chậm.
8. **Màu:** theo từng bàn dựng; chữ chủ đạo trắng, nhấn đỏ/vàng/cam.

## Làm lại trong Remotion
- Nền chất liệu: ảnh thật/AI gen (`public/bg/`) + Ken Burns.
- Chữ condensed khổng lồ: **Anton** + bóng mềm; vật thể đè lên nửa chữ = 3 lớp (nền → chữ → vật PNG cắt nền).
- Counter lật số: 2 ô số, mỗi số lật `rotateX` (STAMP) — số phải là số thật Việt đưa.
- Highlight bút dạ: div cam `scaleX 0→1` theo từng dòng (WRITE) đặt sau chữ báo.
- Băng dính vàng: div vàng `#F5C518` viền nét đứt đen + chữ đen đậm, xoay ±2°.
- Pill caption: lớp riêng, chữ Be Vietnam Pro 600 trắng, nền `rgba(0,0,0,0.55)`.

## Dùng khi nào
Case study thương hiệu, câu chuyện thành công của học viên/khách MagentX, giải thích chiến lược marketing, "tại sao X thành công".
