# A — TRACKING trong After Effects (học YouTube, 15/11/2026)

Chủ đề: 3D Camera Tracker · Mocha AE (planar / screen replacement / Corner Pin) · Point tracker 1–2 điểm → null · Face tracking · Stabilize · Occlusion (chữ đi sau vật).
Tờ khung (mỗi tờ 9 ô, có ghi mốc giây): `refs\_ae-hoc-youtube\A_tracking\<số>_<tên>.jpg`.
Số liệu trong thẻ = số liệu tác giả nói / hiện trên màn hình. Chỗ nào là suy luận của Claude thì ghi rõ "(suy luận)".

---

## 1. Bảng nguồn

| # | Tiêu đề | Kênh | Link | Lượt xem (15/11/26) | Thời lượng | Đã học bằng |
|---|---|---|---|---|---|---|
| 01 | 3D Camera Tracker \| Effects of After Effects | Jake In Motion | https://www.youtube.com/watch?v=yaT3YwIK-BI | 85K (4 năm) | 18:25 | transcript + tờ khung `01_jake-3d-camera-tracker.jpg` |
| 02 | WHY Your 3D Camera Tracking FAILS... 7 Things You SHOULD DO! | Cinecom.net | https://www.youtube.com/watch?v=m2bF4U6EBZU | 175K (4 năm) | 7:34 | transcript + tờ khung `02_cinecom-7-tips-tracking-fails.jpg` |
| 03 | 3D Tracking in After Effects: Step-by-Step Tutorial for Beginners | ProductionCrate | https://www.youtube.com/watch?v=zCtK2wN18X8 | 460K (3 năm) | 10:20 | transcript + tờ khung `03_productioncrate-3d-tracking-vfx.jpg` |
| 04 | Master 3D Tracking in After Effects with These Tricks! | Keanu Visuals | https://www.youtube.com/watch?v=0fTL0EX2AoU | 103K (1 năm) | 26:10 | transcript + tờ khung `04_keanu-3d-track-ui-hud.jpg` |
| 05 | Mocha AE: The EASIER WAY to Track Motion in After Effects | Lines To Designs | https://www.youtube.com/watch?v=G4oEKhBePxU | 500K (3 năm) | 4:55 | transcript + tờ khung `05_linestodesigns-mocha-corner-pin.jpg` |
| 06 | How To Easily Replace Screens In After Effects Using Mocha! | Javier Mercedes | https://www.youtube.com/watch?v=UkC9qKS7c0Y | 160K (2 năm) | 16:57 | transcript + tờ khung `06_javier-mocha-screen-replace.jpg` |
| 07 | Learn Motion Tracking in After Effects (Adobe Video x Film Riot) | Adobe Video | https://www.youtube.com/watch?v=kFCNhHI5yOg | 217K (2 năm) | 4:14 | transcript + tờ khung `07_adobe-filmriot-point-tracker-null.jpg` |
| 08 | Add Text Behind Moving Object in After Effects \| Rotobrush Tutorial | Smertimba Graphics | https://www.youtube.com/watch?v=_c_xSyOevCI | 263K (3 năm) | 3:22 | transcript + tờ khung `08_smertimba-text-behind-rotobrush.jpg` |
| 09 | Face Tracking in Adobe After Effects 2023 | Brooker Films | https://www.youtube.com/watch?v=BPcW2NI4e90 | 49K (3 năm) | 8:04 | transcript + tờ khung `09_brooker-face-tracking.jpg` |
| 10 | 7 After Effects Tracking Mistakes to Avoid \| Mocha AE, 3D Camera Tracker + More | Lines To Designs | https://www.youtube.com/watch?v=rqc8DhZcnuI | 6.8K (9 tháng) | 5:23 | **chỉ transcript** (video chủ yếu là nói, không chụp khung) |
| 11 | How to Stabilize Footage in Premiere Pro and After Effects (Adobe Video x Film Riot) | Adobe Video | https://www.youtube.com/watch?v=jyLbzLXuRRs | 329K (2 năm) | 3:41 | transcript + tờ khung `11_adobe-filmriot-stabilize.jpg` |

Ghi chú: không tìm được video Video Copilot / School of Motion nào dạy riêng 3D Camera Tracker còn nổi trong kết quả tìm kiếm; Jake In Motion (giảng viên School of Motion) thay vị trí đó.

---

## 2. Chọn công cụ nào (bảng quyết định nhanh)

| Muốn làm gì | Dùng | Vì sao / nguồn |
|---|---|---|
| Chữ/UI "đứng" trên bàn, tường, sàn khi máy di chuyển (có thị sai) | **3D Camera Tracker** | Cần camera 3D thật (01, 03, 04) |
| Chữ bay xuyên qua cảnh flycam/drone | 3D Camera Tracker → **Create Camera** (không cần chọn điểm) | 07 @2:29 |
| Thay màn hình điện thoại / laptop / bảng / tờ giấy | **Mocha AE** (planar) → Corner Pin | 05, 06; "mặt phẳng mà dùng point tracker là sai công cụ" (10 @1:32) |
| Nhãn/callout bám 1 vật 2D, ít xoay phối cảnh | **Track Motion** 1 điểm (Position) hoặc 2 điểm (+ Rotation + Scale) → **Null** | 07 |
| Gắn thứ gì vào mắt/mũi/miệng | **Mask + Face Tracking (Detailed Features)** → Face Track Points → pick-whip | 09 |
| Khoá khung hình vào mặt người (kiểu Guy Ritchie) | **Stabilize Motion** (Tracker panel) trên mắt | 11 @2:52 |
| Làm mượt cú quay tay | **Warp Stabilizer** | 11 |
| Chữ đi SAU người/vật | Matte người (Roto Brush / AI matte) đặt TRÊN chữ | 08, 03 @6:04 |

