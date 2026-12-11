# 023 · Island "new direction" — một vật đổi vai liên tục (DẠNG 1)

- **Nguồn:** https://www.pinterest.com/pin/333759022406628423/ · board Motion của Philipp · xem 2026-11-10
- **Loại:** teaser thương hiệu (Enterprise Browser) 15s · **Khung:** 16:9 · **Vết cắt:** 0 (dò tự động) → **DẠNG 1, biến thể "vật dẫn đường"**
- **Look:** L05 Kem + xanh lá (kem #EFE9E4, xanh rêu #0E4A3A, ảnh bãi biển hoàng hôn)
- **Tag:** lien-mach, vat-dan-duong, ruy-bang, chu-tren-duong-cong, pill, chong-the-3d, sans-serif-italic, kem-xanh-reu
- **Tờ frame:** `sheet-tong.png` · `sheet-day.png` (mỗi 0.25s) · `sheet-chinh.png`

## DNA
Cả clip là **một vật duy nhất đổi vai 6 lần**, không cắt:
| Giây | Vật đang là gì | Chữ |
|---|---|---|
| 0–2.1 | chồng **tấm phẳng** nhìn từ cạnh, tách lên trên và xuống dưới, chừa khe giữa cho chữ | "This *isn't* a step" hiện từng từ |
| 2.1–2.6 | camera nghiêng, một tấm xanh **quét ngang phủ khung** | – |
| 2.85–4.6 | tấm xanh thành **ruy băng** uốn như sóng | "in the *right direction*" chạy **dọc theo ruy băng** |
| 4.85–5.6 | ruy băng duỗi thẳng thành dải ngang, co lại thành **viên thuốc** | chữ nằm yên trong pill |
| 5.6–7.35 | pill đứng yên, con trỏ tròn tới bấm, pill nghiêng 3D có nhoè | – |
| 7.6–9.6 | pill xoè thành **chồng màn hình 3D** quay quanh trục | "This is an entirely" |
| 9.85–12.1 | chồng màn hình gập lại thành **một cửa sổ trình duyệt** (ảnh bãi biển) trên nền xanh | "*new direction*" |
| 12.35–15 | cửa sổ phình phủ khung thành **nền**, nhoè dần | "The *Enterprise* Browser" → logo |

- **Chữ:** sans mảnh + **1 từ serif italic** làm nhấn trong mỗi câu. Chữ than trên kem, kem trên xanh.
- **Nhịp:** mỗi vai 1.5–2.5s; chuyển vai luôn qua một pha nhoè chuyển động ngắn (3–5 frame).

## Bài học
- Dạng 1 không cần thế giới 3D lớn: chỉ cần **một vật** và danh sách "vai" của nó. Viết bảng vai trước khi code.
- Chữ chạy theo đường cong (SVG `textPath`) đi cùng ruy băng là điểm ăn tiền.
- Khung 9:16: ruy băng uốn theo chiều dọc (chữ S đứng), pill nằm ngang giữa khung, chồng màn hình xoè dọc.

## Làm lại trong Remotion
SVG path cho ruy băng (animate điểm điều khiển) + `textPath`; pill = cùng path khi duỗi thẳng, bo tròn; chồng thẻ = CSS 3D `rotateX` lệch pha từng thẻ; nhoè ngang bằng `feGaussianBlur stdDeviation="x 0"`.

## Dùng khi nào
Teaser 10–20s một thông điệp, mở đầu video dài, câu slogan cần cảm giác "dẫn đường".
