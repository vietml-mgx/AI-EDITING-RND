# 048 · Chữ tan rồi tụ theo quỹ đạo cong trên footage đen trắng

- **Nguồn:** https://www.pinterest.com/pin/458522805836226709/ · đăng bởi /x_cdrc/ · tiêu đề "Where is my mind? → Type in motion on footage." · xem ngày 2026-11-11 · Pinterest — tự tìm (gu Việt: chiều sâu, mềm, texture)
- **Loại:** chữ động trên footage, mood/lyric · **Thời lượng:** 24.0s · **Khung:** 9:16 (540×960)
- **Look:** L20 Chữ trong sương (mới)
- **Tag:** footage-that, anh-den-trang, chu-trang, quy-dao-chu, vet-cung-mong, tan-tu, chu-dien-tung-ky-tu, khong-cat, cham-lien-tuc, nhan-mono-mep, lyric, quote
- **Tờ frame:** `sheet-tong.png` (30 frame) · `sheet-day-0-3.7s.png` (mỗi 0.4s, phóng to vùng chữ)

## DNA
1. **Nền:** footage đen trắng tối (#0B0B0B – #303030) quay qua cửa sổ tàu/xe: mây gần như đứng, mặt hồ, cột/cây tiền cảnh lướt qua nhanh → **parallax tự nhiên của footage**; pan đo được ~40–120 px/s.
2. **Chữ:** "Where is my mind" — sans tròn chữ thường trắng #FAFAFA, **nhỏ** (~70–80 px@1080 mỗi ký tự), từng **ký tự tách rời** bay theo quỹ đạo cong riêng, xoay nhẹ, rồi tụ lại đúng chỗ, rồi tan tiếp. Chu kỳ tan–tụ ~6–8s; ngay cả lúc đọc được, các ký tự vẫn nhích.
3. **Vết cung mỏng:** mỗi ký tự kéo theo một đường cung hairline trắng (1 px, 60–80%) dài ~¼ vòng, mờ dần ở đuôi → thấy được **quỹ đạo**, cảm giác vật trôi trong chất lỏng. "r" và "e" xoay quanh nhau trong một vòng tròn mảnh.
4. **Khung poster:** chữ mono cực nhỏ chạy dọc hai mép + chấm nhỏ hai bên giữa khung → có cấu trúc mà không cần lưới.
5. **Không cắt** trong 24s; chuyển động duy nhất là trôi — đúng nghĩa "không bao giờ dừng".
6. **Màu:** đen trắng hoàn toàn: nền #0B0B0B / #171717 / #272727, chữ #FAFAFA.

## Timeline beat
| Thời điểm | Chuyện gì xảy ra |
|---|---|
| 0–0.5 | câu gần đủ hình "Where is my mind" |
| 0.5–2.5 | ký tự tách, bay theo cung, "r–e" quay vòng |
| 2.5–3.7 | ký tự trôi về gần chỗ, tạo hình câu mới lệch |
| 4–24 | lặp tan–tụ, footage chạy liên tục (cột điện, cây, hồ, hàng rào tiền cảnh lướt qua) |

## Làm lại trong Remotion
- Mỗi ký tự: vị trí gốc + offset cung/Lissajous (bán kính 40–160 px, chu kỳ 5 / 7 / 11s, lệch pha theo `seed(i)`) × "độ tan" d(t) (`IN_OUT`, 0 khi tụ).
- Vết cung: SVG path nối vị trí của ký tự trong 0.3–0.5s trước (lấy mẫu 6–10 điểm), stroke 1–1.5 px, `stroke-opacity` giảm về đuôi.
- Footage: `<OffthreadVideo>` + `filter: grayscale(1) contrast(1.1) brightness(.7)`. Chữ không đè mặt người (luật cứng 1) — dùng cho B-roll phong cảnh.
- Tiếng Việt: dấu là "ký tự" riêng dễ bay lệch khỏi chữ gốc → tách theo âm tiết hoặc giữ dấu dính với chữ cái gốc.

## Dùng khi nào
Quote suy tư, lyric chậm, intro mood, chữ trên B-roll phong cảnh của Việt, kết video "để lại câu hỏi".
