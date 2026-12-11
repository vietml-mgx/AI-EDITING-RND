# 032 · Apple Music / Moolah — giữ vật, đổi nền theo beat (9:16, DẠNG 2)

- **Nguồn:**
  - Apple Music: https://www.pinterest.com/pin/333759022407840604/ (board Motion của Philipp, 18.4s)
  - Moolah money app: https://www.pinterest.com/pin/933230354041679411/ (MotionDesigners.Pro, 15.9s; tự tìm qua search)
  - Xem 2026-11-10
- **Loại:** promo app 15–18s · **Khung:** **9:16** · **Vết cắt:** 22 và 14 → **DẠNG 2, biến thể "giữ vật, đổi nền"**
- **Hai video dùng chung một khuôn nhịp** (mốc cắt trùng nhau tới 0.1s) → đây là một khuôn dựng dùng lại được.
- **Look:** Apple Music = đen/trắng/đỏ hồng #F2385A; Moolah = L06 khối màu kẹo (trắng, hồng, xanh dương, xanh lá, vàng, đỏ cam)
- **Tag:** doc, match-cut, giu-vat-doi-nen, cat-theo-beat, dien-thoai-3d, tieu-de-2-dong-lech, the-ui-bay-ra, pill-phong-to, promo-app
- **Tờ frame:** `sheet-tong.png` (Apple Music) · `sheet-tong-moolah.png` · `sheet-cat.png` (12 vết cắt Apple Music, 2 cột)

## DNA
1. **Vật không dừng, nền nhảy màu.** Điện thoại 3D tiếp tục xoay, nghiêng, phóng to như không có gì xảy ra; ở mỗi phách nhạc **nền đổi màu tức thì** (đen → trắng → đỏ → trắng…) và nội dung màn hình đổi theo. Vị trí và cỡ của điện thoại hai bên vết cắt giống hệt nhau.
2. **Tiêu đề 2 dòng lệch bậc thang** ("Your music / companion", "Tailored / to you") ở 1/4 trên, **giữ nguyên qua 2–4 lần đổi nền**, chỉ đổi màu chữ cho hợp nền.
3. **Khuôn nhịp (giây):**
   `0.6 · 1.2 · 1.6 · 2.2 · 2.8 · 3.25 · 3.8 · 4.8 · 5.7 · 5.9 · 6.4 · 7.0 · 7.4 · 8.5 · 8.9 · 9.1 · 9.5 · 11.1 · 12.0 · 12.5 · 12.7 → logo giữ khoảng 3s`
   Khoảng cách phổ biến 0.4–0.6s (mỗi phách một cắt), xen cụm 0.2s để tạo đà trước đoạn mới.
4. **Các "vai" của vật:** cận màn hình khoá → điện thoại nghiêng 3D → thẻ UI bay ra khỏi màn hình → pill thanh tab phóng to → danh sách thành dải 3D nghiêng → lưới thẻ màu rơi → điện thoại chính diện.
5. **Mở và kết:** mở bằng chữ nhỏ trên đen ("This is" / "Introducing") → logo bật ra trên trắng; kết logo trên nền màu, giữ 3s.

## Bài học
- Biến thể dễ làm nhất của DẠNG 2: **không cần thiết kế vật bàn giao**, chỉ cần 1 vật chuyển động liên tục và một bảng màu nền để nhảy.
- Luôn cắt đúng phách; hỏi BPM nhạc trước (luật xưởng). 120 BPM = 15 frame mỗi phách ở 30fps.
- Bản ngang: điện thoại lệch một bên, tiêu đề bên còn lại.

## Làm lại trong Remotion
Một hàm chuyển động liên tục cho vật (xoay, scale theo frame, không biết gì về vết cắt) + mảng `BEATS` (frame cắt) → màu nền và nội dung màn hình tra theo chỉ số beat. Màu nền lấy từ poline (`ramp`) hoặc bảng màu brand.

## Dùng khi nào
Promo app, giới thiệu khoá học trên điện thoại, video theo nhạc 15s, khi có nhiều màn hình cần khoe nhanh.
