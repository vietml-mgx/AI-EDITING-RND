# D — Transition & visual effect bằng After Effects (học YouTube, 15/11/2026)

Mục tiêu: sửa đúng chỗ Việt chê "transition chưa mượt" → easing đúng + **pound** (cú đập phóng nhẹ) / **shake** có decay, match cut, mask/matte transition, pixel/glitch. Học 11 video chính + 2 video phụ (Jake In Motion "Effects of AE").

- **Đọc transcript + đã xem hình (tờ khung dày 1/10–1/24 s):** V1–V11 (tờ khung trong `D_transition\`).
- **Chỉ đọc transcript, không xem hình:** P1, P2 (video ngắn giải thích thông số effect).
- Số liệu trong thẻ là số **nói/hiện trong video** (ghi nguồn Vx + mốc). Chỗ nào là khuyến nghị của mình thì ghi *(khuyến nghị)*. Số đo từ tờ khung ghi *(đo tờ khung)*.

## 1. Bảng nguồn

| # | Tiêu đề | Kênh | Link | Lượt xem | Dài | Tờ khung |
|---|---|---|---|---|---|---|
| V1 | After Effects Smooth Transitions - Animation Tutorial pt. 1 | Ben Marriott | https://www.youtube.com/watch?v=UVDpgP7sRbw | 792.092 | 11:09 | `01_ben-marriott-cup-morph.jpg` |
| V2 | 10 Easy After Effects Transitions | Olufemii | https://www.youtube.com/watch?v=Fj7woohZ0is | 1.280.591 | 12:17 | `02_olufemii-punch-zoom.jpg`, `02b_olufemii-whip-pan-motion-tile.jpg` |
| V3 | After Effects morph transition...with match cuts | MotionXP | https://www.youtube.com/watch?v=zikOzJUtWr4 | 465.831 | 12:10 | `03_motionxp-match-cut-sword.jpg` (cắt từ viewer AE) |
| V4 | BEST seamless transition rig in After Effects (Free Preset) | Jake In Motion | https://www.youtube.com/watch?v=HGXP8JHWaSU | 47.458 | 30:03 | `04_jake-seamless-matte-rig.jpg` |
| V5 | Displacement Map & Glitch Transition \| Effects of After Effects | Jake In Motion | https://www.youtube.com/watch?v=4N2xvjYoLTM | 152.970 | 19:20 | `05_jake-displacement-glitch-in.jpg` (cắt từ viewer AE) |
| V6 | Cyberpunk Glitch Transitions in After Effects | Ben Marriott | https://www.youtube.com/watch?v=YjgfuUxfgqU | 541.645 | 13:06 | `06_ben-marriott-cyberpunk-glitch.jpg` |
| V7 | 3 Viral Shake Effects I After Effects Tutorial | rdylt09 | https://www.youtube.com/watch?v=5U5_M2MBLgc | 360.992 | 11:34 | `07_rdylt09-x-shake.jpg` (cắt từ viewer AE) |
| V8 | Tutorial: Creating Realistic Camera Shake in Adobe After Effects | ActionVFX | https://www.youtube.com/watch?v=jgw-aIsWT5Y | 144.930 | 10:49 | `08_actionvfx-impact-shake.jpg` |
| V9 | The LAST graph editor tutorial you'll ever need | Jake In Motion | https://www.youtube.com/watch?v=7pOCtlrrE3Y | 325.919 | 25:10 | `09_jake-graph-editor-onion-skin.jpg` |
| V10 | Create the Best Cinematic Transitions in After Effects | SonduckFilm | https://www.youtube.com/watch?v=70ytId1cuQ4 | 196.694 | 5:57 | `10_sonduck-spin-transition.jpg` (từng frame 1/24 s) |
| V11 | Top 3 Most Used SaaS Video Transitions | MahdiEdits | https://www.youtube.com/watch?v=VAk5lMgzdl0 | 81.245 | 4:18 | `11_mahdi-saas-matchcut-speedgraph.jpg` |
| P1 | CC Force Motion Blur \| Effects of After Effects | Jake In Motion | https://www.youtube.com/watch?v=ANG3iMQVHVo | 57.850 | 5:55 | — (chỉ transcript) |
| P2 | Transform \| Effects of After Effects | Jake In Motion | https://www.youtube.com/watch?v=JChsjyYSA2A | 72.830 | 6:33 | — (chỉ transcript) |

Ghi chú nguồn: V7 dùng plugin bên thứ ba (Twitch, Sapphire S_Shake / S_BlurMoCurves, BCC Directional Blur) — mình giữ vì có **số keyframe cụ thể** cho shake và đã ghi bản thay thế bằng effect gốc AE. V7 là gu "viral edit", nặng tay — lấy cấu trúc, không lấy độ mạnh. Video Copilot/School of Motion không có bài transition ngắn đúng chủ đề trong kết quả tìm (Video Copilot chỉ có "Colorful Glitch FX" 35 phút) nên không chọn.

---

## 2. Thẻ kỹ thuật

### T1 · Speed graph "đỉnh tốc độ đúng frame cắt" — nền của mọi transition mượt
- **Trông như thế nào:** chậm → vụt cực nhanh **đúng frame cắt** → hãm lại. Mắt bị kéo theo chuyển động nhanh nhất nên không thấy cú cắt. Tờ `10_` (từng frame): 7 frame tăng tốc → frame cắt là frame nhoè nhất (8.69 s) → 4–5 frame hãm → yên ở 8.90 s *(đo tờ khung)*. Tờ `11_` ô 1→2: đường speed mặc định hình chuông → sau khi chỉnh thành "chữ U có gai nhọn" tại vạch cắt.
- **Cách A — 2 key (V11 1:00–1:40):** key 1 vài frame trước cắt, key 2 sau cắt → F9 → Graph Editor › **Speed Graph** → kéo influence **cả 2 key** ra xa (gần 100%) → đường speed phẳng thấp hai đầu, gai nhọn ở giữa; đặt điểm cắt đúng **đỉnh gai**. "The speed of the movement reaches its peak exactly at the transition point" (V11 1:22).
- **Cách B — 3 key (V10 0:55–2:35):** key A = **10 frame trước cắt**, key CUT, key B = **10 frame sau cắt**. F9 → speed graph: kéo tay cầm key A và key B "vào giữa hết cỡ" (influence tối đa → khởi động/dừng êm); key CUT: tay cầm thu ngắn để gai nhọn. **Lưu ý:** F9 đặt tốc độ key CUT = 0 → nếu để nguyên sẽ **khựng ngay chỗ cắt**. Trong speed graph phải kéo điểm key CUT **lên cao** (tốc độ ≠ 0). Kiểm: frame cắt phải là frame nhoè/dịch nhiều nhất.
- **V2 (6:33–6:48):** hai clip tách layer: clip 1 "kéo tay cầm trái ra, thu tay cầm phải" = ramp up vào cắt; clip 2 làm ngược lại = ramp down. Rồi bật motion blur.
- **Speed graph hay Value graph (V9):** Value graph với Position **chỉ sửa được khi Separate Dimensions** (V9 6:25). Speed graph dùng được cho mọi property + kết hợp motion path (pen tool kéo bezier trong comp). Overshoot/bounce/nảy → dùng **value graph** (V9 13:50, 21:50). Animation "xuất hiện": chọn hết key, kéo **tay cầm incoming** của key cuối ra xa sang trái → vào nhanh, ease rất mạnh vào điểm dừng (V9 19:40–20:40, tờ `09_` ô 8). Giữ **Shift** khi kéo để tay cầm nằm ngang; bật **snapping (nam châm)** để key dính đường 0 px/s (V9 11:40). **Rove Across Time** cho key giữa chỉ cần đi qua, không cần đúng frame (V9 15:30).
- **Số liệu:** 10 frame mỗi bên (V10). Influence: video không đọc số. *(khuyến nghị)* key ngoài 80–100 %, key CUT 5–20 % + tốc độ cao; video dọc premium rút còn 6–8 frame mỗi bên. Khớp luật gu keyframe của Việt (13/11): đỉnh tốc độ đúng frame cắt, không khung đứng chết.
- **Lỗi hay gặp:** để nguyên Easy Ease 33 % → trông "PowerPoint" (V2 1:45, 7:46); key CUT bị F9 về 0 → khựng; các property có timing khác nhau mà chỉnh cùng lúc → ease lệch nhau (V9 20:40), phải chỉnh nhóm cùng timing.
- **Nguồn:** V9, V10 1:55–2:35, V11 1:22 & 3:06, V2 6:33.

### T2 · Whip pan / slide liền mạch — Motion Tile + Directional Blur
- **Trông như thế nào:** khung "quất" ngang (hoặc dọc), cảnh A văng ra, cảnh B trượt vào, chỗ nối chìm trong nhoè. Tờ `02b_`: ~3 frame tăng tốc (thấy mép mirror ở 486.63 s), frame cắt nhoè nặng (486.72), 2–3 frame hãm → nét ở 486.88 *(đo tờ khung)*. Vùng nhoè chỉ ~4–5 frame.
- **Các bước (V10 0:30–2:35):** Adjustment layer trên 2 clip → **Motion Tile** + **Directional Blur**. Đầu (−10f): key **Tile Center** + **Blur Length** (0). Tại cắt: tăng **Tile Center X** đẩy cảnh sang phải, tick **Mirror Edges** (hết mép cứng), **Blur Length ≈ 100**, **Direction 90°** (= nhoè ngang, khớp hướng chạy). +10f: Tile Center X chạy tiếp tới khi khung khớp lại comp, Blur Length 0. F9 + speed graph như T1.
- **Biến thể V2 (7:04–8:05):** Motion Tile lên **từng clip** (Mirror Edges, tăng Output Width/Height), key **Position X** clip 1 dịch trái tới điểm cắt, clip 2 vào từ phải, ramp up/down trong graph, bật motion blur layer.
- **Khung dọc 9:16:** slide **dọc** (Tile Center Y, Direction 0°) giống vuốt feed *(khuyến nghị)*.
- **Mẹo:** Tile Center phải dừng đúng **bội số chiều rộng/chiều cao comp** (1080 hoặc 1920 px) thì khung khớp lại không lệch *(khuyến nghị)*. Mirror Edges cho đỡ mép nhưng vật thể góc cạnh sẽ lộ "gương" (V8 8:10) → giữ thời gian mirror ≤ 3 frame.
- **Nguồn:** V10 0:19–2:40, V2 7:01–8:07.

### T3 · Punch zoom / zoom-through (đi xuyên vào cảnh sau)
- **Trông như thế nào:** máy đẩy vào cảnh A, đúng 1 frame nhoè zoom, cảnh B hiện ra vẫn đang lao tới rồi dừng êm. Tờ `02_`: ~6 frame creep rất chậm, **1 frame** nhoè zoom cực mạnh (420.20 s), clip B vào với dư âm nhoè rồi settle ~3 frame *(đo tờ khung)*.
- **Cách V2 (5:57–7:00):** Clip 1 **Scale 100 → 150** tại cắt; clip 2 **≈80 → 100**; clip 2 có **Motion Tile + Mirror Edges + Output tăng** (vì <100 % lộ mép); F9; graph clip 1 ramp up, clip 2 ramp down; bật motion blur 2 layer.
- **Cách V10 (3:07–4:50) — sạch hơn:** 2 adjustment layer: lớp 1 kết thúc đúng cắt, lớp 2 bắt đầu đúng cắt. Lớp 1: **Transform + CC Radial Fast Blur**. −10f: Scale 100, Amount 0. Cắt: **Scale ≈ 200, Amount ≈ 100**. F9, kéo tay cầm hết sang phải (tốc độ max tại cắt). Copy effect sang lớp 2 tại cắt → chọn key › **Keyframe Assistant › Time-Reverse Keyframes** → zoom vào rồi ra. Muốn **zoom một chiều liên tục**: lớp 2 thêm **Motion Tile (Mirror, Output 200)** và đổi key đầu Scale lớp 2 từ 200 thành **50**.
- **Liên hệ "pound":** đây là pound bản lớn. Pound nhẹ = cùng cấu trúc nhưng 100→108–115 % và không cần blur — xem mục 3.
- **Nguồn:** V2 5:57–7:00, V10 3:07–4:50.

### T4 · Spin transition (xoay)
- **Các bước (V10 4:53–5:45):** Adjustment layer: **Motion Tile** (Mirror Edges, Output ≈200) → **Transform** → **Radial Blur** (kiểu Spin). −10f: key Rotation 0, Amount 0. Cắt: **Rotation 180°**, Amount tăng tới khi thấy "vòng tròn" rõ. +10f: **Rotation 360°**, Amount 0. F9, key giữa kéo nhọn như T1.
- **Tờ `10_`:** tăng tốc ~7 frame, cắt ở frame nhoè nhất, hãm ~4–5 frame — **không đối xứng**: vào dài hơn ra.
- **Video dọc premium:** dùng ít; xoay 90–180° tổng thay vì 360° *(khuyến nghị)*.
- **Nguồn:** V10 4:53.

### T5 · Match cut theo chuyển động (Việt thích)
- **Nguyên lý (V3 2:24–3:57):** không cần biến hình thật (tween vuông→tròn tốn công). Cho vật A chuyển động, **parent vật B vào A**, F9, mở graph tìm **điểm nhanh nhất** → trim A bằng **Alt+]**, trim B bằng **Alt+[** đúng frame đó. Mắt bị lừa hoàn toàn.
- **Bản chuẩn (V3 4:24–6:30):** tạo **Null "MASTER MATCH CUT NULL"** (màu xanh lá), giữ **Ctrl** kéo để snap vào anchor point vật A, parent vật A vào null; key Position 4s→5s, **Rotation 180°**; parent vật B vào cùng null; F9; cắt ở đỉnh graph. Tờ `03_`: que diêm quay tăng tốc 6 frame → frame cắt sang kiếm khi đang quay nhanh nhất (~30–40°/frame) → kiếm hãm 6 frame *(đo tờ khung)*.
- **Thêm lực (V3 8:21–9:55):** **anticipation**: kéo key thứ 2 lùi về phía ngược trước khi lao đi; Ctrl+Alt (convert vertex) uốn **motion path**; thêm chuyển động phụ bên trong vật (internal position) linear + ease mạnh khớp ease chính; cuối cùng đổi cả nền/lưới/trang trí ở cảnh 2 → "chuyển cả một cảnh".
- **Match cut SaaS (V11 0:00–1:47):** một vật giữ **nhất quán** (box, nút, card, icon) còn mọi thứ quanh đổi. Mẹo nâng cấp: **Null trên cùng, parent vật cố định vào null, key Scale null vài frame trước cắt → sau cắt 115 %** (zoom nhẹ vào, hoặc zoom ra), speed graph đỉnh đúng cắt. **Mockup transition (V11 3:28):** chuyển động UI tiếp tục y nguyên bên trong khung iPhone/MacBook — giữ tốc độ, hướng, timing.
- **Liên hệ xưởng:** cảnh `MatchCutTest` trong viet-motion đã có công cụ khớp tốc độ `dB = dA·M/N` — cùng nguyên lý.
- **Nguồn:** V3 1:00–10:30, V11 0:00–1:47 & 3:28.

### T6 · UI / shape morph "giả" (morph bằng cắt, không tween path)
- **V11 (1:48–3:20):** 2 shape layer cắt đúng điểm chuyển. Shape 1: Contents › Rectangle 1 › Rectangle Path 1 › key **Size**, bỏ Constrain Proportions; tại **frame cuối** của shape 1 tăng Size **10–20 %** theo chiều sẽ đổi. Shape 2: key **Scale** tại frame đầu **nhỏ hơn 10–20 %** cùng chiều → 100 % sau vài frame. Speed graph đỉnh tại cắt. Morph path trực tiếp "technically works" nhưng không mượt.
- **V1 (cốc cà phê → nhìn từ trên, 3:16–6:40):** animate **phần tử chủ đạo trước** (miệng cốc) để chốt nhịp, rồi copy ease sang phần khác (plugin miễn phí Ease Copy); dùng **Size** của ellipse thay Scale để **stroke không co**; path nhiều điểm thì thêm key phụ giữ bezier đúng đường; **xoá/giấu chi tiết (quai cốc) trong frame nhanh nhất** — "eye is directed to another area". Scale "creep up" rất chậm tới đỉnh rồi **tăng tốc co lại cực nhanh** để lộ lớp dưới. Tờ `01_`: đổi góc nhìn chỉ ~4 frame (4.13→4.33 s), sau đó trôi chậm ~6 frame, vòng ring bật trong 1 frame (4.73) *(đo tờ khung)*.
- **Nguồn:** V11 1:48–3:20, V1 2:52–6:45.

### T7 · Matte card transition: full khung ↔ thẻ bo góc (rất hợp talking-head 9:16)
- **Trông như thế nào:** người nói full khung co lại thành thẻ bo góc có viền gradient, dạt sang bên cho UI/B-roll, rồi bung lại full. Tờ `04_`: 3.8→4.4 s ≈ 0.6 s; phần lớn thay đổi trong 2–3 frame đầu (ease-out mạnh), settle dài *(đo tờ khung)*.
- **Dựng rig (V4 0:40–23:50):** double-click Rectangle tool (không chọn layer) → shape full comp tên **Matte**, parent vào video, video **Track Matte = Alpha** (Matte). Trên video thêm **Slider "Transition"** (0 = full, 100 = thẻ), **Slider Width / Height / Roundness**, **Point Control "Position"**. Key Transition **0 → 100 trong 30 frame**, F9 rồi kéo thêm ease-out. Right-click slider › Edit Value để nâng max Width 4000, Height 2000.
- **Expression (dựng lại sát lời V4, tên effect theo video):**
  ```js
  // Rectangle Path › Size  (layer Matte, parent = video)
  const transition = thisLayer.parent.effect("Transition")("Slider");
  const matteW = thisLayer.parent.effect("Width")("Slider");
  const matteH = thisLayer.parent.effect("Height")("Slider");
  const parentSize = [thisLayer.parent.width, thisLayer.parent.height];
  const rectSize = [matteW, matteH];
  linear(transition, 0, 100, parentSize, rectSize);

  // Rectangle Path › Roundness  (0–100 % = tới nửa cạnh ngắn → tròn tuyệt đối)
  const matteR = thisLayer.parent.effect("Roundness")("Slider");
  const shortEdge = Math.min(matteW, matteH);
  const maxRoundness = linear(matteR, 0, 100, 0, shortEdge * 0.5);
  linear(transition, 0, 100, 0, maxRoundness);

  // Rectangle Path › Position
  const matteP = thisLayer.parent.effect("Position")("Point");
  linear(transition, 0, 100, [0, 0], matteP - parentSize * 0.5);

  // Video › Transform › Position
  const transition = effect("Transition")("Slider");
  linear(transition, 0, 100, [thisComp.width * .5, thisComp.height * .5], value);

  // Video › Transform › Scale
  linear(transition, 0, 100, [100, 100], value);

  // Viền (duplicate Matte → bỏ Fill, Gradient Stroke) › Stroke Width
  linear(transition, 0, 100, 0, value);
  // Colorama trên viền › Input Phase › Phase Shift
  time * 100
  ```
  (Mỗi expression khai báo lại các biến `const` nó dùng; ở đây gộp để gọn.)
- **Viền:** Colorama, Modify bỏ tick *Modify Alpha*, Output Cycle chỉ giữ magenta → vàng; Glow ×2 (tăng radius + intensity). V4 dán ngược key bằng "Ctrl+Shift+V" — AE gốc không có lệnh dán đảo (có thể là phím tắt script của Jake) → dùng Time-Reverse Keyframes *(chưa chắc)*. Lưu thành **After Effects Template (.aet)** vì preset không chứa nhiều layer; bản 1 layer: preset "Squircle Matte" dùng mask vẽ bằng expression (V4 28:17).
- **Nguồn:** V4 0:00–29:30.

### T8 · Glitch / pixel transition bằng Displacement Map (liquid → block)
- **Hiểu effect (V5 0:31–4:35):** Displacement Map đổi giá trị 0–255 của map thành **−1…+1 × Max Displacement**; xám 50 % (128) = đứng yên; trắng đẩy dương, đen đẩy âm. Kênh: gần như luôn **Luminance** (V5 2:20). Map là **solid riêng (ẩn)**, chọn nguồn **Effects & Masks**. Map nhỏ hơn layer → Stretch Map to Fit / Tile Map; *Wrap Pixels Around* để pixel quấn vòng.
- **Liquid:** map = Gradient Ramp radial hoặc Turbulent Noise mặc định, key Max Displacement cao → 0, F9 → chảy như chất lỏng (V5 12:10).
- **Block/pixel (V5 12:37–15:45):** Turbulent Noise **Noise Type: Block**, bỏ Uniform Scaling, **Scale Width rất lớn** (khối dẹt ngang), tăng Contrast, Overflow **Wrap Back** → thêm **Mosaic (Sharp Colors)** lên trên cho khối "giòn". Muốn pixel **chỉ dạt một phía**: **Tint › Map White To xám 50 %** (không còn giá trị dương) → hạ xuống **xám 30 %** để mọi pixel đi hết ra ngoài. Key **Max Horizontal Displacement** cao → 0 trong **12 frame (0.5 s @24)**, ease thêm trong graph, quá nhanh thì kéo 1 s; key **Evolution** cùng lúc. Nhân bản Turbulent Noise đặt dưới Mosaic, blend **Overlay** → thêm chi tiết. Tờ `05_`: khối kéo vào ~6 frame, viền lởm chởm còn ~3 frame *(đo tờ khung)*.
- **Nghiêng góc (V5 16:35–18:20):** Transform (Rotation 32°) → Displacement Map → Transform (−32°). Expression ở Rotation của Transform thứ 2:
  ```js
  -effect("Transform")("Rotation")
  ```
  Lộ mép map → Ctrl+Shift+Y nới solid map rộng hơn comp.
- **Pixelate kiểu Việt thích:** khối Mosaic trên map + Transform effect phóng nhẹ cùng lúc = "pixelate transform" *(khuyến nghị)*.
- **Nguồn:** V5.

### T9 · LED / cyberpunk glitch (giấu cú cắt trong 3 frame nhiễu)
- **Map (V6 0:31–1:54):** precomp solid **Fractal Noise**: Noise Type **Block**, **Contrast ≈ 400**, bỏ Uniform Scaling, **Scale Width 600, Scale Height ≈ 50**, Evolution:
  ```js
  time * 500
  ```
- **Glitch (V6 1:54–5:20):** Displacement Map trên comp chữ, nguồn = noise comp. Mở đầu: Max Horizontal **500 → 200 → … → 0** ở 1 s; Vertical **0 → 35 → 0** (nhỏ thôi, chỉ để "kick" vào vị trí). Tại mỗi điểm cắt (đánh marker bằng phím `*` numpad): vài frame trước 0 → **đúng cắt 150** (+ chút vertical) → sau 0. Có thể dùng giá trị âm để đẩy ngược.
- **Look LED (V6 5:20–10:40):** **CC Ball Action** (Ball Size ≈55, Grid Spacing 0 → điểm vuông LED) → **Posterize Time 12** → **Glow ×3–4**: (Threshold 20 %, Radius 3, Intensity 0.5), (Radius 12, Intensity 0.3), tiếp tục tăng radius giảm intensity. Copy noise comp vào trong comp chữ, **Preserve Underlying Transparency**, Opacity 50 % → chữ "sống" nhẹ khi đứng yên. **Simple Choker** key Choke Matte cao → 0 để chữ tụ lại từ hư không. **Colorama** đặt **đầu stack**, Input Phase › Add Phase lấy từ noise comp.
- **Biến thể:** Gaussian Blur 15 trên noise → glitch cong kiểu analog; Noise 10 % → glitch hạt; overlay VHS blend Screen.
- **Tờ `06_`:** cú cắt "Glitch"→"Effect" nằm trong 3 frame posterize (18.58–18.83 s ≈ 0.25 s) *(đo tờ khung)*.
- **Nguồn:** V6.

### T10 · RGB split, Echo, flicker, lens-blur, graphic flash, film burn (bộ "10 transition" V2)
- **RGB split (V2 2:14–4:00):** chọn 2 clip **precompose (Ctrl+Shift+C)**, Ctrl+D ra **3 bản**; mỗi bản **Shift Channels** chỉ giữ 1 kênh (R / G / B, kênh khác *Full Off*), blend **Screen**. Lên 1 bản: preset **Wiggle - position**, key **Wiggle Speed / Wiggle Amount 0 → (20, 50) tại cắt → 0**; copy Wiggle + Transform sang bản thứ 2. Lộ mép → **Motion Tile đặt đầu stack**, Mirror Edges, tăng Output.
- **Echo (V2 10:49–11:46):** precompose, Wiggle Position tăng dần rồi giảm (F9), Motion Tile đầu stack, **Echo: Number of Echoes ≈5**, Decay (thấp = mờ hơn), Operator Maximum/Minimum.
- **Intensity flicker (V2 0:19–1:05):** adjustment layer **Fast Box Blur**, key xen kẽ blur thấp/cao quanh cắt; Blur Dimensions ngang hoặc dọc. **Opacity flicker:** xen kẽ opacity cao/thấp giữa 2 clip (V2 4:51).
- **Camera Lens Blur (V2 5:14–5:52):** adjustment layer, Blur Radius **0 (vài frame trước) → cao (cắt) → 0** = "đánh rơi focus rồi bắt lại" — sạch, hợp premium.
- **Wipe (V2 1:05–2:10):** vẽ hình chữ nhật ngoài khung trên clip 2 = mask, key Mask Path vài frame, F9, speed graph hình "dốc trượt tuyết".
- **Graphic flash (V2 8:07–8:50):** graphic theo style video, dài **1–2 frame**, nhân bản lệch vài frame cho nhấp nháy; bản đầu to hơn + blur.
- **Film burn (V2 8:51–10:42):** adjustment layer, pen vẽ mask hình vệt cháy, **3 key path, mỗi frame một hình**; **Curves** kéo sáng; Mask Feather lớn; solid cam-đỏ dùng chung mask, blend **Screen**; nhân bản sang vàng; **Noise 15**, bỏ *Use Color Noise*.
- **Nguồn:** V2.

### T11 · Camera shake — impact có decay (chuẩn) và shake "viral" (V7)
- **Impact chuẩn (V8 1:34–9:13):** Adjustment layer "camera shake" → effect **Transform** → Alt-click Position:
  ```js
  wiggle(11, 50)
  ```
  11 = tần số (~11 lần/giây, "a good value for camera shake"), 50 = biên độ px. Thay biên độ bằng **Slider Control** (pick whip) để key được:
  ```js
  wiggle(11, effect("Slider Control")("Slider"))
  ```
  Key slider: **0 → 80 (đúng cú nổ) → 0**, trong graph chỉnh "cú sốc đầu rồi tắt nhanh, còn đuôi rung nhỏ" (V8 5:04–6:40). Giấu mép: **Motion Tile đặt TRƯỚC Transform**, Output **120 %**, **Mirror Edges** — hoặc scale footage lên (mất nét chút). Bật motion blur comp + adjustment layer. Lưu 3 effect thành preset "camera shake". Tờ `08_`: khung giật mạnh nhất 2 frame sau nổ (43.5–43.7 s), tắt dần ~8–9 frame *(đo tờ khung)*.
- **Viral shake V7 (plugin) → bản thay thế gốc AE:**
  - **Y-shake (V7 4:52–6:07):** Shift Y **−500 → +50 (5f) → −30 (5f) → 0 (10f)**, Wrap Y = Reflect, F9. → *gốc AE:* Transform Position Y hoặc Motion Tile Tile Center Y + Mirror Edges.
  - **X-shake (V7 8:41–10:10):** Shift X **500 → 180 (5f) → −50 (5f) → 0 (10f)**.
  - **Blur đi kèm:** Directional Blur **150 → 0**, graph "nhanh đầu" (kéo tay cầm trên xuống, có thể vượt đường) (V7 3:01–3:35). *Gốc AE:* Directional Blur ("ADBE Motion Blur"), Direction 90° = nhoè ngang.
  - **Shake-out ở cuối clip A ("bí mật mượt hơn 5 lần", V7 6:50–8:10):** vài frame trước cuối: Shift 0 → **−50 (5f)** → **100 (cuối clip)** + Directional Blur 0 → 100, graph **nhanh ở cuối** → clip A văng ra, clip B (đã có shake-in) đón → nối liền.
  - **Twitch (V7 0:30–2:30):** Amount 175 → 0 trong 1/3 clip, Speed 80, Slide 100, Twitches 0.5, Seed 350; S_Shake Amplitude 1 → 0, Frequency 5.
  - Tờ `07_`: X-shake viral ≈ 8 frame vệt nhoè dài — **quá nặng cho premium**, chỉ lấy cấu trúc *(đo tờ khung)*.
- **Luật rút ra:** shake luôn **in mạnh → tắt dần**, mỗi lần đổi chiều biên độ còn ~35–40 % (500→180, 180→−50) — đúng tinh thần "không như editor CapCut ngớ ngẩn" (V7 1:01).
- **Nguồn:** V8, V7.

### T12 · Motion blur cho transition (Transform shutter riêng, CC Force Motion Blur)
- **Native MB:** bật switch motion blur layer + nút comp. **Shutter Angle mặc định 180°** (Composition Settings › Advanced); 90° = nhoè một nửa, 45° = một phần tư (P1 3:48–4:54).
- **Transform effect (P2 2:44–4:49):** bỏ tick **Use Composition's Shutter Angle** → **Shutter Angle riêng** cho layer đó. Chỉ áp cho chuyển động **do chính effect Transform tạo ra**. Có thêm **Skew / Skew Axis**, **Sampling** Bilinear/Bicubic. Mẹo xoay quanh điểm bất kỳ: pick whip **Position → Anchor Point** của Transform effect:
  ```js
  effect("Transform")("Anchor Point")
  ```
- **CC Force Motion Blur (P1):** cho effect không hỗ trợ MB (vd CC Pixel Polly, Motion Tile, Displacement…) — đặt trên **adjustment layer** (hoặc precomp). **Motion Blur Samples 4–6 khi làm, 16–32 khi xuất**; *Override Shutter Angle* để chỉnh riêng, hoặc tắt nó + Native Motion Blur On để lấy shutter của comp.
- **Pixel Motion Blur:** không có trong video đã học → *(chưa kiểm)* dùng cho footage thật đã có chuyển động (optical flow).
- **Nguồn:** P1, P2, V8 9:13.

---

## 3. Công thức POUND + SHAKE ở điểm cắt (tổng hợp — dùng cho video dọc sạch/premium)

Nguồn cấu trúc: V10 (10f/cắt/10f, đỉnh tốc độ ở cắt), V11 (null 115 %), V2/V10 (zoom-through), V8 (wiggle 11 Hz, biên độ 0→80→0, Motion Tile 120 %), V7 (tỉ lệ decay ~0.36). **Con số cụ thể bên dưới là khuyến nghị của mình** từ các nguồn đó, quy về 1080×1920 @24 fps (@30 fps nhân 1.25 số frame).

**Setup:** 1 adjustment layer "PUNCH" (cắt −3f → +14f). Thứ tự effect: **Motion Tile** (Output 115–120 %, Mirror Edges) → **Transform** (Uniform Scale; bỏ *Use Composition's Shutter Angle*, Shutter Angle 180–270) → **Directional Blur** (tuỳ). Bật motion blur layer + comp.

| Pha | Frame (@24) | Scale (Transform) | Shake (Position) | Blur | Ease |
|---|---|---|---|---|---|
| Lấy đà (clip A) | −3 → 0 | 100 → 104–106 % | 0 | Directional/Radial 0 → 20–40 ở frame cuối A | ease-in, influence key đầu 70–90 %, tăng tốc vào cắt |
| **Đập (cắt)** | 0 | B bắt đầu **110–112 %** (tối đa 115 % như V11) | biên độ đỉnh **25–40 px** (2.5–4 % bề ngang) | **30–60** theo hướng shake | tốc độ max |
| Hãm | 0 → +6 | 112 → ~101 % | biên độ ×0.35–0.4 mỗi lần đổi chiều | về 0 ở +2…+3 | ease-out mạnh: key cuối incoming influence 85–100 % |
| Đuôi | +6 → +12 | 101 → 100 % | ≤3 px → 0 | 0 | — |

- **Shake bằng key (dễ đọc):** 36 px → −13 (+2f) → +5 (+4f) → −2 (+6f) → 0 (+9f). Trục chính theo hướng "lực" (đập xuống = Y), trục phụ ≤ 1/3. Xoay ±0.5–1° nếu muốn "nặng" hơn.
- **Shake bằng expression (khuyến nghị, không có trong video — kiểm trong AE trước khi dùng):** đặt marker trên adjustment layer đúng frame cắt; dán vào **Transform › Position**:
  ```js
  // SHAKE DECAY theo marker gần nhất phía trước
  var freq = 11;   // Hz (V8 dùng 11)
  var amp  = 35;   // px ngay cú đập
  var decay = 8;   // 1/giây — 8 ≈ còn ~10% sau 0.3 s
  var m = thisLayer.marker, n = 0;
  if (m.numKeys > 0) { n = m.nearestKey(time).index; if (m.key(n).time > time) n--; }
  if (n > 0) {
    var t = time - m.key(n).time;
    value + (wiggle(freq, amp) - value) * Math.exp(-decay * t);
  } else { value; }
  ```
  và vào **Transform › Scale** (1 chiều khi tick Uniform Scale):
  ```js
  // POUND theo marker: đập lên peak rồi về 100 bằng ease-out bậc 3
  var peak = 112, dur = 0.3;   // ~7 frame @24
  var m = thisLayer.marker, n = 0;
  if (m.numKeys > 0) { n = m.nearestKey(time).index; if (m.key(n).time > time) n--; }
  if (n > 0 && time - m.key(n).time < dur) {
    var p = (time - m.key(n).time) / dur;
    100 + (peak - 100) * Math.pow(1 - p, 3);
  } else { value; }
  ```
- **Quy tắc kèm:** pound + shake **chỉ ở cú cắt có nghĩa** (ý chốt, beat mạnh), không phải mọi cắt; ăn khớp SFX impact trầm (gu SFX Việt 13/11); shake nằm trên adjustment layer, **không lên layer chữ** (chữ đứng yên → mắt có điểm neo).

---

## 4. 6 transition đáng giá nhất cho video dọc 9:16 sạch / premium

1. **Match cut + null zoom 108–115 %** (T5, V11/V3): giữ 1 vật/khung, đổi mọi thứ quanh; cắt ở đỉnh tốc độ. Hợp nhất với UI/SaaS và talking-head ↔ B-roll có cùng hình khối.
2. **Matte card ↔ full khung** (T7, V4): người nói co thành thẻ bo góc khi UI/B-roll vào, bung lại khi về A-roll. 1 slider điều khiển hết → tái dùng mãi.
3. **Slide dọc liền mạch** (T2, V10): Motion Tile mirror + Directional Blur Direction 0°, 6–8 frame mỗi bên, nhoè ≤4 frame — cảm giác vuốt feed.
4. **Punch zoom-through + pound nhẹ** (T3 + mục 3): A đẩy vào 104–106 %, B đập 110–112 % rồi hãm, 1 frame Radial Fast Blur.
5. **UI / shape morph giả** (T6, V11): +10–20 % size frame cuối A, −10–20 % scale frame đầu B, đỉnh tốc độ tại cắt — mượt mà không cần tween path.
6. **Pixel / displacement 1 chiều ngắn** (T8, V5): map Block + Mosaic, Tint map white 30–50 %, 4–6 frame, kèm Transform phóng nhẹ — "pixelate transform" Việt thích, giữ ngắn để không rẻ. Dự phòng sạch nhất: **Camera Lens Blur 0→cao→0** (T10).

Dùng hạn chế (dễ rẻ): spin 360°, RGB split + wiggle mạnh, shake viral 150 px blur, film burn, graphic flash nhiều lần.

---

## 5. Tự động hoá được không (ExtendScript)

**Làm được bằng script (kit.jsx):**
- Tạo adjustment layer (`comp.layers.addSolid(...)` rồi `.adjustmentLayer = true`), null, precompose (`comp.layers.precompose(idx, name, true)`), trim tại frame cắt (`inPoint/outPoint`), parent (`layer.parent = null`).
- Thêm effect theo matchName (`layer.property("ADBE Effect Parade").addProperty(matchName)`), đặt giá trị, key (`setValueAtTime`), expression (`prop.expression = "..."`), marker (`layer.marker.setValueAtTime(t, new MarkerValue("CUT"))`).
- Ease: `prop.setInterpolationTypeAtKey(i, KeyframeInterpolationType.BEZIER)` + `prop.setTemporalEaseAtKey(i, [new KeyframeEase(speed, influence)], [...])` (influence 0.1–100; property nhiều chiều không-spatial như Scale layer cần mảng 3 phần tử; Position spatial cần 1). **Key CUT phải gán speed ≠ 0** — tính từ độ dời/thời gian.
- Time-reverse key: không có API trực tiếp → đọc key rồi ghi đảo *(tự viết)*. Track matte: `layer.setTrackMatte(matteLayer, TrackMatteType.ALPHA)` (AE 2023+). Motion blur: `layer.motionBlur = true; comp.motionBlur = true; comp.shutterAngle = 180`.
- Preset "Wiggle - position" là **animation preset (.ffx)**, không phải effect → `layer.applyPreset(File)`.
- Soát: render frame bằng `saveFrameToPng` quanh cắt (−3…+8f) → ghép tờ khung → đo frame nhoè nhất có trùng frame cắt không.

**matchName:**

| Effect | matchName | Độ chắc |
|---|---|---|
| Motion Tile | `ADBE Tile` | chắc |
| Transform (effect) | `ADBE Geometry2` | chắc |
| Directional Blur | `ADBE Motion Blur` | chắc |
| Radial Blur | `ADBE Radial Blur` | chắc |
| CC Radial Fast Blur | `CC Radial Fast Blur` | chắc |
| CC Force Motion Blur | `CC Force Motion Blur` | chắc |
| Pixel Motion Blur | `ADBE Pixel Motion Blur` | chưa chắc |
| Fast Box Blur | `ADBE Box Blur2` | khá chắc |
| Gaussian Blur | `ADBE Gaussian Blur 2` | chắc |
| Camera Lens Blur | `ADBE Camera Lens Blur` | khá chắc |
| Displacement Map | `ADBE Displacement Map` | chắc |
| Fractal Noise | `ADBE Fractal Noise` | chắc |
| Turbulent Noise | `ADBE AIF Perlin Noise 3D` | khá chắc |
| Mosaic | `ADBE Mosaic` | chắc |
| Tint | `ADBE Tint` | chắc |
| Shift Channels | `ADBE Shift Channels` | chắc |
| Echo | `ADBE Echo` | chắc |
| Posterize Time | `ADBE Posterize Time` | chắc |
| CC Ball Action | `CC Ball Action` | chắc |
| Colorama | `APC Colorama` | chắc |
| Glow | `ADBE Glo2` | chắc |
| Simple Choker | `ADBE Simple Choker` | chắc |
| Slider / Point Control | `ADBE Slider Control` / `ADBE Point Control` | chắc |
| Curves | `ADBE CurvesCustom` | chắc |
| Noise | `ADBE Noise` | chắc |
| Gradient Ramp | `ADBE Ramp` | chắc |
| Linear Wipe / Gradient Wipe / Block Dissolve | `ADBE Linear Wipe` / `ADBE Gradient Wipe` / `ADBE Block Dissolve` | khá chắc |
| Twitch, S_Shake, S_BlurMoCurves, BCC Directional Blur | plugin — **không có**, thay bằng effect gốc ở T11 | — |

**Phải làm tay / Việt quyết bằng mắt:** chọn khoảnh khắc và cặp vật để match cut; roto người (match cut theo dáng người); vẽ mask film burn (có thể thay bằng noise procedural); path morph kiểu Ben (sửa bezier từng frame); tinh chỉnh cuối độ "đã" của pound/shake theo beat và SFX.

---

## 6. 10 luật vàng D1–D10 (transition mượt, cuốn, có lực mà không rẻ)

- **D1 — Đỉnh tốc độ đúng frame cắt.** Speed graph phải là gai nhọn chạm vạch cắt; frame cắt là frame nhoè/dịch nhiều nhất (V9, V10, V11, tờ `10_`).
- **D2 — Khung 3 nhịp: chậm → vụt → chậm.** Mặc định 10f / cắt / 10f (V10); video dọc premium 6–8f mỗi bên. Vào có thể dài hơn ra (tờ `10_`: 7f vào, 4–5f ra).
- **D3 — Không bao giờ để key cắt = 0 tốc độ.** F9 xong phải kéo key giữa lên; nếu không sẽ khựng đúng chỗ cần mượt nhất.
- **D4 — Blur chỉ sống 2–4 frame quanh cắt, cùng hướng chuyển động.** Directional Blur Direction 90° cho ngang, 0° cho dọc; không blur cả đoạn (tờ `02_`: đúng 1 frame nhoè mạnh).
- **D5 — Không lộ mép.** Motion Tile + Mirror Edges (Output 120–200 %) đặt **trước** Transform, hoặc scale 105–110 %; mirror chỉ được thấy ≤3 frame (V2, V8, V10).
- **D6 — Chuyển động trên adjustment layer / null, không trên footage.** Copy-paste, Time-Reverse, bật tắt, preset hoá dễ (V8, V10, V3 master null).
- **D7 — Match theo hướng + tốc độ + vị trí.** Thứ đang chạy ở A phải chạy tiếp ở B cùng chiều, cùng vận tốc; thêm anticipation trước cú lao (V3, V11 mockup).
- **D8 — Giấu/đổi chi tiết trong frame nhanh nhất.** Xoá phần tử, đổi màu, đổi nền đúng lúc mắt đang bị kéo đi (V1, V3).
- **D9 — Lực = decay.** Pound/shake vào mạnh rồi tắt nhanh, mỗi lần đổi chiều còn 35–40 %, đuôi nhỏ; không rung đều (V8 graph, V7 500→180→−50→0). Premium: biên độ ≤4 % bề ngang, ≤12 frame.
- **D10 — Một hiệu ứng chính + một lớp phụ, rồi đo.** Glitch 3–6 frame, flash 1–2 frame; bật motion blur (Transform shutter riêng 180–270; CC Force Motion Blur 4–6 sample khi làm, 16–32 khi xuất) và soát bằng tờ khung/onion skin trước khi giao (V9, P1, P2).
