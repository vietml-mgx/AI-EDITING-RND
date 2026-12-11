# 037 · Tường TV CRT — camera 3D bay vào màn hình

- **Nguồn:** https://www.pinterest.com/pin/678988081359349943/ · Việt gửi cho brief MV MagentX · xem 2026-11-10
- **Loại:** loop thương hiệu (branding) · **Khung gốc:** **4:5** (740×920, 15 s) · **camera ĐỨNG YÊN** — bản MagentX (MV) tự thêm camera 3D bay + zoom xuyên màn hình
- **Look:** L17 MV đơn sắc + giấy
- **Tag:** tv-crt, khong-gian-3d, zoom-xuyen, static, scanline, chieu-sau, hook
- **Tờ frame:** `sheet-tong.png` (30 frame). Lưới ~3×4 TV CRT xếp sát; mỗi màn chiếu 1 footage riêng, **đổi clip lệch nhịp nhau** (không đổi đồng loạt); 2 TV cố định hiện logo thương hiệu (chữ đỏ / chữ xanh rêu) làm mỏ neo; tông phim ấm, viền TV tối.

## DNA (bản gốc)
0. **Bản gốc là lưới TV tĩnh**: nhịp đến từ việc từng màn đổi clip lệch nhau; logo nằm cố định ở 2 màn. Phần 1–3 dưới là bản MagentX mở rộng.
1. **Không gian:** một bức tường TV CRT xếp chồng (cột lệch nhau, cỡ TV khác nhau, xoay nhẹ), nền đen.
2. **Màn hình:** bật dần theo nhịp, hiện nhiễu sóng, chữ cái hoặc ảnh. Có scanline, viền tối và vệt sáng phản chiếu trên kính.
3. **Camera:** lùi xa rồi lia theo nội dung, cuối cùng lao thẳng vào 1 màn hình. Cảnh sau chính là nội dung trong màn hình đó.

## Bài học (dựng bằng CSS 3D)
- `perspective P` + world `translateZ(P) rotateX rotateY translate3d(-cam)`: vật ở z sẽ có tỉ lệ `P/(cam.z − z)`.
- Muốn tường phủ kín khung ngay từ đầu thì cần đủ cột: bề ngang tường × P/cam.z phải lớn hơn 1080.
- Nhiễu sóng để tối (opacity ~0.5) cho chữ cái và ảnh sáng nổi lên. Nếu không, cả tường sáng đều, mất điểm nhìn.
- Khi zoom xuyên, camera tăng tốc (ease-in) vào cú cắt; cảnh sau nhận đà bằng scale 1.35 → 1 ease-out.

## Dùng khi nào
Intro MV, hook "nhiều nội dung", chuyển giữa các phần, giới thiệu kênh/brand.
