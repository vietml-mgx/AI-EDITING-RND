# 046 · Poster parallax — cutout đen trắng, tiền cảnh nhoè, camera kéo lùi, bút dạ vàng

- **Nguồn:** https://www.pinterest.com/pin/636063147404530938/ · đăng bởi /animatorsoasis/ · tiêu đề "Motion Design Poster | Motion Graphics Parallax | Lion" · xem ngày 2026-11-11 · Pinterest — tự tìm (gu Việt: chiều sâu, mềm, texture)
- **Loại:** poster động / quote ẩn dụ ("Be a lion among sheep"), loop · **Thời lượng:** 8.1s · **Khung:** 9:16 (486×864)
- **Look:** L21 Collage đen trắng + bút dạ vàng (mới)
- **Tag:** sang, collage, cutout-sticker, anh-den-trang, parallax, chieu-sau, dof-tien-canh, pull-back, haze, but-da-vang, nhan-giay, chu-tay, quote, khong-cat, loop
- **Tờ frame:** `sheet-tong.png` (30 frame) · `sheet-day-0-5s.png` (mỗi 0.25s: đẩy vào → kéo lùi → nét vàng)

## DNA
1. **Không gian:** nền trắng #FCFBFB; vật là **ảnh cắt nền đen trắng** (cừu, sư tử) đặt nhiều lớp z: cừu tiền cảnh cực lớn sát camera (nhoè ~30–45 px@1080) · đàn cừu giữa nét · sư tử đen ở tâm · đàn cừu nhỏ phía xa mờ nhẹ + bạc màu (haze trắng = chiều sâu khí quyển).
2. **Camera 2.5D (đo dời khung):** đẩy vào/lên 0.5–1.5s (−216 → −108 px/s), gần như dừng ~0.5s khi cừu tiền cảnh lấp khung (nhoè), rồi **kéo lùi** 2.5–4.5s (đỉnh ~290 px/s, sau đó 70–125 px/s) — cừu tiền cảnh trượt xuống khỏi đáy khung, lộ sư tử giữa đàn; sau đó **trôi 18–36 px/s đến hết** (không đứng hẳn).
3. **Parallax:** tiền cảnh dời nhanh ~3–4× lớp giữa; lớp xa ~0.3×.
4. **Nhấn màu một cú:** nét **bút dạ vàng** (#FAE578 → #F5D23A) quét nhiều nét song song theo hàng (lệch ~2–3 frame mỗi nét), tô lên sư tử và nền sau trong 4.0–4.75s, rồi phai về đen trắng (5.0–5.2s).
5. **Chữ:** dòng chữ tay đỏ (~#C8352B) "Be a lion among sheep" trên **mẩu băng giấy dán** kem #EAE4D7 ở trên khung, nhỏ (~1/3 bề ngang).
6. **Không cắt:** một cú camera liền + loop (frame 0 bắt đầu giữa nhịp tô vàng).
7. **Màu:** trắng #FCFBFB · xám ảnh #B9B7B8 → #3B3738 · vàng dạ #FAE578 / #F5D23A · đỏ chữ tay ~#C8352B · giấy #EAE4D7.

## Timeline beat
| Thời điểm | Chuyện gì xảy ra |
|---|---|
| 0–0.75 | (đầu loop) toàn cảnh còn vệt vàng |
| 0.75–1.5 | đẩy lên/vào cừu tiền cảnh |
| 1.5–2.4 | cừu lấp khung, nhoè, gần như đứng |
| 2.5–4.0 | kéo lùi, cừu tiền cảnh trượt ra khỏi đáy, lộ sư tử + băng giấy chữ |
| 4.0–4.75 | nét dạ vàng quét từng hàng |
| 5.0–8.0 | giữ toàn cảnh, trôi khẽ, vàng phai về đen trắng |

## Làm lại trong Remotion
- Dễ nhất trong nhóm ref mới: mỗi lớp là ảnh PNG cắt nền (`staticFile`) đặt theo thế giới x/y/z như `HookChieuSau`; camera y/z bằng `monotone()` (vận tốc liền); blur = `cocBlur(z)` với trần 40–50 px cho tiền cảnh.
- Nét dạ: div bo tròn vàng `mix-blend-mode: multiply`, `scaleX` 0 → 1 bằng `WRITE`, stagger 2 frame, mép răng cưa nhẹ (SVG turbulence displacement).
- Băng giấy: div kem xoay −2°, bóng mềm; chữ tay tiếng Việt cần font có dấu (hỏi Việt) — tạm dùng Fraunces Italic đỏ.
- Ảnh AI cutout (đen trắng) làm nhân vật ẩn dụ — hợp mảng phim AI của MagentX.

## Dùng khi nào
Quote/ẩn dụ (người khác biệt giữa đám đông), hook ảnh AI, poster động, thumbnail động, intro câu chuyện.
