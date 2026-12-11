# 019 · "Just Create" — kinetic quote + footage/ảnh trong khung

- **Nguồn:** https://www.pinterest.com/pin/1133147956247287649/ · board "Motion Graphics" · xem ngày 2026-11-09
- **Loại:** kinetic typography theo voice 23.7s, chữ đan với footage/ảnh AI · **Khung:** 9:16
- **Tag:** toi, sang, full-khung, den-xam-spotlight, iris-tron-trang, gach-ngang-ve-dan, the-anh-doc, thanh-trang-highlight, tu-do-nhan, footage-sau-chu, tv-color-bars, the-giay-vat-the, chu-khong-lo-zoom-xuyen, tu-chua-noi-xam, theo-tu, quote, fade-trang
- **Tờ frame:** `sheet-tong.jpg` (32 frame), `sheet-chinh.jpg` (0.8 · 2.3 · 3.1 · 4.6 · 6.9 · 7.7 · 9.2 · 13.7 · 16.8 · 19.8s)
- **Dùng lần đầu cho:** kịch bản "MỘT CHỮ" (AI Media Mastery, 2026-11-09)

## DNA
1. **Nền:** đen–xám than có **spotlight** sáng giữa, vignette tối mép, ít grain. Xen pha **trắng xám radial** (sáng giữa, xám mép) làm nhịp ngược màu.
2. **Chữ:** grotesk cổ điển (kiểu Franklin Gothic/Helvetica), **trắng–xám bạc có bóng/vát nhẹ** (hơi 3D), cỡ thay đổi mạnh theo nhấn; **từ chưa nói xám mờ, đang nói trắng rõ** ("and grows **with**"). Thứ bậc nhiều cỡ trong 1 cụm ("your / MASTERPIECES / is / waiting").
3. **Chữ vào/ra theo từng từ** của voice, thay tại chỗ; 1 từ có thể **phóng to xuyên qua** ("a" khổng lồ lao vào máy) để chuyển cảnh.
4. **Chuyển cảnh đặc trưng:**
   - **Iris tròn trắng**: vòng tròn trắng mềm mép nở ra từ giữa → lật sang nền trắng (2.3s).
   - **Gạch ngang vẽ dần** màu xanh dương qua chữ ("~~courage~~") để phủ định/sửa ý (3.1s).
   - **Thẻ ảnh dọc** (ảnh/footage trong khung chữ nhật đứng, bóng đổ) trượt vào giữa nền trắng, chữ nằm **trong** thẻ (4.6s).
   - **Thanh trắng nằm ngang** full bề rộng làm nền cho câu đang nói (7.7s).
   - **TV color bars** làm nền, thẻ giấy trắng chứa vật (cọ, bút, máy ảnh) trượt lên lần lượt (13–15s).
5. **Footage/ảnh:** ảnh AI tượng trưng (quân cờ vua, tượng), footage cận tay vẽ/đàn/viết; chữ đặt **đè giữa footage**, footage tối và có vignette để chữ đọc được.
6. **Nhấn màu:** gần đơn sắc; **1 từ đỏ** ("a simple idea") và **1 nét xanh dương** (gạch ngang). Mỗi màu chỉ 1 lần.
7. **Nhịp:** mỗi cụm 0.5–0.9s; cú chốt "JUST CREATE." nhỏ, hoa, dứt khoát, rồi **fade ra trắng**.

## Xem dày lần 2 (Việt chê bản 1 thiếu chiều sâu) — camera và nền
Tờ: `sheet-day-0-3.6s.jpg`, `sheet-day-3.6-8.4s.jpg`, `sheet-day-11.8-23.6s.jpg`
- **Camera không bao giờ đứng yên:** dolly vào ở hầu hết shot (não 0.1→0.7s, quân hậu 5.9→6.7s, thẻ 4.3→4.6s); đoạn kết **mở cực cận mờ rồi kéo lùi mạnh** lộ toàn cảnh, tiếp tục lùi chậm tới hết.
- **Chữ bay từ sát camera vào:** "isn't about" hiện cực to rồi thu về cỡ thường (0.87→0.99s); "MASTERPIECES" cũng vào từ to.
- **Nhiều tầng sâu:** icon Ai/Ps/Ae mờ trôi tiền cảnh và hậu cảnh, tàn lửa cam, mảnh vỡ bay quanh người ngồi.
- **Nền có pattern:** hàng chữ khổng lồ lặp ("perfection perfection…") rất mờ chạy ngang giữa khung; nét vẽ nguệch ngoạc + thập tự mờ sau quân cờ; TV color bars chuyển dần sang xám; chữ viền khổng lồ mờ sau thẻ vật.
- **Chuyển cảnh:** đốm sáng trắng nhỏ xuất hiện rồi nở thành iris (2.2→2.4s); thẻ trượt vào từ phải đẩy chữ cũ ra trái; thẻ vật trượt ngang/dọc nối đuôi; thanh trắng quét từ trái; kết bằng flash trắng.

## Làm lại trong Remotion
- Iris: div tròn trắng `radial-gradient` mép mềm, scale 0→cover (EXPO_IN→LAND).
- Gạch ngang: div xanh `scaleX 0→1` (WRITE) qua giữa x-height chữ.
- Thẻ ảnh dọc: `<OffthreadVideo>` hoặc ảnh trong khung 3:5, bóng mềm, trượt `GLIDE`.
- Thanh trắng: div trắng full width, chữ đen; từ chưa nói `#9A9A9A`.
- Chữ bạc vát: gradient trắng→xám + text-shadow tối 1–2px.

## Dùng khi nào
Quote/manifesto theo voice, video "so sánh trước–sau", showoff kết quả AI có thông điệp, hook có footage minh hoạ.
