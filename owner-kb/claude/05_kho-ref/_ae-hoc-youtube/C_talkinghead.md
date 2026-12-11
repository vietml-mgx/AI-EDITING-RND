# C — Edit talking-head bằng After Effects (học YouTube, 15/11/2026)

Mục tiêu: nâng tay AE cho video talking-head của Việt (9:16 reel + video dài). Học 9 video (8 chủ đề + 1 video phụ về text tracking). Mọi video đều **đã đọc transcript và đã xem hình** (tờ khung trong `C_talkinghead\`). Số liệu ghi trong thẻ là số **nói/hiện trong video**; chỗ nào là khuyến nghị của mình (không có trong video) thì ghi rõ *(khuyến nghị)*.

## 1. Bảng nguồn

| # | Tiêu đề | Kênh | Link | Lượt xem | Dài | Tờ khung |
|---|---|---|---|---|---|---|
| V1 | How to Edit VIRAL Instagram Talking Head Videos (NEW Style for 2025!) | Joseph \| Video Editing | https://www.youtube.com/watch?v=Qbntd8yud0o | 409.596 | 17:48 | `01_joseph-ig-talkinghead-2025.jpg` (short hoàn chỉnh, cắt dọc) |
| V2 | The Complete Guide to Editing like Iman Gadzhi in 2024! (Masterclass) | Joseph \| Video Editing | https://www.youtube.com/watch?v=cXie4DHP8aY | 349.568 | 36:28 | `02_joseph-iman-gadzhi-masterclass.jpg` |
| V3 | How to edit SO good your viewers get addicted to your videos | Learn By Leo | https://www.youtube.com/watch?v=sLgHqZSe2o0 | 6.071.382 | 14:32 | `03_learnbyleo-retention.jpg` |
| V4 | How To Use Roto Brush 3.0 in After Effects | Motion Array Tutorials | https://www.youtube.com/watch?v=Tr1YIX_SZW4 | 576.393 | 7:00 | `04_motionarray-rotobrush3.jpg` |
| V5 | HOW TO: Make Smooth Head Tracking (AE Beginner Tutorial) | rdylt09 | https://www.youtube.com/watch?v=f3oOVJDbZP0 | 273.792 | 3:44 | `05_rdylt09-head-stabilize.jpg` |
| V5b | HOW TO: TEXT TRACKING TO HEAD (AE Tutorial) | rdylt09 | https://www.youtube.com/watch?v=ldhAwOgvCvw | 166.691 | 4:00 | `05b_rdylt09-text-track-head.jpg` |
| V6 | How to Edit Viral Talking Head Reels in Premiere & After Effects | Vlad Sateev | https://www.youtube.com/watch?v=wkWkHwFKcNE | 22.743 | 12:27 | `06_vladsateev-head-out-card-reel.jpg` (reel hoàn chỉnh) + `06a_vladsateev-setup.jpg` |
| V7 | How to Edit VIRAL Talking Head Videos Using ONLY Claude! (New Minimal Style) | Joseph \| Video Editing | https://www.youtube.com/watch?v=g9xoKm5DEeU | 250.693 | 20:57 | `07_joseph-minimal-premium-claude.jpg` (bản hoàn chỉnh) |
| V8 | How to Animate Viral Subtitles Like A Pro | Editing Empire | https://www.youtube.com/watch?v=8LqLPQoato0 | 358.554 | 12:54 | `08_editingempire-viral-subtitles.jpg` |
| V9 | Talking Head Motion Graphics Reel Breakdown In Premiere Pro | Usman Explains | https://www.youtube.com/watch?v=uW-8SKO8kYE | 129.738 | 20:47 | `09_usman-reel-text-behind-ui.jpg` (reel tham chiếu của @render.rrush) |

Ghi chú nguồn: V6, V9 dựng chính trong Premiere nhưng phần chữ/MG gửi sang AE (Replace with AE Composition) — kỹ thuật chuyển nguyên sang AE được. V3 dựng bằng Premiere, là bài về **nguyên lý giữ chân** (6 triệu view) nên dùng làm khung lý thuyết. V7 dựng bằng Claude + Remotion — giữ lại vì đúng gu "minimal premium" và đúng hướng tự động hoá của xưởng.

---

## 2. Thẻ kỹ thuật

### T1 · Punch-in / zoom theo nhịp (adjustment layer + Transform)
- **Trông như thế nào:** khung "hít" vào mặt khi nói ý quan trọng, zoom lệch về phía có pop-up, rồi nhả ra khi về chữ. Ở V1 intro: zoom ra → zoom vào góc trên phải (chỗ card icon bật lên) → zoom ra, trong ~8 s.
- **Các bước AE:** Adjustment Layer nằm trên A-roll → effect **Transform** → key **Scale + Position** cùng lúc tại điểm pop-up; key thứ 2 ở cụm chữ kế tiếp; chọn cả 2 key → F9 (Easy Ease) → Graph Editor kéo influence để "nhanh đầu, chậm cuối" (V1 6:00–6:16). Outro V1: bắt đầu zoom vào → zoom ra → zoom vào lại (V1 14:16).
- **Biến thể:** (a) **zoom cứng** (Leo, V3 6:23): đổi scale đột ngột không ease khi nói điều quan trọng — "tín hiệu: nghe đây"; (b) **slow push** liên tục (V6 4:00): Transform trên adjustment layer, scale tăng chậm suốt đoạn; (c) clip tĩnh/B-roll luôn phải có scale/position trôi nhẹ hoặc đổi perspective (V3 6:15).
- **Số liệu:** video không đọc số %. *(khuyến nghị)* punch nhẹ 100→108–112 %, punch mạnh 115–125 %, ease vào 6–10 frame @24–30 fps; slow push 100→104–106 % mỗi shot. Bật motion blur riêng của Transform: bỏ tick *Use Composition's Shutter Angle*, Shutter Angle 180 *(kiến thức AE, không có trong video)*.
- **Nhịp:** V1 short 30 s có ~6 chuyển động camera; mỗi chuyển động đi kèm 1 whoosh (T15).
- **Mẹo/lỗi:** zoom về **phía có thông tin** (pop-up, B-roll), không zoom vu vơ vào giữa. Leo không dùng wiggle/shake vì "xấu" — hợp gu sang.
- **Lưu ý với luật xưởng:** `viet-motion\CLAUDE.md` luật cứng 8 đang cấm push-in/zoom trượt lên người thật trong MG (nhấn A-roll bằng **cut punch-in** trong CapCut). Các video ở đây dùng cả zoom có ease lẫn slow push → nếu Việt muốn áp vào AE thì cần Việt chốt lại luật này; còn mặc định: giữ kiểu **zoom cứng** (biến thể a), là kiểu khớp luật hiện tại.
- **Nguồn:** V1 6:00, 13:28–14:25; V3 6:06–6:48; V6 4:00; V9 6:34 (nest + scale + ease graph).

### T2 · Caption động phân cấp (kinetic captions, kiểu premium)
- **Trông như thế nào:** cụm ≤ 5 từ; 1–2 từ khoá **to, đậm** ở giữa (sans bold hoặc serif italic), các từ còn lại **nhỏ** đặt vào khoảng trống trên/dưới (V7 1:12–1:53). Ở bản hoàn chỉnh V7: chữ nhỏ trắng nằm giữa ngực, 1 từ lớn ("four", "careers.", "easier.").
- **Font:** V7: Inter (sans) + Playfair Display Italic (từ đặc biệt). V8 liệt kê font "nhận diện": Europa Grotesk (Houston Cold), Tactic Sans (Devin Jatho), SF Pro (kiểu Apple), Montserrat Bold (Hormozi) (V8 5:26–6:09). → Việt đã chốt Futura + Playfair: **đúng logic V7**.
- **Các bước AE:**
  1. Premiere: Create captions, chỉnh *Maximum length in characters*: ~10 ký tự cho kiểu pop từng từ, 15–20 ký tự cho kiểu phân cấp (ít layer hơn) (V8 0:40, 2:37). V6: 1 dòng, max length tối thiểu để ~1 từ/caption mà **không hở khoảng trống** (đừng dùng chế độ word-by-word vì sinh gap) (V6 4:19–4:43).
  2. Upgrade captions to graphics → *Replace with After Effects Composition* → script **UnPrecompose** (free) để bung text layer (V6 5:07, V8 1:31).
  3. Animation: Text Animator **Position** + Range Selector → *Advanced: Shape = Ramp Up, Units = Pixels → Based On = Words*; key **Start** 0 → đủ lớn, Easy Ease → chữ trượt vào theo từ (V2 6:39–7:13). Hoặc preset **Fade Up by Words**, kéo key để chữ **hiện xong TRƯỚC khi giọng đọc tới** (V8 3:36–3:53).
  4. Chữ pop thường (V1 1:35): Position lệch xuống vài px → về chỗ + Opacity 0→100, Graph Editor kéo về "nhanh đầu chậm cuối".
- **Vị trí:** khi 50/50 (B-roll trên) caption ở ~45–55 % chiều cao; khi full A-roll **hạ xuống** ~60–70 % (ngực) — V6 copy motion để hạ (5:33–5:59). V1/V8/V9: ngang ngực, dưới cằm.
- **Nhịp:** V6 1–2 từ/caption (~0,3–0,6 s); V1 mỗi cụm ~1,5–2,5 s; Leo: ≤ 3 từ/lần (V3 7:13).
- **Mẹo/lỗi:** caption **không phải để lấp chỗ trống** — chỉ khi muốn người xem chú ý chữ đó (V3 6:56–7:20); cắt sub đúng chỗ ngắt tự nhiên, không chồng nhau, sync với giọng (V8 11:53–12:16); tô màu theme cho từ quan trọng (V8 2:24).
- **Nguồn:** V2, V6, V7, V8, V3.

### T3 · Hệ style chữ: gradient, light sweep, glow (dùng tiết chế)
- **Các bước AE (V1 1:13–2:23):** chữ thường: **Gradient Ramp** trắng → xám + **Drop Shadow** nhẹ; chữ nhấn: ramp đỏ tươi → cam, Drop Shadow đỏ sẫm; mỗi cụm: cụm 1 kiểu trắng, cụm 2 kiểu màu (xanh). **CC Light Sweep**: key Center từ ngoài trái → qua phải trong ~1 s (V8 4:01–4:29; `loopOut()` nếu lặp). **Deep Glow** radius 700, exposure 0,1, bật chromatic aberration (V1 2:14); trên shape/icon exposure 0,01–0,1, CA 1 % (V1 13:05).
- **Gradient nhanh:** dùng **Layer Styles > Gradient Overlay** thay effect Gradient Ramp (không phải dời điểm theo từng layer) (V8 6:19).
- **Fake Deep Glow không plugin:** Glow radius nhỏ + nhân đôi Glow radius rất lớn, intensity thấp (V2 25:04). Glow cơ bản V2: Threshold 90 %, Radius 89 (V2 15:25).
- **Icon/shape có glow:** đặt Deep Glow trên **adjustment layer rồi precompose cùng icon** → tránh viền răng cưa (V1 4:15–4:24).
- **Lỗi:** "đừng dùng Deep Glow ở mọi nơi — đã thành meme" (V8 12:16). Preset lòe loẹt phá tính nhất quán (V8 10:47).
- **Quản lý:** label layer chữ đầu, áp effect, **Copy with Property Links** sang các layer khác → sửa 1 chỗ đổi tất cả (V8 11:28–11:53).

### T4 · Chữ / UI đứng SAU người (Roto Brush 3)
- **Trông như thế nào:** chữ lớn cam "AGENTS", "QUESTION" nằm sau đầu người, chữ caption nhỏ nằm trước (V9 reel 0:01–0:22); card UI/icon trượt lên sau lưng người (V1 4:31–5:19).
- **Các bước AE (V4):**
  1. **Chốt độ dài clip trước** — chỉ roto đoạn cần (V4 2:39–2:48).
  2. Duplicate footage: layer trên = roto (chỉ người), layer dưới = nền gốc; chữ/MG đặt **giữa** 2 layer (V4 0:23–0:48).
  3. Roto Brush tool → double-click layer → vẽ kéo lên người; menu chọn **Version 3**; Alt/Option = trừ vùng; Ctrl/Cmd + kéo lên/xuống = đổi cỡ brush (V4 0:56–1:41).
  4. Tóc/chi tiết: **Refine Edge tool** (giữ chuột ở icon Roto Brush) tô qua viền tóc; xem alpha: đen = bỏ, trắng = giữ, xám = trong một phần (V4 1:50–2:15).
  5. Play để propagate; trôi ở đâu thì tới **frame đầu tiên** bị trôi sửa lại (V4 2:22–2:39).
  6. Effect *Roto Brush & Refine Edge*: **Feather** (mềm/sắc), **Contrast**, **Shift Edge** (nở/co biên), **Reduce Chatter** (bớt rung biên nhưng tăng blur — đánh đổi), **Use Motion Blur** + Samples + Shutter Angle (tay vung nhanh biên mềm), Higher Quality, **Decontaminate Edge Colors** (khử màu nền dính viền) (V4 3:13–4:34).
  7. **Freeze** khi xong (lưu kết quả, giải phóng RAM; Unfreeze để sửa) (V4 4:34–4:58).
- **Biến thể:** layer roto + texture MG bên dưới + track matte → người "mặc" texture (V4 5:30); kết hợp 3D Camera Tracker trên layer gốc để MG 3D nằm trong không gian (V4 5:14). Chữ chữ to "behind" có Color Emboss nhẹ + gradient + light sweep (V9 3:55–6:25).
- **Nhịp:** V9: 1 chữ lớn sau người mỗi ~4–6 s, xen card UI.
- **Lỗi:** thông số feather/shift edge video không đọc số. *(khuyến nghị)* Feather 2–6 px, Shift Edge −2…−5 % để biên ăn vào người, Reduce Chatter 10–30 %; chữ sau người không được che mặt.

### T5 · Đầu "vượt khung" (head-out-of-card / pop-out)
- **Trông như thế nào:** người nằm trong card bo góc ở nửa dưới, **đầu trồi lên trên viền card**; nửa trên là B-roll/UI/biểu đồ (V6 reel 11:43–12:13). "Chi tiết này là toàn bộ lý do style trông đắt tiền" (V6 0:00).
- **Các bước (V6 1:14–2:55, Premiere — chuyển AE tương đương):** nhân đôi clip; layer "zone" (card bo góc) làm matte; hạ clip để đầu vượt card; **Track Matte** (Alpha) clip dưới theo zone; clip trên: mask người (V6 dùng *Object Mask tool* Premiere, analyze 2 chiều, đổi sang opacity mask). Trong AE: layer trên = Roto Brush 3 (T4) hoặc matte từ Python (mục 3).
- **Biến thể V1 outro (13:36–14:01):** layer dưới mask vuông + key **Mask Expansion** lớn → nhỏ, layer trên roto → khung co lại mà người vẫn "bước ra ngoài".
- **Nhịp:** V6: đổi nội dung nửa trên ~2 s/lần.

### T6 · Chữ bám đầu (point tracking → Null)
- **Các bước (V5b + V8):** cắt clip theo từng câu chữ (mỗi text layer có đúng đoạn clip của nó) (V5b 0:15–0:32) → Precompose đoạn clip (Move all attributes, Adjust comp duration) → Window > Tracker > **Track Motion** → kéo 2 ô (feature + search) to hơn, đặt lên **mũi** (V5b) hoặc điểm tương phản cao thấy suốt clip (V8 7:26) → Analyze → soát từng frame, sửa tay frame lệch → tạo **Null** → *Edit Target* = Null → Apply **X and Y** → parent text vào Null (V8 7:56–8:44). Đặt chữ **dưới mặt**, không che mặt (V5b 2:18).
- **Vì sao Null:** apply thẳng vào text thì không di chuyển chữ được và phải track lại cho chữ khác; Null thì parent bao nhiêu chữ cũng được (V8 8:16–8:37).
- **Mẹo:** ô track càng lớn càng chính xác nhưng tốn CPU (V5 1:04, V8 7:35). *(khuyến nghị)* thêm expression làm mượt trên Null: `smooth(0.2, 5)`.

### T7 · Khoá đầu giữa khung (Stabilize Motion trên mũi)
- **Dùng khi:** clip đi lại / người lệch khung làm chữ, layout 9:16 vỡ (V5 0:00–0:16).
- **Các bước (V5):** Tracker > **Stabilize Motion** → ô track đặt lên **mũi** (không lên miệng vì nói làm lệch, không lên mắt vì chớp) (0:47–0:55) → *Options*: "If confidence is below" = **Stop Tracking** (không để Adapt Feature → trôi) (1:12–1:36) → chỉ tick Position → Analyze → Apply **X and Y** → bật **Frame Blending + Motion Blur** cho layer (2:08). Viền đen lộ ra: (a) S tăng scale; (b) **Motion Tile** Output Height 250 + Mirror Edges (chỉ hợp viền nhỏ); (c) key Position bù tay từng đoạn (vd Y = 900) (2:24–3:21).

### T8 · Pop-up icon / UI card cạnh người
- **Trông như thế nào:** dải icon (camera, chat, mic, user) bật lần lượt dưới tiêu đề; card UI xám bo góc + icon xanh lá trồi lên sau người; logo xoay chậm sau đầu (V1 3:50–5:19; V9 10:05–14:48).
- **Các bước AE:** icon vector cùng 1 style (V2 7:44) → **Tint** (Map Black To = trắng), 1 icon nhấn màu (mic đỏ) → Opacity 0→100 lệch nhau (stagger) → adjustment Deep Glow 0,1 precompose cùng icon (V1). Pop có nảy: Scale 0 → 100 + easing *Ease Out Bounce* (V9 14:08–14:48). Card UI: shape rect bo góc, Size unlink, X 0 → full (mở ngang) + CC Light Sweep (V1 2:54–3:42). Logo nền: Rotation key chậm 0 → 1x suốt cảnh (V9 11:10).
- **Âm thanh đi kèm:** mechanical click mỗi icon, UI sound cho card (V1 15:31–15:38).
- **Nhịp:** V1: 5 MG lớn trong short 30 s ≈ 1 MG / 6 s; icon trong 1 cụm stagger vài frame.

### T9 · Layout 50/50 và B-roll trong khung
- **Kế hoạch:** gán màu label cho từng đoạn trước khi dựng — cam = 50/50, trắng = full A-roll, xanh = chỗ người nhìn màn hình → thay hẳn bằng B-roll (V6 0:27–1:08).
- **B-roll trong khung V1 (7:47–8:26):** nền Solid + Gradient Ramp **Radial** (xám xanh → xanh đậm); 2 B-roll mask rectangle; adjustment layer **Deep Glow + Gaussian Blur 40**, mask rectangle invert + feather → viền phát sáng mờ.
- **B-roll premium V7 (2:01–2:26):** chọn B-roll đúng nghĩa từng đoạn script, phủ **paper texture nhẹ, tối viền, blur viền nhẹ**, chữ cinematic đè lên.
- **Highlight screenshot (V6 3:39–3:54):** screenshot → Replace with AE comp → highlight vùng.
- **6 cách dẫn mắt vào ảnh (V3 7:28–8:15):** animate chữ/vùng quan trọng; **làm tối hoặc blur xung quanh** điểm nhấn; **đổi hue**: đỏ = tiêu cực, vàng/xanh lá = tích cực; circle/arrow/underline; glow chủ thể; + grade, vignette, particle nhẹ.

### T10 · Lớp "vignette mờ viền" phủ A-roll / MG
- **Các bước:** adjustment layer trên A-roll: **Gaussian Blur 30**, **Brightness & Contrast: Brightness −100**, Deep Glow exposure 0,01 + CA; **mask elip → Invert → Feather lớn** → viền tối mờ, tâm sạch (V1 2:30–2:47). Bản MG: Gaussian Blur 40 + giảm brightness + Chromatic Aberration + mask tròn invert feather (V2 15:33–15:47).
- **Blur một phần chữ:** mask trên text + Gaussian Blur → *Compositing Options > Mask Reference* = mask đó, feather mask (V8 9:00–9:38). Cùng cách với Tint → chữ chuyển trắng → đen mềm (V8 9:46–10:28).

### T11 · Line / path animation, nền giấy, 1 màu nhấn (minimal premium)
- **Trông như thế nào:** nền đen/trắng/xanh có **paper texture**, line mảnh màu nhấn **xanh dương** dẫn tới chữ, chữ cắt ngang line, camera bám theo line; graph: lưới trắng mảnh glow + chấm xanh đầu line (V7 2:53–5:44; bản hoàn chỉnh 17:57–18:12).
- **Các bước AE:** shape Pen → Stroke mảnh + **Dashes** (gạch đừng quá ngắn) → **Trim Paths** key Start 100→0 (hoặc End) → smooth graph (V1 12:27–12:43; V2 13:33–13:49, 18:20–18:44). Layer 3D + camera parent vào **Null có Transform**, mỗi đoạn di chuyển camera = 1 Null riêng, key đoạn sau bắt đầu **trước khi** đoạn trước kết thúc → chuyển động liền (V2 19:40–20:36, 33:34–34:12). Nền: Solid + Gradient Ramp radial tâm xám → mép đen + **Grid** (ô vuông nhỏ, width 3, mode Overlay, opacity 30) + Turbulent Displace giá trị nhỏ (V2 5:25–6:06). Cuối cùng có thể **Posterize Time 12 fps** cho cảm giác "animation" (V2 34:20).
- **Nhịp:** V7: đổi cảnh ~3–4 s; graph bước lên đúng mỗi lần nói "up" (V7 13:40).

### T12 · Transition A-roll ↔ MG
- **Ink splash:** layer MG track matte theo overlay ink splash (V2 16:03–16:11).
- **Mở nền bằng mask vỡ:** Roughen Edges (border + complexity cao) + mask Pen hình tự do, key Mask Path + Mask Expansion nhỏ → lớn (V2 24:31–24:48).
- **Người bay vào:** nền opacity 0, layer roto key position từ ngoài khung vào, Easy Ease + graph "settle", rồi nền fade in; xuất alpha để dùng làm transition cho clip khác (V4 5:54–6:26).
- **Out-of-frame zoom** + whoosh gắt (V1 15:07–15:16, frame 17:27.8 khung lật ngược).
- **Camera vật bay kết thúc rất nhanh** để cắt sang cảnh sau (V2 19:24, 20:27).
- **Eye-trace:** điểm nhìn cuối clip A = điểm nhìn đầu clip B (V3 9:28–9:53). Có thể phá continuity **có chủ đích** để giật người xem (V3 10:08).

### T13 · Motion blur & độ mượt
- Layer 3D/MG: bật Motion Blur layer + comp. Roto: *Use Motion Blur* (Samples, Shutter Angle) trong Roto Brush & Refine Edge (V4 3:52–4:25). Footage đã stabilize: Frame Blending + Motion Blur (V5 2:08).
- *(khuyến nghị)* Shutter Angle 180°, Shutter Phase −90°; Transform effect dùng shutter riêng (T1); với chữ pop 6–8 frame vẫn bật motion blur để cạnh chữ không "giật".
- Easing chung của các video: **nhanh đầu – chậm cuối** (ease out mạnh, kéo influence trong Graph Editor) cho vào khung; ra khỏi khung thì ngược lại (tăng tốc cuối) (V1, V2, V4).

### T14 · Màu & look
- **1 bảng màu / video:** nền tối (đỏ sẫm/nâu) + nhấn sáng (đỏ tươi/cam); hoặc tím–xanh / vàng–đen (V2 1:27–1:51, 4:20–5:01). V7: 1 màu nhấn xanh dương trên giấy trắng/đen.
- **Colorama** (ramp đỏ) để kéo ảnh AI về bảng màu (V2 16:03, 25:52). Ảnh AI: "realistic + artistic", 16:9, studio light (V2 8:26).
- Hue mang nghĩa (V3 8:06). Grade + vignette + particle nhẹ = "làm video trông đẹp" là một trụ giữ chân (V3 8:15).

### T15 · Sound design khớp hình
- **3 bước (V1 14:33–16:42):** (1) **whoosh cho MỌI chuyển động** — zoom nhỏ = whoosh nhẹ, ra khỏi khung = whoosh gắt; (2) **SFX texture cho từng element**: chữ pop = sci-fi, mỗi icon = mechanical click, card = UI sound, cut = camera shutter, light sweep = sword swing, shatter = glass, chữ "investment" = cash register, line = gear; (3) nhạc.
- **Mức (V6 8:27–8:44):** click −10 dB, swoosh −10, clock/timer −10, boom/hit −10, **riser −20** (rất nhỏ). Nhạc dưới giọng khoảng −25 dB khi có beat; đoạn intro không beat −15; cuối −15 + fade dài (V6 10:31–11:31).
- **Đặt SFX (V6 7:04–8:14):** timer từ đầu tới lần đổi cảnh đầu; **riser kết thúc đúng điểm đổi cảnh**, hit/boom ngay đó; UI click ở **mỗi** lần đổi cảnh/cut; swoosh mỗi khi có vật xuất hiện.
- **Cảm xúc (V3 11:12–14:14):** riser (chỉ khi thật sự sắp có điều quan trọng), hit (giải phóng), drone (bí ẩn) — không lạm dụng. Nhạc: chia video theo chủ đề, mỗi chủ đề 1 mood; **cắt nhạc đột ngột** cho khoảnh khắc đặc biệt; fade nhạc = báo hết đoạn; đặt điểm "beat drop" đúng lúc chuyển problem → solution; dùng stems.
- **Giải thích sự xuất hiện:** vật "tự hiện" phải có SFX (shutter/pop) để hợp lý (V3 9:04–9:21).

### T16 · Quy trình & kế hoạch dựng
- Cắt silence trước (V6 0:27; V7: chừa **30 ms** padding).
- **Lập kế hoạch cảnh theo lời** (V7 13:23–15:35): giới thiệu khái niệm mới → **về mặt** (A-roll + caption); mô tả khái niệm → **SHOW** (MG/B-roll); mở đầu bằng A-roll để người xem kết nối trước.
- Tỉ lệ: video dài kiểu Iman ~**30 % animation / 70 % A-roll** (V2 3:10–3:27). Reel premium (V6, V7, V9): MG/B-roll chiếm ~50–60 %.
- Setup preset trước: bảng màu, 2 nền, 3 text style có animation, bộ icon cùng style (V2 4:06–9:06).
- Bản nháp đầu chỉ ~60–70 %; vòng sửa thường gặp: chữ cảnh đầu, cut thô giữa 2 animation, texture nặng không chuyển động, cảnh cần giữ lâu hơn (V7 16:49–17:21).
- Short: dùng overlay **safe zone** (nút like/comment/share) (V8 12:25).

---

## 3. Tự động hoá được không

| Việc | ExtendScript (AE) | Phải tay trong AE | Thay bằng Python rồi đưa vào AE |
|---|---|---|---|
| Cắt silence, chừa 30 ms | — | — | ✅ Whisper/word timestamps + ffmpeg `silencedetect` → EDL/JSON, hoặc auto-editor |
| Caption theo từ, phân cấp 2 font, Fade Up by Words | ✅ tạo text layer từ JSON word-level, set font/size/position, thêm `ADBE Text Animator` + Range Selector, key Start, easing `KeyframeEase` | chỉnh tay cụm "đẹp" cuối cùng | ✅ Whisper → chia cụm ≤ 5 từ, chọn từ khoá (LLM) → JSON cho script |
| Punch-in / slow push theo nhịp | ✅ adjustment layer + Transform (`ADBE Geometry2`), key Scale/Position tại marker, `setTemporalEaseAtKey` | duyệt cảm giác | ✅ chọn điểm nhấn: từ khoá + năng lượng giọng (RMS/pitch) → marker |
| Pop-up icon/card, Trim Paths line, glow, vignette, gradient, light sweep | ✅ toàn bộ (shape layer, effect theo matchName, precompose, property link qua expression) | thiết kế mẫu lần đầu | — |
| Chữ/UI SAU người (matte người) | ❌ Roto Brush không có API vẽ/propagate | Roto Brush 3 + Refine Edge + Freeze | ✅ **BiRefNet / RVM (Robust Video Matting) / SAM 2 video** → chuỗi PNG alpha hoặc ProRes 4444 → script import, đặt layer matte trên cùng (Track Matte Alpha) |
| Đầu vượt card (T5) | ✅ dựng card + track matte nếu đã có matte | — | ✅ cùng matte người ở trên |
| Chữ bám đầu (T6) | ⚠️ apply tracker không ổn định qua script; nhưng **ghi keyframe Null từ JSON** thì dễ (`setValuesAtTimes`) | Track Motion trên mũi nếu làm tay | ✅ **MediaPipe Face Landmarker / OpenCV** lấy toạ độ mũi/đỉnh đầu mỗi frame, lọc mượt (Savitzky–Golay / One-Euro) → JSON → Null → parent chữ |
| Khoá đầu giữa khung (T7) | ✅ áp offset ngược vào Position + scale bù viền từ JSON | Stabilize Motion nếu làm tay | ✅ cùng dữ liệu mặt ở trên |
| 3D Camera Tracker | ⚠️ add effect được, phân tích chạy nền; tạo camera/solid từ track point phải bấm tay | chọn điểm, Create Camera | (tuỳ) |
| SFX theo hình | ✅ import SFX, đặt layer audio tại marker/keyframe (whoosh tại mỗi key Transform, click tại mỗi pop) | nghe & chỉnh mức | ✅ mix bằng ffmpeg/Python (−10 dB SFX, −20 riser, duck nhạc) |
| Render + QC | ✅ render queue, xuất frame QC (kit hiện có của xưởng) | — | ✅ ghép tờ khung QC |

Kết luận: phần **thiết kế + animation + âm thanh** gần như script hoá hết; hai thứ "tay" của AE (Roto Brush, Tracker) **thay được bằng Python** (matte + landmark) rồi bơm vào AE dưới dạng layer matte và keyframe Null. Chỉ còn khâu **duyệt gu** (chọn cụm chữ đẹp, nhịp punch) là người làm.

---

## 4. 10 luật vàng talking-head giữ chân mà vẫn sang (C1–C10)

- **C1 · Hiệu ứng nào cũng phải có lý do từ lời nói.** Giới thiệu ý mới → về mặt; mô tả ý → show bằng MG/B-roll; điều quan trọng → punch-in. (V7, V3)
- **C2 · Một bảng màu cho cả video:** nền tối/giấy + **1 màu nhấn**; hue mang nghĩa (đỏ = tiêu cực, xanh/vàng = tích cực). (V2, V3, V7)
- **C3 · Chữ phân cấp, ít chữ:** ≤ 3–5 từ/cụm, 1 từ khoá to (sans đậm hoặc serif italic), còn lại nhỏ; cắt đúng chỗ ngắt tự nhiên; chữ hiện **xong trước** khi giọng tới. Caption không phải để lấp chỗ trống. (V7, V8, V3)
- **C4 · Không gì "tự nhiên xuất hiện":** mọi element phải đi vào khung hoặc có SFX giải thích; ease nhanh-đầu chậm-cuối, chuyển động camera nối chồng (overlap) chứ không dừng cứng. (V3, V1, V2)
- **C5 · Đổi hình 2–4 s nhưng không thành "visual mush":** shot hay thì giữ 10 s cũng được; đừng rút ngắn shot chỉ để rút ngắn. (V3)
- **C6 · Chiều sâu bằng tách lớp người:** chữ/UI đứng sau người, đầu vượt khung — đây là chi tiết "trông đắt tiền". (V6, V9, V4, V1)
- **C7 · Âm thanh là nửa video:** whoosh mọi chuyển động, click mọi xuất hiện, riser kết thúc đúng điểm đổi cảnh + hit; SFX ~−10 dB, riser −20; nhạc đổi mood theo chủ đề, cắt nhạc cho khoảnh khắc đặc biệt. (V1, V6, V3)
- **C8 · Kiềm chế:** không lạm dụng Deep Glow, preset lòe loẹt, wiggle/shake; một hệ effect nhất quán, nối bằng property links. (V8, V3)
- **C9 · Dẫn mắt:** eye-trace qua cut, làm tối/blur quanh điểm nhấn, vignette mờ viền, zoom về phía có thông tin; tránh safe zone UI của app. (V3, V1, V8)
- **C10 · Lập kế hoạch trước khi animate:** cắt silence, gán màu label từng đoạn (full / 50-50 / B-roll), setup preset (màu, nền, 3 text style, icon) — rồi mới dựng; bản đầu chỉ 60–70 %, luôn có vòng sửa. (V6, V2, V7)

---

## 5. Nhịp chuẩn đo từ các bản hoàn chỉnh

| Nguồn | Đổi hình (cut/MG/B-roll) | Caption | Pop-up / MG lớn | Camera/punch |
|---|---|---|---|---|
| V1 short 30 s (IG) | ~2–3 s | cụm 2 dòng mỗi ~1,5–2,5 s | 5 MG lớn / 30 s ≈ 1 / 6 s | ~6 lần zoom/30 s, mỗi lần 1 whoosh |
| V6 reel 9:16 (50/50) | ~2 s | 1–2 từ, ~0,3–0,6 s | nửa trên đổi ~2 s | slow push liên tục |
| V7 minimal premium | ~3–4 s | chữ nhỏ + 1 từ lớn | MG toàn khung xen A-roll 2–4 s | camera bám line trong MG |
| V9 reel (render.rrush) | ~2 s | nhỏ, giữa ngực | chữ lớn sau người ~4–6 s | — |
| V2 video dài kiểu Iman | — | — | ~30 % thời lượng là MG, mỗi MG 8–20 s | camera 3D chain null |

*(khuyến nghị cho Việt 9:16 premium)* 5 s đầu: đổi hình mỗi 1,5–2 s; thân: 3–4 s; punch-in xen rộng/chặt mỗi 1–2 câu (~4–8 s); caption 1–3 từ, 0,4–1 s/cụm; MG/pop-up lớn mỗi 6–10 s; A-roll ~50–60 %.
