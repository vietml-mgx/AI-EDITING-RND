# 06 — Text Animation Library

Mỗi kỹ thuật có 2 phần tách bạch:
- **Quan sát (OBSERVED/VERIFIED):** cái thực sự thấy trong video, có timestamp.
- **Tái tạo trong AE (INFERRED):** phương pháp đề xuất — chưa TESTED trừ khi ghi rõ.

Độ khó: ★ dễ · ★★ trung bình · ★★★ khó. Timing tính ở 30 fps (1 frame ≈ 0.033s).

---

## 1. Position animation (slide)
- **Quan sát:** R10 "gradient / slide up / animation" — từng dòng trượt lên ~0.13s stagger, tổng ~0.4s (@1.20–1.60s). R01 mục list 1 dịch lên khi mục 2 xuất hiện (@34.6–35.3s, ease-out).
- **Nguyên lý:** dịch chuyển ngắn (20–80 px) + blur chuyển động; chữ "rơi vào chỗ" chứ không bay xa.
- **AE:** Text › Animate › Position (0, +60) + Opacity 0% · Range Selector Based On *Lines* hoặc *Words* · keyframe Offset -100% → 0% (hoặc Start) · Advanced › Shape *Ramp Up*, Ease Low 0 / Ease High 100. Bật Motion Blur (shutter 180–360°).
- **Easing:** Easy Ease Out mạnh (influence 80–90% ở keyframe cuối) — "expo out".
- **Timing:** 8–14 frame mỗi dòng, stagger 3–5 frame.
- **Độ khó:** ★

## 2. Scale animation
- **Quan sát:** R04 "TOP 5" push chậm liên tục (@1–3s); R01 list mục cũ thu nhỏ khi bị đẩy lên.
- **AE:** Transform Scale 100 → 104% tuyến tính suốt thời gian hiển thị (cảm giác "thở"); hoặc animator Scale per-character 120%→100% cho pop.
- **Expression slow push:** `s = 100 + (time - inPoint) * 2; [s, s]`
- **Độ khó:** ★

## 3. Rotation animation
- **Quan sát:** R10 "Here's" nghiêng ~10° rồi về 0° cùng wipe thanh trắng (@0.00–0.27s).
- **AE:** Rotation keyframe -10° → 0° trong 6–8 frame, ease out; kết hợp shape layer thanh trắng xoay cùng góc làm wipe.
- **Độ khó:** ★★ (khớp với wipe)

## 4. Opacity / blur reveal
- **Quan sát:** R01 "$50/h" → "$100/video" blur dissolve ~0.2s (@10.8–11.2); R10 "PRESET" xám mờ → trắng ~0.3s; @snipzy.ae "Shop Smarter" blur-to-sharp.
- **AE:** Animator: Opacity 0% + Blur 20 (per-character blur) · Range Selector Start 0→100% (Randomize off), hoặc trên cả layer: Gaussian Blur 30→0 + Opacity 0→100 trong 6–10 frame.
- **Easing:** ease-out; blur giảm nhanh hơn opacity tăng (blur tới 0 sớm 2 frame).
- **Độ khó:** ★

## 5. Tracking animation
- **Quan sát:** không thấy ở @ant.lon (12 mẫu). 
- **AE:** Animator Tracking Amount -20 → 0 + Opacity; Tracking Type *Before & After*.
- **Độ khó:** ★

## 6. Character-by-character (gồm Random Flicker)
- **Quan sát — VERIFIED quy trình từ tutorial của creator (R09 @4–23s):** Animate › Opacity → Opacity 0% → keyframe Range Selector **Start 0%→100%** → Advanced › **Randomize Order On** → keyframe **Random Seed 0→15**. Kết quả: "randomize" xuất hiện ký tự ngẫu nhiên ~0.45s, "text flicker" ~0.8s, kèm glow.
- **Nguyên lý:** Random Seed thay đổi theo thời gian làm thứ tự ký tự bị xáo liên tục → ký tự bật/tắt (flicker) thay vì chỉ hiện dần.
- **Biến thể expression (INFERRED):** Random Seed = `Math.floor(time*24)` thay cho keyframe để flicker liên tục đến khi Start chạm 100%.
- **Timing:** 12–24 frame cho 1 từ 8–10 ký tự.
- **Độ khó:** ★ (đã có công thức gốc)

## 7. Word-by-word
- **Quan sát:** R01, R02, R09, R10… caption **1 từ thay 1 từ** bằng hard cut theo âm tiết (0.1–0.3s/từ); R01 "best" → "paid" **cộng dồn** trên cùng dòng (@1.20–1.47).
- **Cách làm của creator (OBSERVED R03, R12):** caption dựng trong Premiere, nhiều clip graphic trên nhiều track (timeline tím dày đặc). Không thấy dấu hiệu dùng plugin caption (UNVERIFIED).
- **AE (INFERRED):** (a) một text layer/từ, cắt theo marker từ transcript; (b) Source Text expression đọc marker comment: 
  `m = thisComp.marker; n = m.numKeys ? m.nearestKey(time).index : 0; if (n && m.key(n).time > time) n--; n ? m.key(n).comment : ""`
  (c) Range Selector Based On *Words*, Shape Square, Start keyframe theo từng từ.
