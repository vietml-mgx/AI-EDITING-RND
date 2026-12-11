# 03 — Shot-by-Shot Breakdown: @ant.lon "8-3-3-4-5" (DRueeCuDI01)

- **Nguồn:** https://www.instagram.com/reel/DRueeCuDI01/ · creator: Antonio (@ant.lon) · nền tảng: Instagram Reels · đăng 2025-12-01 (theo og:description) · truy cập 2026-12-11, **không đăng nhập**, trình duyệt headless của lab.
- **Caption của creator (og:description, trích ngắn):** "Try out this sequence in your next video to really hook people: 8 – 3 – 3 – 4 – 5 – and then one long clip to end it off."
- **Số tương tác:** og:description ghi "23K likes, 597 comments" tại ngày truy cập (L1). Ghi chú của owner (`outlier_reels.md`) ghi thêm 9.080 share (L1, ghi chú owner, CUT LAB không kiểm được).
- **Thời lượng:** 34,08 s · 720×1280.
- **fps:** luồng video Instagram phục vụ cho trình duyệt là **25 fps** (bước frame 0,04 s, đo bằng requestVideoFrameCallback, 70 frame liên tiếp). Mọi số frame dưới đây là frame của luồng này.

## Phương pháp và giới hạn (đọc trước khi dùng số)

1. Trong trang công khai, dừng video rồi seek tới **từng frame** (852 frame, t = i × 0,04 + 0,02 s), vẽ lên canvas 36×64, tính chênh lệch độ sáng trung bình giữa hai frame liền nhau (MAD) và tỉ lệ điểm ảnh đổi > 24 mức. Dữ liệu thô: `notes/scan_DRueeCuDI01_raw.json`.
2. Frame có MAD ≥ 10 hoặc tỉ lệ đổi ≥ 0,2 là ứng viên. **Mọi ứng viên đều được xem lại bằng mắt** trên contact sheet cặp frame trước/sau; ba chỗ nghi ngờ (f71–80, f134–166, f252–258) được xem từng frame.
3. **Mức frame** (L2: caption của creator + đo frame khớp nhau): 6 shot đầu, và các mối cắt f49, f74, f110, f134, f162, f212, f255, f282, f291, f297, f306, f328, f350, f381, f480, f572, f779, f828.
4. **Không chắc:** (a) mối cắt cùng khung, cùng tư thế có MAD < 10 có thể bị lọt, nên số shot là **cận dưới**; (b) shot 20 và 22 là bố cục chia đôi: ô màn hình phía trên tự đổi cảnh nhiều lần, **không đếm** thành shot riêng; (c) shot 21 có thể gồm chuyển động pan/zoom dọc timeline, không tách; (d) shot 10 được coi là 1 shot có hiệu ứng zoom-out, không loại trừ được một mối cắt ẩn trong hiệu ứng.
5. **Âm thanh: KHÔNG PHÂN TÍCH.** Không trích audio. Cột "Lời" đọc từ phụ đề 1 từ trên hình, lấy mẫu mỗi 0,4 s nên **thiếu từ**; chỗ trong ngoặc là đoán. Nhạc, SFX, J-cut/L-cut: không có dữ liệu.
6. Luồng 720p nén; không kết luận gì về blur/glow chính xác.
7. Timeline gốc của creator chạy fps nào: **không biết**. Xem "Suy luận về fps" bên dưới.

## Bảng shot

