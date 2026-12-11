# Bắt đầu dự án: bộ câu hỏi bắt buộc

Hai luật tối thượng (chừa dung lượng, QC) **không hỏi**: luôn áp dụng. Những thứ còn lại **phải hỏi**, vì mỗi dự án khác nhau. Không mang lựa chọn của dự án trước sang.

Hỏi gọn: mỗi lượt tối đa 4 câu, câu nào cũng có phương án đề xuất. Thứ đã rõ trong brief thì không hỏi lại. Trả lời xong thì ghi vào `DU-AN.md` ở thư mục dự án; mọi bước sau đọc file này.

## Lượt 1: nội dung và đầu ra
1. **Mục đích + nền tảng:** ads, talking-head, launch film, tutorial… Đăng ở đâu (TikTok, Reels, YouTube, nội bộ)?
2. **Nguồn:** có footage/A-roll, bản cắt thô, voice, nhạc chưa? Đường dẫn ở đâu? Có ref chuyển động không (link hoặc số ref trong kho)?
3. **Khung + fps + độ dài:** 9:16 / 4:5 / 16:9 / 4:3; 24, 25, 30 hay 60 fps.
4. **Dạng giao:**
   - MP4 full khung;
   - lớp MG `.mov` alpha để đè lên NLE (CapCut, Premiere);
   - project AE để người khác chỉnh tiếp.

## Lượt 2: thẩm mỹ
5. **Font:** chỉ dùng font người dùng chỉ định. Không tự thêm font. Kiểm font có trên máy chưa.
6. **Palette:** mã màu nền, chữ, màu nhấn. Vai trò sáng/tối của từng màu.
7. **Mức motion:** tiết chế (mặc định) hay đậm; nhịp nhanh hay thở; có khớp beat nhạc không.
8. **Luật riêng của brand / người dùng:** ví dụ "không đặt gì sau người", "che mờ tài liệu", "không chữ trang trí".

## Lượt 3: kỹ thuật và chi phí
9. **Expression:** mặc định **không**. Hỏi có cho phép ở chỗ nào không. Chỉ dùng khi người dùng đồng ý.
10. **Plugin:** plugin nào có trên máy và được phép dùng? Chỉ dùng plugin đã cài; muốn cài mới phải hỏi.
11. **AI gen** (ảnh, video, nhạc): có không, ngân sách credit bao nhiêu. Mỗi lần gen báo model, prompt và chi phí, chờ duyệt.
12. **Dung lượng:** thư mục làm việc ở ổ nào, ngưỡng ổ trống (mặc định ≥ 10 GB).
13. **QC:** người duyệt là ai, xem trên điện thoại hay máy tính, thư mục QC ở đâu (mỗi vòng một thư mục số mới).

## Mẫu `DU-AN.md`
```
# <tên dự án>
- Mục đích / nền tảng:
- Nguồn (footage, voice, nhạc, ref):
- Khung / fps / độ dài:
- Dạng giao:
- Font:            (chỉ dùng đúng font này)
- Palette:         nền … / chữ … / nhấn …
- Mức motion / nhịp:
- Luật riêng:
- Expression:      KHÔNG (trừ: …)
- Plugin được dùng:
- AI gen / ngân sách:
- Ổ làm việc / ngưỡng trống:
- QC: người duyệt, thư mục:
```
