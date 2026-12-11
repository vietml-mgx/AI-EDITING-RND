# 002 · Money / Decisions (vàng – đen sang trọng)

- **Nguồn:** https://www.pinterest.com/pin/1111544751791075692/ · Dhyaan Motion Media ("Short But Sweet") · xem ngày 2026-11-09
- **Loại:** quote typography 5.8s, full khung · **Khung:** 9:16 (720×1280)
- **Tag:** toi, full-khung, vang-kim-loai, blackletter, zoom-xuyen, blur-chuyen-canh, vat-the-that (tiền giấy, đồng xu), da-den-texture, duong-chi-vang, chu-dien-tung-ky-tu, quote, sang-trong
- **Tờ frame:** `sheet-tong.jpg` (32 frame, cả clip), `sheet-chinh.jpg` (0.1 · 1.9 · 2.4 · 4.6s)

## DNA
1. **Nền:** đen có texture da/giấy nhám, mép tối. 1–2 đường chỉ vàng mảnh cong vắt ngang khung (như đường may), có đoạn nét đứt.
2. **Camera:** push-in chậm vào chữ đầu (0→1.8s, chữ to dần khoảng 2×). Chuyển cảnh **zoom xuyên qua chữ**: chữ phình cực lớn, blur mạnh thành bokeh vàng, lộ cảnh sau (2.0–2.7s). Vật thể (tờ tiền) trượt chéo qua khung ở đầu clip.
3. **Chữ:** từ khoá dùng **blackletter/gothic** chữ hoa trang trí (M, D có đuôi uốn), **vàng kim loại** (gradient vàng sáng → nâu, có bóng nổi). Câu phụ dùng serif hẹp, màu xám bạc/kem, nhỏ, đứng sát trên-phải từ khoá ("is the sixth sense", "and you can't make"). Dòng cuối "without it." trắng, chữ hẹp.
4. **Chữ vào:** từ khoá chốt **điền từng ký tự theo thứ tự lộn xộn** (D…o…s → "Decisions") rồi mới đủ. Chữ phụ fade nhanh.
5. **Bố cục:** khối chữ giữa khung, từ khoá to chiếm khoảng 60–70% bề ngang, chữ phụ treo ở góc trên-phải từ khoá (kiểu "kicker").
6. **Đồ hoạ / vật thể:** ảnh vật thật cắt nền (tờ tiền phủ vàng, đồng xu Bitcoin vàng góc trên phải), có bóng đổ, nằm sau chữ.
7. **Nhịp:** 0–1.8 câu 1 + push · 1.8–2.7 zoom xuyên + blur sang cảnh 2 · 2.7–3.3 vật thể (tiền) lật ra · 3.3–3.8 từ khoá điền ký tự · 3.8–5.8 giữ yên đọc (khoảng 2s).
8. **Màu:** đen #0A0A0A · vàng kim #C9A24A → #F3D98A · kem/xám bạc cho chữ phụ · không có màu khác.

## Làm lại trong Remotion
- Cần **font blackletter có đủ dấu tiếng Việt** (chưa có trong VIỆT POP → phải tìm, kiểm cmap, hỏi Việt). Gần nhất hiện có: Fraunces Italic cho chữ uốn.
- Vàng kim loại: `background: linear-gradient` + `background-clip: text`, thêm highlight chạy chéo, bóng đổ tối.
- Zoom xuyên: scale chữ 1→6 trong 8–10 frame (EXPO_IN) + blur tăng, crossfade cảnh sau đang scale 1.15→1 (CAM_IN).
- Điền ký tự lộn xộn: thứ tự hiện lấy từ `seed()`.
- Ảnh vật thật: cần PNG cắt nền trong `public/` (không bịa logo/tiền thật cho khách; dùng vật trung tính).

## Dùng khi nào
Quote, câu chốt về tiền/giá trị/đẳng cấp, ads sản phẩm cao cấp, intro sang trọng.
