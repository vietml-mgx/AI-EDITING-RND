# hybrid tutorial-copy — phân tích (snapshot `snapshots\20261109_hybrid tutorial-copy`, 2026-11-09, chỉ đọc)
Dump: `work\hybrid\MAIN.txt`, `DUNGFULL.txt`, `GOC.txt` (tools\extract.js).

## Cấu trúc project
| timeline | dài | vai trò |
|---|---|---|
| CLIP GỐC | 1158 s | clip thô VID_20261029_181343_030 (Việt nói, 1 máy) + auto caption |
| MAINTIMELINE | 53.2 s | **bản hoàn chỉnh**: nền = `RAW VIDEO.mp4` (bản cắt thô đã xuất, `MagentX\viet\2`) + framing + overlay + chữ (text thường) + 4 track SFX + nhạc |
| DỰNG FULL | 56.7 s | bản dựng lại trên clip gốc (beauty retouch + Noise + Adjust), chữ vàng bằng compound **RANDOM POUND UP** ×1.7 + chữ trắng; KHÔNG nhạc/SFX |

## Nhịp & framing (MAINTIMELINE: 16 nhát / 53 s, TB 3.3 s — mỗi nhát một bố cục khác)
| kiểu | thông số | ví dụ |
|---|---|---|
| full, tĩnh | sc 1 | 0–6.3, 10.2, 13.9 |
| zoom tĩnh | sc 1.05 / 1.1 | 15.8 |
| push-in chậm | KF scale 1 → 1.1 suốt nhát (~4 s) / 1 → 1.15 (5.6 s) | 6.3, 42.6 |
| pan ngang | sc 1.1, X −0.099 → +0.099 suốt nhát | 11.8 |
| snap zoom-out ở đầu nhát | scale 1.2 → 1 trong 1 s (đi với chuyển cảnh Heat Swipe / nhịp mạnh) | 33.3, 50.0 |
| đẩy người xuống, ảnh trượt vào nửa trên | KF Y 0 → −0.313 trong 1 s; ảnh hf_ (mask Split feather 0.24) trượt Y 0.313 → 0; vignette ảnh đen xoay 90° mask Split chạy vào | 18.7 |
| split trên/dưới (compound) | người Y −0.309 (nửa dưới) + ảnh AI nửa trên (Split) + vignette + video Player 3 + mask Brush tách người | 42.6 |
| **hybrid / screen-rec** | nền "My presets2" (ảnh nhiễu Noise 2) + screen record OBS crop 59 %, sc 1.184, Player 3 · người thu vào **bong bóng tròn góc dưới-phải** (sc 0.479, pos 0.396, −0.438, mask Circle) | 23.5–33.3 |
| B-roll full | BROLL.mp4 sc 1.15, KF 1 → 1.15, Lens Blur vào | 35.2 |
| xoay + scale settle | compound sc 1.21 → 1, rot 3° → 0 trong 1 s | 48.2 |
| hook PiP | người thu nhỏ (sc 0.566, mask Circle, Player 3) góc trên-trái + video SHOW.mp4 khung bo góc (round 0.43) phía trên | 0–5 |
Chuyển cảnh: Lens Blur 600 ms (chính), Lens Blur 1200, Heat Swipe 933. Không có jump-cut trơ: nhát nào cũng có chuyển động / bố cục mới.

## Overlay / element
- Ảnh/video minh hoạ: **Player 3** (chromatic, luminance 0–0.4) + mask Rectangle bo góc 0.2–0.43, trôi KF X −0.27 → 0.27 + alpha 0 → 1 trong 0.33 s.
- Logo app nhỏ (GPT Image) + chữ tên app, quét sáng bằng mask Filmstrip chạy chéo + Glow 2 (1.3 s).
- Ảnh meme/phản ứng xoay 26°, bay vào (KF X/Y), chữ "đăng kí học chưa?" xoay 10.6° anim Tremble.
- Kết: `Typo decor 2.png` (Player 3) → `Logo-56.png` (Player 3 + Glow 2, KF scale 0.35 → 0.95 → 0.8 → 0.832 nảy).
- Chữ "mình là / Việt" Flicker trong compound + Glow 2 (ký tên cuối).

