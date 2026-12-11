# DNA Việt chọn: 2 + 3 (kèm yêu cầu "dùng 3D camera có chiều sâu tiêu cự")

## Ref 2 · Secureframe (kho ref 027, look đích MagentX)
- Đổi tông theo nghĩa: phần "vấn đề" màu hổ phách trên nền tối → chuyển teal khi sang "giải pháp".
- Nền gần đen teal, lưới ô vuông rất mờ, quầng aurora teal lớn trôi chậm, bụi sáng li ti.
- Panel UI đặt nghiêng trong không gian, nửa xa mờ (DOF). Kết bằng logo + nút CTA, con trỏ tới bấm.

## Ref 3 · "Everything starts with a cursor" (Pinterest, board Philipp)
- Con trỏ lime là nhân vật chính. Quầng lime trên nền tối. Vòng cung mảnh quanh chủ thể.
- Dashboard tối nhấn lime. Chữ nhỏ giữa khung, 1 từ được tô.

## Đã áp vào BẬT ĐÈN thế nào
| DNA | Chỗ dùng trong video |
|---|---|
| Hổ phách → teal (ref 2) | Đèn bật ở frame 170 bằng 1 cung sáng hổ phách + quầng ấm; đúng lúc nhạc vào (frame 200) cả không gian chuyển teal |
| Lưới mờ + aurora + bụi (ref 2) | Hàm `stage()` trong kit.jsx, dùng cho cả 3 cảnh tối |
| Panel nghiêng có DOF (ref 2) | 4 panel bước xoay 17°, nằm gần máy hơn preview 420 px; rack focus panel ↔ preview mỗi bước |
| Con trỏ là nhân vật (ref 3) | Con trỏ "bạn" tag lime: chỉ kéo / rê suốt phim, click đúng 1 lần ở frame 880 |
| Vòng cung mảnh (ref 3) | 3 vòng trim path xoay chậm sau chủ thể, đi theo máy |
| Lime trên nền tối (ref 3) | Viền panel active, playhead, nút lộ trình, giá 599K, nút CTA |
| 3D camera + chiều sâu tiêu cự (Việt dặn) | Camera AE thật (zoom 1870 ≈ 35 mm), DOF bật, khẩu 60–120; đẩy máy xuyên vào preview, boom dọc đường ống, whip vào thư viện |

Ba ref còn lại (1 kính trong không gian đen, 4 dashboard tối, 5 chữ serif nghiêng) không dùng làm DNA chính.
