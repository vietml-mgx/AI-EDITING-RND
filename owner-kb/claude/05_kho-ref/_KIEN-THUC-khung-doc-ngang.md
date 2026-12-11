# Kiến thức: làm cả khung dọc lẫn khung ngang (Việt chốt 2026-11-09)

Việt cần cả **9:16** (Reels/TikTok/Ads dọc) lẫn **khung ngang** (4:3 như johnbucog / sam.john.creates, 16:9 cho YouTube). Ref nào cũng học DNA để dùng được cho cả hai, không vứt ref vì khác khung.

## Kích thước chuẩn
| Khung | px | Dùng cho |
|---|---|---|
| 9:16 | 1080×1920 | Reels, TikTok, Shorts, Ads dọc (mặc định hiện tại trong `viet.config.json`) |
| 4:5 | 1080×1350 | Feed IG/FB |
| 1:1 | 1080×1080 | Feed vuông |
| 4:3 | 1440×1080 | Kiểu johnbucog / sam.john.creates (IG vẫn hiện được, cảm giác điện ảnh) |
| 16:9 | 1920×1080 | YouTube, màn hình, slide |

Khung và fps luôn hỏi trong brief. Khác 9:16 thì làm composition riêng với width/height đó (props/khung riêng), **không sửa cảnh 9:16 đang dùng**.

## Chuyển DNA dọc ↔ ngang
- **Chữ:** ngang thì chữ to theo **chiều cao** (cỡ HERO khoảng 9–11% chiều cao), dòng dài hơn được; dọc thì giới hạn theo bề ngang (6–8 ký tự hoa mỗi dòng ở cỡ HERO).
- **Bố cục:** ngang có 2 vùng trống hai bên người → rải chữ trái/phải (DNA johnbucog); dọc có headroom + vùng ngực → chữ trên/dưới.
- **Chia ô (011):** ngang: ô lớn trái 2/3 + cột 2–3 ô phải, hoặc ô lớn trên + dải dưới; dọc: ô lớn trên 60% + dải 3 ô dưới, hoặc 2 nửa chồng.
- **Camera chiều sâu (001):** ngang thì máy trôi ngang nhiều hơn; dọc trôi chéo/dọc.
- **Safe zone:**
  - Dọc: theo `viet.config.json` (UI TikTok/IG).
  - Ngang YouTube: lề an toàn khoảng 5% mỗi cạnh; tránh góc dưới phải (thanh tiến độ, nút).
  - Ngang đăng IG: ảnh bị thu nhỏ → chữ phải to hơn.
- **Bản 1 nội dung 2 khung:** thiết kế cảnh với vị trí theo tỉ lệ khung (%), không theo px cứng, để render được cả 2 bản.

## Việc kỹ thuật khi lần đầu cần khung ngang
1. Thêm vào `viet.config.json` 1 mục `khung` (vd `"ngang43": {"width":1440,"height":1080,"safe":{...}}`) — hỏi Việt trước khi sửa config.
2. Cảnh nhận prop `khung`; `calculateMetadata` đặt width/height theo khung.
3. `assertFits`/`assertVertical` dùng safe zone của đúng khung đó.
4. Đặt tên file xuất có khung: `<STT>_<ten>_<khung>_<mm-ss-ff>.mp4`.
