# 006 · Moody Crumpled Paper Collage (giấy vò, đỏ – đen)

- **Nguồn:** https://www.pinterest.com/pin/1084030572878833756/ · template "youmotion" · xem ngày 2026-11-09 (bản pin độ phân giải thấp 234×416)
- **Loại:** intro/lyric typography collage 24.7s, nhịp nhanh theo nhạc · **Khung:** 9:16
- **Tag:** sang, paper/kem, giay-vo, collage, cat-xe-giay, anh-den-trang-halftone, do-den, chu-hoa-condensed, nhan-chu-dan, vong-tron-but-xanh, bong-rem-cua (shadow cửa chớp), luoi, theo-tu, lyric, cat-nhanh, grunge
- **Tờ frame:** `sheet-tong.jpg` (32 frame), `sheet-chinh.jpg` (3.2 · 5.6 · 9.6 · 15.1 · 20.6s)

## DNA
1. **Nền:** giấy trắng ngà **vò nhàu** (texture thật), lưới ô mảnh, **bóng rèm/cửa chớp chéo** đổ ngang khung (vệt sáng–tối song song) — chi tiết tạo không khí mạnh nhất.
2. **Collage:** ảnh người **đen trắng tương phản cao/halftone**, **xé mép giấy** (mép rách trắng), dán chồng lệch góc; mảng **đỏ #E0332B** cắt thô sau người; mảnh giấy đen nhàu.
3. **Chữ:** sans **condensed đậm viết hoa** (kiểu Oswald/Bebas/Anton), trắng trên mảng đen hoặc đen trên giấy. Mỗi cụm từ là **nhãn dán** (ô chữ nhật đen/đỏ/trắng, hơi xoay), xếp so le. Từ khoá rất to có texture grunge ("MOOD", "BABY", "AGAIN"). Chữ nhỏ phụ in đậm hoặc gõ máy.
4. **Điểm nhấn tay:** **vòng tròn bút xanh dương** khoanh quanh từ, gạch chân xanh, ngôi sao đỏ nhỏ, chấm xanh.
5. **Chuyển động:** nhãn chữ **bật vào từng cái** (pop/slam nhẹ, lệch góc), ảnh trượt/xoay vào như được dán, máy rung/nhích nhẹ, chữ lặp 3–4 lần nhỏ dần ("AGAIN AGAIN AGAIN").
6. **Nhịp:** đổi bố cục khoảng 0.8–1.5s theo lyric/beat, cắt cứng; có khoảng chỉ chữ trên giấy trắng để thở. Logo cuối: nhãn đỏ + vòng bút khoanh.
7. **Màu:** giấy ngà + đen + **đỏ** + xanh dương (bút) cực ít.

## Làm lại trong Remotion
- Texture giấy vò, mép xé, halftone: cần **asset ảnh texture** (PNG giấy vò, mask mép xé) trong `public/` → hỏi Việt hoặc tự tạo bằng SVG `feTurbulence` + `feDisplacementMap` cho mép xé.
- Bóng rèm: gradient lặp chéo (`repeating-linear-gradient`) + blur, `mix-blend-mode: multiply`.
- Ảnh người đen trắng: footage/ảnh thật của Việt → `filter: grayscale(1) contrast(1.6)` + lớp halftone SVG.
- Chữ condensed: **Anton** (đã có, đủ dấu) ← khớp nhất. Nhãn: div nền đen/đỏ, xoay ±3–6°, pop STAMP.
- Vòng bút: SVG path tay vẽ + `strokeDashoffset`.

## Dùng khi nào
Lyric video, intro kênh/series cá tính, video "edgy", reel trend nhạc, giới thiệu nhân vật bằng ảnh.