## Chữ (MAINTIMELINE) — NHỎ, sát nhịp nói, đặt cạnh người
- **Chữ dẫn trắng:** SFU Futura Regular, KHÔNG bold, size 15, sc **0.87–1.28** (≈ cỡ phụ đề lớn), Fade In 400 / Out 300 (hoặc Blur Fade-In 500), hiện **0.4–2.3 s** đúng lúc nói.
- **Từ khoá vàng** (#F4C70F): font CapCut `font.ttf` (effect 7481499457847102775) bold, sc **1.4–2.0** thường, **2.5–3.4** cho từ đinh (thật, tips:, input, mastery, tiết kiệm), 4.7 cho "set up"; anim Fade In 400 / Flicker 600 / Blur Fade-In / Bounce Left.
- Vị trí: **cạnh đầu/vai** — x ±0.15–0.47, y −0.23…−0.53 (nửa dưới, dưới cằm lệch trái/phải) hoặc y +0.12…+0.33 (trên) khi người bị đẩy xuống; đổi bên theo nhát cắt. Trắng ở trên, vàng to ngay dưới (khối so le, lệch 1 bên).
- Nhấn chữ IN HOA bên trong câu trắng ("rất dễ bị SLOP", "giữ lại được CỬ CHỈ").
- Chữ từng từ nhanh (bật / mí / cho bạn — 0.2 s mỗi từ, sc 1.86 bold).
- Danh sách "———" xếp dọc 13 dòng (tượng trưng 14 tầng prompt) — DỰNG FULL.
- **Không** dùng luật 1.9 s: chữ dẫn theo đúng câu nói (0.4–2 s).

## Âm thanh
- Nhạc: "Rồi Một Ngày – Dewie" (YTDown, `MagentX\viet\2`), vol 0.56, fade in 1.5 s, cắt cuối bằng compound.
- 4 track SFX dày (~25 cái / 53 s), CapCut library (cache) + `MagentX\sfx`: click/enter khi chữ/ảnh hiện, screen pop-up khi ảnh bật ra, shutter, woosh / woosh echo khi chuyển, riser 7.9 s trước kết, coin khi "tiết kiệm", "Sound of building up" ở hook, Sonar Glow, digital zoom, glitch, jingle logo cuối (fade 4.6/1.9 s).
- Giọng: denoise, vol 1.

## Pattern nổi bật
1. Mỗi nhát cắt = 1 bố cục mới (full / zoom / push / pan / split / PiP / hybrid screen-rec / B-roll).
2. Chữ nhỏ, đặt cạnh người, đổi bên; vàng chỉ cho từ khoá; theo sát lời.
3. Element minh hoạ thật (screen record, ảnh AI, logo app) bật ra với Player 3 + bo góc + SFX pop.
4. SFX dày cho mọi sự kiện hình.

## Đối chiếu MP4 demo (`MagentX\viet\2\exp demo\hybrid tutorial_demo1.mp4`, 1440×2560, frame 2/s → `work\hybrid\demo`)
- RAW VIDEO đã là bản multicam (rộng thấy laptop / cận / cận nghiêng) → mỗi nhát đổi góc + đổi bố cục.
- Nền "My presets2" = nền tối hoạ tiết chữ X MagentX mờ → dùng cho hook, ảnh/screen-rec, đoạn CTA.
- Hook: nền MagentX, thẻ video bo góc phía trên, người (tách nền) nhỏ góc dưới-trái, chữ cạnh đầu.
- Chữ: khối nhỏ chiếm ~35–50 % bề ngang, đặt quanh ngực/vai (y ≈ 0.6–0.72) hoặc giữa thẻ ảnh và người; chữ trắng rất nhỏ
  (~3 % chiều cao), chữ vàng **serif nghiêng** (font.ttf) ~5–8 %, từ đinh tới ~12 %; dòng trắng phụ thứ 3 nhỏ dưới chữ vàng.
- Đoạn rộng + thẻ ảnh trên: câu trắng 1 dòng giữa thẻ và đầu người, nhấn TỪ IN HOA vàng trong câu (SLOP, QUÁ MỨC, KHÔNG ỔN).
- Screen-rec: UI giữa khung, người trong vòng tròn dưới-phải, chữ dưới-trái (trắng nhỏ + vàng).
- Meme phản ứng góc trên-trái + câu hỏi nhỏ; mèo meme + đồng xu cho "tiết kiệm"; ký tên "mình là Việt / MagentX" + logo.

## Việt trả lời (2026-11-09)
- Bám **MAINTIMELINE**; MP4 hoàn chỉnh: `MagentX\viet\2\exp demo\hybrid tutorial_demo1.mp4`.
- Minh hoạ: tự lấy trong MagentX → clip `MEDIA\330642ab…mp4` (explainer hoạt hình đúng kịch bản Trâm) làm thẻ.
- Timing chữ: **giống hệt mẫu** (không ép 1.9 s). Nhạc: bài free trong kho nhạc CapCut. Hook: bong bóng tròn (Việt tự xoá nền sau).
- **1 timeline, 5 phase trên chính timeline đó**, Việt duyệt giữa mỗi phase: FRAMING → CHỮ → ELEMENT → ÂM THANH → FINISH.

## Tiến độ 1108 (1) → timeline "HYBRID - TRÂM"
- Phase 1 FRAMING (2026-11-09): `work\tram_hybrid\build_p1.js`, 16 nhát (hook PiP, zoom-out ×2, split ×4, hybrid ×4, punch, pan,
  static, xoay-settle, push), chuyển cảnh Lens Blur ×3 + Heat Swipe ×1; backup `backups\20261109_163513_639_1108 (1)_A85317FE`;
  nền MagentX đã đăng ký vào Import.
- Việt chê v1: "b roll và half broll vẫn giật cục và chưa đúng nội dung, đừng quá phụ thuộc footage sẵn trong máy" →
  Phase 1 v2 (`build_p1b.js` + `write_over.ps1`, ghi đè cùng timeline, backup `backups\20261109_165942_1108 (1)_HYBRID_-_TRÂM_overwrite`):
  B-roll full (Mixkit clapperboard / đốt tiền, lớp MagentX, anh Hiếu = VID_20261031_101059 người áo đen kính), half B-roll thẻ
  (Mixkit ERROR / ví rỗng / gõ laptop / xu vàng, trang Higgsfield "Seedance 2.5 pricing"), thẻ AI của Trâm tự nấu (pixel / nháp 480p /
  full HD / quét nháp→nét), thẻ giá 480p 24 credits vs 1080p 128 credits ≈ 1/5 (nguồn: higgsfield.ai/blog/seedance-2-5-pricing-2026).
  Mọi thẻ tốc độ gốc (hết slow-mo gây giật), fade-in 0.33 s + trôi nhẹ. Element ở `MagentX\ELEMENTS\1108 (1)`, đã đăng ký Import.
