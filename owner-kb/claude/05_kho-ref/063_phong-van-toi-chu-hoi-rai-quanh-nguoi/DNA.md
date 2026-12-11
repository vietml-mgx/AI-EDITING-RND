# 063 · Phỏng vấn tối điện ảnh: chữ câu hỏi rải zig-zag quanh đầu + vòng bút xanh + ảnh xếp tầng

- **Nguồn:** https://www.pinterest.com/pin/633387443746645/ · /mavrkstudio/ (board "Pawcast Video Ideas", phỏng vấn đầu bếp "Meet Daoud") · xem ngày 2026-11-11 · Pinterest — tự tìm vòng 3 (talking-head + MG)
- **Loại:** phỏng vấn / chân dung khách hàng + ảnh B-roll · **Thời lượng:** 31.3s · **Khung:** 9:16 (720×1280)
- **Look:** **L30** Phỏng vấn tối, chữ mảnh rải + vòng bút xanh (mới)
- **Tag:** talking-head-mg, phong-van, testimonial, toi, low-key, chu-rai-quanh-dau, chu-hoi-zigzag, cat-theo-tu, vong-but-xanh, ten-gioi-thieu, anh-xep-tang, punch-in-cau-hoi, chu-mong
- **Tờ frame:** `sheet-tong.png` (30 frame cả clip)

## DNA (giữ ≥80% khi làm lại)
1. **Footage:** low-key điện ảnh — nền quán tối gần đen, một nguồn sáng bên, da ấm; người ngồi ghế **toàn thân giữa khung** (wide), đầu ở ~25% cao → **khoảng tối lớn quanh đầu** = chỗ cho chữ.
2. **Giới thiệu tên:** "Meet" sans **regular** trắng ở trái (x 5%, y 46%) + "Daoud" **bold to hơn** lệch phải-xuống, đè lên thân; **vòng elip xanh vẽ tay mảnh** (xanh ~#2E4BD6, nét ~6 px @1080, hai đầu hở chồng nhau) **tự vẽ quanh tên trong ~8 frame** (0.87 → 1.13s). Giữ ~2s.
3. **Câu hỏi rải zig-zag quanh đầu:** "What" (trên trái x 5% y 14%) → "makes" (trên phải x 60% y 18%) → "you" (trái x 5% y 33%) → "a" (giữa y 40%) → "MAVRK?" (wordmark đậm giữa y 47% + elip xanh). Mỗi từ **hiện cắt (0 frame) đúng lúc nói**, cách 0.13–0.33s; chữ sans **regular mảnh** trắng ~5% cao; chỉ từ khoá thương hiệu đậm. Đường đọc chữ Z bao quanh đầu, **không đè mặt**.
4. **Punch-in đúng lúc hỏi:** wide → medium **1.25×** bằng cắt tại frame chữ đầu tiên xuất hiện (24.67s) — chữ và cú cắt cùng một nhịp.
5. **Ảnh xếp tầng:** 4 ảnh (sự kiện đen trắng, vườn, đĩa ăn, chảo paella) vuông, **không viền**, hiện lần lượt **mỗi 0.5–0.6s** từ trên phải xuống dưới trái, chồng mép lên nhau và che một phần người; giữ rồi cắt.
6. **Phụ đề nhỏ:** trắng ~2% cao ở ngực (y ≈ 62%) — rất kín đáo, để chữ câu hỏi là nhân vật.
7. **Nhịp:** 16 cắt / 31.3s (~2s/shot); B-roll full khung (chân dung đầu bếp ngoài phố, quầy bar, món ăn) xen phỏng vấn.
8. **Màu:** đen nâu ~#0D0B0A · da ấm · áo kem hoạ tiết · chữ trắng · **1 nhấn xanh** cho vòng bút (và wordmark).

## Timeline beat
| Thời điểm | Chuyện gì xảy ra |
|---|---|
| 0.0–0.6 | wide, người ngồi |
| 0.6–2.6 | "Meet / Daoud" + elip xanh tự vẽ |
| 3.7–5.5 | medium, phụ đề nhỏ |
| 5.5–7.8 | 4 ảnh xếp tầng hiện từng cái |
| 10.2–15.8 | B-roll chân dung đầu bếp / quầy |
| 16.2–17.5 | "What did MAVRK help you with?" rải quanh đầu |
| 21–23 | ảnh món ăn full khung |
| 24.67–26 | punch-in + "What makes you a MAVRK?" zig-zag + elip |
| 27–31 | trả lời, phụ đề nhỏ |

## Làm lại trong Remotion / CapCut
- Chữ rải: `.mov` premult — mỗi từ là 1 phần tử đặt tay theo frame A-roll (né mặt, soát bằng `npm run xuat -- ghep`), `f` = onset từ (luật neo theo từ), hiện **cắt** (không fade) hoặc fade 2 frame. Be Vietnam Pro 400 cho từ thường, 800 cho từ khoá.
- Elip bút: SVG path elip hở (2 đầu chồng 8–12%), `strokeDashoffset` bằng `WRITE` 8 frame, nét 5–6 px, rung nét nhẹ (jitter ±1 px cố định theo `seed`).
- Ảnh xếp tầng: 4 `<Img>` vuông, mỗi cái vào bằng cắt (hoặc scale 1.04 → 1 trong 4 frame), lệch nhau 12–15% theo đường chéo; CapCut cũng làm được (4 track ảnh).
- Punch-in 1.25× tại onset từ đầu: làm trong CapCut (cắt + scale), không làm trong MG.
- Bản MagentX: xanh bút → mint #00F7A9; "MAVRK?" → "MagentX?" / tên khoá học; hợp testimonial học viên (`testi-byviet`: thẻ câu hỏi).

## Dùng khi nào
Testimonial học viên, phỏng vấn khách hàng, "Meet …" giới thiệu nhân vật, podcast cắt clip có câu hỏi của người phỏng vấn; footage tối có nhiều khoảng trống quanh đầu.