---

## 3. Thẻ kỹ thuật

### T1 · Quay sao cho track được
- **Trông như thế nào:** shot rõ nét, có sàn + tường hoặc mặt bàn nhiều kết cấu, máy di chuyển có thị sai (trái ↔ phải, tiến lùi).
- **Bước / số liệu:**
  - Không lia quá nhanh / giật; tăng shutter speed để bớt motion blur ("track trên motion blur rất khó") (02 @1:05–1:30).
  - Có **sàn + tường** trong khung để AE hiểu không gian; mặt sàn/tường cần **đa dạng kết cấu và tương phản** (02 @1:30–1:45).
  - Quay **không bật chống rung** thì tốt hơn cho 3D camera tracking; cảnh không có vật chuyển động là dễ nhất (01 @0:47–1:12).
  - Điện thoại: chọn ống **wide**, giữ ngón tay để **khoá AE/AF**, kéo exposure xuống; đi trái → phải để lộ chiều sâu. Footage dọc 9:16 từ iPhone track tốt (04 @1:11–1:49; tờ khung 04 thấy rõ comp dọc).
  - Không zoom trong shot (để dùng Shot Type = Fixed Angle of View) (01 @1:36).
- **Lỗi hay gặp:** người/vật đi lại nhiều → solve sai; xử lý ở T3.
- **Nguồn:** 01, 02, 04.

### T2 · 3D Camera Tracker — áp effect, phân tích, đọc kết quả
- **Trông như thế nào:** vô số dấu "x" màu bám trên cảnh; điểm to = gần camera (01 @2:23); vòng tròn đỏ = target.
- **Bước trong AE:**
  1. Kéo clip xuống icon **Create a new Composition** để comp khớp đúng độ phân giải + fps của clip (04 @4:48; 06 @0:44).
  2. Chọn layer → **Animation > Track Camera** / **Tracker panel > Track Camera** / chuột phải **Track and Stabilize > Track Camera** / **Effect > Perspective > 3D Camera Tracker** (01 @0:07; 03 @0:33; 07 @2:29). AE tự phân tích ngay (banner xanh "Analyzing in background", rồi "Solving camera").
  3. Không thấy điểm track: bật **View > Show Layer Controls** (04 @6:13–6:30) và bấm chọn effect trong Effect Controls.
  4. **Shot Type:** Fixed Angle of View (mặc định, máy không zoom) / Variable Zoom / Specify Angle of View — ô này nhận **góc ngang**, vd ống 15 mm ≈ 100° (02 @4:25–4:57; 01 @1:36–2:08).
  5. **Show Track Points:** 3D Solved ↔ 2D Source; **Render Track Points** (nhớ tắt trước khi render); **Track Point Size**, **Target Size** chỉ để nhìn (01 @2:08–3:36).
  6. **Advanced:** Solve Method = Auto Detect / Typical (nhiều vật) / Mostly Flat Scene (mặt tiền, mặt bàn trống) / Tripod Pan (chỉ xoay trên chân máy); **Average Error**; **Detailed Analysis**; **Auto-delete Points Across Time**; **Hide Warning Banner** (01 @3:43–6:27).
- **Số liệu thật:** Average Error của Jake = **1.38 px**, bật Detailed Analysis còn **1.37 px** (không đáng kể) (01 @4:49, 5:52). Ryan (Film Riot): **dưới 1 px là tốt**, trên 1 px thì bật Detailed Analysis (07 @2:43). Điểm **xanh lá = track tốt, đỏ = kém**, tránh dùng điểm đỏ (07 @2:58).
- **Mẹo:** Keanu luôn bật Detailed Analysis ngay từ đầu (04 @6:38); dùng FX Console (Video Copilot, Ctrl+Space) để áp effect nhanh (04 @5:30).
- **Nguồn:** 01, 02, 03, 04, 07 — tờ khung 01 (1:45 menu Shot Type, 3:48/4:52 Advanced + Average Error).

### T3 · Sửa solve kém (moving subject, drift, error cao)
- **Bước:**
  - Xoá điểm nằm trên người/vật chuyển động: chọn điểm → phím **Delete**, AE tự giải lại; bật **Auto-delete Points Across Time** để nó nhớ xoá xuyên thời gian (01 @5:05–6:17; 02 @2:03–2:22).
  - **Scrub timeline trước khi tạo camera**; điểm nào "lúc có lúc không" (nhấp nháy) là đang làm hỏng solve → xoá rồi mới tạo camera. "Track tốt không phải nhiều điểm mà là điểm tốt" (10 @2:35–3:04).
  - Chọn đúng Shot Type + Solve Method; Auto có thể đoán sai (02 @5:12–5:19).
  - Bật **Detailed Analysis** rồi so Average Error (02 @5:19–5:35).
  - Track lại lần nữa: mỗi lần chạy ra kết quả hơi khác, nhiều khi lần sau dùng được (02 @2:25–2:43).
  - Scene quá to (camera chạy quãng đường rất dài) = AE hiểu sai scale → normalize (T6) (02 @6:44–7:17).
