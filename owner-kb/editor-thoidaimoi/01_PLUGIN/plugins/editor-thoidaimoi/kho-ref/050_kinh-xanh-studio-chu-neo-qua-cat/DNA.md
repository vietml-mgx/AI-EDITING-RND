# 050 · Studio xám + kính cobalt — danh sách dịch vụ neo cố định qua các cú cắt

- **Nguồn:** https://www.pinterest.com/pin/127578601939310114/ · MotionDesigners.Pro "Motion inspiration - Glass" (thương hiệu DOO, sản phẩm "BLUE BOX™") · ghim bởi /motiondesignerspro/ · xem ngày 2026-11-11 · Pinterest — tự tìm vòng 2 (gu Việt)
- **Loại:** brand film / giới thiệu dịch vụ, 10 shot · **Thời lượng:** 22.1s · **Khung:** 9:16 (720×1279)
- **Look:** **L22** Studio xám + kính cobalt (mới)
- **Tag:** sang, studio-xam, kinh-cobalt, anh-sang-cua-so, bong-rem-cua, the-kinh, tach-lop, song-qua-lat-kinh, chu-neo-qua-cat, danh-sach-dich-vu, cat-deu-2s, khong-camera, dao-nen, logo-reveal
- **Tờ frame:** `sheet-tong.png` (30 frame) · `sheet-day-9-14.8s.png` (mỗi 0.3s: danh sách hiện từng dòng + sóng sáng qua chồng lát kính + neo qua 2 cú cắt)

## DNA (giữ ≥80% khi làm lại)
1. **Nền / không gian:** studio xám trắng #CBC9CA / #D9D6D7 / #E4E2E3, **bóng khung cửa sổ đổ chéo** (gobo) #484548 – #585659, vùng chuyển bóng rộng; vách cong trắng. Giữa phim **đảo sang nền cobalt bão hoà** #0103C5 / #0216C8 / #0147B6 tối dần xuống đáy #011757 (15–19s), rồi về trắng.
2. **Vật:** tấm / khối **kính xanh cobalt trong** (thuỷ tinh màu, khúc xạ, mép sáng): tấm vuông trên sàn, lát kính xếp chồng 20–30 lát, cube trong cube, cụm cube isometric, folder kính xếp tầng, laptop trên bàn xanh, bục bậc thang trắng có cube kính.
3. **Camera gần như đứng yên** trong mỗi shot (đo 0–16 px/s). Chuyển động nằm ở **vật + ánh sáng**: lát kính toả quạt / rơi xoay; **sóng ánh sáng xanh chạy dọc chồng lát kính** (9.0–10.6s): từng lát lần lượt nhô lên và đậm màu, đi hết chồng trong ~1.5s.
4. **Chữ:** sans trắng regular nhỏ (~3% chiều cao khung ≈ 56 px @1920), góc dưới trái, chữ thường viết hoa đầu. Danh sách 5 dòng "Strategy / Content / Design / Data Analysis / Publishing" hiện **từng dòng cách ~0.15–0.2s**, mỗi dòng vào từ xám mờ → trắng (opacity + blur nhẹ), **không trượt**. Wordmark "BLUE BOX™" chữ hoa mảnh trắng; logo nhỏ góc trên trái suốt clip.
5. **Chữ neo qua cú cắt:** danh sách giữ nguyên vị trí qua 3 shot (9.0 → 15.0s) trong khi nền / vật đổi → mắt có điểm neo, cắt cứng mà không khựng. 15.07s danh sách rút còn 2 dòng cuối.
6. **Nhịp:** cắt cứng **đều ~2s**: 3.04 · 4.97 · 6.97 · 9.01 · 11.21 · 12.37 · 15.07 · 16.81 · 19.31. Mỗi shot vật đã đang chuyển động khi vào.
7. **Ánh sáng:** một cửa sổ mềm từ trên trái; kính cobalt hắt màu xanh lên sàn trắng (light falloff); nền cobalt có gradient + vignette.
8. **Màu:** xám trắng #E4E2E3 / #D9D6D7 / #CBC9CA · bóng #484548 · lavender #645BDA / #746BDD · cobalt #0103C5 / #0216C8 · xanh #0147B6 / #013598 · đáy #011757 · chữ trắng.

## Timeline beat
| Thời điểm | Chuyện gì xảy ra |
|---|---|
| 0–3.04 | tấm kính vuông trên sàn, bóng cửa sổ; "DOO²" hiện; tấm tách lớp |
| 3.04–4.97 | lát kính rơi xoay trước vách cong trắng, "BLUE BOX™" |
| 4.97–6.97 | cube kính trong cube kính, xoay chậm |
| 6.97–9.01 | cụm cube isometric trắng–cobalt–kính (cận, tràn khung) |
| 9.01–11.21 | chồng lát kính nằm ngang, sóng xanh chạy dọc; danh sách 5 dòng hiện từng dòng |
| 11.21–12.37 | chồng lát dựng đứng, lát đầu xanh đậm, máy bay giấy nhỏ bay qua |
| 12.37–15.07 | folder kính trên nền gradient xanh nhạt; danh sách vẫn neo |
| 15.07–16.81 | nền cobalt: thanh kính chéo + cube nhỏ trượt; danh sách còn 2 dòng |
| 16.81–19.31 | laptop trên bàn xanh, cube kính hai bên |
| 19.31–22.1 | bục bậc thang trắng + cube kính cobalt, "BLUE BOX™" |

## Vì sao mềm
- Camera đứng nhưng **vật và ánh sáng luôn chạy** (sóng qua lát kính, lát xoay) → không frame chết.
- Bóng cửa sổ penumbra rộng + kính khúc xạ = chiều sâu bằng ánh sáng, không cần DOF mạnh.
- Lớp chữ neo qua cắt → nhịp cắt đều 2s vẫn liền.

## Làm lại trong Remotion
- three (`Camera3D`): lát kính = `RoundedBox` mỏng, `MeshPhysicalMaterial {transmission 1, thickness .5, roughness .05, ior 1.5, attenuationColor #0216C8, attenuationDistance .6}`; bóng cửa sổ = gobo khung cửa (như `blobTexture`), bóng VSM mềm.
- Sóng qua chồng lát: lát i nhô `y = A·exp(−((i − c(t))/w)²)`, màu lerp trắng → cobalt cùng hàm; `c(t)` chạy hết chồng trong 1.5s bằng `IN_OUT`.
- Danh sách: `PopWords` kiểu `len` (không pop), mỗi dòng trễ 5 frame, opacity 0 → 1 + blur 6 → 0 px trong 8 frame; **đặt ngoài các `<Sequence>` shot** để neo qua cắt.
- Bản MagentX: studio xám → teal tối #022A32 (hoặc giữ studio xám sáng cho bài "dịch vụ"), kính cobalt → kính teal/mint; danh sách = dịch vụ MagentX / module khoá học.
- Khác VIỆT POP: chữ nhỏ cỡ CAP/MICRO thay vì HERO — DNA của ref, hợp cho danh sách; hỏi Việt.

## Dùng khi nào
Giới thiệu dịch vụ / khoá học (danh sách hạng mục), brand intro sạch sang, "bên trong có gì" (tách lớp), end card sản phẩm.
