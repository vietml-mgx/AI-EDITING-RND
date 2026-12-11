# Workflow chi tiết + cách chia agent

## Thư mục một dự án
```
<DỰ ÁN>\
  DU-AN.md            thông số đã hỏi (bước 0)
  REF-MOTION.md       mổ xẻ ref (bước 1)
  BEAT.md             beat map + mốc lời (bước 2)
  TIMECODE.md         bảng keyframe đã chốt (bước 4)
  _AE\<tên>.aep       project
  _AE\script\         các .jsx của dự án (gọi kf.jsx của skill)
  QC\LOOK\1, 2…       vòng duyệt look
  QC\ANIM\1, 2…       vòng duyệt animation
  FINAL\              chỉ khi đã duyệt
```
File trung gian nặng (render tạm, cache) để ở ổ làm việc đã chọn, không để trong thư mục QC.

## Bước 3: Look sheet (chốt hình trước, chưa animate)
- Chia video thành **sheet**: mỗi đoạn MG hoặc mỗi cảnh một sheet.
- Mỗi sheet là **một khung tĩnh đại diện**, ở trạng thái "đã vào xong": đủ chữ, đủ element, đúng font và màu.
- **Agent song song** (Agent tool, các agent độc lập, mỗi agent một vai):
  - **Bố cục:** lưới, safe zone của nền tảng, điểm nhấn duy nhất, khoảng thở, chiều sâu (tiền/trung/hậu cảnh).
  - **Chữ:** thứ bậc ≤ 3 tầng, cỡ, tracking, leading, ngắt dòng tự nhiên, không chữ trang trí. Chỉ đúng font đã chốt.
  - **Dựng** khung trong AE: một agent hoặc chính mình.
- **QC chéo:** mỗi sheet giao cho **ít nhất 2 agent khác** chấm độc lập theo `qc.md` (mục Look). Agent không được xem điểm của nhau. Dưới 8/10 thì sửa, rồi chấm lại.
- Giao: tờ tổng các sheet + từng PNG trong `QC\LOOK\<n>\`. Người dùng chốt **từng sheet**. Sheet nào bị chê thì chỉ làm lại sheet đó.

## Bước 4: Bảng timecode (chốt chuyển động trên giấy)
Mẫu `TIMECODE.md`, mỗi sheet một bảng:
```
## Sheet 2 · 21:03–24:00 (f 633–720 @30fps) · ref: cú #4, #7
| Frame | TC | Phần tử | Property | Từ → Đến | Dài (f) | Ease out/in | Lệch | Khớp |
| 633 | 21:03 | Thẻ A-roll | Position | (1440,1080) → (720,1080) | 10 | 18/85 | — | beat 12 (downbeat) |
| 635 | 21:05 | Thẻ A-roll | Scale | 100 → 46 | 9 | 18/85 | +2f sau position | |
| 641 | 21:11 | Chữ "chuyển động" | Y / Opacity | +40 → 0 / 0 → 100 | 8 / 4 | 15/90 · 30/60 | +2f/từ | lời "chuyển động" 21:11 |
| 690 | 23:00 | Camera null | Scale | 100 → 103 | 30 | 60/60 | | trôi, chống khung chết |
| 712 | 23:22 | Thẻ A-roll | Scale | 46 → 100 | 8 | 70/10 → cắt | | vết cắt 24:00 = beat 16 |
```
- Mỗi dòng là một quyết định keyframe. Người dùng đọc, sửa số, rồi **chốt**.
- Kèm ghi chú: đoạn nào là **liền mạch**, tức chuyển động ra của cảnh trước = chuyển động vào của cảnh sau.

## Bước 5: Dựng
- Script của dự án đọc `TIMECODE` (chép sang JSON) rồi gọi `KF.anim` cho từng dòng.
- Bảng là nguồn sự thật: sửa timing thì sửa bảng, chạy lại script, không chỉnh tay lệch khỏi bảng.
- Mỗi lần chạy bọc trong `app.beginUndoGroup`. Lưu `.aep` mới theo số phiên bản (không ghi đè bản người dùng đang mở).
- **Không ghi expression.** Cần "luôn chuyển động" thì đặt key `troi` dài.

## Bước 6: QC
1. `audit-keys.jsx`:
   - phải ra 0 expression (trừ chỗ người dùng cho);
   - 0 Linear chưa ghi lý do;
   - 0 đoạn F9 thô;
   - không có 2 layer trở lên bắt đầu cùng frame (trừ cha–con cố ý).
2. Render preview nhẹ (½ độ phân giải), đo `nangluong.py` theo từng sheet, so với ref: cú/giây, % khung chết.
3. Tờ frame: mỗi cú chuyển một hàng −4 … +6 frame, để soát nhoè, giật, chữ dính.
4. **QC chéo motion:** 2–3 agent chấm độc lập theo `qc.md` (mục Motion), mỗi agent xem tờ frame và số đo. Dưới 8/10 thì sửa.
5. Giao vào `QC\ANIM\<n>\`: mp4 preview, tờ frame, bảng "đã đổi gì so với vòng trước", danh sách chỗ còn yếu (nói thật).

## Bước 8: Final
Chỉ khi người dùng duyệt. Render từng clip chất lượng cao bằng `aerender`. Kiểm dung lượng ổ trước khi render.

## Chia agent: nguyên tắc
- Brief cho agent phải đủ: đường dẫn file, `DU-AN.md`, tiêu chí chấm. Agent không biết gì ngoài brief.
- Agent chấm **không được biết** người dựng nghĩ gì là đúng: đưa hình và số đo, không đưa kết luận.
- Mỗi lần tối đa khoảng 6–8 agent. Không spawn agent cho việc vài lệnh tự làm được.
