# QC: tiêu chí chấm (dùng cho cả tự soát lẫn agent QC chéo)

Mỗi mục chấm 0–10. **Đạt khi mọi mục ≥ 8.** Ghi lỗi theo dạng: số thứ tự · frame/vị trí · lỗi · cách sửa.

## A. Look (khung tĩnh)
1. **Một điểm nhấn:** mắt biết nhìn đâu trước trong 0,5 s.
2. **Thứ bậc chữ:** ≤ 3 tầng, chênh cỡ rõ (từ khoá ≥ 1,8× chữ phụ), không có nhãn/kicker thừa.
3. **Bố cục:** theo lưới, nằm trong safe zone của nền tảng (9:16 tránh 12 % trên và 20 % dưới), khoảng thở đều.
4. **Font + màu:** đúng `DU-AN.md`; không có font lạ (AE thay Times = 0 điểm); tương phản chữ/nền đủ đọc trên điện thoại.
5. **Tiết chế:** không glow, chữ mờ hay hạt trang trí vô nghĩa. Mỗi element có lý do tồn tại.
6. **Chiều sâu:** có tiền, trung, hậu cảnh khi dự án cần; không dán phẳng một lớp.
7. **Luật riêng dự án:** ví dụ không có gì sau người, tài liệu đã che mờ.

## B. Motion (bản chạy)
1. **Easing:** không Linear vô lý, không F9 thô; vào nhanh/đáp chậm đúng loại; overshoot ≤ 8 %.
2. **Mỗi property một nhịp:** position dẫn, scale/opacity lệch đúng, opacity không lê thê.
3. **Stagger:** không 2 layer trở lên khởi động cùng frame (trừ cha–con cố ý); dữ liệu hiện có nhịp.
4. **Liền mạch:** ở mỗi chuyển cảnh, hướng và tốc độ hai bên vết cắt khớp nhau; không khựng, không giật.
5. **Khớp nhạc/lời:** cú nhấn rơi đúng beat (lệch ≤ 1 frame); chữ khớp lời (lệch ≤ 2 frame).
6. **Nhịp tổng:** cú/giây và % khung chết gần ref (lệch ≤ 25 %). Không có đoạn đứng im > 1 s mà không có chủ đích.
7. **Đọc được:** mỗi cụm chữ đứng yên đủ lâu để đọc (khoảng 0,25 s mỗi từ, tối thiểu 0,6 s mỗi cụm).
8. **Kỹ thuật:** không khung đen, không chữ bị cắt, không lộ mép, không nhảy giá trị (pop). `audit-keys` sạch.

## C. Số đo chuẩn
- `nangluong.py`:
  - **dead** = % khung gần như đứng (< 0,45);
  - **ev_s** = cú chuyển động/giây;
  - **p90** = độ mạnh của 10 % khung mạnh nhất. p90 quá cao (> 25) nghĩa là có cú quá gắt.
- Mốc tham khảo:
  - MG nhanh kiểu UI/launch: ev_s 1,8–2,4, dead ≤ 15 %.
  - MG giải thích nhẹ: ev_s 0,8–1,2, dead 20–40 %.
- Luôn so với **chính ref của dự án**, không so với mốc chung khi đã có ref.

## D. Báo cáo QC chéo (agent trả về)
```
Sheet/đoạn: …   Điểm: A1 9 · A2 7 · …   ĐẠT/CHƯA
Lỗi:
1. f 642 · chữ "chuyển động" vào cùng frame với thẻ → lệch +3f
2. …
```
