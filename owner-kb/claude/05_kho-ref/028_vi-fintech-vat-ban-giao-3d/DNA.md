# 028 · Ví fintech — chuỗi vật bàn giao 3D, lật cạnh (DẠNG 2)

- **Nguồn:** https://www.pinterest.com/pin/333759022408046901/ · board Motion của Philipp · xem 2026-11-10
- **Loại:** promo ví số 22s · **Khung:** 16:9 · **Vết cắt:** 3 cắt cứng + 7 cụm → **DẠNG 2, biến thể "vật bàn giao 3D"**
- **Look:** L05 Kem + xanh lá 3D bóng (kem #FBF4EC, gradient xanh #0E9F6E → #7BE0A6, vật 3D bóng như nhựa)
- **Tag:** match-cut, vat-ban-giao-3d, lat-canh, quat-the, luoi-ke-mo-dau, khung-mo-rong, dien-thoai-3d, o-khoa, cong-tac, kem-xanh-la
- **Tờ frame:** `sheet-tong.png` · `sheet-day.png` (mỗi 0.25s)

## DNA — chuỗi bàn giao
| Giây | Vật | Chuyển sang vật sau bằng |
|---|---|---|
| 0–2.6 | nền kem, **đường kẻ chữ thập** vẽ ra, chữ câu hỏi gõ dần | đường kẻ rút đi |
| 2.85–3.85 | logo 3D xanh xoay ra từ một điểm | – |
| 4.1 | **khung chữ nhật mở rộng**: nền kem co lại thành viền, lộ nền gradient xanh | đổi nền bằng khung |
| 4.35–6.1 | xu và chấm màu bay vòng quanh thẻ ở tâm, lớn dần | cắt (6.3s) |
| 6.35–7.1 | **một thẻ xanh** lộn nhào trên nền kem | thẻ nhân bản |
| 7.35–9.35 | **quạt thẻ** xoè tròn như chong chóng, quay chậm quanh lỗ tròn trắng | quay nhanh dần |
| 9.6–9.85 | quạt thẻ **văng thành tia** | còn lại 1 thẻ |
| 10.1–10.6 | một thẻ xoay tới khi **chỉ còn là một vạch mỏng** (nhìn từ cạnh) | **lật cạnh** |
| 10.85–13.6 | vạch mỏng xoay ra thành **điện thoại**, thẻ UI bay ra khỏi màn hình | cắt (≈13.7s) |
| 13.85–15.35 | ổ khoá mở/đóng, vòng khiên lan ra | thu về vạch mỏng |
| 15.6–17.1 | vạch mỏng → câu chữ + đồng xu xoay | xu thành quả cầu |
| 17.35–18.6 | quả cầu lăn vào làm **núm công tắc**, công tắc bật | – |
| 18.85–21.9 | nền xanh + logo 3D → thu về ô vuông → logo nhỏ + tagline | – |

## Bài học
- **Lật cạnh** là mẹo bàn giao mạnh nhất cho vật 3D: xoay vật tới khi nó chỉ còn 1 vạch (không thấy mặt), đổi vật ở đúng frame đó, xoay tiếp ra. Mắt không thấy chỗ thay.
- Một vật có thể "nhân bản" (thẻ → quạt thẻ) rồi "thu về một" để đổi nhịp.
- Đổi nền bằng **khung mở rộng** (nền cũ co thành viền) thay vì cắt.
- Khung 9:16: quạt thẻ, điện thoại, ổ khoá đều hợp khung dọc; đặt chữ ở 1/4 trên.

## Làm lại trong Remotion
`@remotion/three`: thẻ = `cardGeometry`; quạt = N thẻ `rotateZ(i·θ)` quanh tâm; lật cạnh = `rotation.y → π/2`, đổi mesh tại frame đó (vận tốc xoay giữ nguyên qua điểm đổi); vật bóng = `meshPhysicalMaterial` clearcoat 1.

## Dùng khi nào
Sản phẩm số có vật biểu tượng (thẻ, điện thoại, khoá), chuỗi tính năng ngắn, logo reveal có câu chuyện.