- **Mask vùng chuyển động:** 3D Camera Tracker không có ô mask riêng trong các video này; cách được dạy là xoá điểm. Cách mask + invert để loại người chỉ được dạy cho **Warp Stabilizer** (T18) và **Mocha** (T12). (Suy luận, chưa test: có thể precomp footage + mask đen người ra rồi track trên precomp.)
- **Nguồn:** 01, 02, 10.

### T4 · Ground plane & origin → tạo Null / Solid / Text + Camera
- **Trông như thế nào:** vòng target đỏ nằm phẳng trên mặt bàn/sàn → layer mới bám đúng mặt đó.
- **Bước:**
  1. Đến giữa clip (nơi nhiều điểm), chọn **≥ 3 điểm không thẳng hàng** trên đúng mặt cần dùng: click 1 điểm, **Shift-click** thêm, **Shift-kéo** để lasso; Ctrl/Cmd-click chọn nhiều (01 @7:02–8:25; 07 @3:06). Jake dùng **7 điểm** — "càng nhiều điểm càng chính xác" — và chờ tới khi **target trông nằm phẳng trên mặt bàn**.
  2. Chuột phải lên target → **Set Ground Plane and Origin** (đặt gốc 0,0,0 tại tâm target, mặt XZ theo hướng target) (01 @8:34; 02 @5:51; 03 @1:57).
  3. Chuột phải lần nữa → **Create Text and Camera / Create Solid and Camera / Create Null and Camera** (hoặc Create Shadow Catcher, Camera and Light). Nếu chọn 7 điểm sẽ có thêm dòng "Create 7 Text Layers / Solids / Nulls" — 1 layer mỗi điểm (01 @8:58–9:29).
  4. Solid tạo ra có Position **0,0,0** = gốc scene (03 @2:13). Đổi tên null "origin" (01 @9:53).
- **Mẹo:** Jake thích Null + Camera; Cinecom và Keanu thích **Solid + Camera** vì solid cho thấy ngay track có trượt không (02 @6:14–6:30; 04 @7:45). Xem camera path bằng Custom View / Left view (01 @10:01–10:34).
- **Nguồn:** 01, 02, 03, 04 — tờ khung 01 (7:50 target, 8:55 solid), 03 (2:03 menu chuột phải, 2:15 solid xanh).

### T5 · Placeholder solid + Grid → copy Position/Orientation sang precomp (quy trình UI/HUD nổi quanh laptop)
- **Trông như thế nào:** ảnh chụp màn hình / thanh UI nổi cạnh laptop, đứng yên trong không gian khi máy lia (kiểu Apple Vision Pro).
- **Bước (Keanu, 04):**
  1. Tìm target gần vị trí muốn đặt → **Create Solid and Camera** (04 @7:24–7:53).
  2. Thêm effect **Grid** lên solid, tăng border để nhìn xuyên qua và căn phối cảnh (04 @8:45–9:30; Jake cũng dùng Grid + đổi sang width slider, 01 @12:26).
  3. Đặt tên "#1 tracker"; cần chỗ thứ 2 cùng độ sâu thì **Ctrl/Cmd+D** nhân bản solid rồi kéo ngang — giữ nguyên Z (04 @10:43–11:05). Dùng **2 view** (Active Camera + Top) để chỉnh Z (04 @11:33–12:20).
  4. Graphic thật luôn để trong **precomp** ("container") → bật 3D → copy **Position (P)** và **Orientation (R)** từ solid tracker dán sang → tắt solid (04 @13:44–16:45). Sau này sửa nội dung trong precomp, vị trí giữ nguyên.
  5. Blend **Screen**, thêm glow (Red Giant Optical Glow) (04 @18:15, 24:45).
- **Lỗi:** UI to quá, "chọc vào camera" → giảm scale, đẩy sang bên (04 @23:27). Import PNG bị nhận là sequence → bỏ tick (04 @17:31).
- **Nguồn:** 04 — tờ khung 04 (7:45 menu, 9:20 grid, 11:45 2 view, 14:45 copy P/R, 21:40 sidebar).

### T6 · Normalize scene scale
- **Vì sao:** scene track ra **to hơn rất nhiều** scale mặc định AE → layer 3D mới bé tí, khó làm (01 @10:42–11:46; 02 @6:44).
- **Bước (Jake, 01 @11:16–14:37):**
  1. **Layer > New > Solid** 1920×1080 tên "ground", bật 3D → xoay 90° (Shift-kéo) cho nằm trên mặt bàn, Grid để căn.
  2. **Parent camera 3D Tracker vào "ground"**, đặt Orientation của ground = **270, 0, 0**.
  3. Tạo solid 1920×1080 3D thử → **scale "ground" nhỏ dần** (camera scale theo) đến khi solid thử rộng bằng khung comp.
  4. Bỏ parent camera. Text 3D mới đặt Position **960, 540** là nằm đúng mặt bàn và cỡ chữ không đổi khi bật 3D.
