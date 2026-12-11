# B — CAMERA 3D + "MULTICAM" TRONG AFTER EFFECTS (học YouTube 15/11/2026)

> Học cho Việt (MagentX) để nâng tay AE. Mỗi video: đọc **transcript đầy đủ** + soi **tờ khung** (9 mốc, ảnh ở `B_camera3D\`). 2 video soi thêm khung độ phân giải gốc để chép expression / thông số (04, 11).
> Ký hiệu: **[V3 @5:45]** = video số 3, mốc 5:45. Dòng nào ghi *(suy ra)* là Claude tự suy từ kiến thức chung, không có video nào dạy trực tiếp → nhớ test lại.

---

## 0. Bảng nguồn

| # | Tiêu đề | Kênh | Link | Lượt xem | Dài | Tờ khung |
|---|---|---|---|---|---|---|
| 1 | After Effects 3D Camera Tutorial: Complete Guide to Motion, Depth & Control | Motion Science | https://www.youtube.com/watch?v=zgMHWFolli8 | 2,36 tr | 20:47 | `01_motionscience-camera-guide.jpg` |
| 2 | Working with Cameras in After Effects | School of Motion | https://www.youtube.com/watch?v=UE6diuZWlc4 | 255 N | 22:34 | `02_som-working-with-cameras.jpg` |
| 3 | Smooth Camera Movement in After Effects (Tutorial) | Bricks | https://www.youtube.com/watch?v=PdHYC0gqIPA | 1,09 tr | 23:03 | `03_bricks-smooth-camera-null-chain.jpg` |
| 4 | Advanced 3D After Effects Motion Graphics Tutorial (effector) | Stephan Zammit | https://www.youtube.com/watch?v=nE9l37cs8Fs | 758 N | 27:25 | `04_zammit-advanced3d-effector.jpg` (+ đọc expression trên khung gốc) |
| 5 | 3D Floating UI Animation in After Effects | Motion Designer | https://www.youtube.com/watch?v=cPBRUdTOEZ0 | 585 N | 8:30 | `05_motiondesigner-3d-ui-carousel.jpg` |
| 6 | 2D to 3D Projection mapping | Flat Pack FX | https://www.youtube.com/watch?v=ldfYFsDUspU | 840 N | 13:33 | `06_flatpack-camera-projection.jpg` |
| 7 | How to Create Viral Camera Switch | Bart_VFX | https://www.youtube.com/watch?v=CXzx8RVqHZQ | 17 N | 3:17 | `07_bartvfx-camera-switch.jpg` |
| 8 | Multi-Cam Edit Pro for After Effects Tutorial | aescripts + aeplugins | https://www.youtube.com/watch?v=z1ASY6qshrI | 3 N | 3:41 | `08_aescripts-multicam-edit-pro.jpg` |
| 9 | This New Advanced 3D Feature is CRAZY (3D Models, HDRI, Shadow Catcher) | Motion Nations | https://www.youtube.com/watch?v=wwsHGbZN6ZU | 179 N | 11:00 | `09_motionnations-advanced3d-glb-hdri.jpg` |
| 10 | Master 3D Glass Effect Motion Graphics in After Effects | Stephan Zammit | https://www.youtube.com/watch?v=FsyWSLoJ6P0 | 154 N | 23:52 | `10_zammit-3d-glass.jpg` |
| 11 | After Effects: Improved Depth Of Field | Motion Science | https://www.youtube.com/watch?v=7tW81v5azpk | 24 N | 8:23 | `11_motionscience-improved-dof.jpg` (+ đọc bảng Camera Options) |
| 12 | How to Switch Cameras in After Effects | Digidemy | https://www.youtube.com/watch?v=iIJNN5q7Y28 | 14 N | 3:13 | `12_digidemy-switch-cameras.jpg` |
| 13 | Create a 3D Scene from a Single Photo — PARALLAX | MDMZ | https://www.youtube.com/watch?v=7tVyu-rjHbg | 11,7 tr | 29:32 | `13_mdmz-parallax-single-photo.jpg` |
| 14 | Infinite Zoom After Effects Animation Tutorial | Ben Marriott | https://www.youtube.com/watch?v=WLKmHB0hK9Y | 221 N | 10:02 | `14_benmarriott-infinite-zoom.jpg` |

Ghi chú tìm kiếm: Video Copilot / Jake In Motion / ECAbrams không có video camera cơ bản nổi trong kết quả (Video Copilot chỉ ra Element 3D cũ) → thay bằng Motion Science, School of Motion, Bricks, Ben Marriott, Stephan Zammit, MDMZ.

---

## 1. Ba renderer 3D (chọn trước khi dựng)

| Renderer | matchName (`comp.renderer`) | Dùng khi | Ghi chú từ video |
|---|---|---|---|
| **Classic 3D** | `"ADBE Advanced 3d"` | Lớp phẳng 2.5D, camera projection bằng light transmission, DOF nhẹ, render nhanh | Projection [V6] dựa vào Material Options *Casts Shadows = Only* + *Light Transmission 100 %* — kỹ thuật thời Classic 3D *(chưa kiểm trên Advanced 3D)* |
| **Advanced 3D** (AE 2023+) | `"ADBE Calder"` | Extrude / bevel shape & text, model `.glb/.gltf/.obj`, Environment light HDRI, shadow catcher, kính | [V4 @4:36], [V9 @1:27], [V10 @2:03]. Có nút **Draft 3D** để xem nhanh [V10 @6:12] |
| Cinema 4D (cũ) | `"ADBE Ernst"` | Không dùng nữa | Theo kit của mình: ẩn DOF |

---

## 2. Thẻ kỹ thuật

### T1 · One-node vs Two-node camera + chọn tiêu cự
- **Trông thế nào:** One-node xoay quanh chính nó như máy cầm tay; two-node luôn "nhìn" vào Point of Interest nên khi dời máy thì tự quay theo (đẹp cho orbit logo).
- **Bước:** `Layer > New > Camera` (Ctrl+Alt+Shift+C) → *Type: One-Node / Two-Node Camera* → *Preset* theo mm. Đổi lúc nào cũng được (`Layer > Camera Settings`). Phím **C** xoay vòng các tool: Unified / Orbit / Track XY / Track Z; Unified dùng chuột 3 nút: trái = orbit, giữa = track XY, phải = track Z [V1 @5:26, V2 @12:09–15:31].
- **Số liệu thật:**
  - 15 mm = rất rộng (méo rìa, kiểu fisheye — "không hợp dự án corporate cần clean"); 80 mm = rất hẹp [V1 @2:56]. SOM để **~50 mm làm chuẩn** [V2 @6:44]. Bart dùng 35 mm cho UI dọc [V7 @0:24]; projection dùng 28 mm [V6 @1:52]; MDMZ 50 mm [V13 @14:45].
  - Zoom / Focal Length / Angle of View là 3 cách hiển thị cùng một thứ [V2 @5:05].
  - Công thức *(suy ra, khớp preset AE)*: `Zoom (px) = compWidth × focal(mm) / 36` (Film Size 36 mm đo ngang) → comp 1080×1920: 50 mm = **1500 px**; 35 mm = 1050 px; comp 1920 rộng: 50 mm = 2666,7 px.
- **Chọn loại:** one-node cho 3D photo, compositing, rung tay thật; two-node cho logo reveal / orbit có tâm [V2 @3:08–4:02].
- **Lỗi hay gặp:** two-node + wiggle chỉ trên Position → máy bị "lắc đầu" quanh POI vì POI đứng yên *(suy ra)* → wiggle trên null cha.
- **Nguồn:** V1 0:48–7:27, V2 1:16–6:52.

### T2 · Camera rig bằng null (orbit null + chuỗi null)
- **Trông thế nào:** chuyển động máy nhiều lớp mượt, không giật giữa các nhịp; có lớp chuyển động phụ (secondary) chồng lên.
- **Bước — Orbit null (Motion Science):** chọn camera → `Layer > Camera > Create Orbit Null` → camera được parent vào null đặt giữa cảnh. Key camera xoay **Z**, key orbit null xoay **Y** → chuyển động "thú vị" [V1 @13:08–13:50].
- **Bước — Chuỗi null (Bricks, không cần camera layer):** mỗi nhóm UI parent vào 1 null (3D + motion blur bật cả null) → mỗi **cú máy mới = 1 null mới làm cha của null trước** (null2 → null3 → null5 → null6 → null7…). Zoom = Position **Z** của null; pan = X [V3 @2:16, 5:30, 7:03, 11:17].
- **Mẹo vàng (Bricks):** *"key null mới TRƯỚC khi chuyển động trước kết thúc"* → các cú máy gối lên nhau → liền mạch [V3 @5:45, 7:16, 12:25].
- **Mẹo phụ:** `Separate Dimensions` cho Position camera để key X/Y/Z riêng [V1 @9:25]; Convert Vertex Tool kéo tay cầm bezier cho motion path cong; `Layer > Transform > Auto-Orient > Orient Along Path` để máy nhìn theo đường đi [V1 @10:08–10:55]. Bật **Proportional Grid** để căn chữ vào tâm khi zoom [V3 @6:09, 11:42]. Dùng *Custom View* để tìm layer bị lẫn sau lưng [V3 @8:28].
- **Nguồn:** V1, V3 (tờ khung 03: 2:25 parent null, 5:52 key gối nhau, 8:35 custom view).

### T3 · Easing camera trong Graph Editor
- **Trông thế nào:** máy "bung – trôi – đậu", không đều đều.
- **Bước:** chọn key → F9 (Easy Ease) → Graph Editor → **Speed Graph** → kéo tay cầm influence.
  - Vào cảnh: kéo **tay phải vào** (đầu nhanh, cuối chậm dần) [V3 @3:56, 4:56].
  - "Mid graph" (đỉnh tốc độ ở giữa) cho cú camera switch [V7 @0:49].
  - **Spin transition qua cú cắt:** đoạn trước cắt = bắt đầu chậm nhất có thể rồi **tăng tốc mãi không hãm** (tay trái kéo hết vào, tay phải cũng kéo để không chậm lại) → cắt đúng lúc max tốc độ → đoạn sau cắt = **ngược lại** (nhanh nhất rồi hãm dần), cùng hướng xoay [V3 @18:25–18:40, 20:24–20:49]. Khớp luật "đỉnh tốc độ đúng frame cắt" trong gu Việt.
- **Số liệu:** UI stagger 2–3 frame/lớp [V3 @10:42]; carousel stagger 5 frame (Page Down ×5) [V5 @7:44].
- **Nguồn:** V1 @11:18–12:53, V3, V5 @6:33, V7.

### T4 · Depth of Field + rack focus
- **Trông thế nào:** chỉ phần đang nói tới nét, còn lại nhoè; tiêu điểm "lướt" qua từng ô UI.
- **Bước:** Camera › Camera Options › **Depth of Field: On** (hoặc tick trong Camera Settings) → chỉnh **Focus Distance**, **Aperture**, **Blur Level** [V1 @17:37, V2 @7:53].
  - Aperture = độ mỏng vùng nét (cao → chỉ "một lát" mỏng nét) [V2 @8:25]. Blur Level = độ nhoè, 100 % = nhoè tự nhiên theo preset [V1 @18:07].
  - Xem *2 Views*, Top: đường focus plane hiện trên sơ đồ, kéo Focus Distance thấy nó tiến/lùi [V11 @3:10].
- **Số liệu thật (đọc trên khung V11 @2:35):** Zoom **4266 px (25,4° H)**, Focus Distance mặc định **4264 px** (≈ zoom), Aperture mặc định **347,3 px**, Blur Level **100 %**, Iris Shape *Fast Rectangle*. Camera xoay Y **25°** cho góc nghiêng UI [V11 @0:57]. Muốn nhoè mạnh: Aperture **2500** (Blur 100 %) ≈ Aperture **1000** + Blur **200 %** [V11 @2:32, 5:19].
- **Rack focus:** key Focus Distance mỗi **~1 s** (1:12 → 2:12 → 4:12 → 5:04), Easy Ease, lần lượt Username → Password → Login [V11 @3:51–4:45].
- **Iris:** làm việc bằng *Fast Rectangle* (nhanh); các shape khác đẹp hơn nhưng chậm → đổi sang **Hexagon / Heptagon** lúc render cuối [V1 @18:16, V2 @10:58–11:22, V11 @5:57–7:13].
- **Lỗi hay gặp:** chữ chính hơi mờ vì đoán focus bằng mắt — SOM "thấy suốt trên mạng, phát bực" → dùng *Set Focus Distance to Layer* [V2 @16:39–17:04]. DOF bật làm projection bị nhoè → tắt DOF khi dựng projection [V6 @9:18].
- **Nguồn:** V1, V2, V11 (tờ khung 11).

### T5 · Expression link focus (autofocus)
- **Lệnh có sẵn** `Layer > Camera >` [V1 @18:45–19:33, V2 @16:39–17:45]:
  - *Link Focus to Point of Interest* — focus = khoảng cách tới POI.
  - *Link Focus Distance to Layer* — chọn camera + layer đích → autofocus theo layer khi nó bay trong 3D.
  - *Set Focus Distance to Layer* — đặt 1 lần tại thời điểm hiện tại (không bám).
- **Expression tương đương** *(bản chuẩn cộng đồng, viết tay được bằng script; AE tự sinh bản của nó khi dùng lệnh menu)*:
```js
// Focus Distance -> link tới POI (camera 2 nút, không có cha)
length(transform.pointOfInterest, transform.position)
```
```js
// Focus Distance -> bám layer "FOCUS" (chạy cả khi camera có null cha, 1 hay 2 nút)
var tgt = thisComp.layer("FOCUS");
var v1 = tgt.toWorld(tgt.anchorPoint) - toWorld([0,0,0]);
var v2 = toWorldVec([0,0,1]);
dot(v1, v2);
```
- **Mẹo:** dùng 1 null "FOCUS" 3D làm đích, key null đó thay vì key số Focus Distance → rack focus dễ chỉnh.

### T6 · Camera shake bằng wiggle (có slider điều khiển)
- **Expression chép từ video:**
```js
wiggle(5, 25)            // V1 @13:53 — đặt trên Position camera: "cảm giác cầm tay"
```
```js
wiggle(1.3, 15)          // V7 @2:27 — trên effect Transform (Position) của adjustment layer "wiggle"
```
- **Bản có slider (V1 @14:22–15:13):** Null → Effect › Expression Controls › Slider ×2, đổi tên *Frequency*, *Amplitude* → pick-whip số 5 và 25 vào slider → key slider để bật/tắt rung theo nhịp:
```js
freq = thisComp.layer("CAM_SHAKE").effect("Frequency")("Slider");
amp  = thisComp.layer("CAM_SHAKE").effect("Amplitude")("Slider");
wiggle(freq, amp)
```
- **Mẹo (Bart):** để wiggle trên **adjustment layer phía trên** (Transform effect) chứ không trên camera → khi cắt sang camera khác, rung vẫn liền mạch [V7 @2:37].
- **Lỗi:** số thấp = rung tinh, số cao = rung mạnh [V1 @15:27]. Với gu Apple-clean: 5/25 là quá mạnh; 1–1,5 Hz / 5–15 px là trần *(suy ra)*.

### T7 · Motion blur & shutter
- Bật công tắc Motion Blur từng layer **và** nút Motion Blur của comp [V1 @16:20, V2 @19:31, V13 @24:34].
- Mức blur: `Composition Settings > Advanced` → Shutter Angle / Shutter Phase / Samples Per Frame / Adaptive Sample Limit [V1 @16:31]. **180°** = mặc định phim thật; AE cho vượt 360° (tới 720°) [V2 @20:09–20:47].
- SOM: *"đừng lạm dụng motion blur"* — luyện animation sạch trước [V2 @21:10].

### T8 · UI fly-through (bay máy xuyên qua giao diện)
- **Trông thế nào:** desktop trượt vào từ dưới → zoom vào chữ đầu câu → pan theo chữ đang hiện → spotlight search bật lên → lùi máy lộ lưới video player → spin chuyển cảnh sang trang X [V3 @0:00].
- **Bước:** thiết kế UI từng màn (Illustrator/Photoshop) → import *Composition – Retain Layer Sizes, editable layer styles* → comp 1920×1080 **30 fps** → mỗi màn 1 null → **animate UI trước, camera sau** [V3 @2:48] → chuỗi null (T2) + easing (T3).
  - Lớp ở xa/che khuất: đẩy **Z gần máy hơn** cho ra khỏi khung → khi lùi máy sẽ tự lộ ra kèm **parallax** [V3 @14:52–15:13]. *"Trong 3D, thứ tự layer trên timeline không quan trọng, ai che ai là do Z"* [V3 @14:33].
  - Gọn timeline: Ctrl+Shift+D tách layer ở điểm cắt, xoá phần thừa [V3 @17:22–17:44].
  - Text preset "Text Style", Animator Position **40** [V3 @3:22, 22:02].
- **Nguồn:** V3 (tờ khung 03).

### T9 · Vòng thẻ 3D (carousel) — "3D floating UI"
- **Trông thế nào:** 6 thẻ bo góc xếp thành vòng tròn 3D, quay theo cú vuốt tay (gắn vào thẻ nhớ tay đang cầm) [V5 @0:03].
- **Bước:** Window › Tracker › *Track Motion* điểm trên vật → null "tracking information" → *Edit Target* → Apply [V5 @0:34–1:22]. Precomp mỗi thẻ **1080×1920**, mask rounded-rect làm track matte [V5 @1:54–2:57]. Thẻ scale **50 %** → null "rotation controller" 3D, **Position Z = 500** → parent từng thẻ, **Y Rotation = 360/6 = 60°** cộng dồn (0, 60, 120…) → controller parent vào null tracking [V5 @4:06–5:38]. Key Y Rotation khớp nhịp vuốt, F9 + Speed Graph [V5 @5:47–6:50]. Intro: Position Y + Opacity, stagger 5 frame [V5 @7:05–7:52]. Motion blur.
- **Ứng dụng MagentX:** vòng thẻ tính năng / testimonial quay quanh đầu người nói (thay tay = head track).

### T10 · 2.5D parallax từ 1 ảnh tĩnh
- **Bước Photoshop:** tách lớp bằng Pen / Magic Wand (tolerance ~70) / Quick Selection; **lớp nền đỏ** bên dưới để soát sót [V13 @4:26]; Clone Stamp vá phần bị che; thử Content-Aware Fill trước [V13 @5:41, 10:15].
- **Bước AE:** import PSD *Composition – Retain Layer Sizes* + Merge Layer Styles [V13 @14:06] → bật 3D tất cả → camera **50 mm** [V13 @14:45] → 2 Views (Top) [V13 @14:53].
  - Lớp xa: tăng Z rồi **tăng Scale bù** cho lấp khung [V13 @15:32–16:19]. Công thức bù *(suy ra)*: camera mặc định đứng ở `z = −Zoom` → layer dời ra sau `d` px cần scale `(Zoom + d) / Zoom × 100 %` để giữ nguyên kích thước.
  - Mặt đất: Anchor lên mép trên, **X Rotation −90°**, kéo Scale Y, rồi **Corner Pin** kéo 2 góc dưới về góc khung để hết méo [V13 @17:06–19:05].
  - Vật đứng (cây, người): Anchor ở **chân vật** chạm đất, dời Z, scale nhỏ lại cho khớp chỗ cũ; copy Position để 2 cây cùng độ sâu; khớp bóng giày/chân ghế [V13 @20:02–23:05].
  - Vật chuyển động (tàu): precomp + null, motion blur [V13 @23:28–24:50]. Bóng giả: duplicate, X Rot 90°, Fill đen, **Soft Light, Opacity 40 %** [V13 @26:12–26:42].
  - Camera: key Position Z dolly vào trong ~7 s [V13 @25:08]. Lớp xa thêm Gaussian Blur **≤ 10** [V13 @27:57–28:14].
- **Nguồn:** V13 (tờ khung 13).

### T11 · Camera projection (projection mapping)
- **Trông thế nào:** ảnh hành lang/đường phẳng thành không gian thật, máy dolly "đi vào trong" ảnh [V6 @0:05, 11:05].
- **Bước:** comp 1080p 25 fps, camera **28 mm** [V6 @1:09–1:52] → solid trắng + Effect › Generate › **Grid** để căn → dựng hộp: sàn, trần, 2 tường, mặt cuối (xoay 90°, chỉnh Z, scale cho khít mép) [V6 @2:17–5:14].
  - Material Options của các mặt: **Casts Shadows Off · Light Transmission 0 % · Accepts Shadows On · Accepts Lights Off** [V6 @3:16–3:27].
  - Light: **Spot, Intensity 100 %, Cone Angle 180°, Cone Feather 0 %, màu trắng, Casts Shadows On, Shadow Darkness 100 %** [V6 @7:21–7:55].
  - Copy Position camera → dán vào light và vào layer ảnh (3D) → đẩy ảnh ra trước máy một chút, scale xuống ~**1 %** rồi chỉnh lại cho phủ khung [V6 @8:21–9:18]. **Tắt DOF** camera.
  - Ảnh: **Casts Shadows = Only, Light Transmission = 100 %** → ánh sáng chiếu ảnh lên hộp [V6 @10:02–10:18].
  - Key Position + Point of Interest, Z track tool dolly vào [V6 @10:49].
- **Lỗi:** đường kẻ ở mép = 2 mặt không khít → scale mặt lên chút [V6 @11:40–12:00]. Ảnh đường phố chỉ cần 2 mặt (sàn + trần) [V6 @12:24].

### T12 · Advanced 3D: extrude / bevel + rig đèn
- **Bước (V4):** shape rounded-rect **160 px, Roundness 20**, nhân lưới, bật 3D → comp renderer **Advanced 3D** → Geometry Options: **Bevel Style = Convex**, Bevel Depth, **Extrusion Depth** [V4 @1:41–5:09].
- **Đèn:** Point light, giảm Radius, **Intensity ~200 %**, parent vào null "Effector" → đèn đi theo vật kích hoạt; thêm 2 point light đứng yên cường độ rất thấp (~1 %) để tạo khối [V4 @5:17–6:45].
- **Xem nhanh:** bật **Draft 3D** [V10 @6:12].
- **Mẹo (V10):** anchor Z = **½ Extrusion** (extrude 150 → anchor Z 75) để xoay quanh tâm khối [V10 @2:42].

### T13 · Advanced 3D: model GLB + HDRI + shadow catcher
- **Bước (V9, AE 25.1):** Composition Settings › 3D Renderer › **Advanced 3D** → import `.glb/.gltf/.obj` → kéo vào comp → *Make it comp size* [V9 @0:46–2:14].
  - Bám footage: 3D Camera Tracker → chọn điểm → *Create Solid and Camera* → Shift + pick-whip model vào solid (snap) rồi bỏ parent [V9 @2:31–3:34].
  - Ánh sáng: HDRI `.exr` (Poly Haven) → `Layer > New > Light`, **Light Type = Environment** → Source = layer HDRI (ẩn layer HDRI) → xoay X/Y env light cho hướng sáng khớp cảnh [V9 @4:04–5:22].
  - Bóng: solid làm **shadow catcher** → Material Options **Accepts Shadows = Only** [V9 @5:38–6:13]. Không thấy bóng → Renderer Options › **Fit to Scene** [V9 @6:21–6:38]. Shadow Darkness chỉnh trên env light [V9 @7:52].
  - Bóng tiếp xúc (contact) giả: shape vẽ tay + Gaussian Blur (bỏ *Repeat Edge Pixels*) + blend **Overlay**, key path [V9 @7:01–7:42].
  - Phòng ánh hồng → nhuộm màu env light hồng cho khớp, rồi grade [V9 @9:55–10:18].

### T14 · Kính 3D (glass card / glass object)
- **Trông thế nào:** khối kính trong suốt, viền sáng (rim light), khúc xạ tách màu (dispersion), chữ phía sau bị méo + nhoè qua kính [V10 @0:25, 23:00].
- **Bước (V10):**
  1. Rounded-rect **Roundness 300** (= tròn, sau giảm thành chữ nhật), 3D, Advanced 3D, **Extrusion 150**, anchor Z 75 [V10 @1:17–2:49].
  2. **Opacity 7 %**, Bevel Convex **Depth 10**, Material: **Diffuse 100 %, Specular Intensity 27 %, Specular Shininess 65 %** [V10 @2:57–3:39].
  3. ~7 point light quanh khối: **Radius 500, Falloff Distance 2000, Falloff = Inverse Square Clamped, Intensity ~30 %** → tạo các đường phản chiếu trên mép [V10 @3:54–5:41]. Key xoay khối để bắt sáng.
  4. Precomp, copy đèn ra comp ngoài, bật **Continuously Rasterize** cho layer precomp → nó nhận đèn của comp ngoài [V10 @6:35–7:21].
  5. Nhân 3 bản R/G/B, dời đèn bản G và B lệch phải → **Channel Mixer** giữ 1 kênh mỗi bản → blend **Screen** = tách màu [V10 @7:30–10:56].
  6. **Displacement Map** ngang: G **5**, B **10–15**, R **30** (dọc 0) [V10 @11:19–12:18].
  7. Viền: Glow (Alpha, threshold 0, radius **75**) → Set Matte → Tint (đảo đen/trắng) → Curves S → làm Luma matte; nhóm 2 matte đảo, cả hai **Opacity 50 %** [V10 @13:04–15:38].
  8. Rim light: adjustment + **CC Light Sweep** (Sweep Intensity 0, Edge Thickness max) + bản 2 (Edge Thickness 1, Sweep Intensity ~10) + nhân đôi cho phía đối diện → Curves → **Matte Choker** [V10 @15:53–18:10].
  9. **Project 16 bpc** để hết vằn (banding) [V10 @18:18].
  10. Chữ sau kính: kính blend Screen (+ bản Normal giảm opacity) → adjustment Displacement Map lấy layer kính làm map + **Fast Box Blur 5** dùng track matte = kính [V10 @21:59–23:27].
- **Ghi chú:** kit mình đang render kính bằng Blender Cycles (memory BẬT ĐÈN) — cách V10 thuần AE, đủ cho thẻ kính phẳng / viên kính nhỏ, nhanh hơn.

### T15 · Effector / proximity (vật bay qua, lưới phản ứng)
- **Trông thế nào:** quả cầu sáng lướt qua lưới ô 3D → ô gần nó nhô lên / đổi màu / phát animation [V4 @0:25–1:27].
- **Bước:** null 3D tên **"Effector"** (tên phải đúng) + Slider *Radius*, *Radius Strength*, *Scale To*, 3D Point *Position XYZ*, Color *Color From*, *Color To* [V4 @4:04, 7:17–8:37] → dán expression vào Position / Scale / Fill Color của ô → `Edit > Copy Expression Only` rồi dán hàng loạt (Fill color phải dán từng layer → nên gắn trước khi nhân bản) [V4 @11:28–12:51].
- **Số liệu:** Radius **500**, Radius Strength **0** (gradient mượt) … 400, Scale To **50** (co) hoặc 110 (phồng), Position Z **−100** (hút) / **+100** (đẩy) [V4 @13:08–15:41].
- **Expression chép nguyên văn từ màn hình [V4 @9:50]:**
```js
// Position (ô lưới)
var p1 = thisLayer.transform.position;
var p2 = thisComp.layer("Effector").transform.position;
var RadiusStrength = thisComp.layer("Effector").effect("Radius Strength")(1);
var Radius = thisComp.layer("Effector").effect("Radius")(1);

var MoveX = thisComp.layer("Effector").effect("Position XYZ")(1)[0];
var MoveY = thisComp.layer("Effector").effect("Position XYZ")(1)[1];
var MoveZ = thisComp.layer("Effector").effect("Position XYZ")(1)[2];

var d = length(p1, p2);

var x = linear(d, Radius, RadiusStrength, MoveX, 0);
var y = linear(d, Radius, RadiusStrength, MoveY, 0);
var z = linear(d, Radius, RadiusStrength, MoveZ, 0);

var xPos = p1[0]+x;
var yPos = p1[1]+y;
var zPos = p1[2]+z;
[xPos,yPos,zPos];
```
```js
// Color (Fill › Color) [V4 @16:47]
var p1 = thisLayer.transform.position;
var p2 = thisComp.layer("Effector").transform.position;

var ColorFrom = thisComp.layer("Effector").effect("Color From")(1);
var ColorTo = thisComp.layer("Effector").effect("Color To")(1);

var RadiusStrength = thisComp.layer("Effector").effect("Radius Strength")(1);
var Radius = thisComp.layer("Effector").effect("Radius")(1);

var d = length(p1, p2);

var t = linear(d, Radius, RadiusStrength, 0, 1);

var r = linear(t, 0, 1, ColorTo[0], ColorFrom[0]);
var g = linear(t, 0, 1, ColorTo[1], ColorFrom[1]);
var b = linear(t, 0, 1, ColorTo[2], ColorFrom[2]);

[r, g, b, 1];
```
```js
// Opacity (phần nhìn thấy trên khung; dòng pos1 bị che, suy ra = thisLayer.transform.position)
var pos2 = thisComp.layer("Effector").transform.position;
var ValueFrom = transform.opacity;
var ValueTo = thisComp.layer("Effector").effect("Opacity To")(1);
var RadiusStrength = thisComp.layer("Effector").effect("Radius Strength")(1);
var Radius = thisComp.layer("Effector").effect("Radius")(1);
var d = length(pos1, pos2);
var finalValue = linear(d, Radius, RadiusStrength, ValueTo, ValueFrom);
[finalValue];
```
```js
// "2D to 3D Position" — layer 2D (quả cầu sáng) bám theo null 3D, không bị đèn ảnh hưởng [V4 @16:53]
temp = thisComp.layer("Effector").toComp([0,0,0]);
[temp[0], temp[1]]
```
- Trigger animation theo khoảng cách cần plugin Mega Motion (trả phí) [V4 @21:06] — bỏ qua; tự viết được bằng `linear(d,…)` đưa vào time remap / slider *(suy ra)*.

### T16 · Multicam kiểu AE #1 — nhiều camera layer, cắt bằng in/out
- **Quy tắc:** AE dùng camera **trên cùng đang "sống" tại playhead** → nhiều camera trong 1 comp = cắt góc máy bằng cách trim in/out [V1 @4:47–5:04 "pro tip: dùng Active Camera để tạo cú cắt"].
- **Cách A:** tạo camera mới, kéo điểm vào (in) tới playhead → từ đó AE chuyển sang camera mới; camera mới cũng key được [V12 @0:34–1:48].
- **Cách B:** chọn camera → `Edit > Split Layer` (**Ctrl+Shift+D**) → nửa sau là "Camera 2" độc lập, xoá key thừa và đặt góc mới [V12 @1:56–2:51]. Shift để snap playhead vào đầu layer.
- **Nguồn:** V1, V12 (tờ khung 12).

### T17 · Multicam kiểu AE #2 — "camera switch" viral (giả nhiều góc máy)
- **Trông thế nào:** trang UI / IG dọc 9:16 — máy đang trôi thì **cắt cứng** sang khung khác (gần hơn, lệch trái/phải), nhịp nhanh, có rung nhẹ, motion blur [V7 @0:00].
- **Bước:** One-node camera **35 mm** → null "cam control" (3D) làm cha → key null **dời xuống** + Easy Ease + **mid graph** [V7 @0:24–0:57] → tới chỗ cắt: chọn camera, **Ctrl+Shift+D** → mở Transform của nửa sau, đổi Position (zoom vào / dời X/Y) = góc máy mới [V7 @0:57–1:23] → lặp lại: duplicate cam control, xoá key cuối, parent, đảo hướng [V7 @1:31–1:54].
  - Adjustment "posterize time" → **Posterize Time 15 fps** (giật kiểu stop-motion) [V7 @2:03].
  - Adjustment "wiggle" (dưới posterize) + Transform effect, Position `wiggle(1.3,15)` [V7 @2:27].
  - Chữ 3D đặt trong không gian để mỗi cú cắt lộ phối cảnh khác [V7 @2:53].
- **Lưu ý gu Việt:** posterize 15 fps hợp style edgy, **không** hợp Apple-clean → bỏ posterize, giữ cắt + motion blur.

### T18 · Multicam thật (nhiều máy quay) — Premiere → AE
- **Quy trình chuẩn:** làm *Multi-Camera Source Sequence* trong **Premiere** (sync theo audio) → nếu cần hiệu ứng thì `Replace/Edit in After Effects` qua Dynamic Link [V8 @0:14, 1:34–1:43].
- **Tự động cắt theo người nói (script Multi-Cam Edit Pro, aescripts):** Premiere *Text panel* transcribe → sửa tên speaker → bật *Follow active monitor* → **Export transcript .txt** → Premiere: chuột phải multicam sequence → *Edit in After Effects* → AE: đổi tên layer video/audio **trùng tên speaker** → chạy script, gán màu, nạp .txt → **Run Transcript Cut** → script đọc timecode, tự cắt layer theo người đang nói → lưu, quay về Premiere [V8 @0:27–3:16].
- **Ý cho mình** *(suy ra)*: làm được bản riêng không cần mua — đọc mốc câu từ PhoWhisper (đã có trong pipeline) → ExtendScript đặt inPoint/outPoint của layer góc A/B (hoặc segment punch-in) theo câu.

### T19 · Infinite zoom (Exponential Scale)
- **Bước (V14):** null "master scale" đặt đúng **tâm điểm zoom** → parent precomp → key Scale **100 % → ~6000 %** trong **2,5 s** [V14 @0:42–1:34] → bật **Continuously Rasterize** cho precomp vector [V14 @1:42] → chọn 2 key › `Keyframe Assistant > Exponential Scale` (AE bake 1 key mỗi frame → tốc độ zoom đều về cảm giác) [V14 @2:04–2:28] → duplicate precomp, bỏ parent, **tại frame cuối vòng** chỉnh cho bản sao khớp kích thước bản đầu rồi parent lại → lặp liền [V14 @2:45–3:10]. Lệch thời gian bản sau bằng marker / trượt layer để animation bên trong nối tiếp [V14 @5:11–5:51].
- **Hoàn thiện:** hạt bằng mask feather + blend **Dissolve**; Turbulent Displace **Size 2, Amount 30**; Posterize Time **12,5 fps**; comp xuất cuối nhỏ hơn (1080×1080) để mịn hạt [V14 @5:59–9:31].
- **Expression thay cho Exponential Scale** *(suy ra; không bake key, sửa thời gian dễ)*:
```js
var t0 = key(1).time, t1 = key(2).time;
var s0 = key(1).value[0], s1 = key(2).value[0];
var s = Math.exp(linear(time, t0, t1, Math.log(s0), Math.log(s1)));
value.length == 3 ? [s, s, s] : [s, s];
```

### T20 · Giả góc máy thứ 2 cho talking-head dọc 9:16 *(tổng hợp — suy ra từ V7, V12, V13; chưa có video dạy thẳng)*
> ⚠ Đụng **luật cứng 8** trong `viet-motion\CLAUDE.md`: *không làm camera move giả (zoom trượt, push-in mượt) lên người thật; nhấn A-roll bằng cut punch-in trong CapCut*. → Cách 1 (cắt cứng) hợp luật; Cách 2 (máy trôi trên người) chỉ làm khi Việt chọn rõ cho 1 video cụ thể.
- **Cách 1 — punch-in phẳng:** mỗi câu một "góc": wide 100 % ↔ close 120–135 %, dời Position cho mắt nằm ~1/3 trên; cắt ở ranh câu (mốc PhoWhisper). Quay 4K nếu muốn close > 120 % mà không mềm.
- **Cách 2 — 2.5D thật (parallax):** tách người bằng matte RVM (đã có pipeline) → người ở **z = 0**, nền ở **z = +300…+600** scale bù (công thức T10) → camera one-node + null rig; mỗi "góc" = Split camera (T16-B) với X lệch ±60–120 px, Zoom khác, Y Rotation ≤ 2–3° → nền trượt khác người = cảm giác máy thứ 2 thật. Xoay quá 3° trên tấm phẳng sẽ lộ méo phối cảnh.
- **Nối nhịp:** shake trên adjustment (T6) để không đứt khi cắt; motion blur; cắt đúng đỉnh tốc độ (T3).

---

## 3. Tự động hoá được không (ExtendScript)

| Việc | Script? | Cách / matchName | Ghi chú |
|---|---|---|---|
| Đổi renderer | ✔ | `comp.renderer = "ADBE Calder"` (Advanced 3D) / `"ADBE Advanced 3d"` (Classic 3D) / `"ADBE Ernst"` (C4D); `comp.renderers` liệt kê | |
| Tạo camera | ✔ | `comp.layers.addCamera("CAM_A", [w/2, h/2])` → 2 nút mặc định; 1 nút: `cam.autoOrient = AutoOrientType.NO_AUTO_ORIENT` | |
| Point of Interest | ✔ | camera `transform` › `"ADBE Anchor Point"` | Position `"ADBE Position"`, Orientation `"ADBE Orientation"`, X/Y/Z Rotation `"ADBE Rotate X/Y/Z"` |
| Zoom / DOF / Focus / Aperture / Blur | ✔ | `cam.property("ADBE Camera Options Group")` › `"ADBE Camera Zoom"`, `"ADBE Camera Depth of Field"`, `"ADBE Camera Focus Distance"`, `"ADBE Camera Aperture"`, `"ADBE Camera Blur Level"` | Iris: `"ADBE Iris Shape"`… (dump matchName trước khi dùng) |
| Zoom theo mm | ✔ | `zoom = comp.width * mm / 36`; đặt Position Z camera = `−zoom` để layer z=0 hiện đúng 100 % | *(suy ra)* |
| Link focus | ✔ | gán `.expression` (T5) | |
| Rig null / orbit null | ✔ | `addNull()`, `threeDLayer = true`, `cam.parent = rig` | Menu *Create Orbit Null*: có thể `app.executeCommand(app.findMenuCommandId("Create Orbit Null"))` nhưng tự tạo null ở POI an toàn hơn. Bẫy kit: **gắn con trước, key cha sau** |
| Easing / speed graph | ✔ | `KeyframeEase(speed, influence)` + `setTemporalEaseAtKey` (hàm `K()` trong kit3) | |
| Wiggle + slider | ✔ | thêm `"ADBE Slider Control"` vào null, gán expression | |
| Multicam cắt camera | ✔ | `cam.duplicate()` + đặt `inPoint/outPoint`; hoặc chọn layer + `app.executeCommand(app.findMenuCommandId("Split Layer"))` | Cắt theo mốc câu từ JSON PhoWhisper = bản tự làm của Multi-Cam Edit Pro |
| Exponential scale | ✔ | expression T19 (khỏi bake), hoặc `executeCommand("Exponential Scale")` khi key đang chọn | |
| Z-depth + scale bù parallax | ✔ | đặt Position Z + Scale theo công thức | |
| Extrude / bevel (Advanced 3D) | ✔ (kiểm) | nhóm Geometry Options: `"ADBE Extrsn Options Grp"` › `"ADBE Bevel Styles"`, `"ADBE Bevel Depth"`, `"ADBE Extrsn Depth"` | matchName nhớ từ thời C4D renderer → dump lại trên AE 27 |
| Material Options | ✔ (kiểm) | `"ADBE Material Options Group"` › `"ADBE Casts Shadows"` (1 Off / 2 On / 3 Only), `"ADBE Light Transmission"`, `"ADBE Accepts Shadows"`, `"ADBE Accepts Lights"`, `"ADBE Specular Coefficient"`, `"ADBE Shininess Coefficient"` | |
| Light point/spot | ✔ | `comp.layers.addLight(name, [x,y])`, `light.lightType = LightType.SPOT/POINT/…` | Environment light + nguồn HDRI: cần kiểm enum/matchName trên AE 27 |
| Import GLB/OBJ, HDRI exr | ✔ (kiểm) | `app.project.importFile(new ImportOptions(File(p)))` | |
| 3D Camera Tracker → *Create Solid and Camera* | ✘ | thêm effect được, nhưng chọn điểm + tạo camera là thao tác tay | |
| Track Motion (point tracker) | ✘ | phân tích tracker không có API | dùng track ngoài (Python) → ghi key bằng script |
| Tách lớp ảnh, clone stamp, content-aware | ✘ | Photoshop tay / AI ngoài | |
| Khớp mặt phẳng projection với ảnh | ½ | script đặt được nếu biết toạ độ; căn cho khít phải nhìn | |
| Premiere multicam source sequence | ✘ (AE) | làm trong Premiere | |
| Soát hình | ✔ | `comp.saveFrameToPng(t, File)` → ghép tờ | đã có trong kit |

Mẫu khởi đầu (chưa chạy thử trên AE 27):
```js
var comp = app.project.activeItem;
comp.renderer = "ADBE Calder";                       // Advanced 3D
var cam = comp.layers.addCamera("CAM_A", [comp.width/2, comp.height/2]);
cam.autoOrient = AutoOrientType.NO_AUTO_ORIENT;      // 1 nút
var opt = cam.property("ADBE Camera Options Group");
var zoom = comp.width * 50 / 36;                     // 50 mm
opt.property("ADBE Camera Zoom").setValue(zoom);
cam.property("ADBE Transform Group").property("ADBE Position").setValue([comp.width/2, comp.height/2, -zoom]);
opt.property("ADBE Camera Depth of Field").setValue(1);
opt.property("ADBE Camera Aperture").setValue(600);
opt.property("ADBE Camera Focus Distance").expression =
  'var t=thisComp.layer("FOCUS");dot(t.toWorld(t.anchorPoint)-toWorld([0,0,0]),toWorldVec([0,0,1]));';
var rig = comp.layers.addNull(); rig.threeDLayer = true; rig.name = "CAM_RIG";
cam.parent = rig;                                    // gắn con trước, key rig sau
```

---

## 4. Mười luật vàng camera 3D "premium, không rẻ" (B1–B10)

- **B1 — Nội dung trước, máy sau.** Animate UI/chữ xong mới đặt camera; camera là để *dẫn mắt*, không để trang trí [V3 @2:48].
- **B2 — Không key camera trực tiếp; key null.** Mỗi cú máy = 1 null; cú sau bắt đầu **trước khi** cú trước dừng → không bao giờ có khung chết giữa hai nhịp [V3 @5:45]. Lớp phụ (orbit/rung) ở null riêng [V1 @13:08].
- **B3 — Không bao giờ linear.** Easy Ease rồi vào Speed Graph; đỉnh tốc độ rơi đúng frame cắt; qua cú cắt thì "tăng tốc vào – hãm ra" cùng hướng [V3 @18:25, 20:33; V7 @0:49].
- **B4 — Tiêu cự 35–50 mm cho clean.** Dưới 24 mm méo rìa → chỉ cho cảnh năng lượng mạnh; tele (80 mm+) nén phẳng chiều sâu [V1 @2:56; V2 @6:11–6:52].
- **B5 — Chiều sâu phải thật.** Rải lớp theo Z (tiền – trung – hậu cảnh), scale bù, anchor ở chân vật chạm đất; parallax chỉ hiện khi máy dời ngang/tiến [V13; V3 @15:08].
- **B6 — DOF để kể chuyện, không để che.** Rack focus theo thứ tự đọc (~1 s/nhịp), vật chính luôn nét tuyệt đối (Set/Link Focus to Layer), nền mới nhoè [V11; V2 @16:39].
- **B7 — Rung = gia vị.** Wiggle thấp (1–1,5 Hz, ≤15 px), điều khiển bằng slider, đặt trên adjustment/null để cắt máy không đứt rung [V1 @14:22; V7 @2:37].
- **B8 — Ánh sáng làm nên 3D.** Advanced 3D: env light HDRI + shadow catcher + vài point light cường độ thấp để có viền phản chiếu; 16 bpc chống vằn [V9; V10 @3:54, 18:18].
- **B9 — Motion blur 180°, nhưng không đắp lên animation dở.** Bật cả layer + comp; shutter 180° là chuẩn [V2 @20:39–21:25].
- **B10 — Mỗi góc máy phải có lý do.** Cắt camera (split / nhiều camera) ở ranh câu hoặc đỉnh chuyển động; mỗi góc mới đổi ít nhất 2 thứ (cỡ cảnh + vị trí/phối cảnh), căn bằng Proportional Grid; posterize 12–15 fps chỉ cho style edgy, không cho Apple-clean [V7; V12; V3 @6:09].

---

## 5. "Multicam" thực ra người ta làm thế nào (tóm)
1. **Nhiều camera layer trong 1 comp** — camera trên cùng còn "sống" tại playhead là camera hiển thị → cắt góc bằng trim in/out [V1 @4:47, V12].
2. **Split 1 camera** (Ctrl+Shift+D) rồi đổi vị trí nửa sau = "camera switch" viral trên UI/IG 9:16 [V7, V12].
3. **Multicam thật nhiều máy quay** — làm trong **Premiere** (Multi-Camera Source Sequence), AE chỉ nhận qua Dynamic Link; script Multi-Cam Edit Pro cắt tự động theo transcript người nói [V8].
4. **"Multicam tracking"** không phải thuật ngữ chuẩn của AE: tìm ra chỉ có *Multi-Track Stabilization* (AM Film) và track từng shot riêng bằng 3D Camera Tracker — không thuộc chủ đề camera ảo; xem thêm mục A_tracking.
5. **Talking-head 1 máy giả 2 góc** = punch-in theo câu, hoặc 2.5D (matte người + nền lùi Z) + split camera (T20).
