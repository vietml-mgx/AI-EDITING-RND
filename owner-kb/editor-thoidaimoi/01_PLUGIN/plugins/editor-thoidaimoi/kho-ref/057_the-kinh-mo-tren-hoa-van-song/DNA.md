# 057 · Thẻ kính mờ đứng yên trên hoa văn hữu cơ sống

- **Nguồn:** https://www.pinterest.com/pin/737183032798205135/ · /awsmd_com/ (agency UX Awsmd) · "Awsmd - a data-driven UX and design agency in San Francisco" · xem ngày 2026-11-11 · Pinterest — tự tìm vòng 2 (gu Việt)
- **Loại:** poster giá trị loop, 3 cảnh lặp 2 vòng · **Thời lượng:** 11.0s · **Khung:** 1:1 (720×720)
- **Look:** **L10** Glass UI trên ảnh (bản hữu cơ, bão hoà)
- **Tag:** the-kinh, kinh-mo, khuc-xa, vien-chromatic, chu-xoay-doc, nen-song, macro-huu-co, van-soi, chu-neo-qua-cat, cat-deu-2s, loop, gia-tri-thuong-hieu
- **Tờ frame:** `sheet-tong.png` (30 frame)

## DNA (giữ ≥80% khi làm lại)
1. **Nền:** **macro hình hữu cơ** (cánh hoa / vây cá có vân sợi mảnh song song), trôi + uốn chậm **19–75 px/s**; 3 tông: cam #FD8805 / #FC7804 trên xanh trời #94C8DC / #8AC3D7 · xanh tím navy #274569 / #032668 · đào–kem #CB9779 / #D39D84. Vân sợi là texture chính, luôn chuyển động.
2. **Thẻ kính mờ** giữa khung (~45% chiều rộng, tỉ lệ ~3:4, bo góc ~6% cạnh): frosted (nền sau qua thẻ nhoè ~12–20 px), viền sáng mảnh có **vệt chromatic / cầu vồng** ở mép, hình phía sau qua thẻ bị **lệch** (khúc xạ) → đọc ra độ dày kính.
3. **Chữ:** tiêu đề **xoay dọc 90°** ("Clarity", "Depth", "Echo"), sans light trắng, cao ~70% thẻ; dưới là 2 dòng mô tả sans nhỏ trắng ~80% ("Structure shaped by quiet visual intention." …).
4. **Thẻ neo cố định qua cú cắt:** cắt cứng đều ~1.8s (1.93 · 3.73 · 5.53 · 7.43 · 9.23); chỉ nền + chữ đổi; thẻ đứng yên tuyệt đối.
5. **Camera:** không. Chuyển động nằm hết ở nền → "đứng mà sống".
6. **Chiều sâu:** nền sắc nét đang sống · thẻ kính mờ phía trước · hình khúc xạ trong thẻ = lớp thứ 3.
7. **Nhịp:** 3 cảnh × ~1.8s, lặp 2 vòng (Clarity → Depth → Echo).
8. **Màu:** xanh trời #94C8DC / #84BCD3 / #7AB4CC · cam #FD8805 / #FC7804 · navy #274569 / #032668 / #1A3858 · đào #CB9779 / #D39D84 / #C78C68 · chữ trắng.

## Timeline beat
| Thời điểm | Chuyện gì xảy ra |
|---|---|
| 0–1.93 | "Clarity" — cánh cam vân sợi trên xanh trời, trôi trái |
| 1.93–3.73 | "Depth" — vây xanh tím trên navy |
| 3.73–5.53 | "Echo" — cánh đào–kem xếp lớp |
| 5.53–11.0 | lặp lại vòng 2 |

## Làm lại trong Remotion
- Nền: video / ảnh AI macro hữu cơ có chuyển động nhẹ (hoặc dựng bằng SVG nhiều path cong song song dời theo sin lệch pha = vân sợi), Ken Burns 20–60 px/s.
- Thẻ: div `backdrop-filter: blur(16px) saturate(1.3)` + `background: rgba(255,255,255,.10)` + viền 1 px `linear-gradient` trắng → hồng → xanh (giả chromatic); khúc xạ giả = bản sao nền dời 6–10 px, chỉ hiện trong thẻ (clip-path).
- Chữ xoay dọc: `rotate(-90deg)`, Be Vietnam Pro 300; kiểm dấu tiếng Việt khi xoay (dấu không chạm mép thẻ).
- Cắt nền mỗi ~54 frame (1.8s @30) bằng `<Sequence>`; thẻ + khung chữ nằm ngoài sequence (neo).
- Bản MagentX: nền = macro hữu cơ teal–mint (ảnh AI hoặc gradient lỏng poline có vân), 3 giá trị / 3 lợi ích khoá học. Khung 1:1 → 9:16: kéo dài nền, thẻ đặt ở ~40% trên.

## Dùng khi nào
Poster giá trị thương hiệu, 3 điểm chính (3 lợi ích, 3 bước), slide kết, nền cho quote ngắn, carousel IG động.
