# TRAM 4 · Phase 2 lần 2 — sửa theo QC lần 1 (14/11 khuya)
Việt: "cách sắp xếp các UI CHƯA HỢP LÍ, chữ đặt quá thấp và quá xa nhau, tự qc lại so với trong các ref trong kho insta và sửa lại"

## Đối chiếu ref IG trong kho
- **118 @ant.lon:** chữ ở ngực ~55–65 % cao; dòng nhỏ ("If you're stuck") đặt **sát ngay trên** từ to ("earning"), gần chạm.
- **064:** phụ đề 3 tầng ở dải ngực 52–62 %, leading âm.
- **060 (tutorial công cụ AI):** icon / pill / thẻ UI ở **dải trên đầu** 10–25 % cao, phụ đề nhỏ ở ngực.
- **112 @tseily:** thẻ thông báo iOS dạng kính **bật xuống**, UI là "lời thoại thứ hai".
Tờ so sánh: `TRAM4_P2v2_so-sanh-lan1-lan2-voi-ref.jpg`.

## Đã sửa
| | Lần 1 | Lần 2 |
|---|---|---|
| Vị trí chữ | dòng nhỏ y 69 % / dòng to 76 % (dưới áo, chìm vào hoạ tiết) | **dòng nhỏ 57 % / dòng to 64 %** (ngực, dưới cằm ~150 px) |
| Khoảng cách 2 dòng | ~130 px giữa 2 đường chân chữ | **sát nhau** (dòng nhỏ ngay trên chữ to, chừa đủ dấu tiếng Việt) |
| UI | chip nhỏ rải 2 bên mặt, mỗi cụm 2 thứ | **1 khối kính iOS rõ ở khoảng trống trên đầu** (y ~140–430), mặt hoàn toàn thoáng |
| Chuyển động UI | bật tại chỗ | **rơi xuống như thông báo iOS** (spring nhẹ), đổi cùng lúc cụm chữ đổi, ra = trượt lên + mờ |
| Pill danh sách | y 1440 | ngay dưới dòng nhỏ (y 1188) |

UI từng cụm: A1 thẻ kết quả gen "Seedance 2.5 · 1080p · 10 giây" + nhãn đỏ "chưa đẹp" · A2 2 thẻ video "đẹp ✓ / xấu ✕" · A3 thẻ "ảnh input" + công tắc → danh sách chọn model + "?" đỏ · A4 3 chip model 1 hàng · A5 thẻ credit đếm lùi + thẻ thời gian → thẻ "! lỗi nằm ở đâu?" · A6 ô comment gõ "Mastery" → nút "AI Media Mastery ↗" có con trỏ bấm.

## Lỗi kỹ thuật đã xử lý
File `cat_tho.mp4` (xuất từ CapCut) có 1 khung tham chiếu hỏng sau vết cắt 50,67 s: giải mã từ giữa file (ffmpeg, aerender theo khúc) → đoạn A6 vỡ hình; AE giải mã liền 1 lượt thì sạch → đã xuất 1 bản ProRes sạch bằng AE (`_AE\footage\cat_tho_1080_AE-sach.mov`) làm footage cho project. Khi giao bản 4K cuối mình sẽ làm lại đúng cách này ở 4K. Nếu bạn xuất lại cat_tho từ CapCut thì càng chắc.
