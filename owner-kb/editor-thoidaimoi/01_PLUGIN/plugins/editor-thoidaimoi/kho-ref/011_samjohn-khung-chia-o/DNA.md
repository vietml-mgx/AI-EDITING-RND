# 011 · sam.john.creates — khung chia ô (half B-roll / multi-frame)

- **Nguồn:** https://www.instagram.com/sam.john.creates/ · đã học 3 reel:
  - `DePJQgiIWSj` "Frames of London" (169K) — **ref chính**: https://www.instagram.com/reel/DePJQgiIWSj/
  - `DfPoqC-onuS` (161K) — chuyển từ khung dọc sang dải letterbox: https://www.instagram.com/reel/DfPoqC-onuS/
  - `DepXiboRVVo` (488K) — phỏng vấn đường phố, chỉ caption (ít MG, ghi để biết)
- Xem ngày 2026-11-09 · **Khung:** Frames of London 4:3 ngang (1440×1080); 2 reel còn lại 9:16
- **Loại:** travel/cinematic montage + layout chia ô theo nhịp nhạc
- **Tag:** footage-that, half-broll, chia-o (grid/split-screen), khe-den-mong, hud-goc (chữ nhỏ ở góc ô), serif-italic-swash (title), letterbox, chuyen-canh-cua, montage-nhac, cinematic, sang-ngoai-troi
- **Tờ frame:** `sheet-tong-DePJQgiI.jpg`, `sheet-chinh-DePJQgiI.jpg`, `sheet-tong-DfPoqC-o.jpg`, `sheet-tong-DepXiboR.jpg`

## DNA — "Frames of London"
1. **Khung chia ô thay vì cắt:** cùng lúc thấy **1 shot chính lớn (khoảng 2/3 khung) + 1 dải 2–3 ô nhỏ** (B-roll liên quan) trên hoặc dưới. Bố cục **đổi theo beat**: ô lớn trên / dải dưới → dải trên / ô lớn dưới → 2 nửa chồng → full khung 1 shot → lưới 4–6 ô. Mỗi ô là 1 clip đang chạy.
2. **Khe đen mỏng** (khoảng 6–8px) giữa các ô, không bo góc, không viền màu → sạch như contact sheet phim.
3. **HUD chữ nhỏ ở góc từng ô:** "SAM.JOHN.CREATES", "LONDON", "2024-08 / FRAMES", "SHOT ON …" — mono/sans nhỏ, trắng 70%, như dấu máy quay. Tạo cảm giác "tư liệu" chuyên nghiệp.
4. **Title serif italic có swash** ("Frames of London") trắng, đặt giữa shot chính ở đầu video, kèm dòng nhỏ "SAM.JOHN.CREATES PRESENTS".
5. **Nội dung ô:** shot chính có người làm hành động (đá bóng, chạy) — dải nhỏ là cảnh phố, tàu điện, chi tiết, tay cầm điện thoại quay → **half B-roll**: người + bối cảnh cùng lúc.
6. **Chuyển:** ô mới **trượt/đẩy** ô cũ theo trục dọc hoặc ngang, khớp beat; có match-cut theo hướng chuyển động.
7. **Màu:** footage grade teal–cam điện ảnh, trời xanh đậm, không thêm màu MG.

## DNA — reel `DfPoqC-onuS` (letterbox)
- Mở đầu full 9:16 (người mở cửa), sau đó **khung co lại thành dải điện ảnh 2.39:1** nằm giữa nền đen — cảm giác "bước vào phim". Caption nhỏ trắng.

## Làm lại trong Remotion
- **Rất hợp làm cảnh mới `ChiaO`:** props = danh sách layout theo thời gian `[ {at, o: [{clip, x, y, w, h}]} ]`, mỗi ô `<OffthreadVideo>` + `objectFit: cover`, chuyển layout bằng `track()` (IN_OUT/GLIDE) cho x/y/w/h, khe đen 6px, HUD góc bằng MONO 16–18px.
- Footage của Việt đặt trong `public/footage/`. Xuất **MP4 full khung** (đây là cảnh hoàn chỉnh, không đè).
- Bản 9:16: ô lớn trên 60% + dải 3 ô dưới, hoặc 2 nửa chồng 50/50.
- Letterbox: animate 2 thanh đen trên dưới từ 0 → (1920 − 1080/2.39)/2 px.

## Dùng khi nào
Recap sự kiện/khoá học/workshop MagentX, travel/BTS, giới thiệu không gian/sản phẩm nhiều góc, đoạn montage nhạc; khi có nhiều B-roll mà muốn giữ người trong khung.
