# 04 — Text Layout Library

Quy ước: **Nguồn** = video quan sát được (R## = reel @ant.lon trong [02](02-antlon-style-breakdown.md)). Phần "khi nào dùng / cách làm" là kiến thức chuyên môn (INFERRED/best practice) trừ khi ghi khác. Khung tham chiếu: 1080×1920 (9:16).

## Vùng an toàn 9:16 cho Reels (INFERRED – kinh nghiệm thực hành, cần kiểm lại theo UI app hiện tại)
- Top ~250 px: thanh trạng thái/tiêu đề → tránh đặt chữ quan trọng (ngoại lệ: sticker hook native như R03/R06).
- Bottom ~350–420 px: caption bài, nút, tên tài khoản → tránh.
- Phải ~120 px: cột icon like/comment/share.
- **Vùng vàng của @ant.lon:** y ≈ 55–65% chiều cao (ngang ngực người nói) — nằm ngay trên vùng UI dưới, không che mặt. (OBSERVED vị trí; lý do là INFERRED)

| Layout | Mô tả | Nguồn quan sát | Khi nào dùng | Hierarchy & khoảng trắng | Không che chủ thể / dẫn mắt |
|---|---|---|---|---|---|
| **Center aligned** | 1 từ hoặc cụm ngắn, tâm ngang | R01, R02, R09 (caption ngực) | Talking-head, nhịp nhanh, đọc 1 điểm nhìn | Chỉ 1 điểm nhấn/khung; khoảng trắng = cả khung footage | Đặt dưới cằm, trên tay; mắt luôn ở 1 trục dọc mặt→chữ |
| **Left aligned** | Stack căn trái, lệch tầng | R10 "gradient / slide up / animation", R08 "top 4 favorite effects" (căn giữa khối nhưng stack) | Title tutorial, list, thông tin nhiều dòng | Xen kích thước/typeface từng dòng; lề trái chung tạo trục đọc | Đặt khối vào góc trên trái, chủ thể lệch phải |
| **Asymmetric** | Chữ một bên, hình/mockup bên kia | R08 (mockup nghiêng + "editor"), R11 grid | Product/feature callout | Cân thị giác chữ nhỏ vs vật thể lớn | Chữ đối diện hướng nhìn/hướng vật thể |
| **Oversized** | Chữ tràn hoặc gần tràn khung | R09 "Here's", R04 "TOP 5", R10 "PRESET" | Hook 0–1s, CTA keyword | 1 từ duy nhất, mọi thứ khác nhỏ | Kết hợp behind-subject để mặt vẫn đọc được |
| **Split typography** | Câu tách thành nhiều mảnh quanh chủ thể | R01 "It's" — đầu — "not a" + "coincidence" | Khi muốn giữ mặt trung tâm nhưng vẫn có câu dài | Mảnh nhỏ 2 bên + từ chính lớn bên dưới | Khoảng hở = chiều rộng đầu |
| **Layered typography** | Nhiều lớp chữ chồng: watermark + label | R04 "No.1" xám khổng lồ + "presets inside Pr" | Chapter/section card | Lớp nền opacity 10–20%, lớp trên nét, tương phản kích thước 6–10× | Không có chủ thể → tự do |
| **Text behind subject** | Chữ khổng lồ sau đầu/người | R02 HOOK, R04 TOP 5/STACK, R10 PRESET, R11 PROJECT/Adobe | Keyword/CTA, chủ đề video | Headline sau + caption trước → 3 lớp chiều sâu | Đầu che ≤ 25–35% chữ để vẫn đọc được (INFERRED từ mẫu: luôn che phần dưới giữa) |
| **Text interacting with objects** | Chữ đặt trên bề mặt/vật thể, theo phối cảnh | R02 "This" trên macro mắt, "counting frames" trên timeline; @emax.films chữ trên cutting mat | B-roll macro, product | Chữ là một phần cảnh | Track/corner pin theo bề mặt |
| **Dynamic positioning** | Vị trí thay đổi theo vị trí chủ thể/cảnh | R01 headline lên top khi người ở giữa; R02 caption nằm đường chia split-screen | Video nhiều kiểu shot | Giữ 1–2 "slot" cố định, đổi slot theo shot | Quy tắc: chữ ở vùng trống lớn nhất |
| **Editorial / magazine** | Nền giấy off-white/xanh, lưới ảnh, chữ nhỏ, numeral lớn | R01, R04, R08, R11; @snipzy.ae | Interstitial, chuyển chương, giải thích khái niệm | Khoảng trắng 70–90% khung; chữ 1 dòng nhỏ ở tâm | Reset mắt người xem giữa các đoạn talking-head |

## Nguyên tắc rút ra
1. **Một điểm nhấn mỗi khung** (OBSERVED: caption 1 từ; hero word luôn duy nhất).
2. **Hierarchy bằng 3 biến cùng lúc:** kích thước (≥2.5×), typeface (sans ↔ serif italic), màu (trắng ↔ xanh/đỏ/xanh lá).
3. **Ba lớp chiều sâu:** headline sau người → người → caption trước người (R04, R10, R11).
4. **Reset thị giác** bằng card nền trắng/xanh mỗi 8–15s (R01: 16s, 18s, 46s; R08: 6s, 8s, 26s, 38s).
5. **Dẫn mắt theo trục dọc trung tâm**: mặt → caption ngực; mọi thứ lệch tâm chỉ xuất hiện ở card editorial.
