# Recipe — Hook burst (chuỗi cắt đếm frame) cho reel 9:16

> Nguồn: hai reel @ant.lon đã đo từng frame ([03](../03-breakdown-DRueeCuDI01.md), [04](../04-breakdown-DW4RO3nDZOB.md)). Mức: cấu trúc chuỗi **L2** (đo frame + caption creator); hiệu quả giữ chân người xem **L0** (không có số liệu retention).
> **REPLICATE: NOT PERFORMED (owner: no AE).** Chưa ai trong lab dựng thử → chưa có L3. Các bước dưới đây làm được trong Premiere / Resolve / CapCut, không cần After Effects.

## Hai biến thể creator dùng

| | Biến thể A — "burst mở màn" (DRueeCuDI01) | Biến thể B — "burst sau câu lật" (DW4RO3nDZOB) |
|---|---|---|
| Vị trí | 0,00 s, trước khi thấy mặt | ngay sau câu hook, lấp khoảng lặng giữa 2 câu |
| Số frame (25 fps) | **8-3-3-4-5** rồi 1 shot đậu **26** | **3-3-12** · **3-3-11** (hai nhịp ngắn-ngắn-dài) |
| Tổng | 23 frame (0,92 s) + 26 (1,04 s) | 35 frame (1,40 s) |
| Lời | một câu chạy xuyên qua ("This intro is by far…") | **không lời** (khoảng lặng 3,52–4,80 s) |
| Chữ | 1 từ / lần, **đứng yên giữa khung** | không chữ trong burst |
| Shot sau burst | WS 26 frame, rồi mới tới mặt (1,96 s) | mặt + tên ("Hi there…"), giọng vào trước mặt ~0,3 s |
| Việc của burst | hook = vật chứng của chính kỹ thuật được dạy | đẩy cảm xúc (tiền / đời sống) trong lúc câu hỏi còn mở |

Điểm chung (cái nên học, không phải con số): **một cụm shot rất ngắn (3–5 frame) + một shot đậu dài gấp ≥ 3–4 lần shot dài nhất của cụm**, và **mỗi frame chỉ đổi một thứ** (hoặc hình, hoặc chữ).

## Khi nào dùng

- Có ít nhất **5–6 B-roll khác hẳn nhau** về cỡ cảnh và sáng tối (ECU / WS / MS / OTS / silhouette…).
- Biến thể A: câu mở đầu ngắn (≤ ~2 s) và nội dung video **là** về nhịp / hình / dựng (vật chứng).
- Biến thể B: câu mở là một **lời khẳng định lật kỳ vọng**, và có B-roll về **cái được mất** (tiền, kết quả, sản phẩm).

## Khi KHÔNG dùng

- Testimonial, nội dung cần cảm giác thật thà / chậm (owner đã chê cắt dày là "khựng").
- B-roll na ná nhau: shot 3 frame chỉ đọc được khi khác hẳn shot trước.
- Đã có một chuỗi metric khác trong 10 s đầu: Eisenstein cảnh báo metric quá dày thì người xem "đo" thay vì "cảm" (L1+). Một video: tối đa 1 burst mở + 1 burst giữa.
- Footage 30 fps mà muốn giữ đúng "8-3-3-4-5": xem mục fps bên dưới.

## Các bước (Premiere / Resolve / CapCut)

1. **Đặt timeline đúng fps của footage.** Nếu xuất 25 fps: dùng số frame gốc. Nếu 30 fps: quy đổi theo **thời lượng**, không theo số frame: 0,32 / 0,12 / 0,12 / 0,16 / 0,20 s → **10-4-4-5-6 frame ở 30 fps** (làm tròn), shot đậu 1,04 s → 31 frame.
2. **Chọn shot theo tương phản, không theo nội dung.** Xếp sao cho hai shot liền nhau khác nhau ít nhất 2 trong 3: cỡ cảnh, độ sáng, hướng chính. Đặt shot **sáng nhất** ở vị trí cuối cụm (DRueeCuDI01: shot 5 sáng ~94/255, các shot cạnh 22–37).
3. **Cắt bằng số frame**: dùng Trim / nhập độ dài clip (Premiere: Clip > Speed/Duration hoặc gõ +N frame; Resolve: Change Clip Duration; CapCut: kéo theo lưới frame khi zoom tối đa).
4. **Biến thể A — chữ neo:** 1 từ / lần, **cùng toạ độ** (giữa ngang, ~50 % chiều cao, trên dải 35 % dưới cùng). Đổi chữ **lệch** frame cắt hình (DRueeCuDI01: chữ đổi f6, f12, f18, f22; hình cắt f8, f11, f14, f18, f23). Tối đa 1 lần chữ và hình đổi cùng frame.
5. **Biến thể B — đặt burst vào khoảng lặng:** đặt điểm bắt đầu burst ≤ 0,2 s sau tiếng cuối của câu hook; cho giọng câu kế tiếp vào **trước** khi mặt quay lại 0,2–0,4 s (J-cut).
6. **Shot đậu:** dài ≥ 3 lần shot dài nhất của cụm (A: 26 vs 8 frame). Không chữ mới trong 6–8 frame đầu của shot đậu.
7. **Callback (tuỳ chọn, biến thể A):** khi đã giải thích kỹ thuật, phát lại chính cụm burst trong khung nhỏ (DRueeCuDI01, 31,16–33,12 s).

## Kết quả đúng trông thế nào

- Xem ở tốc độ thật trên điện thoại: thấy "nhanh" nhưng **không** thấy mình phải tìm chữ / tìm điểm nhìn.
- Dừng ở từng frame của cụm: mỗi frame chỉ có **một** thứ khác frame trước.
- Tắt tiếng xem 3 s đầu: vẫn nói được video về cái gì (biến thể A nhờ chữ neo; biến thể B nhờ câu hook đã hết trước burst).
- Đồ thị độ dài shot: một "thung lũng" sâu (3–5 frame) ngay cạnh một "đỉnh" nhỏ (shot đậu).

## Lỗi hay gặp

| Lỗi | Dấu hiệu | Sửa |
|---|---|---|
| Chữ nhảy vị trí trong burst | mắt "giật" theo chữ | khoá toạ độ chữ (một layer chữ, chỉ đổi nội dung) |
| Hai shot liền nhau cùng tone | 3 frame "biến mất" | đổi thứ tự hoặc thay shot khác sáng tối |
| Không có shot đậu | người xem không kịp "hạ cánh"; cảm giác bị ép | thêm shot ≥ 3× |
| Burst đè lên câu nói quan trọng (biến thể B) | không nghe kịp câu hook | dời burst ra sau tiếng cuối của câu |