- **Bẫy:** điểm track trong effect **không** được normalize → mặt nào cần dùng thì tạo solid **trước** khi normalize và parent vào "ground" (01 @15:56–16:21). Hoặc dùng script **Normalize** miễn phí của Workbench (Hashi, Red Giant) — chạy từ menu Window (01 @11:07; 02 @7:02–7:17).
- **Nguồn:** 01, 02 — tờ khung 01 (12:35 grid, 13:10 orientation).

### T7 · Asset 2D (VFX, PNG) trong scene 3D
- **Bước (ProductionCrate, 03):**
  - Kéo anchor point xuống **đáy** asset bằng **Pan Behind tool (Y)** → bật 3D → Position 0,0,0 → đáy chạm gốc (03 @3:43–4:09). Comp 4K: vị trí mặc định 1920,1080; comp HD: 960,540.
  - Bị "thẻ giấy 2D" khi máy đi vòng → **Layer > Transform > Auto-Orient > Orient Towards Camera** (03 @4:40–4:54).
  - Chỉ trượt **X và Z**, không đụng Y kẻo lơ lửng / chìm (03 @5:02–5:16).
  - Đặt lên tường: chọn target trên tường → Create Solid → xoay nhẹ cho khớp mép → **Alt-kéo** asset từ Project thả lên solid = thay nguồn, giữ transform (03 @7:17–8:05).
  - Nhân bản asset loop, lệch thời gian, xoay về phía camera cho đỡ giống bản sao (03 @8:29–8:54).
- **Nguồn:** 03 — tờ khung 03 (3:55 anchor, 4:52 hộp Auto-Orient, 7:25 solid tường).

### T8 · Chữ bay xuyên cảnh (fly-through)
- **Bước:** Track Camera → Average Error < 1 px → bấm **Create Camera** (không cần chọn điểm khi chỉ cần theo chuyển động chung) → chữ 3D → keyframe Position Z để camera đi xuyên giữa các chữ; **Shift** khi kéo = bước lớn, **Ctrl/Cmd** = tinh; fade-in + blur giả lấy nét; thêm PNG mây (07 @2:20–3:53).
- **Nguồn:** 07 — tờ khung 07 (2:45 effect, 3:00 điểm màu, 3:25 chữ lớn).

### T9 · Hoà trộn: motion blur, shutter angle, màu
- Bật **motion blur** cả công tắc comp lẫn từng layer (03 @9:10–9:42; 04 @23:43–24:23; 10 @4:25–4:49). Motion blur lấy từ chuyển động camera track nên ăn cả rung nhỏ (04 @24:14).
- Blur quá gắt → **Composition Settings > Advanced > Shutter Angle**, Jake hạ còn **100** (01 @17:00–17:16).
- Lấy màu chữ từ vật trong cảnh (eyedropper khung đen, figure trắng) (01 @17:24–17:42).
- VFX/UI sáng: blend **Screen** (03 @5:49; 04 @18:19).
- **Nguồn:** 01, 03, 04, 10 — tờ khung 01 (17:10 hộp Composition Settings), 03 (9:40).

### T10 · Occlusion — chữ đi sau người bằng Roto Brush
- **Trông như thế nào:** chữ "SUN" nằm giữa người và nền biển.
- **Bước (Smertimba, 08):**
  1. Chọn **Roto Brush tool** (Alt+W), **double-click** layer để mở Layer panel (08 @0:15).
  2. Kéo nét xanh "+" lên chủ thể → viền tím = vùng chọn. Effect Controls: **Roto Brush & Refine Edge**, **Quality = Best** (08 @0:55).
  3. **Ctrl + kéo** = đổi cỡ cọ; **Alt** = cọ trừ (đỏ "−") (08 @1:11–1:25).
  4. Nhấn **Space** để nó lan (propagate) qua các frame — thanh xanh dưới timeline; soát lỗi rồi bấm **Freeze** (08 @1:41–2:13).
  5. **Ctrl+D** nhân đôi layer, xoá effect Roto ở bản dưới → đặt chữ **giữa 2 layer** (08 @2:21–3:03).
- ProductionCrate gặp đúng lỗi "tia lửa đè lên người" và nói phải roto người ra (03 @6:04–6:13).
- **Mẹo hiện đại:** đừng roto tay hàng giờ — dùng **Roto Brush 3**, Object Mask của Premiere, **SAM 2** (Meta) (10 @4:49–5:15). Trong pipeline của Việt đã có matte **RVM** xuất ProRes + `setTrackMatte(..., LUMA_INVERTED)` — cùng nguyên lý.
- **Nguồn:** 08, 03, 10 — tờ khung 08.

