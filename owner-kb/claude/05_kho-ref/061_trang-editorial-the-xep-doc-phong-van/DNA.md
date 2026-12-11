# 061 · Trắng gallery editorial: thẻ xếp dọc (B-roll trên · người dưới) + lower third dạng bảng thông số

- **Nguồn:** https://www.pinterest.com/pin/906208756273634539/ · /programahq/ (board "Software for Interior Designers & Architects", phim TradePortal × Lightco) · xem ngày 2026-11-11 · Pinterest — tự tìm vòng 3 (talking-head + MG)
- **Loại:** phỏng vấn thương hiệu / case study dài + B-roll sản phẩm + UI web · **Thời lượng:** 147.2s · **Khung:** 9:16 (640×1137)
- **Look:** **L29** Trắng gallery editorial + bảng thông số (mới)
- **Tag:** talking-head-mg, phong-van, nen-trang, the-xep-doc, half-broll, lower-third-bang, the-thong-so-san-pham, ui-web-noi, thu-ve-the, collage-the-bung-ra, wipe-vat-that, montage-macro, editorial, sang
- **Tờ frame:** `sheet-tong.png` (30 frame cả clip)

## DNA (giữ ≥80% khi làm lại)
1. **Mở 0–2s = montage trong 1 thẻ nhỏ trên trắng:** canvas trắng #FFFFFF, **1 thẻ giữa ~42–50% bề ngang × 33% cao** đổi B-roll macro (đèn, vải, kính) **mỗi 0.33s** (6 shot / 2s), góc vuông, không bóng.
2. **Hai thẻ xếp dọc (half B-roll kiểu gallery):** thẻ trên B-roll + thẻ dưới người (người bước vào ngồi xuống). Đo @1080: thẻ rộng 50% (x 25–75%), trên y 8.5–44.5%, dưới y 51–87%, **khe trắng 6.6% chiều cao**; thẻ trên vẫn đổi B-roll theo nhịp trong khi thẻ dưới giữ người → **giữ người + minh hoạ cùng lúc**. Thẻ mới **hiện bằng cắt** (không trượt).
3. **Lower third = bảng thông số:** 4 hàng chữ hoa sans rất nhỏ (~30 px @1080, tracking +8%) trắng: `GENERAL MANAGER // DARIO DAL PONTE` · `BRAND / LIGHTCO` · `CATEGORY // LIGHTING` · `LOCATION // MELBOURNE SYDNEY`; 3 cột ở x 5% / 41% / 50%, hàng cách 5.8% cao, khối nằm y 62–82% trên ngực. Không nền, không thanh màu — như chú thích catalogue kiến trúc.
4. **Thẻ thông số sản phẩm:** viền trắng 1 px bo ~36 px, lùi 5% mép; tên sản phẩm sans trắng ~43 px trên trái + "by …" nhỏ; bảng DIMENSIONS / APPLICATION / MATERIAL / LAMP dưới trái — đè lên B-roll sản phẩm full khung.
5. **UI web nổi:** ảnh chụp trang sản phẩm (bo nhỏ) nằm nửa dưới, đè lên B-roll người đã tối đi; cuộn trang catalogue (126–132s) full khung trắng.
6. **Thu về thẻ + collage bung:** người full khung **co về thẻ ~55%** trong ~0.6s (ease in-out, góc bo dần khi co), rồi **~12 thẻ ảnh moodboard nhỏ bung ra** xung quanh (24.3s và cuối 143.9s → logo trên trắng).
7. **Chuyển cảnh bằng vật thật:** mép chụp đèn tròn quét qua khung thành wipe tối (71.8s). Còn lại cắt cứng; 25 cắt / 147s → phỏng vấn giữ ~5s/shot, montage mở 0.33s/shot.
8. **Màu:** trắng #FFF · footage be–olive ấm, tương phản thấp (áo kaki, tường kem, đèn vàng) · chữ trắng · nút vàng #F5E400 nhỏ trên UI web.

## Timeline beat
| Thời điểm | Chuyện gì xảy ra |
|---|---|
| 0.0–2.0 | trắng + 1 thẻ montage macro 0.33s/shot |
| 2.0–5.9 | 2 thẻ xếp dọc: B-roll trên đổi, người dưới ngồi xuống |
| 5.9–9 | người full khung + lower third bảng 4 hàng |
| 9–24 | B-roll / phỏng vấn, UI web nổi trên B-roll người thứ 2 (20s) |
| 24.3 | người co về thẻ + collage moodboard bung |
| 25–80 | phỏng vấn ↔ B-roll macro, 2 thẻ xếp dọc lặp lại (61s) |
| 81–102 | thẻ thông số sản phẩm viền mảnh |
| 126–132 | cuộn catalogue web trên trắng |
| 143.9–147 | co về thẻ + collage → logo trên trắng |

## Làm lại trong Remotion / CapCut
- **Remotion cảnh `ChiaO` (đã đề xuất ở 011) bản 9:16 trắng:** props `[{at, o:[{clip,x,y,w,h}]}]`, nền trắng, khe 6.6%, góc vuông; xuất MP4 full khung (cần footage trong `public/footage/`).
- **CapCut làm được:** canvas trắng + 2 clip scale 50% đặt trên/dưới (Position) — nhanh nhất cho Việt.
- **Lower third bảng:** Remotion `.mov` premult — Be Vietnam Pro 500 hoa 28–30 px tracking +10% (MICRO), cột canh bằng `lineWidth`; vào từng hàng cách 3 frame, opacity 0→1 + blur 4→0 (không trượt). Hợp **testimonial học viên** (Tên // Nghề // Kết quả // Khoá học).
- Co về thẻ: scale `IN_OUT` 18 frame 1 → 0.55, `borderRadius` 0 → 40 px; collage bung = 12 thẻ `EXPO_OUT` từ tâm + drift 20 px/s (V2.3).
- Bản MagentX: trắng → kem lạnh hoặc teal #022A32 (bản tối), viền thẻ trắng 1 px giữ nguyên, nút vàng → mint.

## Dùng khi nào
Phỏng vấn thương hiệu / khách hàng / học viên (testimonial), case study dịch vụ, giới thiệu sản phẩm có thông số; khi cần cảm giác **sang, sạch, editorial** thay vì chữ to.
