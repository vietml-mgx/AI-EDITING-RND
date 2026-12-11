---
name: kho-ref
description: Tra cứu và bổ sung KHO REF motion (DNA chuyển động + tờ frame + thư viện look). Dùng khi bắt đầu dự án MG cần chọn ref, khi người dùng gửi link Pinterest/Instagram/TikTok/video để "học ref", "lưu vào kho", "mổ xẻ ref", hoặc hỏi kho ref ở đâu.
---

# Kho ref motion

**Vị trí kho:** thư mục `kho-ref` của plugin, tức **hai cấp trên thư mục skill này** (`<plugin>/kho-ref/`).
- `INDEX.md`: bảng mọi ref (STT, nguồn, khung, loại, tag) + bảng tag + nhóm phong cách. **Đọc đầu tiên.**
- `<STT>_<ten>/DNA.md`: phân tích ref theo mẫu `_MAU-DNA.md`.
- `<STT>_<ten>/sheet-*.jpg`: tờ frame (tờ tổng + tờ đoạn chính).
- `_THU-VIEN-LOOK.md`: các look (màu hex, chữ, chất liệu, ref mẫu). Một brief = **DẠNG × LOOK × KHUNG**.
- `_cong-cu/hoc-ref-kit.js`: công cụ vẽ tờ frame từ video trên trang web.
- Các file `_KIEN-THUC-*.md`: kiến thức tham khảo. Chỉ đọc khi cần, và đối chiếu với luật keyframe của skill `dung-mg-ae` (luật keyframe thắng nếu mâu thuẫn).

## A. Chọn ref cho dự án
1. Đọc `INDEX.md`, lọc theo tag hợp brief (khung, loại, look).
2. Mở `DNA.md` + tờ frame của 1–3 ref hợp nhất.
3. Đề xuất cho người dùng: ref nào, giữ bao nhiêu % DNA, khác ở đâu.
4. Ref được chọn → mổ xẻ chuyển động theo `dung-mg-ae/references/mo-xe-ref.md`.

## B. Học ref mới (người dùng gửi link hoặc file)
1. **Xem ref thật:**
   - **File local:** dùng ffmpeg trích tờ tổng 32 khung + tờ đoạn chính.
   - **Link web:** dùng Claude in Chrome. Mở link, nạp `hoc-ref-kit.js`, vẽ video lên canvas thành tờ frame, chụp màn hình rồi lưu.
     - Pinterest và Instagram chặn `eval`. Nạp kit bằng `<script src=URL.createObjectURL(new Blob([...]))>`.
     - **Chỉ xem**: không like, follow, comment, lưu hay tải file khi chưa được phép.
2. Tạo thư mục `<STT kế tiếp>_<ten-khong-dau>/`. STT nối tiếp số lớn nhất đang có.
3. Viết `DNA.md` theo `_MAU-DNA.md`. Thêm mục **"Chuyển động (đo)"**: bảng các cú chính (frame, property, ease ước lượng, stagger), cú/giây, % khung chết (theo `mo-xe-ref.md`).
4. Thêm 1 dòng vào `INDEX.md`. Tag lấy từ bảng tag; thiếu thì thêm tag mới vào bảng.
5. Báo 1 dòng mỗi ref: tên, loại, 3–5 tag nổi bật. Link không xem được (riêng tư, bị xoá) thì báo và bỏ qua, không đoán.

## C. Nguyên tắc
- Học ở mọi khung (9:16, 4:5, 16:9, 4:3). Ghi khung gốc và cách chuyển sang khung kia.
- Ghi **số đo**, không chỉ cảm nhận: frame, influence, % vượt, lệch nhịp.
- Không chép nguyên văn nội dung có bản quyền. DNA là phân tích bằng lời của mình.
