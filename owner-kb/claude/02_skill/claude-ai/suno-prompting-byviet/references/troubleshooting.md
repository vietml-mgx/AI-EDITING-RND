# Troubleshooting Suno

Đọc file này khi bản gen không đạt. Mỗi lượt sửa chỉ đổi một biến.

## Triệu chứng → cách sửa

| Triệu chứng | Cách sửa |
|---|---|
| Giọng chìm trong mix | Nhắc độ nổi của giọng; đưa mô tả giọng lên đầu Style Box. |
| Sai thể loại | Ghi genre cụ thể hơn, theo pattern primary + 1–2 modifier + 1 nhạc cụ then chốt. |
| Bài bị cắt sớm | Thêm `[Outro]` rồi `[End]` ở cuối Lyrics Box. |
| Lặp section | Tag section rõ ràng; đổi lời ở verse 2. |
| Phát âm sai | Viết lại từ đó theo phiên âm trong Lyrics Box. |
| Xuất hiện phần tử không muốn | Thêm vào Exclude Styles: 2–4 mục, phần tử trần (`drums`, không phải `no drums`). |
| Chậm hơn, thưa hơn, dài hơn ý muốn | Ghi rõ tempo (BPM, hoặc "uptempo" / "driving"), độ dày ("busy", "layered" / "sparse") và độ dài trong Style Box. Ở Duration Auto, v6 được ghi nhận nghiêng về chậm, thưa, dài khi brief bỏ ngỏ. |
| Giọng trôi về chất giọng stock (rock, metal, grunge, alt-country) | Mài sắc descriptor chất giọng và giữ ở đầu Style Box. Vẫn trôi thì gen lượt đầu trên `v6-wild` hoặc dùng Custom Model. |
| Output phẳng, generic | Kiểm tra lần lượt: Variety đã Off chưa; mọi section đã có performance cue chưa; Style Box có đống đồng nghĩa không; Style Influence có đang ở 50 không (tăng lên). |
| Cover lệch melody gốc | Xác nhận Variety Off và Max Mode On trước, sau đó mới tăng Audio Influence. |
| Stereo hẹp | Hai tester độc lập báo v6 cho stereo hẹp hơn mong đợi. Đừng cố prompt cho độ rộng; xử lý stereo width ở khâu mix trong hậu kỳ. |
| `v6-wild` ra độ dài thất thường | Bình thường: đã quan sát từ ~50 giây đến ~7 phút với prompt tương tự, brief không điều khiển được. Dự trù 2–3 lượt trước khi đánh giá. |
| Độ dài lệch mục tiêu | Bớt hoặc thêm section; dùng `[End]`; gen dư rồi cắt trong hậu kỳ. Dự trù 2–3 lượt. |
| Thông báo "Artist name '…' replaced" | Bỏ tên nghệ sĩ, mô tả chất âm thay thế. |
| BPM đo được lệch BPM trong prompt | Tính lại lưới bar theo BPM thật trước khi viết timecode video. Nếu lệch làm hỏng bar map của spot, gen lại. |

## Tiêu chí chấm bản gen

Chỉ coi bản gen là đạt khi:

- Giọng rõ, phát âm đúng.
- Thể loại và style đúng ý.
- Cảm xúc đúng.
- Mix cân, giọng không chìm.
- Cấu trúc đi theo tag.
- Không cắt gượng, không loop.
- Không có phần tử không mong muốn (Exclude có tác dụng).

Thêm cho phim và TVC:

- Nhịp đủ ổn định để cắt theo bar.
- Có điểm kết dùng được làm button hoặc chuyển cảnh.

## Ghi nhận thực tế

Thêm phát hiện từ các lần gen của chính mình theo dạng: ngày · model · đã đổi gì · kết quả. Sửa xong thì nén lại và upload lại skill.

- (chưa có)