### T11 · Mocha AE — planar track cơ bản → Corner Pin
- **Trông như thế nào:** màn hình xanh có dấu tròn trên điện thoại nằm bàn → UI app bám đúng phối cảnh.
- **Bước (Lines To Designs, 05):**
  1. **Effect > Boris FX Mocha > Mocha AE**, bấm logo Mocha để mở cửa sổ (05 @0:22–0:29). Mocha AE đi kèm After Effects, miễn phí (06 @1:13; 10 @1:41).
  2. **X-Spline tool** (bút có chữ X) — click tâm từng dấu tròn khép vùng (05 @0:37).
  3. Bật **Show grid** + **Show surface**; kéo ô xanh (surface) khớp 4 góc màn hình, giữ đúng tỉ lệ máy (05 @0:46–0:54).
  4. **Track Forward**; Save; đóng Mocha (05 @1:02–1:19).
  5. Trong AE: effect Mocha > **Tracking Data > Create Track Data** → **Export Option = Corner Pin (Supports Motion Blur)** → **Layer Export To** = layer cần dán → **Apply Export** (05 @1:19–3:02).
  6. **Bẫy tỉ lệ:** layer nhận Corner Pin phải có **đúng kích thước clip gốc** (clip 3840×2160 → precomp 3840×2160). Ảnh dọc thì trong precomp xoay **−90°** và scale không giữ tỉ lệ cho phủ kín khung (05 @1:35–2:46).
- **Nguồn:** 05 — tờ khung 05 (0:25 menu Effect, 0:56 surface + grid, 1:26 chọn layer, 2:52 Export Option).

### T12 · Mocha — màn hình đổi nội dung, tay che màn hình
- **Nguyên lý:** Mocha là **planar tracker**, đọc cả mặt phẳng, không phải 1 điểm → tay che 1 phần vẫn có thể track, nhưng nội dung màn hình thay đổi và tay chuyển động sẽ kéo lệch (06 @2:59–4:42).
- **Bước (Javier, 06):**
  1. Vẽ spline **quanh viền máy, hơi rộng ra ngoài mép** ("không cần sát, sát quá còn tệ hơn"); chuột phải để khép; đặt tên layer (06 @1:48–2:26).
  2. **Track motion options:** bật **Perspective** (mặc định chưa bật) — hàng nút Trans / Scale / Rotate / Skew / Persp (06 @2:26–2:43; tờ khung 06 @2:35).
  3. Màn hình đổi nội dung → dùng **Add X-Spline (X+)** vẽ spline bên trong để **loại phần màn hình**, chỉ track vỏ máy (cùng mặt phẳng, không đổi pixel) (06 @4:42–5:31). Bật **Show Layer Mattes** để thấy vùng Mocha đang đọc (06 @5:42).
  4. **Show planar surface** → kéo 4 góc vào 4 góc màn hình; **Z + lăn chuột** = zoom, **X** = hand, phím **\*** = về toàn khung. Layer Properties > Insert clip = **Grid 32×32** để soi trượt (06 @6:11–7:22).
  5. Tay che: tạo **layer mới NẰM TRÊN** layer màn hình (Mocha đọc từ trên xuống, layer trên loại pixel bên dưới) → spline quanh bàn tay; **tắt bánh răng track** của layer đã track tốt, chỉ track layer tay; chỉnh tay theo keyframe (nút A tự tạo key); tay ra khỏi máy thì **Set layer out point** (06 @7:46–10:40).
  6. Bật lại bánh răng layer màn hình → track tới / lùi (06 @10:40–11:08).
- **Bẫy lớn:** **kéo surface KHÔNG phải keyframe** → không sửa drift bằng cách chỉnh tay surface; phải tìm nguyên nhân drift (tay, màn hình đổi) và loại nó (06 @11:15–12:09).
- **Nguồn:** 06 — tờ khung 06 (1:50 tools, 2:35 Persp, 5:10 X+, 5:45 matte, 6:35 surface, 8:50 spline tay).

### T13 · Corner Pin → precomp "actual size" (cách chắc ăn mọi lần)
- **Bước (Javier, 06 @12:17–15:31):**
  1. Create Track Data → **Corner Pin (Supports Motion Blur)** → Layer Export To = **solid mới cỡ comp** tên "reference blue" → Apply Export.
  2. Precompose solid đó (**Leave all attributes**) = "corner pinned comp".
  3. Bên trong, precompose lần nữa = "actual size", đổi **Composition Settings** thành **độ phân giải màn hình thật** — iPhone ví dụ **1170 × 2532**. Xoá solid, thả footage, **Transform > Fit to Comp Height**.
  4. Ra "corner pinned comp", layer "actual size" → **Transform > Fit to Comp** (bị kéo méo — đúng, vì Corner Pin ánh xạ 4 góc khung → 4 góc màn hình).
- **Tại sao:** dán Corner Pin thẳng vào footage thay thế thường sai vì tỉ lệ / độ phân giải / fps khác (06 @12:38–12:45).
- **Nguồn:** 06 — tờ khung 06 (12:35 thông số 4 góc + Export Option, 14:22 Composition Settings).

### T14 · Dọn green screen + dấu track sau khi thay màn hình
- Đặt comp thay thế **dưới** layer footage; trên footage: **Keylight** (Screen Colour = xanh; Screen Matte: chỉnh Clip Black / Clip White đến khi trắng–đen sạch) + **Key Cleaner** + **Advanced Spill Suppressor**; pre-render (05 @3:10–3:43; 06 @16:11–16:44).
- Dấu tròn track còn sót: vẽ shape bằng Pen phủ các dấu → **parent vào layer overlay** (ăn tracking) → keyframe path vài chỗ → dùng làm **track matte Inverted** (05 @3:43–4:23).
- **Nguồn:** 05, 06 — tờ khung 05 (3:32 Keylight), 06 (16:45).

