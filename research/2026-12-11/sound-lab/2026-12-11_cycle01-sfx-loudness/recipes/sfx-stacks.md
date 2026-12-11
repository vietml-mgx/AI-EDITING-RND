# 5 recipe SFX stack — SOUND LAB, 2026-12-11

Mức bằng chứng: L0 cho cấu trúc layer, số frame và mức của layer tuỳ chọn (đề xuất của lab, CHƯA dựng, CHƯA nghe).
Các mức −3,7 dB (hit), −16 dB (whoosh), −17 dB (UI) và các luật trích là L1, từ ghi chú của owner (gu-sfx-viet.md, I_nhac-sfx.md).
REPLICATE: DEFERRED (After Effects không dùng được đêm 2026-12-11).

## Quy ước chung

- 30 fps. Frame 0 = frame đầu của cảnh mới, hoặc frame chữ/zoom tới vị trí cuối. Số âm = trước frame 0.
- Căn theo ĐỈNH của âm, không theo đầu file. Mở dạng sóng, tìm điểm cao nhất, kéo điểm đó tới frame ghi trong bảng.
- Mức dB = so với mix giọng + nhạc tại thời điểm đó.
- Trước khi đặt: trên hình có nguyên nhân không. Sau khi đặt: trong 15 frame quanh đó có SFX nổi bật nào khác không.

## Recipe 1 — Chữ pop vào

Khi dùng: một cụm chữ hoặc một từ nhấn bật vào khung. Khi không: phụ đề chạy từng từ; chữ trôi vào chậm.

| Layer | Âm | Mức | Vị trí |
|---|---|---|---|
| A (bắt buộc) | Pop hoặc tick ngắn, dưới 150 ms | −17 dB | Đỉnh ở frame 0 |
| B (tuỳ chọn, chỉ cho chữ hero) | Hơi gió 150–250 ms, lọc bỏ dưới 200 Hz | −20 dB | Bắt đầu frame −4, kết thúc frame 0 |

Bước: 1) Tìm frame chữ đạt kích thước cuối, gọi là 0. 2) Đặt đỉnh layer A vào 0. 3) Nếu là chữ hero, thêm B kết thúc tại 0. 4) Cụm chữ kế tiếp dùng mẫu pop khác (xoay 2–3 mẫu).
Lý do: chữ của owner vào trong 2–4 frame, nên tiếng phải ngắn hơn 5 frame mới khớp. Owner ghi rõ không tick theo từng chữ.
Kết quả đúng: nghe một tiếng nhỏ dính vào chữ, không át phụ âm đầu của giọng.

## Recipe 2 — Swipe / whip

Khi dùng: chuyển cảnh có chuyển động ngang hoặc dọc thấy rõ. Khi không: nhát cắt thẳng không có chuyển động; hai nhát cắt liền nhau dưới 15 frame.

| Layer | Âm | Mức | Vị trí |
|---|---|---|---|
| A (bắt buộc) | Whoosh gió 300–500 ms | −16 dB | Đỉnh ở frame 0; đầu file rơi khoảng −8 đến −6 |
| B (bắt buộc) | Tick cao, dưới 50 ms | −18 dB | Frame 0 |
| C (tuỳ chọn, cho chuyển cảnh lớn) | Sub drop, đuôi cắt tối đa 1,3 giây | −20 dB | Bắt đầu frame −2 |

Bước: 1) Tìm frame chuyển động nhanh nhất, thường là frame cắt. 2) Kéo đỉnh whoosh tới đó. 3) Đặt tick đúng frame cắt. 4) Thêm sub nếu đây là chuyển cảnh sang phần mới; cắt đuôi.
Lý do: đỉnh tiếng trùng frame chuyển động nhanh nhất (owner). Tick cho tai một điểm chính xác mà whoosh không có.
Ghi chú: ví dụ trong AGENTS.md của lab ghi whoosh −6 dB, sub −10 dB. Lab dùng mức đo của owner (−16 dB) vì có nguồn; hai bộ số chưa được so sánh bằng tai.
Kết quả đúng: không nghe thấy whoosh trước khi hình bắt đầu chuyển động.

## Recipe 3 — UI click

