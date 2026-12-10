# 05 — Typography Design Library

## Serif vs Sans-serif
| | Sans (neo-grotesk) | Serif italic tương phản cao |
|---|---|---|
| Vai trò ở @ant.lon (OBSERVED) | caption, động từ, thông tin trung tính, headline condensed | từ cảm xúc, tên riêng/brand ("Antonio", "Fine Cut", "Premiere"), từ khóa tutorial ("randomize", "gradient") |
| Cảm giác (INFERRED) | rõ, nhanh, công nghệ | biên tập, sang, "giọng nói" con người |
| Quy tắc phối | Không bao giờ để 2 từ serif liền nhau dài hơn 2 từ; serif thường nhỏ hơn hoặc bằng sans cùng câu nhưng thắng nhờ tương phản hình thái |

## Condensed vs Extended
- **Condensed đậm** cho chữ khổng lồ behind-subject (TOP 5, STACK, PRESET, PROJECT) → nhiều chữ cái lọt khung 9:16 hẹp. (OBSERVED)
- **Extended/rộng** hầu như không thấy ở @ant.lon (OBSERVED: không có trong 12 mẫu). Dùng khi muốn cảm giác tech/luxury ngang.
- Serif "condensed" ở list R01 có vẻ tạo bằng **tracking âm mạnh** chứ không phải font condensed (INFERRED: khoảng cách chữ chạm nhau).

## Bold vs Light contrast
- Caption: Semibold/Bold. Hero: Bold/Black. Serif: Regular italic. → tương phản **trọng lượng + phong cách** cùng lúc. (OBSERVED)
- Gợi ý (INFERRED): giữ tối đa 3 weight trong một video.

## Tracking & Kerning
- Sans: tracking hơi âm (≈ -10 đến -30 trong AE) cho khối chữ chặt. (INFERRED từ khoảng cách chữ)
- Serif list R01: tracking âm sâu (≈ -50 hoặc hơn) — chữ chạm nhau tạo texture biên tập. (INFERRED)
- Animation tracking: không quan sát được tracking animation ở @ant.lon (OBSERVED: không thấy).

## Line height
- Stack nhiều dòng (R10, R08) có leading chặt ~85–95% cỡ chữ; dòng serif nhỏ hơn được "thụt" để tạo bậc thang. (INFERRED)

## Font pairing (công thức)
| Cặp | Dùng cho | Nguồn |
|---|---|---|
| Neo-grotesk Bold + Didone/Editorial serif Italic | Hệ chính | R01–R12 |
| Condensed Black sans + serif italic nhỏ | Behind-subject + chú thích | R04 "TOP 5 / editing habits", "COUNT UP / animation" |
| Serif numeral khổng lồ + sans nhỏ màu | Chapter card | R04 "No.1 / presets inside Pr" |
| Mono/typewriter + sans | Case study / SaaS | @editlobby, @snipzy.ae |
Font miễn phí để thử (INFERRED — tương tự, không phải font gốc): Inter / Inter Display + Instrument Serif Italic hoặc Playfair Display Italic; Anton hoặc Bebas Neue cho condensed.

## Text mask
- Behind-subject: chữ nằm dưới layer người đã cô lập (Object Mask Premiere — OBSERVED R07; trong AE: Roto Brush 3 + duplicate footage trên cùng — INFERRED).
- Stroke trick (R07): layer trước có **Fill off + Stroke Inner** → phần chữ bị người che vẫn hiện viền.

## Outline, shadow, blur, glow
| Hiệu ứng | Ở đâu | Cài đặt gợi ý (INFERRED) |
|---|---|---|
| Soft shadow | caption trắng trên nền sáng | Drop Shadow opacity 30–50%, distance 0–4, softness 20–40 |
| Bloom glow | TOP 5 / STACK / HOOK / randomize | 2–3 lớp: Glow (threshold thấp, radius 30–60) + Gaussian Blur duplicate (60–150) mode Add/Screen |
| Blur (trạng thái) | list mục cũ, chữ đang vào/ra | Gaussian/Camera Lens Blur 8–20 px |
| Outline | R07 stroke inner | Essential Graphics Stroke Inner 2–6 px |
| Light sweep | logo Fine Cut | CC Light Sweep hoặc gradient ramp + track matte |

## Màu sắc & độ tương phản
- VERIFIED (hex trên màn hình R10): **#000057** (navy), **#5938D2** (violet), **#4900FF** (electric blue).
- OBSERVED: trắng tinh cho caption; nền off-white (~#F2F2F2) cho card; đỏ (~#E0201B) cho giá thấp/brand Adobe; xanh lá (~#3BD16F) cho "editors"/thành công. (giá trị ước tính từ ảnh nén — INFERRED)
- Màu mang **nghĩa**, không trang trí: xanh = brand/kỹ thuật, đỏ = cảnh báo/đối thủ/Adobe, xanh lá = tiền/kết quả.
- Tương phản: chữ trắng trên footage đã được **giảm sáng/vignette**; trên card nền sáng dùng xanh đậm hoặc đen.
