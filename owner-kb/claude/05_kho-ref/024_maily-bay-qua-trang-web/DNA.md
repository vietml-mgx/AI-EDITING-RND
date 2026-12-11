# 024 · Maily — camera bay trên trang web như đường băng (DẠNG 1)

- **Nguồn:** https://www.pinterest.com/pin/333759022406823529/ · board Motion của Philipp · xem 2026-11-10
- **Loại:** giới thiệu template web 14.6s (chuyển động 0–8.3s, sau đó giữ hình) · **Khung:** 5:4 (720×576) · **Vết cắt:** 0 → **DẠNG 1, biến thể "bay trên mặt phẳng nội dung"**
- **Look:** L02 Trắng tối giản + xanh trời (trắng, gradient #3FA9FF → #BFE3FF, phong bì 3D trắng, pill màu kẹo)
- **Tag:** lien-mach, camera-3d, fly-over, trang-web-3d, motion-blur, dof, chu-khong-lo-dung-dung, pull-out
- **Tờ frame:** `sheet-tong.png` · `sheet-day.png` (mỗi 0.25s) · `sheet-chinh.png`

## DNA
1. **Nội dung phẳng dài đặt nằm như mặt đất.** Cả trang landing page nghiêng khoảng 60–70°, camera bay thấp phía trên, lướt tới qua từng section: hero → pricing → pill phân loại → testimonial → "Works with your favorite tools" (icon bay lên khỏi trang) → FAQ → bảng giá → chữ **MAILY khổng lồ dựng đứng** ở cuối đường.
2. **Một cú máy:** 0–5.6s bay tới (mỗi section khoảng 0.7s), 5.6–7.6s **lùi vọt ra xa** thấy cả trang là một dải dài, trang dựng đứng lại và cuộn về đầu, 7.85–8.6s hạ cánh chính diện vào hero, phong bì 3D trôi quanh.
3. **Quang học:** nhoè chuyển động mạnh theo hướng bay, DOF nông (mép gần và xa đều mờ), vật gần lướt sát ống kính.
4. **Chữ đi theo camera:** tiêu đề section in đậm nghiêng nằm ngay trên mặt trang, đọc được khi camera lướt qua.

## Bài học
- Có sẵn một bố cục phẳng dài (trang web, timeline, danh sách module, bảng giá) thì **đừng cắt nó ra**: nghiêng nó thành mặt đất rồi cho camera bay qua.
- Kết bằng cú lùi ra + dựng đứng cho người xem thấy toàn cảnh rồi mới chốt.
- Khung 9:16: hợp hơn bản gốc vì trang web vốn dọc; bay từ dưới lên, kết bằng trang dựng đứng phủ khung.

## Làm lại trong Remotion
`@remotion/three`: trang = 1 plane dán ảnh chụp trang (hoặc nhiều plane từng section), `keyedCamera` bay dọc trục; chữ khổng lồ = plane dựng đứng cuối đường; nhoè = tách lớp blur theo tốc độ. Bản 2.5D: CSS `perspective` + `rotateX(65deg)` + `translateY` theo frame.

## Dùng khi nào
Giới thiệu website, landing page, khoá học nhiều module, lộ trình, bảng giá; mở đầu "tour" sản phẩm.
