# Phân tích video mẫu để học phong cách

Claude KHÔNG nghe được âm thanh — chỉ phân tích hình. Hỏi user mô tả phần âm thanh (SFX, nhạc) nếu quan trọng.

## Lệnh tách khung (ffmpeg)

```bash
V=/mnt/user-data/uploads/ref.mp4
ffprobe -v error -show_entries format=duration:stream=width,height,r_frame_rate -of compact "$V"
# 1. Toàn cảnh: 1 khung/giây, lưới 6x3
ffmpeg -v error -i "$V" -vf "fps=1,scale=240:-1,tile=6x3" /tmp/ref_sheet_%02d.jpg
# 2. Cách chữ VÀO: 10 khung/giây trong 2.4s đầu một câu (đổi -ss), cắt vùng chữ
ffmpeg -v error -ss 0 -t 2.4 -i "$V" -vf "fps=10,crop=iw:ih*0.4:0:ih*0.3,scale=240:-1,tile=6x4" -frames:v 1 /tmp/ref_anim.jpg
# 3. Đọc phụ đề có sẵn: cắt dải chữ, 1.5 khung/giây, xếp dọc
ffmpeg -v error -i "$V" -vf "fps=1.5,crop=iw:70:0:ih*0.7,tile=2x24" /tmp/ref_cap_%02d.jpg
```
Xem ảnh bằng `view`. Nếu user cho mốc thời gian, dùng `-ss <giây> -t <độ dài>` để soi đúng đoạn đó.

## Cần rút ra (rồi ghi vào theme.ts)

| Quan sát | Map sang |
|---|---|
| Số tầng chữ, font từng tầng (serif/sans/script, đậm, nghiêng, IN HOA) | THEME.sans / serif / display |
| Màu chữ, gradient, glow, viền, bóng | THEME màu + drop-shadow trong WordView |
| Từ xuất hiện theo từ / theo cụm / cả câu | giữ word-level hay gộp cue |
| Kiểu vào: fade, blur, scale pop, trượt hướng nào, bao nhiêu khung | enterFrames, biên độ y/scale/blur trong WordView |
| Kiểu ra: cắt cứng, trượt, mờ | exitFrames, usePageMotion |
| Vị trí khối chữ, căn lệch, khoảng cách dòng | LAYOUT, shift ±90 trong FrontText |
| Chữ sau người, khung ảnh bo góc, nền trắng chuyển cảnh, B-roll | cần thêm component mới — báo user phạm vi |

Đếm khung bằng ảnh ở lệnh 2 (mỗi ô = 0.1s) để ra thời lượng vào/ra chính xác.

Chỉ học PHONG CÁCH. Không sao chép logo, watermark, nhân vật, nội dung của người khác; font của video mẫu có thể là font thương mại — đề xuất font OFL tương đương.
