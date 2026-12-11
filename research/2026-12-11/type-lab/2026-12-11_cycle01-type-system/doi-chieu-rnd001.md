# Đối chiếu: kiến thức owner đã có ↔ R&D 001 (TYPE LAB, 2026-12-11)

- **Bên owner:** các file phần TYPE LAB trong `OWNER_KNOWLEDGE_MAP.md`, bản `D:\claude` xuất 2026-11-16. Owner học @ant.lon từ **56 reel + 1 video YouTube, có transcript Whisper** và tutorial của chính creator.
- **Bên R&D 001:** `research\2026-12-11_antlon-creator-typography`. TYPE LAB xem **12 reel** công khai, không đăng nhập, stream 720p, **không nghe tiếng**, đo bằng frame.
- Nhãn bằng chứng giữ nguyên theo nguồn. "L1 (owner)" = ghi chú của owner, một nguồn. Nhãn của R&D 001 lấy theo bản DIRECTOR đã duyệt.
- Hai bên phân tích **cùng một creator**. Khi hai bên khớp nhau, điều được xác nhận là "creator này làm như vậy", chưa phải nguyên tắc chung (đúng theo lưu ý của DIRECTOR ở R&D 001).

## Bảng 3 cột

| # | Trùng với kiến thức owner đã có | Owner biết sâu hơn R&D 001 | R&D 001 thêm điều mới |
|---|---|---|---|
| 1 | **Hai font, hai vai**: sans cho thông tin, serif tương phản cao (thường nghiêng) cho cảm xúc / thương hiệu, trộn được trong một câu. Owner: L1 [HC §1]. R&D 001: L2 (D2, mọi reel). | Owner có thêm luật **chỉ 2 cỡ, 1 : 4**, **xếp lệch thành đường chéo**, **chồng dòng 15–25 %**, và 10 kiểu lockup L1–L10 có số đo % (L1 owner). R&D 001 chỉ mô tả 10 layout định tính. | R&D 001 liệt kê **ứng viên font miễn phí gần giống** (Inter Display, Instrument Serif, Anton…) — L0, không dùng cho style nhà vì owner đã chốt Futura + Playfair. |
| 2 | **Phụ đề 1 từ ở ngực**. Owner: y ≈ 55–62 % (L1). R&D 001: y ≈ 1100–1250 px trên 1920 = 57–65 % (L2 về vị trí). Hai số đo độc lập khớp nhau → **đề xuất L2**. | Owner có luật chọn kiểu chữ cho từng loại từ: nhấn giọng → serif to 2,5–3×; khái niệm → sans đậm to; trên B-roll màn hình → nhãn hộp (L1). | R&D 001 đo **nhịp đổi từ**: 3–9 frame / từ @30 fps theo âm tiết (L2). Owner không có số này cho phụ đề 1 từ. |
| 3 | **Từ nhấn to hơn**. Owner: 2,5–3× (L1). R&D 001: hero 2,5–4× (L2). Khớp ở khoảng 2,5–3×. | — | R&D 001 ghi cấu trúc **nhỏ–lớn–nhỏ** quanh hero word và **split layout hai bên đầu** (R01 @1.0 s) — L1/L2. |
| 4 | **Một màu nhấn**, màu nhấn chính là xanh điện. Owner gọi "xanh điện cobalt" (L1). | Owner đã có bản chuyển sang brand: #00F7A9 / #022A32, và danh sách thứ **không lấy** (gradient cầu vồng, glow mọi chữ). | R&D 001 đọc được **hex trên màn hình**: #000057, #5938D2, #4900FF (L1, reel R10 @30 s) và ghi **màu theo nghĩa**: xanh lá = tiền / kết quả, đỏ = giá thấp / Adobe (L1–L2). |
| 5 | **Chữ khổng lồ sau đầu** (owner: L5, L2; R&D 001: D4) cần matte người. | Owner có số: opacity 15–25 %, vị trí 10–40 % H, từ ≥ 5 ký tự, đáy chữ chồng đỉnh đầu 20–40 %, và đã có **công cụ matte riêng** (BiRefNet, make_matte) + hệ chữ 3D quanh đầu `Ring3` đã chốt v14. | R&D 001 ghi **bloom glow mạnh** + **scale push chậm** trên chữ sau đầu (R04, giá trị là INFERRED = L0), và mẹo **Fill off + Stroke Inner + Object Mask** của Premiere (R07, L1). Owner có mẹo dùng cùng công cụ nhưng cho mục đích khác (chữ chồng chữ cho dễ đọc): stroke + Track Matte (Reverse). |
| 6 | **Nhãn hộp màu trên đoạn quay màn hình** (owner: L3 / "nhãn hộp xanh chữ trắng"; R&D 001: D11 caption chip, L2). | Owner có số đo hộp: cao 5,5 % H, chữ 3,5 % H, đệm ngang ≈ 0,6 × cỡ chữ (L1). | — |
| 7 | **Trang màu / trang trắng ngắt chương**, danh sách sáng dần (owner: L10; R&D 001: D6, D9). | Owner có thời lượng 0,3–2 s và cách dùng làm ngắt chương trong kịch bản. | R&D 001 đo chi tiết **focus hierarchy của danh sách**: mục cũ xám + blur, mục mới tô màu quét trái → phải theo ký tự trong 12–27 frame, cả khối dịch lên ≈ 20 frame (L1, R01 @34.6–37.0 s). Nhịp chèn trang reset: mỗi 8–15 s (L1). |
| 8 | **Số nhảy / số có glow** (owner: L4; R&D 001: count-up R04). | Owner có đo đường cong đếm số ở một creator khác (Joel): khớp Cubic In-Out (L1, [ig_style_research]). | R&D 001 đo count-up ≈ 15 frame và blur dissolve đổi số ≈ 6 frame (L1). |
| 9 | **Trượt lên so le 4 frame**. Owner: "trượt lên từng từ, crop từng từ, lệch nhau 4 frame, shutter 180" (L1, ghi từ tutorial của creator). R&D 001: title stack R10, stagger ≈ 4 frame / dòng, tổng ≈ 12 frame (L1, đo frame). Nguồn + quan sát frame khớp → **đề xuất L2 cho "stagger 4 frame"**. | Owner biết **cách làm** (crop từng từ, shutter 180). R&D 001 chỉ suy đoán (Range Selector Based On Lines — L0). | R&D 001 thấy thêm: fill **gradient xanh–tím → trắng** trong lúc trượt và **defocus footage nền** khi title vào (L1). |
| 10 | **Phần lớn chữ dựng trong Premiere**, After Effects cho hiệu ứng riêng (owner: công thức ghi "Premiere → …"; R&D 001: L2). | Owner có các **thông số chính creator nói ra**: Squeeze (Scale Width 125 → 100), Bounce (4 keyframe cách 4 frame), Glow từng từ (Color Replace, 4 keyframe), chuyển cụm trái / phải, và luật **"chữ không bao giờ tự nhiên hiện ra"** (L1). R&D 001 không nghe được tiếng nên không có các lời này. | — |
| 11 | — | **Bản địa hoá tiếng Việt**: dấu chồng → chỉ chồng 5–10 %; số Playfair kiểu cổ → dùng Futura; bẫy nạp font trong AE; kiểm dấu trên ảnh thật (L1). R&D 001 không xét tiếng Việt. | — |
| 12 | — | **Luật đọc và an toàn đã chốt**: cụm ≥ 1,9 s, vào xong mới ra, safe zone ads Facebook y 240–1680, không đè mặt + công cụ quét mặt. R&D 001 chỉ có vùng an toàn ước lượng (L0). | — |
| 13 | — | **Triển khai thật**: skill CapCut (POUND, đường nảy theo frame), template Remotion kinetic-captions, hook chữ 3D v14 đã giao. R&D 001 chưa dựng gì (REPLICATE: NOT PERFORMED). | — |
| 14 | — | — | **Random Flicker Reveal** bằng text animator của After Effects: Opacity 0 % + Range Selector Start 0 → 100 % + Randomize Order On + keyframe Random Seed 0 → 15 (L2: tutorial của creator trên giao diện AE + frame kết quả). Kho của owner chỉ có "Flicker: Opacity 0/100 xen kẽ từng frame × 6" trong CapCut (cả khối chữ chớp, [yt_typo_research]) — là kỹ thuật khác. |
| 15 | — | Owner ghi "Glow từng từ: Color Replace, 4 keyframe các sắc của 1 màu" (L1). **SUY ĐOÁN (TYPE LAB, L0):** đây có thể chính là cách creator tạo color-pop mà R&D 001 đo được. Chưa kiểm. | **Color-pop khi chữ vào**, đo theo frame: xanh đậm → xanh sáng → trắng trong ≈ 4 frame (R09 @0.00–0.13 s, mẫu cách nhau 2 frame); "editors" xanh nhạt → tối → xanh lá ổn định trong ≈ 6 frame (R01 @1.80–2.00 s). L2. Owner có "đổi màu 0,4–1,0 s" và preset tự chế "COLOR PULSE", nhưng không có số đo color-pop của creator này. |
| 16 | — | — | **5 creator tương đồng** và **20 template Envato** (thuộc tính L1; độ giống L0). Kho của owner có các creator khác (justdodani, Joel Van Beek, Zache Seno…), không trùng 5 creator của R&D 001 trong các file TYPE LAB đã đọc. Việc lập danh sách trùng đầy đủ thuộc RADAR. |

