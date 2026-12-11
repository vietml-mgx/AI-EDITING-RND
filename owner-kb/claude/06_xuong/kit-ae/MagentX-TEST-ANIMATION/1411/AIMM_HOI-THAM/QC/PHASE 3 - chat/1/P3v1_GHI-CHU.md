# PHASE 3 · CHAT · lần 1 (14/11/2026)

**Việt chốt trước khi làm:** bóng teal + glow mint · thanh tiêu đề lộ khi lùi máy · **camera 3D mạnh** · nền doodle icon nét mảnh tự vẽ.

## File
- `P3v1_STYLEFRAME.jpg` — 6 khung chính (lấy thẳng từ đoạn animation, đúng mốc giây Phase 2).
- `P3v1_DUONG-MAY.jpg` — 39 khung cách nhau 0,3 s để xem đường máy + nhịp bật tin (0 → 11,37 s).

## Đã làm
- **3D thật** (three.js): mỗi bóng chat là một khối bo góc có độ dày + vát cạnh, nổi lên khỏi nền, đổ bóng mềm xuống nền; DOF thật (lấy nét theo tin mới nhất), bloom cho glow mint, bụi sáng bokeh trôi trước ống kính.
- **Bóng chat:** MagentX teal `#127480 → #0A4A53` + quầng mint, 2 dấu tích mint (đã xem) · học viên xám-teal tối · chữ SF Pro Display, câu chốt Bold IN HOA phát sáng.
- **Nền:** hoạ tiết doodle tự vẽ (máy quay, clapper, cuộn film, play, sparkle AI, tai nghe, X MagentX 3 mảnh, mic, bóng đèn, nốt nhạc, tim, bóng chat), mờ ~8 %.
- **Thanh tiêu đề:** "Học viên Level 3 · AI Media Mastery · đang hoạt động" (đây là màn hình của MagentX) + nhãn "Hôm nay" — chỉ thấy rõ khi máy lùi toàn cảnh ở 3,8 s.
- **Nhịp (khớp nhạc Phase 2 lần 2):** mỗi tin bật đúng phách (bắt đầu 2 frame trước phách, nảy ≤ 4,5 %). Album 3 video: cả 3 ô hiện cùng lúc ở trạng thái "đang tải" (tối + vòng xoay), đúng từng phách 7,65 · 8,11 · 8,59 s ô đó sáng lên + nảy. Câu chốt 9,54 s.
- **Camera:** sát + nghiêng mạnh, chạy theo tin mới → 3,8 s lùi toàn cảnh (lộ tiêu đề) → lia vào album, quét ngang → đẩy vào câu chốt → 10,94 s **dive** xuyên vào video giữa (khỉ đột VR) tới khi phủ kín khung ở 11,37 s → **cắt sang shot S35 đúng drop 11,42 s** (S35 sẽ bắt đầu ở cỡ 109 % rồi đẩy tiếp vào cho liền mạch).

## Ghi chú kỹ thuật
- After Effects đang mở project TRAM 2 SaaS của phiên làm việc khác → không chạy script vào AE kẻo phá việc đó. Đoạn chat dựng bằng **Remotion + three.js** (xưởng thử), xuất **ProRes 4444 + MP4**; ghép showcase + end card (Phase 4) có thể làm trong AE khi AE rảnh, hoặc làm tiếp bằng Remotion. Mã nguồn: `05_SCRIPT\remotion\`.
- Ảnh trong 3 ô album đang là ảnh tĩnh; bản dựng cuối sẽ là video chạy (ô giữa chạy đúng đoạn S35 để nối liền vào showcase).
- Emoji 👋🔥 đang là kiểu Windows (Segoe UI Emoji, có sẵn trong máy).

## Cần Việt xác nhận
1. Look tổng: màu teal / độ dày bóng / lượng glow / độ hiện của doodle — ok chưa?
2. Camera "3D mạnh" đã đúng mức chưa (đầu clip nghiêng nhiều nhất; câu chốt nghiêng ít hơn để dễ đọc)?
3. Câu chốt đang là bóng xám sáng + chữ trắng phát sáng. Giữ, hay đổi màu nhấn (vd viền lửa cam theo 🔥)?
4. Emoji kiểu Windows ok, hay muốn kiểu bo tròn bóng bẩy hơn (cần tải font Noto Color Emoji — OFL, ~10 MB, hỏi trước khi tải)?
