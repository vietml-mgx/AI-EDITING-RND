# 017 · johnbucog — Kling 4.0 / Higgsfield (footage AI + talking-head + chữ)

- **Nguồn:** https://www.instagram.com/reel/DfAPg2pO30B/ (71K view) · johnbucog · xem ngày 2026-11-09
- **Loại:** review/hướng dẫn công cụ video AI 22.7s: xen footage AI (người cưỡi ngựa) với creator nói trong phòng, kết CTA comment · **Khung:** **4:3 ngang** (1440×1080)
- **Tag:** footage-that, footage-ai, de-aroll, half-broll, chu-sau-nguoi, chu-khong-lo-do, chu-hoa-condensed, the-anh-noi (first/last frame), mui-ten-noi, nhan-doc (chữ dọc mép), chu-tren-san (chữ phối cảnh nằm trên sàn/thảm), theo-tu, cta, review-cong-cu-ai
- **Tờ frame:** `sheet-tong.jpg` (32 frame), `sheet-chinh.jpg` (3.7 · 7.3 · 11.0 · 17.5 · 22.6 · 8.1s)
- **Liên quan trực tiếp tới MagentX** (dạy làm phim AI bằng Higgsfield/Kling).

## DNA
1. **Đan 2 nguồn hình:** footage AI điện ảnh (ngựa phi trên sa mạc/biển/đồng lúa lúc hoàng hôn) ↔ creator nói trong phòng gỗ tối ấm. Lời nói dẫn, footage AI minh hoạ.
2. **Chữ khổng lồ đỏ sau chủ thể:** "kling 4.0" đỏ #D11F1F cực to chiếm cả khung, người cưỡi ngựa phi **trước** chữ (người che chữ) + nhãn trắng nhỏ "HIGGSFIELD" phía trên. "FILM" đỏ to sau người trên đồi. Chữ trắng/condensed "AND IT … HOLDS" khổng lồ sau ngựa.
3. **Thẻ ảnh nổi + mũi tên:** khi giải thích "first frame → last frame": 2 **thẻ ảnh viền trắng mảnh** (2 frame của clip AI) nổi cạnh người nói, **mũi tên trắng gấp khúc** nối thẻ 1 → thẻ 2; chữ "you set your **FIRST FRAME**" / "your **LAST FRAME**" trắng nhỏ + đỏ đậm to.
4. **Từ rải theo lời quanh người** (trắng, hoa, nhiều cỡ) giống 010: "CARRIED ONE ACROSS CONTINUOUS EVERY CUT LIKE…".
5. **Nhãn kỹ thuật như credit phim:** "PERFORMANCE" đỏ góc trên trái, "LIGHTING" đỏ **dọc** mép phải, "THE MOVEMENT **CAMERA**" condensed dưới trái — như ghi chú đạo diễn trên shot.
6. **Chữ trên sàn phối cảnh:** shot top-down người ngồi trên **thảm tròn đỏ**, chữ "comment "KLING"" nằm **theo mặt phẳng sàn** (perspective), từ CTA rải quanh.
7. **Màu:** footage ấm (cam hoàng hôn, gỗ) + **đỏ duy nhất** cho MG + trắng.
8. **Nhịp:** đổi shot khoảng 0.7–1.5s, chữ đổi theo từng 1–3 từ.

## Làm lại trong Remotion
- Chữ sau người: cần matte (xem `_KIEN-THUC-footage-mg.md`). Với footage AI do Việt gen, có thể gen kèm bản tách nền.
- Thẻ ảnh + mũi tên gấp khúc: div ảnh viền trắng 2px + SVG polyline vẽ dần (`strokeDashoffset`) + đầu mũi tên.
- Chữ dọc mép: `writing-mode: vertical-rl` hoặc rotate 90°.
- Chữ trên sàn: CSS `perspective` + `rotateX(60–70°)` khớp góc sàn (soát bằng frame thật).
- Bản 9:16: chữ đỏ khổng lồ xếp 2–3 dòng phía sau người, thẻ ảnh xếp dọc trên/dưới người nói.

## Dùng khi nào
Video dạy/review công cụ AI của MagentX (Higgsfield, Kling, Seedance), khoe kết quả phim AI kèm người nói, CTA comment nhận workflow.