## Ba chỗ hai bên KHÔNG khớp (cần xử lý, không được làm tròn)

### K-1. Phụ đề 1 từ: "hard cut" hay "luôn có chuyển động"?
- R&D 001 (README hàng 1, L2): "không thấy animation vào/ra — hard cut".
- Owner (L1, [KT §B5], lời creator ở reel DXrrL01DOZp): "mọi chữ / đồ hoạ phải có chuyển động, không bao giờ tự nhiên hiện ra".
- **ĐÃ QUAN SÁT lại hôm nay** trên chính 3 dense strip của R&D 001 (xem bằng mắt, ô 200×356 px):
  - R01 `dense_DW4RO3nDZOB_a.jpg`: "paid" hiện **xám mờ** ở 1.54 s rồi trắng ở 1.60 s.
  - R10 `dense_Dfux6HHMNtg_b.jpg`: "all" xám mờ ở 17.14 s; "presets" xám mờ ở 17.85 s rồi trắng ở 18.03 s.
  - R09 `dense_Dfz1IqqsJka_a.jpg`: "how", "you", "can" hiện màu xanh rồi trắng ở mẫu kế tiếp; "Here's" có vệt nhoè ngang ở 0.00–0.07 s.
- Kết luận ở mức bằng chứng hiện có: chữ nhỏ **có một trạng thái vào ngắn** (mờ hoặc có màu, dài không quá 1 mẫu = 2–5 frame). Câu "hard cut" của R&D 001 **quá mạnh** và cần sửa thành "không thấy dịch chuyển vị trí ở mức lấy mẫu 2–5 frame; có trạng thái mờ / màu lúc vào". Mức: L1 (quan sát lại bằng mắt, một người, stream nén).
- **Chưa quan sát được trượt lên (slide-up) ở phụ đề 1 từ** trong 3 strip này. Slide-up chỉ thấy ở title stack R10 và trong ghi chú tutorial của owner.
- Đề nghị DIRECTOR ghi đính chính vào R&D 001. TYPE LAB không tự sửa file đã duyệt.

