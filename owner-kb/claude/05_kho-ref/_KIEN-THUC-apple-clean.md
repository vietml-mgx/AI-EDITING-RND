# Kiến thức · CLEAN ANIMATION KIỂU APPLE (Việt bảo tự học, 2026-11-12)

Nguồn: Pinterest, các từ khoá "apple style clean motion" và "apple style animation clean". Đã học các ref 088, 090–097 (và 021 Flowz, gần cùng họ).
Bối cảnh: sau Phase 3 clip "4 cách cắt", Việt bảo mọi chuyển động phải **dùng keyframe + easing mượt, kèm pound, khớp lời và beat**.

## 1. Bảy thể loại hay gặp
| # | Thể loại | Ref | Nhận diện nhanh | Hợp việc gì của Việt |
|---|---|---|---|---|
| 1 | **Chữ tự diễn nghĩa** | 088 | Mỗi động từ tự làm đúng nghĩa của nó (Select → vệt chọn, Write → gõ theo cung, Move → ký tự tản rồi khớp, Upscale → vạch quét làm nét) | Giải thích thuật ngữ, tutorial edit |
| 2 | **Kinetic typo keynote** | 091, 096 | Câu ngắn ở giữa khung, chữ nhỏ; đảo nền trắng ↔ đen; icon chen giữa 2 từ; chữ lùi nhỏ dần; 1 màu nhấn | Hook, câu tuyên ngôn, chèn giữa talking-head |
| 3 | **Thẻ chữ 1 từ xen footage** | 096 | Thẻ xám rất nhạt, 1–2 từ, cắt theo nhạc, từ chốt khổng lồ | Video có người thật: chèn nhấn ý |
| 4 | **UI morph liền mạch** | 092, 021 | Một vật duy nhất biến hình liên tục (icon → glyph → thẻ → bản đồ), thẻ nghiêng/lật 3D, loop kín | Showcase sản phẩm số / khoá học |
| 5 | **Pill / Dynamic Island** | 093, 095 | Chấm giãn thành viên thuốc, chữ trong pill đổi tại chỗ, nút cuộc gọi, ghim | Nhãn, lower-third, CTA, chú thích |
| 6 | **Widget / dashboard** | 090, 094 | Icon tròn có vòng tiến độ tự vẽ, thẻ kính tối, counter chạy, thẻ bay vào lệch nhịp | Kết quả học viên, số liệu, CTA "comment" |
| 7 | **Chú thích kỹ thuật (blueprint)** | 097 | Khung ngoặc hairline, thước vạch có số + dấu ^, nhãn viết tay có mũi tên cong, vòng quanh logo | Giải phẫu công cụ / thiết bị, timeline lịch sử |

## 2. Luật chung (rút từ tất cả)
1. **Một vật chính, một ý một màn.** Nhiều khoảng trống, không trang trí thừa.
2. **Chữ sans gọn, cỡ vừa hoặc nhỏ, ở giữa.** Chỉ từ chốt mới to.
   - Với Việt: chỉ **Futura Regular** viết thường.
   - Màu nhấn: tối đa 1–2 màu (gradient chỉ ở từ khoá).
3. **Vật bàn giao.** Vật trước co vào đúng chỗ, đúng cỡ của vật sau (021, 092). Chuyển cảnh bằng **vật phình kín khung**: bong bóng (094), iris (021).
4. **Đảo sáng ↔ tối** ở vết cắt (021, 091, 044) để cắt có lực mà vẫn sạch.
5. **Glow chỉ ở chỗ phát sáng thật:** Face ID, vòng tiến độ, chấm định vị, từ khoá. Không glow cả màn.
6. **Bóng đổ mềm và dài** trên nền sáng (092). Thẻ kính trên nền tối có viền sáng 1 px (090, 094, 095).

## 3. Keyframe & easing — cách Apple / AE làm (để dùng `kf.ts` trong xưởng)
- **Mỗi thuộc tính một cặp keyframe ngắn, 4–10 frame.** Không kéo dài lê thê.
  - Vào: **ease-out mạnh** (`out` = bezier .16,1,.3,1).
  - Ra: **ease-in** (`in`).
  - Chuyển trạng thái tại chỗ: **easy ease** (`ease` = .33,0,.67,1).
- **Lệch thuộc tính 2–3 frame** cho cảm giác "lỏng" (093): width xong rồi chữ mới hiện, scale dẫn trước opacity.
- **Không tuyến tính.** Ngoại lệ: counter chạy số (tuyến tính, hãm 3–4 frame cuối) và vạch quét đều.
- **Vết cắt khớp vận tốc** (021): cảnh trước `in` dồn vào cắt, cảnh sau `out` hãm dần. Nhoè 2–3 frame quanh cắt.
- **Pound / nảy** chỉ cho từ khoá và cú chốt: 150% → 94% → 100% trong 8 frame (`pound()`).
  - Apple chính hãng gần như không nảy; dùng pound tiết chế, đúng phách nhạc.
- **Neo keyframe vào lời và beat:**
  - keyframe xuất hiện của từ = frame từ được nói;
  - cú lớn (đổi cảnh, vật phình, đảo nền) = phách mạnh của nhạc;
  - nảy camera nhỏ (`beatPunch`) ở từ khoá.

## 4. Gói nhanh trong Remotion (xưởng thử `xuong-thu\src\lab\p3mg`)
- `kf.ts`: `kf(f, [[frame, value, ease], …])`, `pound`, `poundBlur`, `fadeIn`, `beatPunch`.
- `kitXanh.tsx`:
  - `WLine` (mode `type` / `pound` / `hard`), `Chars` (diễn từng ký tự);
  - `XClip` (clip timeline khối màu), `GlassLime` (thẻ kính viền sáng), `Pill`;
  - `jumpK` (nhảy có lấy đà, co giãn khi đáp).
- `kitClean.tsx`: `Ruler` (thước vạch + ^), `Brackets`, `Dim`, `Reticle`, `FilmStrip` vector, `Glass`.

## 5. Gợi ý ứng dụng cho kênh "Việt mỏi lưng" / MagentX
- **Dạy edit:** thuật ngữ tự diễn nghĩa (088) + thanh timeline khối màu (088) + vết cắt khớp vận tốc (021).
- **Hook:** câu ngắn giữa khung, đảo nền, icon chen giữa từ (091).
- **CTA "comment để nhận file":** iMessage → widget (094).
- **Giới thiệu khoá học / công cụ AI:** chuỗi biến hình 1 vật (092) hoặc chú thích kỹ thuật (097).
