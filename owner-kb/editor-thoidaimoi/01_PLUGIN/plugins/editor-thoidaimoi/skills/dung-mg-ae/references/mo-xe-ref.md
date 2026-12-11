# Mổ xẻ chuyển động của ref + beat map

Mục tiêu: biến cảm giác "ref này mượt, cuốn" thành **con số dựng lại được**: frame, property, curve, nhịp.

## 1. Lấy ref về dạng soi được
- **File local:** dùng ffmpeg. Tờ tổng 32 khung rải đều: `fps=32/<độ dài>,scale=360:-1,tile=8x4`.
- **Link web (Pinterest, IG, TikTok):** mở bằng trình duyệt, vẽ video lên canvas thành tờ frame (xem skill `kho-ref`). Không tải file khi chưa được phép.
- Đo nhịp tổng bằng `scripts/nangluong.py ref.mp4 "a-b,c-d"`: cú/giây, % khung chết, p90.

## 2. Tìm vết cắt và cú chuyển
- Lấy D = độ chênh sáng trung bình giữa hai khung liền nhau (nangluong.py đã tính).
- **Vết cắt:** D vọt lên một đỉnh đơn lẻ.
- **Cú chuyển động:** D tăng rồi giảm trong vài khung.
- Với mỗi cú: lấy dải **từng frame** từ −6 đến +8 frame quanh đỉnh và xếp thành một hàng trên tờ.

## 3. Đo curve của từng chuyển động
Với mỗi cú quan trọng, theo dõi **một điểm** (góc thẻ, tâm chữ, mép khung) qua từng frame:
1. Ghi vị trí (hoặc cỡ, hoặc độ mờ) mỗi frame thành bảng `frame | giá trị`.
2. Tính tốc độ v = giá trị[f] − giá trị[f−1]. Đỉnh v là đỉnh tốc độ.
3. Suy ra ease:
   - Đỉnh nằm ở 15–25 % thời lượng: out thấp, in cao. Đây là kiểu `vao` 18/85.
   - Đỉnh ở giữa: `troi`/`chuan`.
   - Đỉnh ở cuối, chưa giảm thì đã cắt: `ra` hoặc `cat_ra`.
   - Vượt rồi quay lại: overshoot. Ghi % vượt và số frame settle.
4. Ghi **thứ tự property**: cái nào bắt đầu trước, lệch mấy frame (position → scale → opacity…).
5. Ghi **stagger**: các phần tử cùng nhóm lệch nhau mấy frame.

## 4. Đầu ra `REF-MOTION.md`
```
| # | Thời điểm | Phần tử | Property | Từ → Đến | Frame | Ease (out/in) | Lệch so với | Khớp beat? | Ghi chú cảm giác |
```
Cuối file ghi:
- **Ngữ pháp chuyển động** của ref: 3–5 câu, ví dụ "mọi phần tử vào từ dưới lên, 8 frame, 15/90; camera luôn trôi 2 %; chuyển cảnh bằng thẻ phình kín khung".
- **Nhịp:** cú/giây, % khung chết.
- **Áp vào nội dung mình thế nào:** cú nào của ref tương ứng với câu nào hoặc beat nào của mình.

## 5. Beat map nhạc / lời
- **Nhạc:** BPM và vị trí downbeat. 1 beat = 60/BPM giây. Đổi sang frame: `round(giây × fps)`.
  - Có thể đo bằng librosa (onset/beat track), nhưng librosa hay trễ 1–2 frame. Kiểm lại bằng tai, hoặc bằng đỉnh âm lượng.
- **Lời:** mốc từng từ (Whisper/PhoWhisper align, hoặc file word timing có sẵn).
- Bảng: `beat# | giây | frame | loại (downbeat / snare / drop) | lời trùng | cú chuyển động gắn vào`.
- **Quy tắc gắn:**
  - Cú mạnh nhất vào downbeat hoặc drop.
  - Chữ khoá vào đúng từ được nói.
  - Chuyển cảnh: vết cắt rơi đúng beat, đỉnh tốc độ trùng vết cắt.