### K-2. Cỡ phụ đề: 2 % hay 3–4 % chiều cao khung?
- Owner: phụ đề ≈ 2 % H; dòng dẫn 2,5–3 % H (L1, đo trên khung 720×1280).
- R&D 001: cap height ≈ 3–4 % H (bảng Type Breakdown), recipe ghi 60–75 px trên 1920.
- **ĐÃ QUAN SÁT lại hôm nay** (bằng mắt trên contact sheet, sai số lớn, khoảng ±0,5 % H): có **hai bậc cỡ** chứ không phải một. Chữ nhỏ ("best", "paid", "how you can", "Comment", "below") cao khoảng 2 % H. Từ đơn to ("easy", "way", "custom", "presets") cao khoảng 6–8 % H kể cả phần đuôi chữ. Hero ("editors", "create") khoảng 8–9 % H.
- Diễn giải (SUY ĐOÁN, L0): con số 3–4 % của R&D 001 là giá trị gộp hai bậc. Số của owner (2 % cho bậc nhỏ, 2,5–3× cho từ nhấn) mô tả sát hơn.
- Cần đo lại bằng pixel trên frame 1080p. Script TL02 đo cap height thật sau khi dựng.

### K-3. Vùng trên cùng của khung
- Owner đặt L9 ở y 8–12 % (L1). R&D 001 ghi tránh 250 px trên cùng (L0).
- Không bên nào có nguồn chính thức của nền tảng. Giữ cả hai ở mức hiện tại; việc kiểm bằng tài liệu chính thức của Instagram / TikTok chưa làm được vì `web_search` lỗi (xem README §8).

## Hệ quả cho việc dựng lại
1. Recipe 2 (caption 1 từ + color-pop + slide-up) là **bản ghép**: color-pop lấy từ số đo của R&D 001; slide-up lấy từ ghi chú tutorial của owner và gu keyframe nhà. Vì vậy script dựng 3 biến thể (A hard cut, B slide-up + fade, C slide-up có crop) để so, không khẳng định trước biến thể nào "đúng creator".
2. Cỡ chữ trong script lấy theo số của owner (bậc nhỏ) và trả về số đo thật để chốt K-2.
3. Font trong script là font nhà (Futura Regular + Playfair Display), không dùng các font "gần giống" của R&D 001.