Khi dùng: quay màn hình hoặc motion SaaS có con trỏ bấm, nút đổi trạng thái. Khi không: con trỏ chỉ di chuyển; giao diện tự đổi mà không ai bấm.

| Layer | Âm | Mức | Vị trí |
|---|---|---|---|
| A (bắt buộc) | Click chuột hoặc click UI, dưới 80 ms | −17 dB | Frame con trỏ nhấn xuống |
| B (tuỳ chọn) | Tiếng xác nhận có cao độ, theo key nhạc | −20 dB | +1 đến +2 frame, đúng lúc giao diện đổi |

Bước: 1) Tìm frame con trỏ nhấn. 2) Đặt click. 3) Nếu giao diện phản hồi (mở menu, bật công tắc), đặt layer B ở frame phản hồi. 4) Chuỗi nhiều click: xoay 2–3 mẫu và giảm dần mức.
Lý do: hai sự kiện trên hình thì hai tiếng. Xoay mẫu để tránh hiệu ứng súng máy (owner, notes B).
Kết quả đúng: tắt hình vẫn đếm được số lần bấm.

## Recipe 4 — Zoom punch-in

Khi dùng: punch-in bằng keyframe vào mặt hoặc vào chi tiết ở từ quan trọng. Khi không: push-in chậm kéo dài cả shot.

| Layer | Âm | Mức | Vị trí |
|---|---|---|---|
| A (bắt buộc) | Whoosh ngắn 200–300 ms | −16 dB | Đỉnh ở giữa cú zoom (frame +1 đến +2 nếu zoom dài 4 frame) |
| B (tuỳ chọn) | Thump trầm 60–120 Hz, dưới 0,4 giây | −8 đến −6 dB. Chỉ lên −3,7 dB nếu đây là từ chốt | Frame zoom dừng |

Bước: 1) Đánh dấu frame zoom bắt đầu và frame dừng. 2) Đặt đỉnh whoosh ở giữa. 3) Nếu cần nhấn, đặt thump ở frame dừng. 4) Nghe lại giọng; thump làm đục giọng thì hạ 3 dB hoặc bỏ.
Lý do: owner punch-in bằng keyframe lò xo chứ không jumpcut, nên có chuyển động thật để gắn tiếng. Thump nằm dưới giọng nên phải ngắn.
Kết quả đúng: giọng không bị che ở từ được nhấn.

## Recipe 5 — Riser vào hit

Khi dùng: cuối hook, vào drop, vào CTA. Mỗi video 1–3 lần. Khi không: giữa một câu đang nói; khi 0,5 giây trước đó vừa có hit khác.

| Layer | Âm | Mức | Vị trí |
|---|---|---|---|
| A | Riser, dài bằng số beat nguyên | Dâng từ −24 lên −10 dB | Cắt cứng tại frame 0 |
| B (tuỳ chọn) | Im lặng 2–4 frame (hạ cả nhạc) | | Frame −4 đến −1 |
| C1 | Sub, đuôi tối đa 1,3 giây | Cả 3 lớp C cộng lại khoảng −3,7 dB | Frame 0 |
| C2 | Thump / impact thân | | Frame 0 |
| C3 | Lớp cao (crack, cymbal, tiếng flash) | | Frame 0 |

Độ dài riser theo BPM, ở 30 fps: 4 beat = 80 frame (90 BPM), 72 frame (100), 60 frame (120), 48 frame (150). 8 beat thì gấp đôi.
Bước: 1) Tìm frame 0: downbeat trùng lúc nói xong câu hook. 2) Chọn riser 4 hoặc 8 beat, kéo điểm kết thúc tới frame 0, cắt cứng. 3) Xếp 3 lớp hit ở frame 0. 4) Gộp 3 lớp, chỉnh tổng về khoảng −3,7 dB. 5) Cắt đuôi sub.
Lý do: owner yêu cầu riser kết thúc đúng lúc nói xong hook và hit nhiều lớp. Bản chốt 10_11 của owner dùng "Punch stop" rồi "impact" trước CTA.
Kết quả đúng: hit rơi đúng downbeat; câu nói ngay sau hit vẫn nghe rõ.