| # | In s (frame) | Out s (frame cuối) | Dài | Cỡ cảnh | Góc / chuyển động | Nội dung | Kiểu cắt vào | Động cơ cắt | Lời (từ caption trên hình) | Chức năng kể chuyện | Nhịp cảm xúc (suy đoán) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 0.00 (f0) | 0.32 (f7) | 8f / 0.32 s | ECU | macro, tĩnh; frame 0 khử màu, từ frame 1 có màu | mắt người; chữ to 'This' (f0–5) → 'intro' (từ f6) | mở video | — | This intro | Hook: 'this' là gì? | tò mò |
| 2 | 0.32 (f8) | 0.44 (f10) | 3f / 0.12 s | WS | góc cao, tĩnh | bàn dựng tối, softbox | hard cut | nhịp theo số frame | intro | Hook | tò mò |
| 3 | 0.44 (f11) | 0.56 (f13) | 3f / 0.12 s | MS | ngang, nghiêng mặt | editor bên laptop; chữ 'intro' → 'is' (f12) | hard cut | nhịp theo số frame | is | Hook | tò mò |
| 4 | 0.56 (f14) | 0.72 (f17) | 4f / 0.16 s | OTS | qua vai, rất tối | hai màn hình tím | hard cut | nhịp theo số frame | is | Hook | tò mò |
| 5 | 0.72 (f18) | 0.92 (f22) | 5f / 0.20 s | MS | bóng người trước rèm sáng | shot **sáng nhất** chuỗi (độ sáng TB ~94/255; các shot cạnh 22–37); chữ 'by' → 'far' (f22) | hard cut | nhịp + tương phản sáng/tối | by far | Hook: đỉnh tương phản | giật nhẹ |
| 6 | 0.92 (f23) | 1.96 (f48) | 26f / 1.04 s | WS | ngang, tĩnh | editor ở bàn, đeo tai nghe | hard cut | cảnh dài kết chuỗi | far (the) easiest and | Điểm đậu của chuỗi cắt nhanh | dịu lại |
| 7 | 1.96 (f49) | 2.96 (f73) | 25f / 1.00 s | MCU | A-roll chính diện | lần đầu thấy mặt người nói; phụ đề 1 từ ở ngực | hard cut (B-roll → mặt) | thông tin mới: ai đang nói | most powerful way to | Lời hứa | tin |
| 8 | 2.96 (f74) | 4.40 (f109) | 36f / 1.44 s | MS | A-roll **lùi ra** (đổi scale tại f74) | chữ 'HOOK' khổng lồ sau đầu, vào ở f75 | cắt cùng trục, đổi cỡ | nhấn từ chốt + lấy chỗ cho chữ | hook people into your video. | Lời hứa: từ chốt | nhấn |
| 9 | 4.40 (f110) | 5.36 (f133) | 24f / 0.96 s | GFX | thẻ trắng | chữ rất nhỏ giữa khung | hard cut (tối 34 → trắng 243) | đổi chương | (đọc không chắc: 'I've … creators') | Vấn đề: người khác mở video thế nào | ngắt nhịp |
| 10 | 5.36 (f134) | 6.48 (f161) | 28f / 1.12 s | CU → WS | B/W; zoom-out nhanh có blur, viền cong (khoảng f134–f144) | người ngồi ghế | hard cut + hiệu ứng zoom-out | minh hoạ đúng lời đang nói | sit down on a chair or | Vấn đề (minh hoạ) | hơi giễu |
| 11 | 6.48 (f162) | 8.48 (f211) | 50f / 2.00 s | WS trong khung thu nhỏ | B/W; tay đưa về ống kính, khung thu dần | 'zoom their lens out' | hard cut | minh hoạ đúng lời | zoom their lens out … start of a video | Vấn đề (minh hoạ) | hơi giễu |
| 12 | 8.48 (f212) | 10.20 (f254) | 43f / 1.72 s | MCU | A-roll chặt | về màu, về mặt | hard cut (B/W → màu) | về người nói để chuyển ý | (đọc một phần) … simpler and | Bước ngoặt | chờ |
| 13 | 10.20 (f255) | 11.28 (f281) | 27f / 1.08 s | MS | A-roll **lùi ra** (đổi scale tại f255) | chữ serif nghiêng | cắt cùng trục, đổi cỡ | nhấn câu hỏi | even better option? | Mở vòng 2: 'cách tốt hơn là gì?' | tò mò |
| 14 | 11.28 (f282) | 11.64 (f290) | 9f / 0.36 s | ECU | B/W macro | ngón tay gõ phím | hard cut | nhịp + lời | Let me introduce | Dẫn vào lời giải | dồn |
| 15 | 11.64 (f291) | 11.88 (f296) | 6f / 0.24 s | ECU | macro | ngón tay trên trackpad | hard cut | nhịp | introduce (you) to | Dẫn | dồn |
| 16 | 11.88 (f297) | 12.24 (f305) | 9f / 0.36 s | ECU | macro | ô timecode 00:00:05:00 | hard cut | nhịp + gợi ý 'frame' | you | Dẫn | dồn |
| 17 | 12.24 (f306) | 13.12 (f327) | 22f / 0.88 s | ECU | macro UI | chữ lớn 'counting frames' | hard cut | thông tin mới: tên kỹ thuật | counting frames | Gọi tên (trả vòng mở, lần 1) | à ra thế |
| 18 | 13.12 (f328) | 14.00 (f349) | 22f / 0.88 s | GFX | thẻ đen | chữ nhỏ | hard cut | ngắt hơi trước định nghĩa | or (more) precisely… | Dẫn | chờ |
| 19 | 14.00 (f350) | 15.24 (f380) | 31f / 1.24 s | GFX | thẻ trắng | 'this sequence … clips.' + thanh màu 8 3 3 4 5 x | hard cut (đen → trắng) | thông tin mới: cấu trúc | this sequence (of) clips. | Trả vòng mở: 'this' = chuỗi clip | rõ |
| 20 | 15.24 (f381) | 19.20 (f479) | 99f / 3.96 s | SPLIT | trên: quay màn hình Premiere · dưới: A-roll | phụ đề nhỏ ở đường chia | hard cut | sang chế độ dạy | (đọc một phần) the number represents … each clip … frames long | Demo | tập trung |
| 21 | 19.20 (f480) | 22.88 (f571) | 92f / 3.68 s | SCREEN | full màn hình timeline, phóng to, có con trỏ | nhãn '8 frame clip', '3 frames each' | hard cut | cần nhìn rõ từng clip | So you start (with an) 8 frame clip, 2 clips … 3 frames each | Demo | tập trung |
| 22 | 22.88 (f572) | 31.16 (f778) | 207f / 8.28 s | SPLIT | như shot 20 | nhãn '4 frames', '5 frames'; ô chương trình phía trên đổi cảnh nhiều lần | hard cut | về người nói + màn hình | 4 frames, 5 frames, (and) one long … to end (the) sequence. Add … smooth zoom … (đọc một phần) | Demo + mẹo thêm | tập trung |
| 23 | 31.16 (f779) | 33.12 (f827) | 49f / 1.96 s | GFX | thẻ trắng, khung nhỏ ở giữa | phát lại chuỗi hook; bên trong khung cắt ở f787, f790, f793, f797, f802 = 8-3-3-4-5 rồi 26 frame | hard cut (tối → trắng) | cho xem lại bằng hiểu biết mới | (không đọc được) | Payoff / callback | thoả mãn |
| 24 | 33.12 (f828) | 34.08 (f851) | 24f / 0.96 s | MCU | A-roll chặt | câu cuối | hard cut | về mặt để kết | (đọc một phần) … think. | Out | kết |

Cột "Nhịp cảm xúc" và phần lớn cột "Động cơ cắt" là **SUY ĐOÁN** của CUT LAB. Các cột còn lại là **ĐÃ QUAN SÁT**.

## Kết quả chính: chuỗi 8-3-3-4-5 có thật, ở mức frame

| Shot | Frame đầu → cuối | Số frame | Giây (25 fps) |
|---|---|---|---|
| 1 | f0 → f7 | **8** | 0,32 |
| 2 | f8 → f10 | **3** | 0,12 |
| 3 | f11 → f13 | **3** | 0,12 |
| 4 | f14 → f17 | **4** | 0,16 |
| 5 | f18 → f22 | **5** | 0,20 |
| 6 (cảnh dài) | f23 → f48 | 26 | 1,04 |

- Tổng 5 shot đầu: 23 frame = **0,92 s**. Cảnh dài: 1,04 s. Mặt người nói xuất hiện lần đầu ở **1,96 s**.
- Bằng chứng: frames/druee-hook-f000-f027.jpg (28 frame liên tiếp có nhãn, **chụp lại lần 3** ngày 2026-12-11 trong tab browser riêng) + dữ liệu quét notes/scan_DRueeCuDI01_raw.json. Ảnh xác nhận: shot đổi ở f8, f11, f14, f18, f23; chữ "This" f0–5 → "intro" f6–11 → "is" f12–17 → "by" f18–21 → "far" từ f22; chữ nằm ở ~50 % chiều cao suốt 28 frame. Creator tự ghi dãy số này trong caption. Hai nguồn khớp nhau → **L2**.
- Chuỗi này được phát lại y nguyên trong khung nhỏ ở shot 23 (mối cắt bên trong khung tại f787, f790, f793, f797, f802 → 8-3-3-4-5).

**Suy luận về fps (SUY ĐOÁN, có căn cứ):** nếu timeline gốc là 30 fps với 8-3-3-4-5 frame thì trên luồng 25 fps các shot sẽ dài 6,7 · 2,5 · 2,5 · 3,3 · 4,2 frame, không thể ra đúng 8-3-3-4-5. Việc đo được **đúng** số nguyên 8-3-3-4-5 trên luồng 25 fps cho thấy timeline của creator nhiều khả năng là 25 fps (hoặc 50 fps). TYPE LAB đã quy đổi mọi timing chữ của creator này theo giả định 30 fps → cần xem lại (ghi ở Handoffs).

## Beat sheet

| Beat | Timecode | Nội dung |
|---|---|---|
| Hook (chuỗi cắt) | 0,00–0,92 | 5 shot 8-3-3-4-5 frame, chữ "This intro is by far" |
| Điểm đậu | 0,92–1,96 | cảnh rộng 26 frame |
| Lời hứa | 1,96–4,40 | A-roll; từ chốt "HOOK" ở 3,00 s |
| Vấn đề (cách cũ) | 4,40–8,48 | thẻ trắng + 2 shot B/W minh hoạ "ngồi xuống ghế / zoom ống kính ra" |
| Bước ngoặt | 8,48–11,28 | A-roll: "… even better option?" |
| Gọi tên + trả vòng mở | 11,28–15,24 | 4 macro (9-6-9-22 frame) → thẻ đen → thẻ trắng "this sequence … clips." + thanh 8 3 3 4 5 x |
| Demo | 15,24–31,16 | chia đôi 3,96 s → full timeline 3,68 s → chia đôi 8,28 s |
| Payoff / callback | 31,16–33,12 | phát lại chuỗi hook trong khung nhỏ |
| Out | 33,12–34,08 | A-roll, câu cuối. **Không thấy** thẻ CTA trong hình; CTA "comment READY" nằm ở caption bài đăng |

## Dữ liệu pacing

File: `notes/pacing_DRueeCuDI01.csv` (24 dòng) · tổng hợp: `notes/pacing_stats.json`.

| Chỉ số | Giá trị |
|---|---|
| Số shot | 24 (cận dưới, xem giới hạn 4) |
| ASL | 35,5 frame = **1,42 s** |
| Trung vị | 24,5 frame = **0,98 s** |
| Ngắn nhất | 3 frame = 0,12 s (shot 2, 3) |
| Dài nhất | 207 frame = 8,28 s (shot 22) |
| Số shot bắt đầu trong 3 s đầu | 8 |

Chỗ nhịp đổi:
- 0,00–0,92 s: ASL 0,18 s (5 shot).
- 0,92–11,28 s: 8 shot, ASL khoảng 1,3 s.
- 11,28–12,24 s: tăng tốc lần hai, 9-6-9 frame (0,36 / 0,24 / 0,36 s) rồi 22 frame.
- 15,24–31,16 s: ASL 5,31 s (3 shot). Đây là 47 % thời lượng nhưng chỉ có 3 shot.
- Hai lần cắt nhanh đều đứng **ngay trước** một mẩu thông tin quan trọng: trước khi thấy mặt + lời hứa (1,96 s) và trước khi gọi tên kỹ thuật (12,24 s).

## Bản đồ thông tin

| Thời điểm | Người xem biết | Còn bị giấu |
|---|---|---|
| 0,92 s | có một "intro" được khen là mạnh; đã thấy 5 hình rất nhanh về một người dựng phim | "this" là gì; ai đang nói |
| 1,96 s | người nói là ai (mặt) | "this" là gì |
| 4,40 s | lời hứa đầy đủ: cách dễ và mạnh nhất để hook | cách làm |
| 8,48 s | cách người khác hay mở video (ngồi xuống ghế, zoom ra) và ngụ ý nó kém | cách thay thế |
| 11,28 s | có "một lựa chọn tốt hơn" | nó là gì |
| 13,08 s | tên: "counting frames" | con số cụ thể |
| 15,20 s | "this" = một chuỗi clip 8-3-3-4-5 + 1 clip dài (**vòng mở được trả**) | cách dựng trên timeline |
| 31,16 s | cách dựng, từng bước | — |
| 33,12 s | đã xem lại chính đoạn mở đầu, lần này hiểu cấu trúc của nó | — |

Trạng thái: người xem ở **sau** người nói suốt 0–15 s (open loop), **ngang** người nói ở phần demo, và ở shot 23 thì nhìn lại hook với tư cách người **đã biết**.

## Ghi chú eye trace

| Mối cắt | Mắt ở cuối shot A | Thứ cần nhìn ở đầu shot B | Quãng đường |
|---|---|---|---|
| f7 → f8, f10 → f11, f13 → f14, f22 → f23 | chữ 1 từ giữa khung (~50 % chiều cao) | cùng chữ đó, cùng chỗ; chỉ nền đổi | ≈ 0 |
| f17 → f18 | chữ "is" giữa khung | chữ đổi thành "by" **cùng frame** với nhát cắt, cùng chỗ | ≈ 0 (lần duy nhất chữ và hình đổi cùng frame) |
| f48 → f49 | chữ giữa khung | phụ đề 1 từ ở ngực, giữa khung; mặt ở phía trên | nhỏ, đi lên tới mặt |
| f73 → f74 (lùi ra) | mặt | mặt nhỏ lại, vẫn giữa; 1 frame sau "HOOK" hiện trên đầu | nhỏ, đi lên |
| f109 → f110 | phụ đề "video." giữa khung | chữ nhỏ giữa thẻ trắng, đúng chỗ đó | ≈ 0, dù độ sáng nhảy từ 34 lên 243 |
| f349 → f350 | chữ nhỏ giữa thẻ đen | chữ "this" lớn, giữa thẻ trắng | ≈ 0 |
| f380 → f381 | chữ "clips." + thanh màu, giữa khung | phụ đề ở đường chia đôi, giữa khung | ≈ 0 |

Quan sát chung (L2 cho reel này): creator giữ **một điểm neo chữ** ở giữa khung qua mọi kiểu bố cục. Cắt mạnh nhất về sáng tối (thẻ trắng / thẻ đen) đều là chỗ điểm neo không nhúc nhích.

## Vì sao hiệu quả (diễn giải của CUT LAB — L0, không có số liệu retention)

1. **Hook là vật chứng của chính nó.** Người xem trải qua kỹ thuật (5 nhát cắt trong 0,92 s) trước khi biết tên nó. Lời hứa "cách mạnh nhất để hook" được chứng minh bằng chính việc họ còn đang xem.
2. **Cắt cực nhanh nhưng mắt không phải làm việc.** Sáu bối cảnh trong 2 giây lẽ ra gây rối; chữ neo đứng yên và mỗi frame chỉ có một thứ đổi khiến nó đọc được.
3. **Mỗi shot kế nhau khác hẳn về cỡ và sáng tối** (ECU → WS → MS → OTS tối → bóng người trên nền sáng → WS). Shot 3 frame chỉ đọc được khi nó khác hẳn shot trước. Shot sáng nhất đặt ở vị trí thứ 5, ngay trước cảnh dài.
4. **Sau chuỗi nhanh là một cảnh dài, rồi một khuôn mặt.** Nhịp: dồn → đậu → tin.
5. **Phần dạy được phép chậm.** Khi vòng mở đã trả (15,2 s), creator bỏ hẳn cắt nhanh: 3 shot cho 16 giây. Tốc độ cắt đi theo việc người xem cần **cảm** hay cần **hiểu**.
6. **Callback ở 31 s** biến hook thành phần thưởng: cùng hình ảnh, nghĩa mới.

**Quy tắc chuyển giao (một câu):** *Cắt càng nhanh thì điểm nhìn càng phải đứng yên: mở bằng một chuỗi shot đếm theo frame có chữ neo cố định, đậu vào một cảnh dài, rồi mới cho thấy mặt người nói.*

**Khi KHÔNG dùng:** video không có ít nhất 5–6 B-roll khác hẳn nhau về cỡ và sáng tối; testimonial và nội dung cần cảm giác thật thà, chậm; khi câu mở đầu dài hơn ~2 s (chuỗi sẽ hết trước khi câu hết).

**REPLICATE: NOT PERFORMED (owner: no AE).** Công thức dựng lại bằng chữ ở [recipes/hook-burst-8-3-3-4-5.md](recipes/hook-burst-8-3-3-4-5.md); chưa lab nào dựng thử → chưa có L3.