### T15 · Point tracker 1–2 điểm → Null → parent
- **Trông như thế nào:** chữ "KEEP OUT" dán lên cửa, theo được máy cầm tay tiến lại gần.
- **Bước (Ryan Connolly, 07 @0:13–2:16):**
  1. **Window > Tracker** (hoặc workspace Motion Tracking) → chọn clip → **Track Motion**.
  2. Tick **Position / Rotation / Scale** theo nhu cầu: máy cầm tay cần Position + Rotation; đi lại gần tường cần thêm Scale → 2 track point.
  3. Đặt điểm lên chi tiết **tương phản rõ** (ở đây là 2 miếng băng keo đen), **2 điểm đủ xa nhau** để ra rotation/scale chuẩn.
  4. Ô trong = **feature region** (chỉ vừa đủ chi tiết); ô ngoài = **search region** (chuyển động mạnh thì nới rộng, nhưng chậm hơn).
  5. **Analyze Forward**; canh lúc chạy. Trượt → lùi về frame trước khi trượt, bấm **Analyze 1 Frame Forward**; vẫn trượt → kéo điểm về tay.
  6. **Layer > New > Null Object** → **Edit Target** → chọn Null → **Apply** → text **pick-whip parent** vào Null.
- **Vì sao Null:** sửa chữ thoải mái mà không phá track; parent bao nhiêu layer cũng được (07 @1:53–2:16). Dán thẳng data vào chữ = "tự còng tay mình" vì keyframe mọi frame (10 @2:07–2:35).
- **Nguồn:** 07, 10 — tờ khung 07 (0:34 Tracker panel, 0:58 2 điểm, 1:50 Edit Target, 2:05 null có key Position/Scale/Rotation).

### T16 · Sửa point track bị trượt
- **Điểm sáng chói là bẫy:** bóng đèn trắng trên nền tối bị loá, đổi hình khi exposure/góc máy đổi → tracker rối. Chọn **hình học rõ**: góc nơi 2 đường gặp nhau, viên sỏi có kết cấu (10 @3:12–3:48).
- **Đừng xoá cả track vì vài frame lỗi:** mở keyframe tracker, xoá đúng mấy frame giật, để AE nội suy rồi tinh chỉnh (10 @3:48–4:16).
- **Nguồn:** 10 (chỉ transcript), 07.

### T17 · Face Tracking (Detailed Features) → gắn vật vào mắt/mũi
- **Bước (Brooker, 09):**
  1. Chọn layer footage (nếu không chọn sẽ tạo shape layer thay vì mask) → **Ellipse Tool** vẽ mask quanh mặt ở frame đầu (09 @0:38–1:13).
  2. **Window > Tracker** → chọn **Mask 1** (panel đổi sang mask tracker) → **Method = Face Tracking (Detailed Features)** → Track forward (09 @1:20–1:51).
  3. AE tạo effect **Face Track Points**: lông mày 3 điểm/bên, mắt 3 điểm/bên, đỉnh mũi 1, chân mũi 3, miệng 4 (Mouth Left/Top/Right/Bottom), + viền mặt; mỗi điểm một dãy keyframe (09 @1:51–2:38).
  4. Gắn: pick-whip **Bulge Center** → *Face Track Points > Nose > Nose Tip* (09 @4:06–4:31). Solid che mắt: pick-whip **Position** → *Right Eye > Pupil*, rồi chỉnh **Anchor Point** cho solid về đúng mắt (09 @5:39–6:24).
  5. Nhân đôi layer, xoá mask/effect ở bản dưới → mặt tách riêng để grade (Lumetri) hoặc làm "bubble head" (09 @2:55–3:32, 7:00–7:23).
- **Giới hạn:** chỉ bám điểm, không tự xử lý chớp mắt (09 @6:33–6:49).
- **Nguồn:** 09 — tờ khung 09 (0:52 mask, 1:58 điểm mặt, 4:22 pick-whip, 5:45 mắt đen).

### T18 · Stabilize: Warp Stabilizer + Stabilize Motion khoá mặt
- **Warp Stabilizer (11 @0:20–2:32):**
  - **Result:** Smooth Motion / No Motion (No Motion = như quay chân máy nếu shot vốn ít rung).
  - Méo/wobble → **Method** từ Subspace Warp đổi sang **Position, Scale, Rotation** ("kiểu gimbal"); vẫn méo → **Position** (nhẹ nhất).
  - **Framing:** thường để **Stabilize, Crop, Auto-scale**; Stabilize Only để xem nó làm gì; Stabilize, Crop để tự scale; **Synthesize Edges** = tự vẽ mép (hợp cảnh ít chi tiết, dễ ra artifact).
  - **Advanced > Detailed Analysis** (chậm hơn, thường tốt hơn).
  - Người chuyển động làm hỏng: mask người suốt shot (track mask forward) → **Invert** → nest → Warp + Detailed Analysis → vào nest bật lại người (ví dụ ở Premiere).
- **Stabilize Motion khoá vào mặt (11 @2:36–3:13):** Tracker panel → **Stabilize Motion** → đặt target vào **mắt** (vùng tương phản) → Analyze Forward → **Apply** → scale lên che viền đen ⇒ khung hình "dính" vào mặt diễn viên (kiểu Guy Ritchie).
- **Nguồn:** 11 — tờ khung 11 (0:40 thông số Warp, 0:53 menu Method, 2:05 mask người, 2:55 Tracker panel).