- **Độ khó:** ★ (thủ công) / ★★ (expression + marker)

## 8. Color-pop on entry (chữ ký @ant.lon)
- **Quan sát:** R09 "Here's" xanh đậm → xanh sáng → trắng trong 3 frame (@0.00–0.13s); "an/easy/way/create" flash cyan 1–2 frame; R01 "editors" xanh nhạt → tối → xanh lá (@1.80–2.00).
- **AE (INFERRED):** Animator Fill Color (RGB) = xanh, Range Selector 100% → 0% trong 2–3 frame (Hold/linear); hoặc Fill effect keyframe 3 màu ở 3 frame liên tiếp với Toggle Hold Keyframe. Có thể kèm Glow 1 frame.
- **Độ khó:** ★

## 9. Mask reveal / Text wipe
- **Quan sát:** R10 wipe bằng thanh trắng nghiêng; R01 list "2. Premium perception" tô màu **trắng→đỏ quét trái→phải** (@36.06–36.99) — wipe màu thay vì wipe hiển thị.
- **AE:** (a) Shape rectangle làm Alpha Matte, Position keyframe qua chữ; (b) Color wipe: animator Fill Color đỏ, Range Selector Start 0→100% *Based On Characters*, Advanced Shape Ramp Up, Ease High 50 để mép mềm.
- **Độ khó:** ★–★★

## 10. Text morph / swap
- **Quan sát:** R01 "$50/h" → "$100/video" (blur dissolve); R04 count-up "$49 145 → $76 923" ~0.5s.
- **AE:** swap = 2 layer cross-fade + blur. Count-up = Slider Control + Source Text: 
  `v = Math.round(effect("Slider Control")("Slider")); "$" + v.toLocaleString("en-US").replace(/,/g, " ")` (dùng engine JavaScript).
- **Độ khó:** ★★

## 11. 3D text
- **Quan sát:** không có 3D thực ở @ant.lon (chỉ mockup nghiêng R08). @mr.k.videography dùng chữ quấn 3D quanh người.
- **AE:** Per-character 3D, Animator Rotation Y + Position Z, Camera; hoặc text on path cong + 3D layer.
- **Độ khó:** ★★★

## 12. Text tracking theo camera
- **Quan sát:** R02 chữ trên macro mắt/timeline có vẻ cố định với khung (không track) — UNVERIFIED tracking.
- **AE:** 3D Camera Tracker → Create Text and Camera; hoặc Track Motion → Null → parent text; planar: Mocha AE → Corner Pin.
- **Độ khó:** ★★

## 13. Text interaction với footage (behind subject, glow, defocus)
- **Quan sát:** R04/R10/R11 headline sau đầu; R07 workflow Object Mask + stroke inner (Premiere); R10 defocus nền khi title vào.
- **AE (INFERRED):** footage (dưới) → text (giữa) → footage duplicate + Roto Brush 3 (trên). Bloom: duplicate text, Gaussian Blur 80–150, mode Add, opacity 60%. Defocus: Camera Lens Blur trên footage dưới, keyframe radius 0→15 cùng lúc title vào (8–10 frame).
- **Độ khó:** ★★ (roto chất lượng là phần khó nhất)

## 14. Focus hierarchy cho list
- **Quan sát:** R01 mục active đỏ nét, mục cũ xám + blur, toàn khối dịch lên.
- **AE:** mỗi mục 1 layer; khi mục mới vào: mục cũ Fill → xám 50%, Gaussian Blur 0→6, Opacity 100→60 trong 4–6 frame; Null cha điều khiển Position Y của cả list.
- **Độ khó:** ★★

## 15. Logo light sweep
- **Quan sát:** R05 "Fine Cut" vệt sáng xanh quét qua ~0.6s (@50.1–50.7).
- **AE:** CC Light Sweep (Center keyframe trái→phải, Sweep Intensity 60–100, màu xanh) + Glow; hoặc layer Glow xanh với Track Matte là gradient di chuyển.
- **Độ khó:** ★

---

### Bảng easing tham chiếu (INFERRED — chuẩn ngành, chưa TESTED trên project của creator)
| Tên | AE Graph Editor | Dùng cho |
|---|---|---|
| Expo out | KF1 out influence 0–33%, KF2 in influence 85–95% | slide/scale vào |
| Snappy in-out | 70% / 70% | chuyển vị trí list |
| Hold | Toggle Hold Keyframe | color pop, caption cut |
| Overshoot | expression inertia bounce (amp 0.05, freq 2.5, decay 6) | pop chữ vui; **không thấy ở @ant.lon** |
