# TRAM 2 · bản SaaS — bảng cảnh Việt duyệt (14/11/2026)
9:16 · 1080×1920 dựng / giao 2160×3840 · 30 fps · 1675 frame (55,83 s) · giọng = `TRAM\2\cat_tho.mp4` · nhạc Suno "trap sạch A" drop ở 3,63 s
DNA: ref 021 Flowz (`viet-motion\refs\021_flowz-match-cut\DNA.md`) — mọi vết cắt là match cut (tăng tốc vào cắt, cảnh sau nối đúng tốc độ rồi hãm,
cùng hướng, vật bàn giao cùng vị trí / cỡ, xen nền tối ↔ sáng, bộ hình tròn / viên thuốc / thẻ bo góc). Màu MagentX: teal tối #022A32 ↔ mint nhạt, nhấn #00F7A9.
Chữ: SF Pro Display, chữ thường, từ nhấn mint (không Playfair, không chồng chữ). A-roll: 1–3 từ khoá dưới cằm + gradient tối mềm từ dưới lên.
A-roll vào bằng thẻ bo góc phình phủ khung, ra bằng co lại thành thẻ / viên thuốc / tròn.

| Cảnh | Giây | Frame | Nội dung |
|---|---|---|---|
| A1 | 0,0–3,6 | 0–109 | hook: Trâm mờ → nét · "càng mờ / càng tốt" |
| A2 | 3,6–6,0 | 109–181 | chào · pill "trâm · magentx" |
| M1 | 6,0–8,4 | 181–252 | thẻ gen → dấu "fail" |
| M2 | 8,4–10,7 | 252–322 | 3 pill ✕ góc máy / diễn xuất / đủ thứ |
| M3 | 10,8–13,1 | 322–392 | dải icon chạy ngang + pill "seedance 2.5" |
| A3 | 13,1–15,4 | 392–461 | "chất lượng thấp" |
| M4 | 15,4–18,7 | 461–562 | "đúng ▢ cách" + 2 đồng xu bay |
| M5 | 18,7–24,4 | 562–731 | nháp → tim → gen lại full hd → ≠ (màn hình Higgsfield ghi OBS) |
| M6 | 24,4–27,1 | 731–812 | ví rỗng + thẻ yêu thích tan |
| A4 | 27,1–30,6 | 812–918 | "anh hiếu ▢ bản nháp" · ×5 |
| M7 | 30,6–36,9 | 918–1108 | nháp → nét cùng hình + checklist |
| A5 | 36,9–39,0 | 1108–1171 | "chưa đủ" |
| M8 | 39,0–42,1 | 1171–1264 | biểu đồ: rẻ hơn ≠ ít đi |
| M9 | 42,1–44,2 | 1264–1326 | logo AI MEDIA MASTERY vẽ ra |
| M10 | 44,2–46,7 | 1326–1402 | anh Hiếu tròn + ✕ dùng tool / copy prompt |
| M11 | 46,7–48,9 | 1402–1468 | bảng prompt + kính lúp tìm lỗi |
| A6 | 48,9–52,4 | 1468–1572 | 3 pill: sửa đúng chỗ / thử ít lần / tiết kiệm |
| A7 | 52,4–54,9 | 1572–1646 | CTA "nhắn tin" + bong bóng chat |
| M12 | 54,9–55,8 | 1646–1675 | logo MagentX kết |

Duyệt: bước 1 = tờ styleframe 12 khung + test động 8 s (A1 → A2 → M1), Việt duyệt rồi mới làm hết. → Việt "ok" (14/11 đêm) → dựng hết bằng `jsx\s3_canh.jsx` (chạy sau s1).

## Bản dựng full v1 (14/11 đêm) — vết cắt thật + kiểu khớp
| Cắt | Frame | Kiểu khớp (cảnh trước tăng tốc → cảnh sau nối tốc rồi hãm) |
|---|---|---|
| A2 → M1 | 181 | khung Trâm co thành thẻ video |
| M1 → M2 | 252 | thẻ co dẹt thành viên thuốc = dòng "góc máy" |
| M2 → M3 | 322 | trôi ngang sang trái → dải icon chạy ngang |
| M3 → A3 | 392 | pill "seedance 2.5" phình thành thẻ → khung Trâm phình phủ khung |
| A3 → M4 | 461 | khung Trâm co thành hình tròn → đồng xu |
| M4 → M5 | 562 | đồng xu phình → iris sáng mở ra (M4 kéo dài tới 586 dưới iris) |
| M5 → M6 | 731 | đi lên → ví vào từ dưới |
| M6 → A4 | 812 | viền thẻ yêu thích (đã tan) phình thành khung Trâm |
| A4 → M7 | 918 | khung Trâm co thành thẻ 600×780 |
| M7 → A5 | 1108 | thẻ nét phình thành khung Trâm |
| A5 → M8 | 1171 | khung Trâm co thành thẻ biểu đồ trên |
| M8 → M9 | 1264 | trôi ngang trái → logo AIMM trôi vào |
| M9 → M10 | 1326 | vòng tối nở (iris) → ảnh anh Hiếu tròn |
| M10 → M11 | **1410** (dời từ 1402 cho kịp "copy prompt") | đi lên → bảng prompt vào từ dưới |
| M11 → A6 | 1478 | bảng prompt phình thành khung Trâm |
| A6 → A7 | 1572 | máy đẩy vào tăng tốc → cảnh rộng nối đà đẩy (vết cắt sẵn của bản cắt thô) |
| A7 → M12 | 1646 | khung Trâm co thành chấm tròn → chấm mint co → logo MagentX nở |
M5: màn hình Higgsfield = ảnh chụp tab Seedance 2.5 (lưới "Preview · 480p" có tim + menu Quality 480p/1080p) trong `_AE\higgsfield\`, con trỏ + viền mint là chú thích của mình (không bấm thật).
Higgsfield: trần 30 credit — 10 icon 3D GPT Image 2.6 (2,75 credit / ảnh = 27,5). OBS: chỉ vùng cửa sổ Higgsfield, không bấm gen.