---

## 4. Tự động hoá được không

### 4.1 Bảng phân loại

| Việc | ExtendScript (AE 2027) | Bắt buộc tay trong AE | Làm thay bằng Python / Blender rồi đẩy keyframe vào AE |
|---|---|---|---|
| Tạo comp khớp clip, import, đặt 3D, motion blur, shutter angle, blend mode, Auto-Orient, parent, track matte | **Có**: `layer.threeDLayer`, `layer.motionBlur`, `comp.motionBlur`, `comp.shutterAngle = 100`, `layer.blendingMode = BlendingMode.SCREEN`, `layer.autoOrient = AutoOrientType.CAMERA_OR_POINT_OF_INTEREST`, `layer.parent`, `layer.setTrackMatte(m, TrackMatteType.ALPHA_INVERTED / LUMA_INVERTED)` | — | — |
| Áp 3D Camera Tracker | Áp effect được (`addProperty(matchName)`); AE tự phân tích nền | **Chọn điểm, Set Ground Plane and Origin, Create Camera/Solid** = thao tác chuột phải trong viewer → **tay** | **Blender Movie Clip Editor (libmv)**: track + Solve Camera Motion → xuất camera sang AE bằng add-on "Export: Adobe After Effects (.jsx)" (**cần kiểm** add-on/extension có trong bản Blender đang cài). Hoặc COLMAP. |
| Sau khi có camera: đặt placeholder, copy Position/Orientation, normalize (parent camera vào null ground, Orientation 270,0,0, scale) | **Có** (đọc/ghi transform, parent, `valueAtTime`) | — | — |
| Track Motion (point) Analyze | Chưa chắc có lệnh chạy Analyze từ script → coi là **tay** | Đặt điểm + Analyze + Edit Target | **OpenCV**: `cv2.calcOpticalFlowPyrLK` hoặc `cv2.TrackerCSRT` → (x,y) mỗi frame; 2 điểm → rotation = `atan2`, scale = tỉ lệ khoảng cách → JSON → script ghi vào **Null** bằng `prop.setValuesAtTimes(times, values)` |
| Mocha planar track + Create Track Data + Apply Export | **Không** (GUI riêng của Boris FX) | Toàn bộ | **OpenCV**: feature (ORB/AKAZE/SIFT) + `cv2.findHomography(..., cv2.RANSAC)` so với **frame tham chiếu** (không cộng dồn frame→frame để khỏi drift) + mask loại tay → `cv2.perspectiveTransform` 4 góc → keyframe **Corner Pin** bằng script |
| Corner Pin từ dữ liệu ngoài | **Có**: `addProperty("ADBE Corner Pin")`, 4 thuộc tính góc ghi bằng `setValuesAtTimes` | — | (nguồn dữ liệu = dòng trên) |
| Roto Brush | **Không** (vẽ nét tay) | Toàn bộ | **RVM** (đã có trong pipeline Việt) / SAM 2 → matte ProRes → `setTrackMatte` |
| Face Tracking (Detailed Features) | Chưa chắc chạy được từ script → coi là **tay** | Mask + Method + Track | **MediaPipe Face Landmarker** (478 điểm/frame) → JSON → keyframe null "mũi", "mắt", "đỉnh đầu" bằng script; pick-whip thay bằng expression trỏ vào null |
| Stabilize Motion khoá mặt | Analyze = tay | Analyze + Apply | MediaPipe/OpenCV lấy tâm mặt (+ góc 2 mắt) → script đặt **Anchor Point = điểm mặt, Position = tâm comp** (+ Rotation ngược) → khoá mặt hoàn toàn bằng code |
| Warp Stabilizer | Áp effect + đặt thông số được; phân tích tự chạy nền | Chờ phân tích, xem kết quả | ffmpeg `vidstab` (2 bước detect/transform) nếu chỉ cần làm mượt |
| Keylight + Key Cleaner + Advanced Spill Suppressor | Áp + đặt Screen Colour được | Soát matte bằng mắt | — |

### 4.2 matchName (độ chắc chắn)
- Corner Pin: `ADBE Corner Pin` — khá chắc. Thuộc tính góc: `ADBE Corner Pin-0001…0004` (UL/UR/LL/LR) — chưa chắc, kiểm lại.
- Warp Stabilizer: `ADBE SubspaceStabilizer` — khá chắc.
- Grid: `ADBE Grid` — khá chắc. Bulge: `ADBE Bulge` — khá chắc.
- Keylight 1.2: `Keylight 906` — khá chắc. Key Cleaner / Advanced Spill Suppressor — chưa chắc.
- 3D Camera Tracker: `ADBE 3D Tracker` — **chưa chắc**.
- Roto Brush & Refine Edge: có thể `ADBE Samurai` — **chưa chắc**.
- Mocha AE (Boris FX): **chưa chắc**.
- Nhóm Motion Trackers của layer: có thể `ADBE MTrackers` — **chưa chắc**.
- Cách kiểm chắc chắn (chạy 1 lần, chỉ đọc):
  ```js
  var f = new File("C:/temp/ae_effects.txt"); f.open("w"); f.encoding = "UTF-8";
  for (var i = 0; i < app.effects.length; i++) {
    var e = app.effects[i];
    if (/track|corner|stabil|mocha|roto|key|spill|grid|bulge/i.test(e.displayName))
      f.writeln(e.displayName + " | " + e.matchName + " | " + e.category);
  }
  f.close();
  ```

