# RUN LOG — Phiên dựng lại 01: 10 preset chữ Olaf Motion → "Việt Mỏi Lưng"

- Ngày: 2026-12-11, 14:27–14:35 (GMT+7). Người chạy: THE DIRECTOR. After Effects của **Việt** (tài khoản ceomg), điều khiển qua Surehand 1.4.1 HTTP (127.0.0.1:8766) từ tài khoản agent.
- Yêu cầu của Việt: "làm lại y hệt text preset này, đổi chữ thành Việt Mỏi Lưng, dùng font Futura". Nguồn: D:\TÀI LIỆU AEP\Olaf-Motion-Free-Text-Presets.zip (10 .ffx, SHA256 2BF3505E…635303).
- Font: **SFUFuturaVML-Regular** (bản Futura có dấu tiếng Việt trong máy Việt; cài sẵn: SFU Futura Book/Bold/Heavy/Light/ExtraBold/Regular, SFUFuturaVML-Regular). Dấu ệ, ỏ, ư hiển thị đúng trên render.

## Sự cố đầu phiên (đã sửa)
Surehand mặc định dùng cổng 8765 cho bridge trong After Effects, nhưng **OpenClaw Tray (app OpenClaw của Việt) chiếm 127.0.0.1:8765** → mọi lệnh AE trả "Bridge error HTTP 403". Việt đổi "bridgePort" trong %USERPROFILE%\.surehand\ae\config.json sang 8777 → chạy bình thường. Nhiều khả năng đây cũng là lý do After Effects của agent hỏng đêm qua (hỏng ngay sau khi app OpenClaw được mở).

## Quy trình (theo tư duy học của Việt)
| Bước | Làm gì | Kết quả |
|---|---|---|
| 1 Xem ref | contact sheet 12 khung (0–3,9 s) của từng preset gốc | 06_renders/ORIG_*.png |
| 2 Học project | áp .ffx lên text layer → script đọc ngược toàn bộ animator, selector, expression, effect, giá trị | dumps/*.json (10 file) |
| 3 Dựng lại từ trống | comp mới REBUILD_*: tự tạo text layer, effect, animator, Expression Selector theo cấu trúc đã đọc (không dùng .ffx) | 10 comp, 0 lỗi |
| 4 So sánh | contact sheet REBUILD_* cùng 12 thời điểm, so SHA-256 | **10/10 trùng 100 % pixel** |
| 5 Ghi nhớ | 11 thẻ kỹ thuật (1 thẻ hệ thống + 10 preset), mức L3 | C:\Users\V2-M4\RND-EDITING\director-rebuilds\2026-12-11_olaf-text-presets\cards\ |

## File
- Project: 02_projects/2026-12-11_olaf-rebuild_viet-moi-lung.aep (41 item: 10 ORIG + 10 REBUILD comp + solid) — bản gốc nằm ở C:\Users\V2-M4\Shared\ae-rebuild\.
- Render: 06_renders (20 contact sheet). Cấu trúc đọc được: dumps/. Spec dựng lại: dumps/rebuild-spec.json. Script: tools/ (mcp-http-call.cjs, make-spec.cjs, dump-view.cjs) + specs/ (các lệnh đã gửi AE) + logs/.

## Giới hạn / chưa làm
- Chỉ so 12 thời điểm mỗi preset, không so từng frame.
- Expression trong bản dựng lại lấy đúng như project gốc (đọc ra rồi viết lại); phần "dựng từ trống" là dựng lại toàn bộ cấu trúc layer/animator/effect, không áp file .ffx.
- Chữ nằm lệch trái khỏi tâm khung ở cả bản gốc lẫn bản dựng — chưa tìm nguyên nhân.
- Chưa thử trên khung 9:16 và 25 fps; chưa dùng trong dự án thật (chưa L4).
- License bộ preset Olaf chưa kiểm (Việt cung cấp file) → preset gốc KHÔNG đưa lên Git; chỉ đưa thẻ kỹ thuật (mô tả cấu trúc + thông số).
