# 059 · Thẻ bo mép mềm trên nền đen + chữ xếp cột từng từ (talking-head điện ảnh)

- **Nguồn:** https://www.pinterest.com/pin/1065734699330127650/ · /marketingneversleeps/ · "Ever wonder how the best marketers stay ahead?" · xem ngày 2026-11-11 · Pinterest — tự tìm vòng 3 (talking-head + MG)
- **Loại:** talking-head marketing / mindset + B-roll trong thẻ, CTA điện thoại · **Thời lượng:** 30.0s · **Khung:** 9:16 (720×1280)
- **Look:** **L27** Đen điện ảnh + thẻ bo mép mềm (mới)
- **Tag:** talking-head-mg, the-bo-mep-mem, nen-den, chu-xep-cot, chu-ma-thanh-dac, to-mau-trai-phai, broll-trong-the, toi, low-key, the-dien-thoai-nghieng, mockup-dien-thoai, cta
- **Tờ frame:** `sheet-tong.png` (30 frame cả clip)

## DNA (giữ ≥80% khi làm lại)
1. **Nền:** đen tuyệt đối #000000. Footage (người + B-roll) nằm trong **thẻ bo góc mép mềm**: bán kính ≈ 6% bề ngang (≈ 65 px @1080), **mép feather ~20 px @1080** (đo: độ sáng từ 1 → 55 trong 12 px @720) → thẻ như "trôi trong bóng tối", không viền, không bóng đổ. Kích thước thẻ **đổi theo shot**: 90% × 71% khung (giữa), full ngang nhưng thấp, hoặc hẹp dọc (cửa sổ); thỉnh thoảng người full khung không thẻ.
2. **Grade:** low-key ấm, đen nén, da trầm (#55322A), đèn practical bokeh; B-roll dưới chữ **giảm sáng ~50% + giảm bão hoà**.
3. **Chữ — 3 kiểu, cùng một font grotesk đậm trắng (gần Helvetica Neue Bold / Inter Bold), tracking −2%:**
   - **Cột giữa xếp từng từ:** "You / consume / more / than / you / create." — **mỗi từ một dòng**, leading 0.8–0.85, từ nối cỡ ~45 px @1080, **từ cuối to ~1.4×**; đặt trên ngực (y 50–70%).
   - **Cột trái trên B-roll:** "You / scroll / for / hours / and / call / it / research." canh trái x ≈ 10%, bắt đầu y ≈ 20% rồi chảy xuống, từ cuối to nhất.
   - **1 từ giữa khung** (y = 50%) cho đoạn nhanh: "completely", "tell yourself" (~43% bề ngang).
4. **Chữ vào = "ma → đặc":** từ mới hiện ở ~40% (xám) rồi lên 100% trắng trong **3–4 frame**; từ dài **tô trắng chạy trái → phải** (karaoke) ~4–6 frame. Không trượt, không scale, không nảy. Ra: cắt theo cụm.
5. **Đồ hoạ phụ:** thẻ ảnh/điện thoại nhỏ **nghiêng −25°** viền đỏ trượt vào; kết bằng **mockup tay cầm điện thoại** đang phát chính reel (CTA).
6. **Nhịp:** 9 cắt cứng / 30s + B-roll đổi trong thẻ → ~2–3s/shot; các thẻ vào/ra bằng cắt cứng — mềm nhờ mép feather + nền đen chung (mắt không thấy "khung" đổi).
7. **Màu:** #000 · trắng #FFF · xám ma ~#777 (40%) · da ấm, ánh đèn vàng xanh lá ở B-roll quán.

## Timeline beat
| Thời điểm | Chuyện gì xảy ra |
|---|---|
| 0.0–1.4 | người full khung, cột giữa "You consume more than you create." xây từng từ |
| 1.4–3.5 | B-roll điện thoại lướt IG trong thẻ, cột trái "You scroll for hours and call it research." |
| 3.5–7.0 | người trong thẻ 90×71%, 1 từ giữa khung |
| 7.0–12.0 | B-roll quán cà phê / tay ôm đầu trong thẻ, chữ 1 từ |
| 12.4–17 | B-roll cửa sổ hẹp, viết sổ, người đứng — thẻ đổi tỉ lệ |
| 18.6 | thẻ ảnh nghiêng −25° viền đỏ |
| 19.6–27.8 | người full khung (punch-in 1.2× lúc "you don't need") |
| 28.2–30 | mockup tay cầm điện thoại phát reel |

## Làm lại trong Remotion / CapCut
- **CapCut làm được trực tiếp:** nền đen + mask Rectangle **Round corners + Feather** cho từng clip, đổi kích thước mask theo shot. Chữ thì nên Remotion để có "ma → đặc".
- Remotion: cảnh mới `TheMem` (đề xuất) = `<OffthreadVideo>` trong div `borderRadius 65px`, `mask-image` radial/linear feather 20 px; props `the: [{at, clip, x, y, w, h}]`.
- Chữ cột: `stack()` của `viet-text.ts`, leading 0.82, từ cuối `size × 1.4`; mỗi từ opacity `0.4 → 1` trong 3 frame (`EXPO_OUT`) đúng onset từ; karaoke = `background-clip:text` gradient trắng/xám dịch trái→phải.
- Xuất chữ thành `.mov` premult đè lên A-roll; nền đen + thẻ thì để CapCut (rẻ hơn render lại footage).
- Gu Việt: thêm drift rất chậm cho thẻ (10–20 px/s) hoặc grain 6% trên nền đen để không frame nào "chết".

## Dùng khi nào
Talking-head mindset / marketing / bán khoá học giọng trầm, video "tâm sự" cần điện ảnh; cắt xen B-roll đời thường mà vẫn liền khối nhờ nền đen chung.