### 4.3 Kết luận tự động hoá
- **Khâu phân tích (solve camera, Mocha, roto, face track)** trong AE = tay. Muốn chạy không người: chuyển phân tích ra **Python (OpenCV / MediaPipe / RVM) hoặc Blender**, AE chỉ nhận keyframe + matte.
- **Khâu sau phân tích** (placeholder, copy P/R, normalize, Corner Pin keyframe, null + parent, motion blur, blend, track matte) = script được hết, đưa vào kit (vd `kitTrack.jsx`).
- Quy trình lai đề xuất: Việt (hoặc Claude bấm tay khi được phép) làm 3D Camera Tracker → Create Null and Camera; phần còn lại script chạy.

---

## 5. Mười luật vàng

- **A1 — Quay để track.** Không lia giật, shutter nhanh, có sàn + tường/kết cấu tương phản, không zoom, khoá AE/AF, tắt chống rung nếu được. Footage tốt quyết định 80 % (01, 02, 04).
- **A2 — Đọc Average Error trước khi tạo camera.** Mục tiêu < 1 px (07); > 1 px → Detailed Analysis, chỉnh Shot Type / Solve Method, xoá điểm trên vật chuyển động, track lại (01, 02).
- **A3 — Điểm tốt hơn điểm nhiều.** Scrub, xoá điểm nhấp nháy / điểm đỏ / điểm trên người trước khi Create Camera (07, 10).
- **A4 — Ground plane từ ≥ 3 điểm không thẳng hàng**, chỉ Set Ground Plane and Origin khi target trông nằm phẳng thật (Jake dùng 7 điểm) (01).
- **A5 — Luôn dựng placeholder trước:** Solid + Grid để kiểm trượt và giữ vị trí; graphic thật là precomp, copy Position + Orientation sang (02, 04).
- **A6 — Track đổ vào Null, không đổ thẳng vào chữ/graphic** (07, 10).
- **A7 — Mặt phẳng là việc của Mocha.** Track phần không đổi cùng mặt phẳng (vỏ máy), loại màn hình bằng X+, vật che = layer nằm TRÊN; drift thì sửa nguyên nhân, không kéo surface (06, 10).
- **A8 — Corner Pin đổ lên solid cỡ comp → precomp "actual size" theo độ phân giải màn hình thật** (iPhone 1170×2532); layer nhận Corner Pin phải đúng cỡ clip (05, 06).
- **A9 — Hoà trộn mới ra "thật":** motion blur comp + layer, shutter angle khớp (Jake 100), màu lấy từ cảnh, anchor ở đáy + Auto-Orient Towards Camera cho asset 2D (01, 03, 04).
- **A10 — Sửa chỗ hỏng, dùng công cụ thông minh.** Xoá vài frame lỗi thay vì track lại cả đoạn; chọn điểm hình học thay vì điểm loá; roto thì dùng Roto Brush 3 / SAM 2 / RVM thay vì vẽ tay hàng giờ (10).

---

## 6. Áp dụng cho Việt (talking-head / SaaS ad dọc 9:16) — 5 kỹ thuật đáng giá nhất

1. **Chữ đi sau người (occlusion)** — T10: matte người đặt trên chữ. Pipeline Việt đã có RVM → giữ, Roto Brush 3 dùng để vá tóc/tay khi RVM hụt. Kết hợp T9 (motion blur) cho chữ có chuyển động.
2. **Thay màn hình điện thoại/laptop bằng UI MagentX** — T11–T13: Mocha + Corner Pin + precomp "actual size" (1170×2532 hoặc 1080×1920 tuỳ máy). Đây là kỹ thuật "ra tiền" nhất cho SaaS ad: quay tay cầm điện thoại màn hình xanh có dấu → dán bản demo app thật.
3. **UI/HUD nổi quanh bàn làm việc** — T4 + T5 (quy trình Keanu, footage iPhone dọc): 3D Camera Tracker → placeholder solid + Grid → precomp thẻ UI → copy P/R → blend Screen + glow + motion blur. Hợp style "Apple Vision Pro" / kính MagentX.
4. **Bám đầu / mặt người nói** — T17 (Face Track Points pick-whip) và T18 (Stabilize Motion khoá mặt): chữ quanh đầu, quầng sáng, nhãn chỉ vào mặt; hoặc hiệu ứng face-lock cho hook. Bản tự động: MediaPipe → null.
5. **Callout bám vật bằng point tracker 2 điểm → Null** — T15/T16: rẻ, nhanh, đủ cho mũi tên/nhãn chỉ vào sản phẩm, con trỏ giả.

Ghi chú 9:16: comp phải khớp đúng độ phân giải + fps của clip dọc (04, 06); overlay cho Mocha phải cùng tỉ lệ clip (05 xoay −90° vì clip ngang); chữ 3D trong scene đã normalize thì đặt ở tâm comp (960,540 với HD ngang; 540,960 với 1080×1920 — suy luận theo cùng nguyên lý).
