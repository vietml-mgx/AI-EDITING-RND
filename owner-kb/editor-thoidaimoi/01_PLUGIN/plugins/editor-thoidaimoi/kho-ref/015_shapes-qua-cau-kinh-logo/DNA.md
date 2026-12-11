# 015 · Motion inspiration – Shapes (logo trong quả cầu kính)

- **Nguồn:** https://www.pinterest.com/pin/933230354044043349/ (tìm từ pin liên quan của 001) · MotionDesigners.Pro · xem ngày 2026-11-09
- **Loại:** logo reveal 7.3s · **Khung:** 9:16 (vật thể giữa khung, dễ chuyển sang ngang)
- **Tag:** toi, full-khung, logo-reveal, cau-kinh, khuc-xa-ong-kinh (lens bulge), hinh-co-ban (vuông/tròn/tam giác), glow-vien, vat-ly-roi, ngan-gon, intro, outro
- **Tờ frame:** `sheet-tong.jpg` (32 frame, đủ chi tiết vì cảnh đơn)

## DNA
1. **Một quả cầu kính** giữa nền đen, viền sáng kem/vàng phát glow, bên trong 3 hình cơ bản màu phẳng: **vuông xanh nhạt, tròn cam, tam giác vàng** — "đồ chơi" của thương hiệu.
2. **Khúc xạ:** khi hình hoặc chữ đi qua mép cầu thì bị **phình/méo như nhìn qua thấu kính**, vùng sáng trắng loá lướt qua bề mặt (specular).
3. **Câu chuyện 7s:** cầu hiện (0.5) → hình nảy, va nhau trong cầu (0.8–1.4) → **logo chữ "Digital Joy"** trắng tròn mềm phình ra sát mặt kính rồi co về (1.4–2.6) → ổn định bố cục logo + 3 hình (2.8–4.7) → chữ tan đỏ cam, viền cầu tối dần (4.9) → hình rơi ra đáy, cầu biến mất (6.1–7.0).
4. **Chuyển động:** nảy có trọng lực (bounce 1–2 lần thật, không phải spring template), xoay nhẹ, quả cầu lắc nhỏ khi bị va.
5. **Màu:** đen + kem (viền) + 3 màu phẳng; chữ trắng.

## Làm lại trong Remotion
- Cầu: div tròn `border` kem + `box-shadow` glow trong/ngoài + gradient specular chạy theo frame.
- Khúc xạ: SVG `feDisplacementMap` với map tròn (radial gradient) áp lên lớp nội dung trong cầu, hoặc scale phình theo khoảng cách tới mép.
- Hình nảy: tính vị trí bằng hàm vật lý theo frame (deterministic, không random) — ngoại lệ bounce vì là DNA ref (Việt chọn).
- Logo chữ: cần logo thật của MagentX/khách (SVG/PNG).

## Dùng khi nào
Logo intro/outro MagentX hoặc thương hiệu khách, sticker động, thẻ chuyển chương có nhận diện.
