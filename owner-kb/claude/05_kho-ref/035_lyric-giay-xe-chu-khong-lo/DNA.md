# 035 · Lyric giấy xé — chữ hoa khổng lồ theo từng từ (9:16)

- **Nguồn:** https://www.pinterest.com/pin/634655772528428359/ · Việt gửi cho brief MV MagentX · xem 2026-11-10
- **Loại:** lyric video / MV · **Khung gốc:** **4:3** (720×540, 11.3 s) — bản MagentX đã chuyển sang 9:16 · **DẠNG 2** (mỗi câu là 1 trang, cắt đúng phách)
- **Look:** L17 MV đơn sắc + giấy (ref gốc đỏ–đen–kem; bản MagentX đổi đỏ → mint)
- **Tag:** lyric, theo-tu, chu-khong-lo, chu-hoa-condensed, cat-xe-giay, giay-vo, khung-anh-co, cat-theo-beat
- **Tờ frame:** `sheet-tong.png` (30 frame). Màu gốc vàng mù tạt / đỏ cam / kem / đen; chữ condensed hoa + chữ lồng ảnh; ảnh người cắt dán trong khung bo góc; miệng/môi minh hoạ; kết bằng cặp mắt minh hoạ nhìn quanh.

## DNA
1. **Chữ:** Anton/condensed hoa, mỗi hàng giãn vừa khít bề ngang khung, các hàng cỡ khác nhau. Từ hiện **đúng lúc hát**, đập vào (scale 130% → 100% trong 5–6 frame), không hiện trước.
2. **Trang giấy:** mỗi câu một trang (kem / đen / màu nhấn), trang sau **trồi từ dưới lên với mép xé**, phủ trang trước ngay đầu ô nhịp.
3. **Ảnh trong khung co:** ảnh full khung co lại thành khung bo góc đúng 1 từ chốt.
4. **Nhịp:** đổi trang theo câu, khoảng 1 ô nhịp (≈1.7s ở 140 BPM).

## Bài học
- Xếp hàng bằng `lineWidth(text,'anton',1)` để mỗi hàng khít bề ngang; vị trí từng từ cố định từ đầu, nên hàng còn thiếu từ sẽ trông như căn trái.
- Trang mới vào ≈0.14s trước câu mới, chạy 0.16s ease-out. Nếu chạy chậm hơn sẽ che mất 1–2 từ cuối câu trước.

## Dùng khi nào
MV, lyric video, quote nhiều câu, video có nhạc nhanh.
