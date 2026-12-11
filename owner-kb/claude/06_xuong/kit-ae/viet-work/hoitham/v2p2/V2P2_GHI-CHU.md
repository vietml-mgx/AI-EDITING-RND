# V2 · PHASE 2 · NGUYÊN CLIP · lần 1 — 14/11/2026

Việt: "ok chốt cook nguyên clip đi". Dựng đúng look đã duyệt (V2 Phase 1 lần 2) + nhạc "AIMM v3" ghép 46,5 s + bảng cảnh 36 mốc / 19 chuyển cảnh.

## File
- `V2P2_xem-540p.mp4` — **bản xem có tiếng** (nhạc + SFX) để duyệt nhịp, chuyển cảnh, chữ.
- `V2P2_1080p.mp4` — bản 1080p cùng nội dung (để soi chi tiết; chưa phải final).
- `V2P2_DEMO-SHEET.jpg` — 93 khung, mỗi khung cách 0,5 s, có nhãn giây.
- Âm thanh: nhạc + SFX đã trộn, chuẩn **−14 LUFS**, đỉnh −1 dBFS. Stem SFX riêng ở `04_AM-THANH\V2_sfx-stem.wav`.

## Dòng thời gian
| Giây | Cảnh | Chuyển |
|---|---|---|
| 0–0,5 | chữ X MagentX mint phóng to làm **mặt nạ** mở ra màn chat | MASK |
| 0,6–4,3 | MagentX nhắn 3 tin (pop đúng phách), sticker "MagentX" | |
| 4,9 | máy **whip pan** sang phía học viên → "cũng tạm thôi..." | WHIP |
| 7,4–8,6 | 3 ô video tải xong đúng 3 phách | |
| 9,8 | câu chốt bong bóng đỏ + sticker "Result" (11,0 s) | |
| 11,6→12,25 | máy lao vào ô video giữa → **match cut** full khung đúng DROP | MATCH |
| 13,5 | khung khỉ đột co lại thành thẻ (**mask**) lộ bầu trời thật → carousel 13 thẻ + "AI Media *Mastery*." | MASK |
| 17,1 | **whip pan** ngang → cắt nhanh vòng 1 (1 phách / ½ phách): 2 bàn tay, tai nghe, vệt sáng, khung tròn (**match cut**) · 19,6 whip dọc | WHIP / MATCH |
| 24,5 | mây quét (**mask**) → 3 phiếu **dự án thật → thành phẩm** (TVC Nhóm 3 · AI KitKat · Hero Film · Mini TVC · Du lịch thú cưng) | MASK |
| 26,9 | mây quét → cắt nhanh vòng 2 · iris mint (28,2) · khỉ đột → khỉ đột (29,4) · quét chéo mint (30,6) | MASK / MATCH |
| 31,8 | **whip pan** lên → tường thẻ (pill = tên dự án thật), con trỏ chọn thẻ → phóng to | WHIP |
| 34,3 | số liệu 600+ học viên / 11+ thương hiệu (đếm số), đường tăng trưởng đỏ tự vẽ | |
| 36,7 | máy lao vào ngôi sao đỏ → **match cut** vệt sáng máy bay | MATCH |
| 39,2 | **whip pan** lên trời → end card: logo MagentX + "AI Media *Mastery*." | WHIP |
| 41,6–44,1 | thẻ vé "COMMENT ĐỂ NHẬN LỘ TRÌNH HỌC", gõ "MASTERY", **con trỏ bấm gửi đúng cú đánh cuối** | |

## Ghi chú kỹ thuật
- Dựng bằng Remotion (xưởng thử: `src\lab\hoitham\V2Full.tsx`; bản sao `05_SCRIPT\remotion\`). Smart App Control chặn bộ giải mã video của Remotion → dùng trình duyệt giải mã + render chuỗi ảnh, ghép tiếng bằng ffmpeg. Không ảnh hưởng chất lượng.
- Giữ theo đề xuất (Việt chưa trả lời): clip 1 ghi "TVC Team 4", clip 4 / 12A ghi "Level 3"; số liệu 600+ / 11+ lấy từ web magentx.ai; chưa dùng `Bass Drop.m4a`.
- Shot S26 (máy bay) lộ logo đuôi Vietnam Airlines — giữ theo lời Việt "ko cần quan tâm logo".
- Nhạc Suno gói Free (v6-mini) — chỉ để duyệt; chạy ads cần gen lại bằng Pro.

## Cần Việt QC
1. Nhịp tổng + các cú chuyển cảnh (whip / mask / match) đã đủ "bắt mắt" chưa, chỗ nào muốn mạnh / nhẹ hơn?
2. Đoạn chat: tốc độ đọc, cỡ chữ, camera.
3. Cắt nhanh: shot nào muốn đổi / bỏ?
4. End card: nhịp gõ "MASTERY" + cú bấm.

Chốt bản xem → render **final 1080p** + **ProRes 4444** + đóng gói mã nguồn / project.
