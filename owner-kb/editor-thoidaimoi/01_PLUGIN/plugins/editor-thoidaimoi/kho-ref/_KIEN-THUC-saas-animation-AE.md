# SaaS animation trong After Effects — học từ 10 video YouTube nhiều view nhất (13/11/2026)

Việt nhờ: "lên youtube của t tìm kiếm với từ khóa 'SAAS ANIMATION TUTORIAL AFTER EFFECT' và chọn ra 10 video nhiều view nhất học kỹ bản chất, các lý thuyết, mindset và cách làm" → dùng cho **MG Việt Mỏi Lưng** (lớp "motion trực quan hoá" của style nhà cộng sinh, xem skill `style-nha-cong-sinh.md`).

**Cách chọn:**
- Tìm trên YouTube của Việt, đã đăng nhập. Gộp kết quả sắp theo liên quan (44 video) và theo lượt xem (35 video).
- Sắp theo lượt xem thì YouTube lẫn nhiều video AE chung (chữ, camera, logo, trên 1M view). Những video này **đã loại**.
- Chỉ giữ video dạy **SaaS / UI / giao diện sản phẩm** trong AE, rồi lấy 10 video nhiều view nhất.
- Mỗi video đã đọc **toàn bộ transcript** và làm 1 tờ frame (20 khung, trong `refs\_saas-ae\`).

| # | Video | Kênh | View | Dài | Học chính |
|---|---|---|---|---|---|
| V1 | [How to Animate Like Apple — Liquid Glass UI](https://www.youtube.com/watch?v=n0g4HXxx03s) | Bricks | 781K | 49:30 | kính lỏng CC Glass, property link, null rig, curve dựng đứng làm chuyển cảnh |
| V2 | [The Ultimate Apple Style Animation Guide](https://www.youtube.com/watch?v=5j4HmfgPCDI) | NaughtyyJuan | 414K | 6:35 | luật Apple: màu, font, spacing, căn giữa, chuyển động tinh tế |
| V3 | [Stunning 3D Glass UI Explainer + Interactive Text](https://www.youtube.com/watch?v=qobkYjVL8Og) | Stephan Zammit | 356K | 35:40 | storyboard + màu từ ảnh, kính 3D thật, rig camera, **effector** |
| V4 | [How to Edit Viral SaaS Animations in 2026](https://www.youtube.com/watch?v=zWbLfFA9l8s) | Joseph (Ultimate Editors) | 269K | 21:56 | nền blob sống, chữ ghép từng từ, app icon bóng, thẻ kính, hover con trỏ |
| V5 | [Linear Carousel UI Animation (no plugins)](https://www.youtube.com/watch?v=tP1FAFEsdPQ) | Motion Nations | 201K | 10:47 | rig băng chuyền: 1 slider index điều khiển cả hệ |
| V6 | [UI Morphing Animation (no plugins)](https://www.youtube.com/watch?v=ymyDCceEdFA) | Motion Nations | 188K | 16:05 | container morph + lấy đà + vượt đà, nội dung đổi qua matte |
| V7 | [Best Click Visual Effects in SaaS Videos](https://www.youtube.com/watch?v=XN6FcnIU07Y) | MahdiEdits | 158K | 8:03 | 3 hiệu ứng click, **tốc độ đỉnh đúng frame click** |
| V8 | [The Full SaaS Animations Masterclass](https://www.youtube.com/watch?v=NPpeX_Suhpg) | Sharp Motion | 156K | 23:22 | công thức nền SaaS, đếm %, lưới thẻ kính, explainer ChatGPT |
| V9 | [SaaS Motion Graphics — Beginner Masterclass P1](https://www.youtube.com/watch?v=07rjdeP0Nzg) | VeduBoi | 139K | 47:57 | precomp, nảy 4 frame, vật 3D + HDRI, "camera làm sau cùng" |
| V10 | [SaaS Explainer Tutorial — Episode 1](https://www.youtube.com/watch?v=8nWmo9SExKY) | Sifat Creatives | 81K | 5:14 | moodboard → concept có câu chuyện → **footage AI Seedance + UI AE** |

Dự bị (chưa học): Mhd Labs "Real Client Project" 76K · MohixSami "Storyboard + Animation" 73K · Mojtaba Sorbi "Full SaaS Animation" 69K · Erfan × EarnEdits "Base44" 53K · Mojtaba "Higgsfield style SaaS" 28K.
Ngoài lề trong kết quả tìm: kaye.creatives "Insane MG with Opus 5.5 (Claude Motion)" 687K · Jake In Motion "Higgsfield AI Motion Designer: tested the claims" 360K → **AI làm MG đang là chủ đề hot**.

---

## 1. Bản chất — SaaS animation là gì, vì sao bán được

- **Là animate giao diện phần mềm để kể "sản phẩm làm được gì".** Các vật liệu: thẻ, nút, thanh prompt, con trỏ, số liệu, icon app, lưới thẻ, màn hình điện thoại.
  - Người xem hiểu chức năng mà không cần đọc nhiều: con trỏ bấm → giao diện phản hồi → kết quả hiện ra.
  - Bản chất là **nhân quả tương tác**: mỗi chuyển động có nguyên nhân (click, hover, gõ chữ).
- **Gốc thẩm mỹ là Apple** (V1, V2): nền sạch, 1–2 font, nhiều khoảng thở, bố cục giữa khung, chuyển động "subtle, smooth, quick — không flashy". Tất cả "intentional, không có gì vô tình".
- **Thị trường:**
  - "Thống trị Instagram 2026", "style chạy ads AI, startup, tech — nơi có tiền thật" (V4, V8).
  - Editor lấy $1–2k/video (V4); có người nói $6k cho 30 s (V2).
  - Gần như mọi kênh dạy đều bán khoá / mentorship đi kèm → đây là ngách đang "nóng".
- **Ba lớp của một video SaaS đẹp:**
  1. **Nền sống** (blob mờ trôi, gradient, lưới mờ).
  2. **Lớp UI** (kính, thẻ, chữ, icon) có ánh sáng và chất liệu.
  3. **Lớp tương tác** (con trỏ, click, hover, gõ).

  Cộng thêm camera nhẹ và chuyển cảnh bằng chính chuyển động.

## 2. Lý thuyết — luật chuyển động rút ra (đánh số để brief)

| # | Luật | Nguồn |
|---|---|---|
| S1 | **Tương tác thật xảy ra tức thì.** Tốc độ cao nhất phải rơi **đúng frame click**: gợn, loé, nút co đều bắt đầu nhanh nhất rồi hãm. Đừng rải năng lượng đều. | V7 |
| S2 | **Ease nằm ở speed graph**, F9 chỉ là bước đầu. Đường thường dùng: chậm → nhanh → chậm. Cú trượt làm chuyển cảnh thì **kéo tay cầm max (curve dựng đứng)**. | V1, V3, V8 |
| S3 | **Tăng tốc vào cú cắt, cảnh sau nối đúng tốc độ đó rồi hãm.** Ví dụ: hình phủ khung slow → fast; nút gọi "bắt đầu cực nhanh rồi chậm hẳn"; zoom-out cảnh trước được cảnh sau zoom-out tiếp. (= DẠNG 2 của xưởng) | V1, V4, V9 |
| S4 | **Lấy đà + vượt đà.** Trước khi nở thì co lại và xoay ngược một chút; sau đó vượt quá rồi đậu (expression inertia/bounce). | V6 |
| S5 | **Nảy 4 frame.** Scale/rotation từ 0 trong 4 frame + bounce amplitude ~25. Lệch keyframe rotation vài frame so với scale cho có "character". | V9 |
| S6 | **Lệch 1–3 frame giữa thuộc tính và giữa nhóm:** position với morph lệch 1–2 frame ("animation sống hơn"), thẻ stagger 2 frame, nhóm sau lệch 3 frame. | V10, V3, V8, V1 |
| S7 | **Container morph:** 1 hình đổi kích thước (pill → thẻ → màn hình); nội dung sống trong nó qua track matte và **đổi đúng lúc hình đổi**. Ví dụ: chữ cũ trượt ra, chữ mới trồi vào, chấm loading biến mất đúng frame thẻ đổi. | V6, V1, V8 |
| S8 | **1 bộ điều khiển chạy cả hệ:** null rig, property link, slider index, effector. Sửa nhịp chỉ cần sửa 1 đường keyframe. | V1, V3, V5, V9 |
| S9 | **Hero đứng giữa, thế giới chạy phía sau** (nút gọi đứng yên, mọi thứ trượt + parallax). Bố cục chính gần như luôn giữa khung. | V1, V2 |
| S10 | **Không gì đứng chết:** nền trôi (Turbulent Displace evolution `time*80`, Wave Warp speed 0.1), wiggle rất nhẹ (0.4 lần/s, 40 px), nền scale chậm cả cảnh. | V4, V8, V9, V1 |
| S11 | **Phản hồi tương tác:** hover thì nhô lên + sáng + chữ đổi màu; click thì nút co + đổi màu + mũi tên thoát rồi về. | V3, V4, V8, V10 |
| S12 | **Kính = blur phía sau + viền sáng blend Overlay + bóng đổ matte đảo + light sweep viền.** Vật 3D = bevel + đèn đánh vào mép / HDRI. | V1, V2, V3, V4, V8, V9 |
| S13 | **Glow tiết chế**, "glow nhẹ mới premium". Đưa ảnh lên trên lớp glow để glow không dính ảnh (khớp luật "glow không dính da" của Việt). | V7, V6 |
| S14 | **Chuyển cảnh bằng hình:** vòng/hình nở phủ khung, blur "lùi khỏi tiêu cự như DSLR", nổ hạt, đổi camera giữa lúc vật đang chạy, blur spike ở chỗ nối 2 camera. | V4, V7, V9, V3, V8 |
| S15 | **Thiết kế + animate xong rồi mới làm camera 3D.** Làm camera trước thì sửa 1 chi tiết kéo theo sửa cả cảnh. | V9 |

## 3. Mindset / quy trình của người làm nghề

1. **Lên kế hoạch trước khi mở AE** (V3, V10):
   - Moodboard theo font, màu, hiệu ứng, chuyển cảnh. **Luật: không chép thẳng ref; lấy cảm hứng rồi đổi theo ngữ cảnh của mình.**
   - **Concept phải có câu chuyện**, ví dụ "1 câu prompt biến thành landing page".
   - Storyboard nháp (vẽ xấu cũng được, "chỉ cần hiểu câu chuyện tiến triển") → khung hi-fi (Figma/Illustrator) → **khách duyệt rồi mới animate**.
2. **Màu lấy từ ảnh thật**: cùng 1 cảnh ở nhiều thời điểm cho ra bảng màu tự hài hoà. **Đổi tông theo trạng thái câu chuyện** (lạnh → ấm khi bấm "Start") (V3, V6).
3. **Voice-over trước**, nhịp mọi thứ theo giọng (V4).
4. **Tách thành phần tử → làm từng cái → ghép:** nền · chữ · icon · chuyển cảnh (V4). **Làm 1 lần, dùng lại nhiều:** precomp, preset, rig, property link (V1, V5, V7, V9). "1 nền móng animation → chế ra hàng chục biến thể" (V7).
5. **Tổ chức file là tốc độ:** đặt tên đúng (expression đọc theo tên), tô màu label theo nhóm, ẩn layer phụ, trim layer khi xong (V1, V5, V9).
6. **"Tất cả là về timing"** (V9). Chi tiết nhỏ quyết định premium: viền 0.5 px, bóng 25–35%, glow 0.1–0.5.
7. **Hybrid AI** (V10, "bí quyết thành one-person motion designer"):
   - footage AI (ChatGPT phân tích design → thêm khung → **Seedance 2.5 first/last frame**, prompt viết bằng Fable 5);
   - phủ lớp UI animation trong AE;
   - thêm texture (Add Grain cho màn hình bớt "trơn giả");
   - **time-remap footage theo nhịp UI**.

   → **Trùng khớp với style nhà "cộng sinh" của Việt.**
8. **Kinh doanh:** bán cho AI/tech/startup, bán kết quả chứ không bán "hiệu ứng" (khớp kiến thức @ant.lon).

## 4. Kho công thức (số liệu cụ thể — chi tiết từng video ở Phụ lục)

| Nhóm | Công thức | Nguồn |
|---|---|---|
| Nền | 1 hình gốc lạ (sao/vạch) gradient + Fast Box Blur 80–150 + Turbulent Displace (evo `time*80`) + Wave Warp speed 0.1 | V8 |
| Nền | blob pen tool 3 sắc → Gaussian Blur 350, opacity 50% + bản lật ngang đổi hue 30% + Turbulent Displace evolution | V4 |
| Nền | Gradient Ramp từ palette + 6 vòng rounded-rect stroke đồng tâm 10–30% + Grid 20% | V3 |
| Kính | CC Glass (bump = shape, softness 25, height 60, AE Lights + ambient 200%) · stroke 2 px Overlay 50% · bóng Fill đen + Box Blur 40 + opacity 35% matte đảo · frosted = Gaussian 25 | V1 |
| Kính | shape làm adjustment: Box Blur 100 + Transform scale 120–160 (+ Displacement Map ±30) = khúc xạ | V4, V8 |
| Kính 3D | Advanced 3D, Shininess 90 / Metal 80, bevel convex depth 1, extrusion 5, point light chỉ đánh mép, fill 30% | V3 |
| Viền sáng | CC Light Sweep: Smooth, width 100, sweep 0, edge intensity 60–75, edge thickness 3, xoay Direction | V1, V4 |
| Chữ | Text Animator Position + Blur 10 + Opacity + Fill màu; Range Selector Words · Ramp Up · Index | V4, V2 |
| Chữ | animator Fill hồng → vàng → gốc + Deep Glow 0 → 39 → 0 = loé khi hiện | V9 |
| Chữ | typewriter + animator Fill chạy theo; số đếm: chữ số giảm thì dời để luôn giữa | V8 |
| App icon | rounded square roundness 60–88, gradient trắng → hồng, stroke trắng, 2 drop shadow (17/40/25%), Inner Glow trắng 90/21%; chữ 4-Color Gradient + Light Sweep + Deep Glow | V4 |
| Click | gợn: Size 0 → vượt khung, speed peak ở click; chấm bi = CC RepeTile comp chấm 30×30 làm matte; Turbulent 500/20 + blur 200 + Deep Glow 0.5 | V7 |
| Click | gợn pixel: Fractal Noise Block, brightness −35, evo `time*250` làm matte + Tritone màu brand + Deep Glow 0.1 | V7 |
| Click | nút: mũi tên đi xuống rồi phóng lên thoát vòng, mũi tên mới vào từ dưới + bounce; 4-Color Gradient chạy theo vòng blend Screen | V8 |
| Con trỏ | icon + gradient xám + drop shadow; xoay 3D x −7°, y 4°, parent null 3D; hoặc con trỏ 3D render sẵn bám null bằng toComp | V4, V3 |
| Hover | thẻ phóng to khi con trỏ tới, thu khi rời + Y orientation lắc; effector: nhô z + đổi màu + time-remap chữ | V4, V3 |
| Rig | slider index / spacing / min / max scale → expression từng thẻ theo khoảng cách tới index | V5 |
| Nảy | 4 frame, amplitude 25, lệch rotation | V9 |
| 3D vật | Environment Light + HDRI, xoay env light để đổi kiểu sáng; copy Material/Geometry Options | V9 |
| Chuyển cảnh | vòng nở trong matte chữ, màu lần lượt → trắng | V4 |
| Chuyển cảnh | CC Ball Action grid 8, ball 20 → 300, scatter 0 → 160 | V7 |
| Chuyển cảnh | Gaussian blur tăng = lùi tiêu cự | V9 |
| Chuyển cảnh | blur 0 → 30 → 0 trong 10 frame ở chỗ nối camera | V8 |
| Hoàn thiện | adjustment Curves tương phản · vignette · Box Blur 5 + Chromatic Aberration 50 với mask tròn đảo feather 330 (mép khung nhoè) · Add Grain cho footage màn hình | V3, V8, V9, V10 |

Plugin/preset hay gặp: Deep Glow (có bản free), Bouncr / "Bounce It" (nảy), Motion Tools (free), Mograph presets (trả phí), Shadow Studio, Chromatic Aberration (ProductionCrate). Hiệu ứng CC sẵn trong AE: CC Glass, CC Light Sweep, CC RepeTile, CC Ball Action, CC Bend It.

## 5. Dịch sang xưởng mình (Remotion) — đã có gì, thiếu gì

| AE | Remotion (xưởng thử) | Trạng thái |
|---|---|---|
| speed graph, F9, bounce | `kf()` bezier + `pound` (`src\lab\p3mg\kf.ts`) | có |
| null rig / effector / slider index | hàm của frame: khoảng cách con trỏ → mức nhô/sáng (`src\lab\saas\SaasTest.tsx`) | **có (test 13/11)** |
| kính (blur sau, viền, bóng) | `backdropFilter: blur()` + gradient + inset highlight + bóng blur riêng | có |
| CC Light Sweep viền | `conic-gradient` xoay + mask exclude | **có (test 13/11)** |
| gợn chấm bi | SVG circle `strokeDasharray 0 gap` + linecap round | **có (test 13/11)** |
| Turbulent Displace / Wave Warp nền | blob blur trôi chu kỳ nguyên tố (chưa có méo sóng thật; SVG `feTurbulence` + `feDisplacementMap` được nhưng nặng) | gần |
| Deep Glow | text-shadow/drop-shadow nhiều lớp; Bloom thật = `PostFxSync` (xưởng thử) | có |
| Advanced 3D extrusion + HDRI | three.js `ExtrudeGeometry` + bevel + `Environment` HDRI + postprocessing | có công cụ, chưa có mẫu UI |
| motion blur | `@remotion/motion-blur` hoặc blur theo vận tốc | chưa dùng thật |
| CC Glass khúc xạ thật | shader / SVG displacement | **thiếu** |
| CC Ball Action, Fractal Noise pixel | canvas/SVG tự viết | thiếu |

## 6. Áp dụng cho MG Việt Mỏi Lưng (lớp "trực quan hoá" của style nhà)

- **Câu hỏi của người xem = thanh prompt** gõ chữ (VML hay mở bằng 1 vấn đề) → click → **giao diện trả lời** (thẻ morph ra danh sách / so sánh / số liệu). Đây chính là test 13/11.
- **"N cách / N bước"** → thẻ xếp tầng nảy lệch 2 frame, con trỏ lướt (effector) làm sáng từng mục theo lời nói = bản UI của lockup L10 "danh sách sáng dần".
- **Số liệu** → đếm % (V8) theo L4 "số anh hùng glow".
- **Trước / sau** → container morph (pill → thẻ) hoặc băng chuyền index (V5).
- **Công cụ AI Việt dùng** (Higgsfield, Seedance, CapCut) → mô phỏng UI tối giản (không chép logo/UI thật của hãng). Footage AI cinematic phủ lớp UI như V10.
- **Màu và chữ theo style nhà:** teal tối #022A32 + mint #00F7A9, Futura Regular chữ thường (Playfair khi Việt chốt). **Không** gradient cầu vồng kiểu Joseph/Sharp Motion.
- Khung 4:3 xem điện thoại: UI chiếm ~70% bề ngang, chữ prompt ≥ 48 px / 1080.

## 7. Kết luận cho xưởng: After Effects hay Remotion (13/11)

Chi tiết về cách Claude điều khiển AE: `_NGHIEN-CUU-dieu-khien-AE-2026-11-13.md`.
- **Đường chắc nhất hôm nay:** Claude tự viết ExtendScript `.jsx` → `AfterFX.exe -r` chạy vào AE đang mở → `aerender` xuất ProRes 4444 → soát bằng tờ frame.
- MCP cộng đồng (kumoproductions là an toàn nhất) chỉ là lớp tiện; phải báo cáo trước khi cài.
- MCP chính thức của Adobe: private beta đầu 2027.
- Điều khiển chuột bằng ảnh chụp: chỉ dự phòng.
- **Không thay Remotion.** AE là công cụ thứ 2 cho cảnh cần kính/3D/glow sẵn có và cho file `.aep` mà Việt tự mở ra sửa được.

## 8. Tờ frame + test
- `refs\_saas-ae\v01…v10_*.jpg`: 20 khung/video. Bản v02 là ảnh nhỏ.
- `refs\_saas-ae\TEST_20261113_saas-ui_to-soat.jpg` + video `xuong-thu\xuat\test_20261113_saas-ui.mp4` (Drive "magentX motion").
  - Test 8 s 4:3: thanh prompt kính gõ "cắt sao cho video cuốn hơn?" → click có gợn chấm bi → pill lấy đà, morph thành thẻ "4 cách cắt" → 4 hàng nảy lệch 2 frame → con trỏ effector → click "match cut" + playhead.
  - Code: `xuong-thu\src\lab\saas\SaasTest.tsx`.
  - Render 240 frame mất 13 s.

---

# PHỤ LỤC — ghi chép chi tiết từng video

## V1 · Bricks — Liquid Glass UI (49:30, 1080p, 781,912 view, 2025-06-29)
Kết quả: thông báo kính trên nền xám mờ · tab bar pill kính (Home/…/Radio/Search) · nút gọi xanh trên ảnh núi đá · bong bóng chat xanh trên nền tím nhạt · menu camera kính (cinematic/video/photo/portrait/panorama) · iPhone music player.
**Công thức kính lỏng (liquid glass):**
- Shape rounded rect "main shape" → adjustment layer "glass" + **CC Glass**: Surface → Bump Map = main shape (Lightness), Softness 25, Height 60, Displacement 100; Light = **AE Lights** + 1 **Ambient light trắng 200%**; layer phải bật 3D. Track matte adjustment vào main shape (chỉ khúc xạ trong hình).
- Stroke: nhân đôi shape → tắt fill, stroke 2 px trắng, blend **Overlay**, opacity 50% (viền ăn màu nền).
- Drop shadow: nhân đôi → Fill đen + Fast Box Blur ~40 + Transform hạ xuống + opacity 35%, **track matte đảo (inverted)** vào main shape → bóng chỉ ở ngoài kính.
- Kính mờ (frosted): thêm Gaussian Blur 25–28 + Brightness/Contrast (−20 tối, +30 sáng cho vùng chọn) lên adjustment.
- Viền sáng quét: CC Light Sweep (shape Smooth, width 100, sweep intensity 0, edge intensity 60, edge thickness 3, light reception Cutout) → keyframe Direction 0 → 1 vòng.
- Lớp không muốn bị đèn ảnh hưởng: Material Options → Accepts Lights Off (copy/paste cho nhiều layer).
**Tổ chức (bí quyết làm nhanh, sửa dễ):**
- **Property links** (pick-whip Size/Position/Roundness/Path của stroke + shadow vào main shape) → main shape là "controller"; giá trị đỏ = đã link. Thêm **parent** layer để di chuyển cùng.
- UI vẽ sẵn ở Illustrator (.ai) + PSD cho chữ → import Composition → "Convert to editable text" → "Create shapes from vector layer" → bật **Continuously Rasterize** (vector phóng to không răng cưa) → bật 3D.
- **Null cho từng nhóm** (text null, slider null, iPhone null, entry-animation null) → animate null, không animate từng layer. Tô màu label theo nhóm. Lưu hiệu ứng lặp thành preset.
- Gõ giá trị chính xác (−400 / +400 px) thay vì kéo tay. Trim layer khi xong (Alt + ]).
**Chuyển động (animation secrets):**
- Bắt đầu sau ~5 frame (không động ngay frame 0).
- Menu nở: keyframe **path** (kéo cụm điểm 2 bên) + 2 vòng tròn dạt ±400 px; F9 easy ease rồi vào **graph editor kéo tay cầm**: chậm → nhanh → chậm.
- Chữ trượt ngang **rất nhanh với curve dựng đứng** (kéo tay cầm max) → chính cú trượt đó là chuyển cảnh sang cảnh 2.
- Cảnh 2: **nút gọi đứng yên giữa khung, mọi thứ khác trượt phía sau** (nền đẩy lùi z → parallax); curve "bắt đầu cực nhanh rồi chậm hẳn" → nối tốc độ cảnh trước.
- Out: null scale thu nhỏ (zoom out) → cảnh 3 **tiếp tục đúng cú zoom out đó** (entry scale 140 → 100, curve max) = khớp chuyển động giữa cảnh.
- Nhóm music box trượt lên trước, nút trượt sau **lệch 3 frame** (stagger).
- Chữ "phản hồi": khi vùng chọn tới thì chữ đổi vàng, chữ cũ về trắng (split layer).
- Nền không để tĩnh: scale chậm cả cảnh (100 → 46%…). Thanh tiến trình nhạc = mask path chạy.
- Nền tự làm: solid + **4-Color Gradient** (trắng + tím xanh nhạt).

## V2 · NaughtyyJuan — Apple Style Guide (6:35, 4K)
- Nguồn gốc: Apple identity → "clean UI motions, smooth animations, minimal layouts" đang trend; doanh nghiệp + creator dùng làm ads số 1.
- Màu: nền trắng / đen / xám rất nhạt (solid). Không màu chói, không bổ túc ồn.
- Chữ: SF Pro Display — Bold cho tiêu đề, Regular/Medium cho phụ.
- Shape layer làm panel UI; **morph 1 shape → shape khác trên CÙNG 1 layer bằng keyframe path**; luôn bo góc; dùng null điều khiển.
- **Spacing là thứ làm ra "Apple"**: chừa thở, không chật, "nothing accidental"; strip down; **bố cục chính gần như luôn ở giữa** ("lock the viewer in"; lệch → người xem không biết nhìn đâu → mất chú ý).
- Chỉ khi layout sạch mới animate. Animation: **subtle, smooth, quick; không flashy**.
- Text slide-up: keyframe position + easing/graph + **mask vuông để lộ sạch** (chữ trồi lên từ sau mép).
- Word-by-word: tách từ thành layer riêng hoặc text animator; stagger, có thể thêm opacity.
- Công thức text animator 30 s: Animate → Opacity + Position; Position y=100, Opacity 0; Range Selector → Advanced: Based On = Words, Shape = Ramp Up, Ease High −50 (nghe), Ease Low 100; keyframe Offset −100 → 100 (transcript ghi "100 to 100").
- Hiệu ứng: Bevel & Emboss (Layer Styles) cho chữ/logo; **glassmorphism**: shape layer bật Adjustment Layer + Fast Box Blur; nhân đôi → bỏ fill, stroke trắng, blend Overlay, opacity ~30, parent vào shape chính; chỉ đẹp khi nền có hình (nền trơn = trong suốt). Drop shadow **rất nhẹ**.
- SFX: "animation mượt thì âm cũng mượt"; SFX làm video có cảm giác chất lượng cao.
- Apple còn 3D + camera motion.
- Mindset: bắt đầu đơn giản → phức tạp dần; màu + spacing + chuyển động mượt + tương tác tinh tế = premium, "intentional". Kinh doanh: style này là thứ khách trả tiền nhiều ($6k/30 s theo anh).
- Frame: chữ xanh "clean", panel bo góc, thẻ sản phẩm, widget lịch, chữ đen "Spacing" có từ tô màu.

## V3 · Stephan Zammit — 3D Glass UI Explainer + chữ phản hồi (35:40, 356K, 2025-06-19)
Kết quả: nút "Start Now" pill phát sáng có vòng ripple + con trỏ kính 3D → bảng kính 3D nghiêng, 5 thẻ kính sáng lên khi con trỏ lướt qua; nền màu ấm (ripple + lưới mờ).
- **Lên kế hoạch trước (Milanote):** board = thông tin dự án · storyline · inspiration · assets (file expression) · breakdown + chi phí/giờ. Storyboard nháp (vẽ xấu cũng được, "chỉ cần hiểu câu chuyện tiến triển") → storyboard hi-fi (Illustrator/Figma) gửi khách duyệt **trước khi animate**.
- **Màu từ ảnh thật:** chụp cùng 1 cảnh ở nhiều thời điểm/thời tiết → hút màu → bảng màu tự hài hoà. Câu chuyện có **đổi tông** (lạnh mùa đông → hoàng hôn rực) đúng lúc bấm "Start Now" = trạng thái đổi.
- Chữ intro: shape full khung tô **linear gradient (trắng 100% → hồng 0% opacity)** trượt qua, track matte vào chữ → chữ lộ ra kèm vệt hồng rồi về trắng; chữ nền mờ 20% → bản "selected" 100%. Dùng **marker có ghi chú** trong comp để canh nhịp.
- Nền: Gradient Ramp 2 màu palette + 6 rounded-rect stroke đồng tâm (opacity 10/20/30%… = gợn sóng) + Grid effect 20% "super subtle".
- **Kính 3D thật trong AE:** shape 840×920, roundness 60 → 3D layer, renderer **Advanced 3D** (lúc làm hạ quality/smoothness = 1 cho nhanh, xuất thì trả lại); Material: Specular Shininess 90%, Metal 80%; Geometry: Bevel Convex, Bevel Depth 1 (cạnh sắc), Extrusion 5. Nhiều **Point light** (radius 500, falloff 2000) đặt sao cho **chỉ đánh vào mép** → phản chiếu cạnh; fill opacity 30% → kính trong. Lớp blur phía sau: nhân đôi panel, fill 100%, Fast Box Blur ~6 + bật công tắc **adjustment layer** → mờ thứ phía sau. Viền 0.5 px màu tối hơn 50% → thật hơn.
- **Rig camera:** camera 20 mm, nhân đôi thành camera trước + camera bên; camera bên parent vào **null "animator"** → xoay null để đặt góc. Cắt từ camera trước sang camera bên **lúc vật đang trượt/đang đậu** (đổi góc giữa chuyển động).
- Thẻ (765×140, roundness 20) ×5, chữ là precomp parent vào thẻ. Thẻ bay từ z = 1400 (sát camera) về chỗ, curve "nhanh đầu chậm cuối", **stagger 0/2/4/6/8 frame**; cả panel trượt lên ~2 s.
- **"Effector" (tư duy MoGraph):** 1 null = con trỏ; thẻ nào gần con trỏ thì nhô lên (position z), **đổi màu xanh → trắng (sáng lên)**, và **time-remap precomp chữ** chạy đoạn "selection animation" (4–6 s: chữ sáng + chấm tròn nở) — tất cả theo khoảng cách tới con trỏ (preset MoGraph trả phí của anh; có bài hướng dẫn expression miễn phí). Precomp phải bù anchor point (960,180).
- Con trỏ kính 3D: render sẵn thành video, để 2D nhưng dùng **expression đổi vị trí 3D của null ra toạ độ 2D** (toComp) để bám đúng phối cảnh; Tint trắng 65% + bản nhân đôi Screen.
- Chốt: adjustment layer + Curves tăng tương phản để "gom" cảnh.

## V4 · Joseph (Ultimate Editors) — Viral SaaS Animations 2026 (21:56, 269K, 2026-03-05)
"SaaS style đang thống trị Instagram 2026, editor lấy $1–2k/video." Trailer 6 cảnh, phần 1 dạy 3 cảnh. Quy trình: **kéo voice-over vào comp trước**, tách từng cảnh thành phần tử (nền · chữ · icon · chuyển cảnh) làm riêng rồi ghép.
- **Nền sống:** Gradient Ramp (trắng → xám nhạt) + 3 blob vẽ pen tool (3 sắc tím) precomp → Gaussian Blur **350**, opacity 50%; bản nhân đôi lật ngang (Transform width −100), Hue/Sat đổi màu, 30%; **Turbulent Displace keyframe Evolution** → blob trôi chậm. (= nền mềm/loop quang học của mình.)
- **Chữ từng từ:** Text Animator Position (hạ xuống) + Blur 10 + Opacity 30 + Fill Color tím; Range Selector Advanced: Based On Words, Shape Ramp Up, Units Index, keyframe End 0→5 → từng từ trồi lên từ mờ + tím → nét trắng. Câu ghép dần "this · is · [icon] · 2.0": mỗi từ mới vào thì **null đẩy cả câu sang trái** (2 nấc, mỗi nấc slow-in slow-out) để nhường chỗ = câu tự căn giữa.
- **App icon bóng bẩy:** rounded square trắng roundness 60, logo track matte vào; bản dưới có stroke trắng; 2 drop shadow (17/40/25% + 20/20/15%); Layer Styles Inner Glow trắng size 90, 21%. Vào bằng position + scale + rotation với **"Bounce It"** (script/expression nảy sau keyframe).
- Chữ "2.0" Heavy + gradient ramp tím; sau nó là pill 4-Color Gradient (blend 25) scale từ 0, rotation −4, bounce; nhân đôi thành **các vòng màu hồng nhạt → trắng scale lệch nhịp** (gợn).
- **Chuyển cảnh 1→2:** shape scale phủ kín khung với curve **slow → fast (tăng tốc vào cú cắt)**; chữ 2.0 scale 110 → 0 có bounce.
- Cảnh 2 logo: icon cũ **được keyframe position/scale/rotation trùng đúng logo mới** rồi crossfade opacity → bàn giao liền (match cut vật). Icon bóng: gradient trắng → hồng nhạt, stroke 20, chữ "UE" Black + 4-Color Gradient (hồng/tím/cam/xanh nhạt) + **CC Light Sweep** (edge 3, intensity 75) + **Deep Glow** (luminance threshold 82, exposure 0.5).
- **Thẻ kính từ 2 phía:** nền = dải gradient nhiều màu + Linear Wipe feather 95 (lộ dần); thẻ kính = shape đen + Inner Glow trắng + adjustment Gaussian Blur 100 track matte + Brightness giảm + **Displacement Map (lấy chính shape làm map, ±30) + Transform scale 120** = khúc xạ; chữ "fastest"/"easiest" gradient + bóng chữ; thẻ 1 vào từ trái, thẻ 2 từ phải, xoay nhẹ, bounce, lệch layer.
- **Chuyển cảnh 2→3:** chữ "2026" → các vòng tròn nở trong matte chữ (slow → fast), màu hồng → trắng lần lượt → phủ trắng khung.
- **Cảnh 3 dựng từ screenshot web thật:** nhân 10 bản screenshot, **mask cắt từng thẻ khoá học** thành layer riêng; Roughen Edges (sharpness 10, border 20) làm bo góc; thẻ pop-up position + scale bounce lệch nhịp; con trỏ tự làm (icon + gradient xám + drop shadow 100%) **xoay 3D x −7°, y 4°**, parent null 3D, slow-slow; **hover:** thẻ phóng to khi con trỏ tới, thu lại khi rời + Y orientation lắc nhẹ; camera 1-node: đẩy z sát UI + trôi ngang chậm, 2 góc camera nối nhau.

## V5 · Motion Nations — Linear Carousel UI (10:47, 201K, 2025-07-30)
Kết quả: băng chuyền thẻ ảnh xe dọc 500×600, thẻ giữa to + viền xanh glow, thẻ xa nhỏ dần, phản chiếu dưới sàn, nền đen-xanh.
- **Rig bằng expression, không plugin:** null "controller" có 4 slider: **index · spacing · min scale · max scale**. Mỗi thẻ (precomp ảnh + rounded rect matte + viền stroke 8 px xanh) có expression position + scale tính theo **khoảng cách từ chỉ số của nó tới index** → chỉ cần keyframe **1 slider index** (4 → 6 → 1 → 15…) là cả băng chuyền chạy, thẻ giữa to, thẻ xa nhỏ; nhân đôi layer là thêm thẻ (10, 20, 100 thẻ).
- Ease keyframe index: F9 + graph "chậm rồi lao nhanh".
- Đặt tên layer/effect đúng chính tả (expression đọc theo tên).
- Glow: adjustment + Glow ×2 (radius lớn intensity thấp + bản mạnh hơn). Phản chiếu: nhân đôi comp, lật dọc, blend Add, opacity thấp. Nền 4-Color Gradient gần như đen.
- Bài học: **1 tham số điều khiển cả hệ** (giống "effector" của V3) → sửa nhịp chỉ cần sửa 1 đường keyframe.

## V6 · Motion Nations — UI Morphing (16:05, 188K, 2026-03-20)
Kết quả: pill nhỏ "music" phát sáng xanh → **nở thành thẻ 550×750** (ảnh MJ, chữ "Thriller", quầng cam), nền đen-xanh. Tác giả có masterclass SaaS 2 giờ (Patreon): hiểu yêu cầu khách → storyboard → animation → sound design.
- **Container morph:** 1 shape rounded rect (roundness 50) animate **Size** (pill → thẻ) + **rotation nghiêng nhẹ giữa chừng rồi về 0** cho tự nhiên.
- **Anticipation:** trước khi nở thì **co lại + xoay ngược** một chút. **Overshoot:** expression nảy (inertia/bounce) dán vào Size + Rotation. Speed graph dựng nhanh.
- **Nội dung sống trong container bằng track matte:** chữ cũ trượt lên ra khỏi thẻ, ảnh (mask tròn feather) trượt xuống vào, chữ mới trồi từ dưới → **đổi nội dung đúng lúc container đổi hình**.
- Viền: bản nhân đôi chỉ stroke **linear gradient**, blend Add. Ellipse cam Fast Box Blur blend Add trong thẻ = quầng màu; bản nhỏ hơn = điểm sáng.
- Base tô 4-Color Gradient tối + **1 chút màu nhấn**.
- **Glow:** adjustment Glow ×2 (radius lớn/intensity thấp + bản 0.5) — **đưa ảnh lên trên lớp glow để glow không dính ảnh** (giống luật "glow không dính da" của Việt).
- **Màu theo trạng thái:** trạng thái pill = xanh dương, trạng thái thẻ = cam; keyframe màu fill/stroke/highlight cùng lúc với morph.

## V7 · MahdiEdits — 3 hiệu ứng click trong video SaaS (8:03, 158K, 2026-09-02)
Kết quả: thanh prompt kính trên nền đồi cát / biển / đồi hồng; con trỏ bấm → gợn chấm bi / gợn pixel / bụi hạt chuyển cảnh.
- **Luật gốc:** tâm vòng phải nằm **đúng điểm click** (lệch chút là "không dính" tương tác). Speed graph đặt **tốc độ cao nhất đúng frame click** — "tương tác UI thật xảy ra tức thì, dồn hết năng lượng vào cú click thay vì rải đều".
- **Gợn chấm bi:** ellipse stroke trắng dày, Size 0 → vượt khung trong 2–3 s; comp 30×30 có 1 chấm trắng → **CC RepeTile** phủ khung → làm track matte cho vòng → vòng thành chấm; Turbulent Displace 500/size 20 (mép hữu cơ), Gaussian Blur 200, Deep Glow exposure 0.5; màu theo palette UI.
- **Gợn pixel:** vòng như trên → precomp; solid đen + **Fractal Noise** (type Max, noise Block, brightness −35, complexity 1, Evolution expression `time*250`) làm matte → vòng thành khối pixel nhấp nháy; blur 200; **dùng shape UI làm matte cho hiệu ứng** (chỉ hiện trong UI) + blend Add + **Tritone midtones = màu brand** + Deep Glow 0.1 ("glow nhẹ mới premium, đừng quá tay").
- **Chuyển cảnh hạt:** ellipse fill trắng scale 0 → phủ khung, làm matte lộ cảnh sau; Turbulent Displace 50/71; **CC Ball Action** grid 8, ball size 20 → 300, scatter 0 → 160 ở giữa đà → nổ hạt ra ngoài.
- Bài học: **1 nền móng animation (vòng nở + speed peak ở click) → chế ra hàng chục biến thể** bằng cách đổi matte/hiệu ứng.

## V8 · Sharp Motion — Full SaaS Masterclass (23:22, 2560×1440, 156K, 2026-05-12)
"Style chạy ads AI, startup, tech — nơi có tiền thật; người ta thấy nhưng không hiểu **luật** đằng sau." 3 phần: nền SaaS → 2 animation → explainer ChatGPT.
- **Công thức nền SaaS = 1 hình gốc lạ (sao, vạch, tam giác — càng lạ càng hay) + 3 hiệu ứng: Fast Box Blur (làm mềm) · Turbulent Displace (phá hình mượt, Evolution `time*80` cho chuyển động liên tục) · Wave Warp (sóng lướt qua, speed ~0.1 để chậm).**
  - Nền 1: sao pen tool, linear gradient sắc xanh, xoay 1 vòng cả layer (easy ease); Box Blur 80; Wave Warp Circle height 290 width 500 direction 135° speed 0.1 + Wave Warp Sine height 115 dir 280°.
  - Nền 2: vạch stroke 220 px gradient; Box Blur 150; Wave Warp Circle 300/300 speed 0.1; Warp Arch vertical bend 75.
  - Nền 3: vạch gradient hồng-đỏ-cam + **taper** start 50%, anchor ở mép phải, rotation 30 → −30; Turbulent Displace 84/300 evolution `time*80`; Box Blur 120; scale X nén; Wave Warp 115/500 speed 0.1.
- **Đếm phần trăm:** chữ Inter Bold scale 250%, Y nén 140; preset counter 99 → 0 (curve ease); khi số đổi từ 2 chữ số sang 1 chữ số thì **dịch vị trí để luôn căn giữa**; preset nảy vào; Bevel & Emboss (size 7, depth 250%) blend Overlay trên solid đen; bản dưới = adjustment Box Blur 10 + Transform scale 120 (**kính/khúc xạ**); bản viền stroke 18 px trắng. **Camera 1-node** đẩy tới + trôi phải, chia 2 đoạn rồi **nối 2 curve thành 1 đường mượt**; adjustment blur 0 → 30 → 0 trong 10 frame ở **chỗ nối 2 camera** (giấu cắt). Solid nền đen → trắng trong 5 frame = đổi cảnh tối → sáng.
- **Lưới 12 thẻ video:** đặt ảnh mẫu bố cục → vẽ rounded rect đè từng ô cho chính xác → xoá ảnh mẫu; thẻ 3D bay từ sát camera về (curve fast-in), mỗi thẻ có video (cắt 4 video thành 12 đoạn) track matte + parent; dưới mỗi thẻ là bản to hơn chút làm **adjustment Box Blur 5 + Transform 120 = viền kính**; precomp từng thẻ + **Collapse Transformations**; stagger 3 frame; adjustment toàn khung: Box Blur 5 + Chromatic Aberration 50 với **mask tròn đảo, feather 330** (mép khung nhoè + lệch màu, giữa nét).
- **Explainer "ChatGPT":** thanh tìm kiếm = pill trắng roundness 500 → biến thành adjustment kính (Box Blur 100 + Transform 160) + bản viền 1 px; scale 230% bay từ dưới lên, trượt phải → trái, **curve fast-in**; nút tròn mũi tên: mũi tên đi xuống rồi phóng lên thoát khỏi vòng (matte trong vòng), bản mới bay vào từ dưới + bounce; 4-Color Gradient điểm màu xanh chạy theo vòng, blend Screen = loé màu khi bấm; chữ prompt **typewriter** (Inter Regular 21%) + animator fill màu cam nhạt chạy theo; **thẻ trả lời** trượt vào góc phải, chữ typewriter 2 dòng đều; thẻ loading 3 chấm đỏ nhún lệch 3 frame → chấm biến mất **đúng lúc thẻ đổi hình** → nở thành ảnh núi (size + position + scale, mép trái giữ nguyên).
- Plugin/preset dùng: Bouncr, Motion Tools (motiondesign.school), Chromatic Aberration (ProductionCrate), Deep Glow.

## V9 · VeduBoi — SaaS MG Masterclass Part 1 (47:57, 139K, ~01/2026)
Series 3 phần dựng 1 project SaaS 1 phút: "SaaS animation thực sự được **lên kế hoạch, cấu trúc, thực thi** thế nào". Phần 1: 5 thẻ giao dịch → xếp vòng tròn xoay → thành 5 quả cầu màu → logo 3D + tia sáng.
- **Precomp là bạn thân:** mỗi thẻ 1 comp, làm 1 lần rồi nhân bản đổi màu/nội dung (5 thẻ). Thiết kế thẻ nhanh hơn trong **Figma** rồi đưa vào AE.
- Thẻ: rounded rect + Layer Styles (Gradient Overlay xám tối ngang + Inner Glow); ô icon/chữ chia đều bằng Align Distribute; drop shadow; **chữ SF Pro Medium tracking −33**; emoji PNG.
- Preset chữ tự làm: animator Fill hồng → vàng → màu gốc + Deep Glow exposure 0 → 39 → 0 = chữ **loé màu khi hiện**.
- **Mọi phần tử track matte vào shape thẻ** → không cần keyframe opacity, chỉ kéo vị trí ra ngoài là ẩn; parent vào thẻ.
- **"4 frame là điểm ngọt cho animation nảy":** scale/rotation từ 0 trong 4 frame + plugin **Bouncr** amplitude 25; **lệch keyframe rotation vài frame so với scale** cho có "character".
- Vật 3D trong AE (thẻ tín dụng, ổ khoá): Advanced 3D + **Environment Light dùng ảnh HDRI** (ảnh toàn cảnh studio) → ánh sáng + bóng thật; vật vào bằng scale + rotation rồi orientation xoay vòng liên tục; vật 2 vào sau vật 1 vài frame. Shadow Studio plugin hoặc drop shadow.
- **Luật quy trình: thiết kế xong + animate xong rồi mới làm camera 3D** ("làm camera trước sẽ biến 30 phút thành địa ngục").
- Xếp vòng: vẽ 1 vòng tròn làm thước canh → keyframe vị trí/xoay từng thẻ → parent hết vào **null ở tâm**, xoay null 1 vòng (bắt đầu rất chậm); **scale null thay vì đẩy z** (nhìn y hệt mà render nhẹ hơn). "Tất cả là về timing."
- Thẻ hoá thành quả cầu cùng màu (crossfade opacity đúng nhịp), Deep Glow; adjustment Gaussian Blur tăng dần = **lùi ra khỏi tiêu cự như DSLR** → chuyển cảnh; vòng tròn scale phủ khung = cắt.
- Logo 3D: rounded square → Advanced 3D, extrusion + bevel Convex 10, HDRI; **xoay/dời environment light để đổi hẳn kiểu sáng**; copy-paste Material/Geometry Options giữa các layer; chữ "✱" SF Pro Bold → Create Shapes from Text → đùn 3D. Alt-kéo để thay PNG mà giữ link. **Wiggle rất nhẹ (0.4 lần/s, 40 px) để vật luôn sống.** Point light: chỉnh intensity + radius để "thiết kế cả cảnh bằng ánh sáng" (cần luyện nhiều).
- Tia sáng: shape pen tool gradient (xanh/hồng/vàng) từ tâm, scale từ anchor, parent null quay bằng expression `time*…`; Deep Glow nhẹ; vignette; adjustment Gaussian Blur + mask tròn đảo (mờ 4 góc); Curves.

## V10 · Sifat Creatives — SaaS Explainer Ep 1 (5:14, 4K, 81K, 2026-09-05)
Kết quả: footage AI vận động viên đeo kính thể thao (landing page "Push Harder. Recover Smarter."), tiêu đề "Episode 01" chrome, moodboard, chữ "A simple" trong hộp xanh nhạt, thanh prompt "Create a video using these two images", "0% done", "Loading Episode2". Tác giả nói đây là bài **không dành cho người mới**, chỉ nói những phần "critical".
- **Moodboard:** gom thiết kế/animation theo font, màu, hiệu ứng, chuyển cảnh, kiểu animation. **Luật: không chép thẳng ref; lấy cảm hứng rồi đổi mọi thứ theo ngữ cảnh của mình.**
- **Concept phải có câu chuyện:** design là landing page + AI đang hot → "1 câu prompt đơn giản biến thành landing page".
- **Asset AI:** ChatGPT phân tích design gốc → nghĩ thêm vài khung cần có → **Seedance 2.5** (first + last frame), prompt viết bằng **Fable 5** → video.
- Texture: footage màn hình quá trơn → **Add Grain** = có chiều sâu hơn hẳn. Gradient blur: shape + Fast Box Blur → adjustment track matte vào shape + Fast Box Blur + Chromatic Aberration. Lens flare: shape mềm cam-vàng + Box Blur + CA, blend Screen. Solid + Grid.
- UI: shape + text. Vuông animate tay **+ morph shape chính, lệch 1–2 frame giữa position và morph ("animation sống hơn")** + Warp keyframe amount. Chữ: preset "blinking cursor console" + fill color.
- **Time-remap footage chính theo chuyển động UI** (tốc độ footage ăn theo nhịp animation).
- Zoom cut: comp parent vào null, keyframe position + scale **nhảy sau 1 frame** (cắt zoom), null thứ 2 bên trên chạy position với curve mượt.
- Con trỏ: position + rotation + scale + **CC Bend It** (con trỏ cong khi lướt); adjustment **Bulge** keyframe. Nút phản hồi: mũi tên lên xuống, màu shape đổi lúc click.
- Scan: Light Sweep cường độ cao. Reveal: speed ramp footage + shape Box Blur + footage nhân đôi Turbulent Displace (kiểu kính) track matte. Đổi footage bằng opacity.

---

## Vòng 2 — playlist PL_rJqCvWCaTUgf19SqbNQ7bS94aBmK2Ax (14/11/2026)
**Độ phủ thật:** 165 video → **151 cần học** (bỏ 9 lạc đề / ad mẫu, 3 members-only, 2 trùng V6 / V9). **Cả 151 đều có ghi chép:** 44 video ở Phụ lục vòng 2 cuối file này (W2-A 17 · W2-B 7 · W2-E 8 · W2-F 5 · W2-H 7) + 107 video khác ở 16 file `refs\_saas-ae-vong2\` (P1 14 · P2 6 · P3 7 · P5 6 · Q0 4 · Q1 14 · Q2 9 · Q3 7 · Q4 6 · Q5 7 · Q6 6 · Q7 6 · Q8 6 · Q9 4 · Q10 5; P4 đọc sâu lại 10 video đã có ở phụ lục, P1 / P2 / P5 lặp thêm 8 / 5 / 4). Trong 151: **145 có transcript dùng được** (khoảng 24 bản là đọc lọc, transcript thưa hoặc thiếu đoạn), **6 chỉ có mô tả hoặc toàn nhạc**. Chi tiết ở mục d.

Playlist "Saas Animation" (người tạo: NATURE'S WISDOM). YouTube ghi 166 video nhưng trang chỉ hiện 165 (1 video ẩn hoặc không xem được). Việt nhờ "học tất cả kiến thức về saas animation ở đây". Mục đích: 5 cảnh MG SaaS dài 2–7 s, chen giữa talking-head 9:16, dựng bằng AE.
- **Cách học:** đọc transcript YouTube (nút "Show transcript") của từng video. Chia thành các nhóm W2-A … W2-V để đọc song song rồi tổng hợp. Chỉ ghi số mà video thật sự nói ra. Ghi chép từng video nằm ở **Phụ lục vòng 2** cuối file.
- **fps khác nhau theo kênh:** Mhd Labs 60 fps · TomsProject 4K 25 fps · Bart_VFX 4K 30 fps · Motion with Nas 30 fps. Khi đổi sang project mình thì đổi theo **thời gian**, đừng chép nguyên số frame. Ví dụ 10 f ở 60 fps ≈ 5 f ở 30 fps.
- Auto-caption hay phiên sai tên effect: "deep blue" = Deep Glow, "flow"/"float" = plugin Flow, "motion 4" = Motion 4. Ghi chép đã sửa lại theo ngữ cảnh.

### a) Bảng video (thứ tự playlist)
Cột "Học": W2-x = đã đọc transcript, ghi chép ở Phụ lục nhóm x.

| # | Video | Kênh | Dài | Chủ đề | Học |
|---|---|---|---|---|---|
| 1 | [Here's My Editing Style! (Part 1)](https://www.youtube.com/watch?v=KiQd34xKwj4) | Shyamxmov | 2:02:59 | quy trình edit reel MG từ đầu tới cuối (tiếng Hindi) | W2-R1 |
| 2 | [Best Explainer Video for SaaS Platform, Peko](https://www.youtube.com/watch?v=PBp7_1J2iH8) | Burnwe | 0:56 | video thành phẩm mẫu | bỏ qua: ad mẫu, không dạy |
| 3 | [Shopify Notification Animation](https://www.youtube.com/watch?v=VPw2HPyvliI) | dnyxstudios | 16:32 | thông báo Shopify bật lên | W2-D |
| 4 | [SaaS Animation Like Earnedits (Full)](https://www.youtube.com/watch?v=-bAV3ADcNGg) | Erfan Talebizadeh × EarnEdits | 1:12:37 | dựng lại style EarnEdits | W2-P |
| 5 | [Apple-Style 3D Motion Design](https://www.youtube.com/watch?v=uUWssfof2eE) | bentomotion | 35:37 | 3D kiểu Apple trong AE | W2-D |
| 6 | [3 SaaS UI Animations](https://www.youtube.com/watch?v=uSZvgm65NBM) | Media Master Works | 5:45 | dashboard cuộn, timeline, workflow (Hindi) | W2-A |
| 7 | [AI Companies Animations Masterclass](https://www.youtube.com/watch?v=TFe8iJqiFYQ) | Sharp Motion | 29:46 | nền vô hạn, dot transition, orbit cầu video, mosaic ký tự (Base44) | W2-A |
| 8 | [Saas Explainer Full Tutorial Pt 2](https://www.youtube.com/watch?v=Wu-utPlKHHs) | Editwithtrix | 1:31:49 | explainer dài, phần 2 | W2-M |
| 9 | [3D Motion Graphics In Blender](https://www.youtube.com/watch?v=2KTvvhEDIDU) | Arsacre × SaaSWAVE | 34:52 | MG SaaS 3D trong Blender | W2-V |
| 10 | [Real Client Project From Scratch](https://www.youtube.com/watch?v=gnoBfDFE2NA) | Mhd Labs | 32:56 | lưới bi CC Ball Action trên footage AI, match cut vuông → vòng | W2-B |
| 11 | [100k+ Views on every SaaS launch](https://www.youtube.com/watch?v=FyqYCDEpqUI) | Addx Studio | 18:34 | chiến lược video launch SaaS | W2-T |
| 12 | [3 Trending SaaS Animations](https://www.youtube.com/watch?v=ZUoGfmYDPT4) | Simply Put | 30:10 | chữ glow + match cut, sao dẫn mắt, carousel 3D | W2-E |
| 13 | [SaaS Animation Like Base44](https://www.youtube.com/watch?v=GVSKq40wWiA) | Solair | 16:20 | quy trình kiểu Base44 | W2-P |
| 14 | [Explainer Ads P7: 3D iPhone no plugin](https://www.youtube.com/watch?v=NQkoPnaCjPc) | Zakaria HQ | 22:39 | iPhone 3D không plugin | W2-L |
| 15 | [Why Your Edits Don't Look Viral](https://www.youtube.com/watch?v=kXwiTtGr2sg) | Editing Snapped | 16:17 | lỗi làm edit mất "viral" | W2-S |
| 16 | [ChatGPT SaaS Ad + Free Script](https://www.youtube.com/watch?v=RE4e7ssCvKA) | Mhd Labs | 30:22 | ma trận số 0/1, chữ jumpy, cuộn chậm dần | W2-B |
| 17 | [Gradient Heatmap Animation](https://www.youtube.com/watch?v=VZm3g34L704) | (không hiện tên kênh) | 11:18 | nền gradient heatmap | W2-S |
| 18 | [Modern Carousel Animation](https://www.youtube.com/watch?v=A24p6PuLU4o) | Mojtaba Sorbi | 15:13 | băng chuyền thẻ | W2-S |
| 19 | [Saas Explainer Full Tutorial Ep 2](https://www.youtube.com/watch?v=S_TswZL-Qbw) | Editwithtrix | 2:28:44 | explainer dài, tập 2 | W2-M |
| 20 | [SaaS Animations Without Expensive Software](https://www.youtube.com/watch?v=RyDlCtUxKII) | BeTheCut | 31:16 | phần mềm thay AE | W2-V |
| 21 | [Premium SaaS Animation in 23 min](https://www.youtube.com/watch?v=FYJD8u14HDU) | Simply Put | 23:07 | chữ blur-in, gradient dâng, trang web 3D | W2-E |
| 22 | [Animate Like Base44](https://www.youtube.com/watch?v=2C6LdssDoGQ) | Noflex Academy | 1:18:00 | Base44 (Bangla) | W2-Q2 |
| 23 | [Animate Like Figma](https://www.youtube.com/watch?v=Nu14O9ge-bU) | MotionRamAgency | 45:36 | animation kiểu Figma | W2-K |
| 24 | [SaaS UI Transitions, Sygnos Breakdown](https://www.youtube.com/watch?v=CdKRO7dAnmM) | Motion with Nas | 44:14 | 9 cảnh, chữ explode, waveform, Roundabout | W2-H |
| 25 | [5 SaaS Style Text Animation](https://www.youtube.com/watch?v=8pPk9c7eSM4) | (không hiện tên kênh) | 13:12 | 5 kiểu chữ SaaS | W2-S |
| 26 | [Gradient Wipe: Trendiest SaaS Transition](https://www.youtube.com/watch?v=z_pFGknc1dU) | MahdiEdits | 3:10 | Gradient Wipe theo depth map + Colorama | W2-A |
| 27 | [Premium SaaS Animation in 30 min](https://www.youtube.com/watch?v=x18mEAYUIGk) | Simply Put | 33:05 | chữ 4 animator, khoá → cuốc dính bằng Simple Choker | W2-E |
| 28 | [SaaS Animations + Creating Process](https://www.youtube.com/watch?v=XvRQHrGlPTc) | Sharp Motion | 26:12 | tách câu thoại thành 3 ý hình, orbit, reels 3D, thẻ IG | W2-A |
| 29 | [Master Camera Movements 2026](https://www.youtube.com/watch?v=QmXThvJSwCY) | NaughtyyJuan | 11:45 | chuyển động camera AE | W2-U |
| 30 | [I recreated a SaaS animation](https://www.youtube.com/watch?v=uT-V_v7I00k) | TomsProject | 19:12 | kính 3D bằng Environment Light lấy từ shape | W2-E |
| 31 | [Viral SaaS Box Animation + UI](https://www.youtube.com/watch?v=R3ablyDL__8) | Mhd Labs | 16:12 | tách ảnh AI thành lớp, box transition | W2-B |
| 32 | [SaaS animation Masterclass](https://www.youtube.com/watch?v=8s4kFPc6qPs) | Warmblu Community | 52:00 | masterclass SaaS | W2-G |
| 33 | [Edit Like Lovable Masterclass P2](https://www.youtube.com/watch?v=lx44Y6Wusv4) | Skeyecastle | 55:53 | style Lovable | W2-K |
| 34 | [SaaS Gradient Transition](https://www.youtube.com/watch?v=b-HVvMLIOtw) | Mhd Labs | 4:50 | depth map + Colorama + Gradient Wipe | W2-A |
| 35 | [Fundamentals of Smooth Animation](https://www.youtube.com/watch?v=YJqFFifvPJY) | hypr | 4:01 | speed graph, null chain, overshoot | W2-A |
| 36 | [SaaS Product Video (Krea)](https://www.youtube.com/watch?v=BvLAdYNqMCo) | Motion with Nas | 1:11:05 | — | members-only, không xem được |
| 37 | [Gemini UI Breakdown, real-time 2.5 h](https://www.youtube.com/watch?v=zCX8fKqE9GQ) | Adobe Sumit | 2:18:58 | dựng UI Gemini quay thời gian thực | W2-R1 |
| 38 | [Top 3 SaaS Video Transitions](https://www.youtube.com/watch?v=VAk5lMgzdl0) | MahdiEdits | 4:18 | match cut, UI morph 10–20 %, mockup | W2-A |
| 39 | [Viral Spotify Animation](https://www.youtube.com/watch?v=MDzoU5nrhZ0) | Snipzyae | 20:47 | UI Spotify | W2-S |
| 40 | [Animate SaaS Like Earnedits](https://www.youtube.com/watch?v=Uhk0BFZ7Kf0) | Erfan Talebizadeh | 13:53 | style EarnEdits | W2-P |
| 41 | [Overlapping Keyframes](https://www.youtube.com/watch?v=jp-XjJGxXHg) | MahdiEdits | 2:39 | chồng key qua null, không dừng giữa | W2-A |
| 42 | [Edit Viral Reels Like Earnedits](https://www.youtube.com/watch?v=hjvi_SwKAgk) | Erfan Talebizadeh | 19:52 | edit reel kiểu EarnEdits | W2-P |
| 43 | [SaaS UI Apple-Style From Scratch](https://www.youtube.com/watch?v=hQCYaQKEXjY) | Mhd Labs | 35:30 | 3 thẻ ảnh bung, line → vòng, cắt ở đỉnh tốc độ | W2-B |
| 44 | [Apple-Style UI MG + project](https://www.youtube.com/watch?v=iqhcdoWrdZM) | bentomotion | 21:11 | UI kiểu Apple | W2-D |
| 45 | [How To Make SaaS Explainers](https://www.youtube.com/watch?v=wf31LDtmuuE) | Snipzyae | 55:24 | explainer cho người mới | W2-S |
| 46 | [Proximity Animation](https://www.youtube.com/watch?v=d1BlxJvfPCg) | Agemotion | 22:25 | hiệu ứng theo khoảng cách con trỏ | W2-O |
| 47 | [easiest apple style techniques](https://www.youtube.com/watch?v=9cZB_yzOe54) | dnyxstudios | 7:52 | match cut camera + null, word bounce, UI morph | W2-A |
| 48 | [$5,000 with apple style animations](https://www.youtube.com/watch?v=VFpIPGZ9Eq0) | dnyxstudios | 4:20 | logo/chữ vào, reveal bằng matte, camera | W2-A |
| 49 | [Explainer Ads P4: Globe](https://www.youtube.com/watch?v=GJw01sU_HS8) | Zakaria HQ | 15:47 | quả địa cầu | W2-L |
| 50 | [Viral SaaS with Figma in AE](https://www.youtube.com/watch?v=a-gaDikR468) | Vlad Sateev | 17:08 | Figma → AE | W2-V |
| 51 | [2026 WORLD CUP Motion Graphics](https://www.youtube.com/watch?v=LxCd0112IE0) | Shadow | 14:40 | — | bỏ qua: MG thể thao, lạc đề |
| 52 | [Dot Transition, Base44 Style](https://www.youtube.com/watch?v=5T4cY895Lt4) | Mhd Labs | 26:26 | chuyển cảnh chấm bi, Block Dissolve + Gradient Wipe theo map | W2-B |
| 53 | [Editing Masterclass P2](https://www.youtube.com/watch?v=kY6Hz6zkgxA) | Snipzyae | 1:15:37 | editing chung | W2-T |
| 54 | [SaaS MG in 60 Min (Figma + Jitter)](https://www.youtube.com/watch?v=pbFpqYPbg1o) | Ahmed Alsayad | 1:08:29 | MG SaaS bằng Jitter (không AE) | W2-V |
| 55 | [SaaS MG Like Lovable](https://www.youtube.com/watch?v=8nZ26IlEjP8) | Skeyecastle | 44:21 | style Lovable | W2-K |
| 56 | [Smooth Motion & Premium Look](https://www.youtube.com/watch?v=RY7MtvhnMyA) | Mhd Labs | 23:05 | Continuous / Rove / Hold, 6 luật chuyển động | W2-B |
| 57 | [UI Slide Animation](https://www.youtube.com/watch?v=V7etNYvRZzc) | Motion Mirror | 10:17 | UI trượt | W2-D |
| 58 | [Animate Like Elevenlabs (Bangla)](https://www.youtube.com/watch?v=zrnIQqWUnIE) | Noflex Academy | 4:07:55 | style ElevenLabs | W2-Q1 |
| 59 | [Apple Style UI (Creatoroly recreate)](https://www.youtube.com/watch?v=7f74XjwXyv8) | Mhd Labs | 33:05 | vòng đồng tâm, chữ Randomize, con trỏ emoji | W2-B |
| 60 | [Path Animation Just Got Easier](https://www.youtube.com/watch?v=i9NDmRJ_QC8) | Motion Ape | 3:06 | null cho từng vertex (Mobar) | W2-A |
| 61 | [Search Bar Animation](https://www.youtube.com/watch?v=JAgbK9TYexY) | Kreative Fusion | 23:18 | thanh tìm kiếm AI, highlight chạy theo con trỏ | W2-H |
| 62 | [Paisa Agent Logo Animation, 2.5 h](https://www.youtube.com/watch?v=YlWjUcDC5P0) | MotionbyAkash | 2:36:08 | logo SaaS quay thời gian thực | W2-R2 |
| 63 | [Editing Masterclass P1](https://www.youtube.com/watch?v=d9WR9auQh6g) | Snipzyae | 1:21:36 | editing chung | W2-T |
| 64 | [Circle Transition, A1 Mobile P2](https://www.youtube.com/watch?v=6NtYTSKBItU) | Motion with Nas | 1:13:23 | — | members-only, không xem được |
| 65 | [SaaS UI Animation P2](https://www.youtube.com/watch?v=VRpX57jdl2I) | Mhd Labs | 29:37 | UI SaaS phần 2 | W2-C |
| 66 | [Viral SaaS Animations Fast 2026](https://www.youtube.com/watch?v=wZTi6NroBbc) | Satisfying | 30:10 | làm nhanh | W2-S |
| 67 | [SaaS Motion in 20 min](https://www.youtube.com/watch?v=PKzrVam6Nds) | Simply Put | 23:44 | sao + chữ, nút plus kính, flash card | W2-E |
| 68 | [I Recreated a Viral IG Edit](https://www.youtube.com/watch?v=_pvHr5913Ns) | Manas | 2:15:18 | dựng lại edit IG | W2-R2 |
| 69 | [Recreating a ChatGPT Ad](https://www.youtube.com/watch?v=ODJrI0iDUS4) | Mhd Labs | 31:49 | ad ChatGPT | W2-C |
| 70 | [Text Animation Trends That Go Viral](https://www.youtube.com/watch?v=sZX-0JycXso) | Editing Snapped | 15:04 | xu hướng chữ | W2-S |
| 71 | [SaaS Launch Video, A1 Mobile P1](https://www.youtube.com/watch?v=SRtvUWzTMlI) | Motion with Nas | 1:56:12 | — | members-only, không xem được |
| 72 | [Apple Style UI (No Plugins)](https://www.youtube.com/watch?v=CuNMrDHDdg0) | Motion Nations | 23:00 | UI Apple không plugin | W2-D |
| 73 | [Viral SaaS FREE Masterclass](https://www.youtube.com/watch?v=Z11_SvXNemM) | Sharp Motion | 26:45 | "communication before creation", thẻ kính coin, logo 3D | W2-A |
| 74 | [Surgical editing for dental market](https://www.youtube.com/watch?v=CbHnNhvkdfY) | Shadow | 14:29 | — | bỏ qua: ngách nha khoa, lạc đề |
| 75 | [SaaS UI Animation + Free Assets](https://www.youtube.com/watch?v=EeIa-pAZH1A) | Mhd Labs | 24:16 | UI SaaS | W2-C |
| 76 | [Complete SaaS Workflow](https://www.youtube.com/watch?v=zy3y3qgXLZc) | Pixpro | 15:24 | thiết kế → animate → xuất | W2-N |
| 77 | [disgustingly good at apple style](https://www.youtube.com/watch?v=mio5uSxh61o) | dnyxstudios | 5:18 | UI Apple Music, từng từ bừng lên bằng Tint + Deep Glow | W2-A |
| 78 | [UI Morphing (No Plugins)](https://www.youtube.com/watch?v=ymyDCceEdFA) | Motion Nations | 16:06 | — | đã có ở V6 |
| 79 | [SaaS Animation, No Plugins](https://www.youtube.com/watch?v=T9l2o583sEU) | Motion Nations | 14:13 | SaaS không plugin | W2-D |
| 80 | [Shiny Edge Glow UI](https://www.youtube.com/watch?v=M3y2H5to1mw) | The Poser Animates | 3:37 | viền sáng xoay `time*30` (+180) | W2-A |
| 81 | [Viral Clean SaaS (New Style 2026)](https://www.youtube.com/watch?v=EicGPYk7cFc) | Tarık | 31:55 | toggle, chữ cuộn, thẻ xếp quạt có depth | W2-F |
| 82 | [GridLock animation](https://www.youtube.com/watch?v=vyoM6Bmv-CI) | Nazmul.Motion | 2:06 | script GridLock tự dồn chỗ | W2-A |
| 83 | [Advanced Gradient (No Plugins)](https://www.youtube.com/watch?v=HU1RVhgdV7E) | Motion Nations | 6:51 | 16 bpc, Glow ×4 mode Add | W2-A |
| 84 | [5 MUST KNOW SaaS Animations](https://www.youtube.com/watch?v=5CvXz53QNn4) | luvkilomedia | 31:55 | 5 animation SaaS cơ bản | W2-G |
| 85 | [Animate like Google P2](https://www.youtube.com/watch?v=0I-WQh-ccUk) | The Poser Animates | 9:17 | UI kiểu Google | W2-D |
| 86 | [Clean SaaS Text (No Plugins)](https://www.youtube.com/watch?v=MfdjHE0bSXM) | Motion Mirror | 14:53 | chữ SaaS | W2-D |
| 87 | [Apple-Style Speed Test UI](https://www.youtube.com/watch?v=xFHdvuwtOBs) | Mhd Labs | 36:27 | UI đo tốc độ | W2-C |
| 88 | [Google-Style UI P1](https://www.youtube.com/watch?v=r-AuNLNYdGQ) | The Poser Animates | 11:26 | UI kiểu Google | W2-D |
| 89 | [Viral SaaS Trailer P2](https://www.youtube.com/watch?v=kJ32A9OJZiI) | Joseph (Ultimate Editors) | 19:58 | nút Unlock 3D, thẻ khoá học, camera giả bằng adjustment | W2-A |
| 90 | [Premium SaaS Explainer for Clients](https://www.youtube.com/watch?v=LhgQKkxSliE) | Simply Put | 27:46 | thanh search mở thành dashboard, mũi tên chạy theo path | W2-E |
| 91 | [Zelios Style Breakdown](https://www.youtube.com/watch?v=rL70SGtv_hk) | Kreative Fusion | 28:55 | 3 cảnh kiểu Zelios, velocity 85/65 | W2-H |
| 92 | [Apple UI Editing Style breakdown](https://www.youtube.com/watch?v=cXbcQuS2frM) | Bart_VFX | 17:13 | 1 khung xanh biến hình nút → iPhone → MacBook | W2-F |
| 93 | [Modern SaaS Typography](https://www.youtube.com/watch?v=ZvtZ4FLlFsE) | Editing Snapped | 30:24 | chữ SaaS hiện đại | W2-S |
| 94 | [SaaS Explainer Ad, Full](https://www.youtube.com/watch?v=iRkEN4doyeQ) | Vane Motion | 54:41 | explainer từ đầu | W2-N |
| 95 | [SAAS MOTION GRAPHS (tiếng Bồ Đào Nha)](https://www.youtube.com/watch?v=d8taJABaT54) | Shadow | 21:31 | MG SaaS | W2-V |
| 96 | [28 Hours in 30 Minutes, timelapse](https://www.youtube.com/watch?v=EP2ScxtJ8qA) | Valeri Visuals | 30:48 | timelapse dựng explainer | W2-T |
| 97 | [SaaS MG Masterclass: Every Technique](https://www.youtube.com/watch?v=tYRvoI04pJk) | TomsProject | 52:30 | nút upload, đường glow, notes app, orb AI | W2-E |
| 98 | [Viral SaaS Step-by-Step](https://www.youtube.com/watch?v=IBrgDq_96vA) | Tarık | 46:42 | dashboard tối, viền glow Trim Paths, số đếm slider | W2-F |
| 99 | [Premium Apple-Style Motion](https://www.youtube.com/watch?v=7NVLnG3DCzs) | Mhd Labs | 39:31 | motion Apple | W2-C |
| 100 | [Stop Over-Editing, high-ticket SaaS](https://www.youtube.com/watch?v=P9Qr1hbQvsA) | motion by deb | 13:21 | tiết chế cho video SaaS giá cao | W2-T |
| 101 | [Viral SAAS Editing Style](https://www.youtube.com/watch?v=-vOouetMTno) | Bart_VFX | 44:13 | style SaaS viral | W2-G |
| 102 | [Cinematic Motion Graphic Stories](https://www.youtube.com/watch?v=f3O1aWNTKNQ) | SonduckFilm | 9:41 | kể chuyện bằng MG | W2-T |
| 103 | [SaaS Explainer Ad (From Scratch)](https://www.youtube.com/watch?v=44o_BmTAohc) | Vane Motion | 1:49:03 | explainer từ đầu | W2-N |
| 104 | [SaaS UI Animation Breakdown](https://www.youtube.com/watch?v=lsJ_yMYdeJQ) | Pranav Singh | 31:10 | breakdown UI | W2-G |
| 105 | [Google Search UI Animation](https://www.youtube.com/watch?v=ZVl-pNZoTEs) | keyframelord × Motion with Nas | 29:04 | gõ chữ, viền màu chạy theo nét, chuột 3D | W2-H |
| 106 | [Parallax & UI, Zilios style](https://www.youtube.com/watch?v=kCuo_hyPJ-4) | SSB Otaru | 27:27 | parallax + UI | W2-I |
| 107 | [Explainer Ads P3: 3D Earth](https://www.youtube.com/watch?v=6In4U9Wb29U) | Zakaria HQ | 49:10 | trái đất 3D | W2-L |
| 108 | [Airbnb Ad P2](https://www.youtube.com/watch?v=yxWcLLx59cs) | Mhd Labs | 20:44 | ad Airbnb phần 2 | W2-C |
| 109 | [High-Retention Graphics for SaaS](https://www.youtube.com/watch?v=Jil1naw2WYI) | motion by deb | 11:46 | graphic giữ chân người xem | W2-T |
| 110 | [Lyric Video FAAAHHH x Spotify](https://www.youtube.com/watch?v=Ixo3LP3eTdQ) | ebertfr | 14:44 | — | bỏ qua: lyric video, lạc đề |
| 111 | [FULL LOVABLE STYLE MASTERCLASS](https://www.youtube.com/watch?v=DC2ICNt9MPo) | SSB Otaru | 2:10:04 | style Lovable | W2-J |
| 112 | [SaaS MG Beginner Masterclass P3](https://www.youtube.com/watch?v=F2kdVbDCdrk) | VeduBoi | 26:51 | phần 3 của V9 | W2-P |
| 113 | [Neumorphism UI Animation](https://www.youtube.com/watch?v=n7Wq8CjlnjQ) | Louis Fortin | 19:53 | UI neumorphism | W2-U |
| 114 | [Animate UI Designs With AI](https://www.youtube.com/watch?v=7rPa1GvX4Do) | Ahmed Alsayad | 17:06 | animate UI bằng AI (không AE) | W2-V |
| 115 | [Shading + Lighting & Camera](https://www.youtube.com/watch?v=c5LVYoSRsAA) | Mhd Labs | 19:44 | đổ bóng, ánh sáng, camera | W2-C |
| 116 | [Trending UI Animations](https://www.youtube.com/watch?v=YXOSnWXWo_I) | Bart_VFX | 42:53 | UI trend | W2-G |
| 117 | [Slack MG in 50 Minutes](https://www.youtube.com/watch?v=ElngAB36euY) | TomsProject | 50:43 | blob dính kiểu chất lỏng (Simple Choker), rolodex, null spike | W2-F |
| 118 | [Recreated ChatGPT UI Animation](https://www.youtube.com/watch?v=fTiP6Km-jbs) | Rabha | 13:31 | UI ChatGPT | W2-V |
| 119 | [Complete SaaS Explainer Process](https://www.youtube.com/watch?v=8Kb75mLG6z4) | Pranav Singh | 44:00 | quy trình explainer | W2-G |
| 120 | [Notion MG in 60 Minutes](https://www.youtube.com/watch?v=rNUrjy5XGd4) | TomsProject | 1:04:34 | giấy CC Page Turn, Posterize Time kiểu stop-motion | W2-F |
| 121 | [Saas Explainer like Zelios](https://www.youtube.com/watch?v=k0lqThij2Lg) | Motion Dude | 1:21:33 | style Zelios | W2-I |
| 122 | [SaaS Explainer Ads From scratch P2](https://www.youtube.com/watch?v=EGX4G2omDlg) | Agemotion | 49:39 | explainer phần 2 | W2-O |
| 123 | [SaaS MG Full Tutorial (Appgen)](https://www.youtube.com/watch?v=vye0_xIG5HY) | Motion with Nas | 1:11:55 | nền grid, chữ bounce bằng value graph, "trigger → reaction" | W2-H |
| 124 | [Airbnb Ad P1](https://www.youtube.com/watch?v=2lx2ClP-cZg) | Mhd Labs | 19:36 | ad Airbnb phần 1 | W2-C |
| 125 | [Ultimate SaaS MG Masterclass AE/Blender](https://www.youtube.com/watch?v=JMAJ1JSjatM) | Arsacre | 2:03:53 | masterclass AE + Blender | W2-I |
| 126 | [3D TUNNEL Animation](https://www.youtube.com/watch?v=TYDQ3KwM4Ck) | Kram.Visuals | 34:25 | — | bỏ qua: đường hầm 3D, không phải UI/SaaS |
| 127 | [SaaS Explainer AD From scratch](https://www.youtube.com/watch?v=HRdweRE8_HM) | Agemotion | 47:53 | explainer phần 1 | W2-O |
| 128 | [UI Slide Animation](https://www.youtube.com/watch?v=nlZY5yhXaLs) | Motion Mirror | 11:46 | UI trượt | W2-D |
| 129 | [Master SaaS MG in 30 Minutes](https://www.youtube.com/watch?v=Jccbzpicst8) | TomsProject | 37:37 | 3 cảnh nối 2 match cut, click = nút nhỏ lại + tối đi | W2-E |
| 130 | [SaaS MG Beginner Masterclass P2](https://www.youtube.com/watch?v=BLUFOYXjKLA) | VeduBoi | 1:04:36 | phần 2 của V9 | W2-P |
| 131 | [Any IMAGE into 3D ANIMATION](https://www.youtube.com/watch?v=rMpxu4461GU) | Kram.Visuals | 22:01 | ảnh phẳng → 3D (depth) | W2-U |
| 132 | [Explainer Ads P2: 3 Scenes](https://www.youtube.com/watch?v=hezZiay9gpw) | Zakaria HQ | 58:42 | 3 cảnh explainer | W2-L |
| 133 | [SAAS Explainer AD: Storyboard + Animations](https://www.youtube.com/watch?v=XtGgfCs7czo) | MohixSami | 57:41 | storyboard → animate | W2-O |
| 134 | [How To Master Saas Explainer](https://www.youtube.com/watch?v=u302hpxNDFs) | Editwithtrix | 1:59:51 | explainer đầy đủ | W2-Q2 |
| 135 | [Subscribfy Breakdown](https://www.youtube.com/watch?v=tcRCqapoODw) | Motion with Nas | 36:27 | tiền kỳ ẩn dụ bằng ChatGPT, DOF tự chế bằng ramp + null focus | W2-H |
| 136 | [Clean UI Dashboard](https://www.youtube.com/watch?v=VJRrD6N7zjM) | Motion Mirror | 14:21 | dashboard | W2-D |
| 137 | [3D BOOK animation](https://www.youtube.com/watch?v=Jt-wlGZxFoY) | Kram.Visuals | 25:57 | — | bỏ qua: sách 3D, lạc đề |
| 138 | [SAAS Explainer AD, 30 mins](https://www.youtube.com/watch?v=zfm8fveZUgg) | MohixSami | 32:51 | explainer 30 phút | W2-O |
| 139 | [SaaS MG Beginner Masterclass P1](https://www.youtube.com/watch?v=07rjdeP0Nzg) | VeduBoi | 47:58 | — | đã có ở V9 |
| 140 | [Mention Network Breakdown](https://www.youtube.com/watch?v=0F2JApjPiGM) | Motion with Nas | 35:44 | nền chấm nở bằng Time Displacement, Silhouette Alpha | W2-H |
| 141 | [PNG to Smooth UI Slide](https://www.youtube.com/watch?v=hHm3NVHBHBc) | Motion Mirror | 18:30 | PNG → UI trượt | W2-D |
| 142 | [LOVABLE Style P2: Fluid Transitions](https://www.youtube.com/watch?v=GKnaC9rcQlo) | SSB Otaru | 1:22:58 | chuyển cảnh mượt kiểu Lovable | W2-J |
| 143 | [SaaS Videos, Full Workflow](https://www.youtube.com/watch?v=1MRYPWrKXOU) | Motion By Golden | 47:54 | quy trình đầy đủ | W2-N |
| 144 | [Explainer Ads P1: Clean Animation](https://www.youtube.com/watch?v=fLoVccro0Mw) | Zakaria HQ | 35:03 | chìa khoá animation sạch | W2-L |
| 145 | [Zelios Style, Real-Time](https://www.youtube.com/watch?v=9Yo3GFsKN-E) | Arsacre | 1:34:32 | Zelios thời gian thực | W2-I |
| 146 | [LOVABLE Style P1: Floating Gradients](https://www.youtube.com/watch?v=Qn4X02as7Ao) | SSB Otaru | 47:59 | gradient trôi, nhịp nảy | W2-J |
| 147 | [MASTER 3D MG P4](https://www.youtube.com/watch?v=Iw9j7sQU1s4) | Kram.Visuals | 25:51 | 3D AE | W2-U |
| 148 | [MASTER 3D MG P3](https://www.youtube.com/watch?v=E1sGbc8eSK8) | Kram.Visuals | 23:01 | 3D AE | W2-U |
| 149 | [DON'T ANIMATE until… (Motion Recipe)](https://www.youtube.com/watch?v=G5ui2VpZEJc) | MotionRamAgency | 47:48 | nguyên lý animate | W2-K |
| 150 | [MASTER 3D MG P2](https://www.youtube.com/watch?v=QXUWtXTKBdI) | Kram.Visuals | 21:10 | 3D AE | W2-U |
| 151 | [MASTER 3D MG P1](https://www.youtube.com/watch?v=dHxuEtTpR5k) | Kram.Visuals | 21:39 | 3D AE | W2-U |
| 152 | [Smooth UI Animation](https://www.youtube.com/watch?v=w80bcb_mtiU) | Motion Mirror | 18:05 | UI mượt | W2-D |
| 153 | [ElevenLabs in Under 10 Minutes](https://www.youtube.com/watch?v=r4o9bQTd5CA) | MotionRamAgency | 9:33 | style ElevenLabs | W2-K |
| 154 | [3D UI Animations](https://www.youtube.com/watch?v=um7FEfxzHoo) | Evander Media | 28:39 | UI 3D | W2-U |
| 155 | [SaaS Explainer Ad, 1 h Masterclass](https://www.youtube.com/watch?v=h_lELxynAhY) | Zakaria HQ | 59:26 | explainer 1 giờ | W2-L |
| 156 | [3D Apple UI P2](https://www.youtube.com/watch?v=C896WUsGAtw) | Kram.Visuals | 34:55 | UI Apple 3D | W2-U |
| 157 | [3D Apple UI P1](https://www.youtube.com/watch?v=Hc2l_n2QjsU) | Kram.Visuals | 32:53 | UI Apple 3D | W2-U |
| 158 | [Clean Text Animation, FREE Presets](https://www.youtube.com/watch?v=zEZqDXClPe4) | Zakaria HQ | 14:58 | chữ sạch | W2-L |
| 159 | [Lovable's Animation (Motion Recipe)](https://www.youtube.com/watch?v=LF3h0mZbR-I) | MotionRamAgency | 38:51 | breakdown Lovable | W2-K |
| 160 | [Apple Style UI Ad, 1 h Masterclass](https://www.youtube.com/watch?v=Zfx5oL3pPmk) | Zakaria HQ | 1:07:58 | ad UI Apple | W2-L |
| 161 | [After Effects UI Animation Tutorial](https://www.youtube.com/watch?v=hu06BPmKf2s) | Motion Mirror | 10:01 | UI cơ bản | W2-D |
| 162 | [Gold Coin, 3 Ways](https://www.youtube.com/watch?v=ZziTOkZVmPM) | Motion with Nas | 32:12 | — | bỏ qua: đồng xu Element 3D/C4D, lạc đề |
| 163 | [Instant Dither Retro Effect](https://www.youtube.com/watch?v=3XlO5J7XorI) | Ben Marriott | 18:30 | — | bỏ qua: hiệu ứng retro dither, không phải SaaS |
| 164 | [Animating Like Top Brands 2025](https://www.youtube.com/watch?v=6AC8huip1kY) | MotionRamAgency | 36:57 | animate như brand lớn | W2-K |
| 165 | [Refreshed.](https://www.youtube.com/watch?v=k3d_xeVxEOE) | OpenAI | 1:50 | — | bỏ qua: ad thương hiệu, không dạy |

### b) Kiến thức mới so với S1–S15
**65 luật S16–S80**, gộp từ ~145 video có transcript (Phụ lục vòng 2 + `refs\_saas-ae-vong2\`), gộp trùng, chia 9 nhóm. Mỗi luật: làm gì + số + ID video (mã YouTube).
- **fps nguồn** (số frame ghi theo fps của tác giả): Mhd Labs 60 · Erfan × EarnEdits 60 · Pixpro 60 · Snipzyae 60 (wf31LDtmuuE) / 30 (reel d9WR9auQh6g, kY6Hz6zkgxA, MDzoU5nrhZ0) · Bart_VFX, Motion with Nas, Editing Snapped, Motion Nations, Vane Motion, Zakaria HQ, VeduBoi, Dope Motions 30 / 29.97 · TomsProject 25 · Noflex 24 · Evander 23 (nghe không chắc) · các kênh khác không nói fps. **[≈ x f@30]** = đã quy ra project 30 fps của Việt theo thời gian.
- **⚖** = các tác giả nói ngược nhau: ghi cả 2 phía + khuyến nghị. "(nghe không chắc)" giữ nguyên từ ghi chép. "(suy ra)" = Claude suy ra, không phải lời tác giả.
- Số kiểu "1500 / 2500 / 6969" là preset của plugin Flow / Motion 4, không phải ms hay influence %.

#### 1. Nhịp & speed graph
| # | Luật + thông số | Nguồn |
|---|---|---|
| S16 | **Graph theo vai, không 1 kiểu cho mọi thứ.** VÀO khung: nhanh → chậm (đỉnh tốc độ ở đầu). RA khung: chậm → nhanh (đỉnh ở cuối). DI CHUYỂN trong khung, camera dịch: đỉnh ở giữa ("mountain", "mid graph"). Bộ số influence của bentomotion: 0 trái / 100 phải = mở cảnh êm dần · 100 trái / 0 phải = tăng tốc vào cú chuyển · 100 / 100 = chuyển động giữa cảnh. "Luôn dùng speed graph, không value graph". | RY7MtvhnMyA, uUWssfof2eE, HRdweRE8_HM, EGX4G2omDlg, 5CvXz53QNn4, Wu-utPlKHHs, CuNMrDHDdg0 |
| S17 | **1 số influence cho cả video = "nhịp nhà".** Chọn 1 số + 1 thời lượng chuẩn rồi dùng cho mọi chuyển động. Số tác giả dùng: **65** (MotionRam video Google; Skeyecastle "65 khá đẹp"; Shadow 65/65 cho camera + con trỏ), **70** (Vane "chuẩn", 72 cũng được), **80** (MotionRam ElevenLabs; Pranav 80/80 cho logo; Erfan 80/80 (nghe không chắc là influence); chữ cuộn ~80), **85** (MotionRam Lovable / Figma / AI Text Intro). "75 hơi gắt". MotionRam: "mọi chuyển động 24 frame / 1.5 s + graph 65" (nghe không chắc: 24 f ≠ 1.5 s ở 24–30 fps). | G5ui2VpZEJc, LF3h0mZbR-I, r4o9bQTd5CA, 6AC8huip1kY, 8nZ26IlEjP8, d8taJABaT54, 44o_BmTAohc, 8Kb75mLG6z4, -bAV3ADcNGg, wZTi6NroBbc |
| S18 | **1 graph dùng chung cho các lớp đi cùng nhau.** Copy-paste key đã ease sang layer khác, chỉ sửa value; key cùng frame. "Không thì không ăn khớp, đi ngược nhau". Công cụ: Ease Copy / Easy Copy. | x18mEAYUIGk, FYJD8u14HDU, E1sGbc8eSK8, Iw9j7sQU1s4, vye0_xIG5HY, fLoVccro0Mw, nlZY5yhXaLs, LhgQKkxSliE, _pvHr5913Ns |
| S19 | **Key giữa phải "đi qua", không dừng.** Easy Ease cho vận tốc 0 ở mọi key → mỗi key giữa là 1 lần dừng. Sửa: key giữa bật **Continuous** (Keyframe Velocity, "lock outgoing to incoming") rồi nâng tốc độ khỏi 0. Số: rotation 45–50 °/s, position 1 000 px/s ở điểm chuyển cảnh (44o_BmTAohc); sao 500 (iRkEN4doyeQ). Hoặc gộp 2 key giữa thành 1 (XvRQHrGlPTc). "Khựng mềm trông xịn hơn dừng hẳn" (G5ui2VpZEJc). | RY7MtvhnMyA, G5ui2VpZEJc, LF3h0mZbR-I, Nu14O9ge-bU, 8Kb75mLG6z4, 7NVLnG3DCzs, V7etNYvRZzc, w80bcb_mtiU, T9l2o583sEU, 5CvXz53QNn4 |
| S20 | **Không frame chết = CỘNG thêm chuyển động.** Xong cú chính thì null mới trôi tiếp; cảnh cuối thêm null scale chậm; kéo key nền / scale dài ~2 s "để không bao giờ đứng yên" (ElngAB36euY); null kết kéo thêm 1 s (EicGPYk7cFc); cả cảnh zoom out chậm, linear, dưới mọi thứ (pbFpqYPbg1o); slow zoom-in phủ cả cảnh (iqhcdoWrdZM); "luôn cho key chồng lên nhau → vật không lúc nào đứng yên" (Hc2l_n2QjsU). | + RY7MtvhnMyA, tYRvoI04pJk, uT-V_v7I00k |
| S21 | **Đỉnh tốc độ các lớp đi cùng phải TRÙNG frame.** Logo zoom + chữ trượt: kéo key cho 2 đỉnh trùng → cả cụm thành "1 cú" (r4o9bQTd5CA). Key Rotation con trỏ đặt đúng đỉnh speed graph của Position (7NVLnG3DCzs). Riêng màu / glow: vào **sớm hơn chuyển động 1 frame** (6In4U9Wb29U). | r4o9bQTd5CA, 7NVLnG3DCzs, 6In4U9Wb29U |
| S22 | **Lệch key cha / con.** Null cha và layer con có key cùng frame → mất mượt: dời key con lệch đi. Còn rung thì căn key Scale cuối của con trùng key Position cuối của cha. | Qn4X02as7Ao |
| S23 | **Lệch nhịp giữa các chiều / thuộc tính của cùng 1 vật** (bổ sung S6). Size X chạy trước, Y trễ vài frame, bounce decay 12 → 7 → "sống hơn nhiều". Position / Size / Rotation lệch nhau thành "bậc thang". | iqhcdoWrdZM, cXbcQuS2frM |
| S24 | **Stagger có số** (bổ sung S6). Ký tự / dòng 1–3 f · layer con 2–3 f · thẻ 3 f · nhóm 3–5 f ("phép màu ở offset", 60 fps [≈ 1.5–2.5 f@30]) · bản pre-comp chấm lệch 4 f · thẻ danh sách 24 f. Offset 5 f thấy chậm → 2–3 f. Thứ tự đọc: trên → dưới, khung chính trước. Lưới: thứ tự **ngẫu nhiên** đẹp hơn tuần tự, ô giữa vào đầu và đứng làm tiêu điểm. Nhiều phần tử nhỏ: chia nhóm, mỗi nhóm 1 hướng; dồn hết vào 1 null thì "đều quá, mất ngẫu nhiên". "Không gì vào cùng lúc". | 5T4cY895Lt4, TFe8iJqiFYQ, Z11_SvXNemM, VRpX57jdl2I, n7Wq8CjlnjQ, S_TswZL-Qbw, 2C6LdssDoGQ, 7NVLnG3DCzs, IBrgDq_96vA, hHm3NVHBHBc |
| S25 | **Move–hold có chủ đích cho UI lặp.** Toggle: chuyển 5 f, GIỮ 9–10 f "dừng 1 nhịp thay vì phản ứng ngay", cú sau cách 20–24 f. Chữ cuộn: +120 px / bước, đi 10 f, giữ 5 f, influence ~80, bật motion blur (fps không nói). Nhịp dồn: lặp cụm key, mỗi lần nửa khoảng 10 → 5 → 1 f (60 fps). Chậm dần: khoảng key 4–5 → 8 → 10 → 15 → 20 f (60 fps). | EicGPYk7cFc, wZTi6NroBbc, RY7MtvhnMyA, RE4e7ssCvKA |
| S26 | **Snappy và jump cut.** Cú giật snappy = 2 key cách 1 frame. Logo "sắc hơn" = dời 2 key sang phải 1 frame + frame đầu to hơn chút. Nudge 1 frame (2 frame là quá). Jump cut: dựng bản chậm có khoảng dừng → precomp → cắt bỏ khoảng dừng, nối bằng scale 100/0 rồi 0/100. | uUWssfof2eE, 6AC8huip1kY |
| S27 | **Tương phản nhịp.** "Sau cú nhanh phải có cú chậm". "Không có gì mới mọc lên trên màn hình thì tăng tốc". Key cách xa = mượt và chậm hơn. Pan nền dài thì giữ Linear cho trôi đều. | YXOSnWXWo_I, 6In4U9Wb29U, d8taJABaT54 |
| S28 | **Graph quyết định gu.** Curve dốc gắt = playful, tức thì; curve S mềm = chậm, cinematic; ad playful không dùng camera kiểu cinematic. Apple = "rất mượt", "nhiều chuyển động ở đầu rồi tắt dần". Base44 / Solair = "sharp graph" lặp lại. | 2KTvvhEDIDU, C896WUsGAtw, Hc2l_n2QjsU, GVSKq40wWiA |
| S29 | **Bounce có 4 núm; "sang" là biên độ thấp.** Expression bounce: delay (0.02 = nhanh), amplitude (3 → 7 nảy to hơn), frequency (50 → 250 nhiều nhịp hơn), decay (7 → 2 nảy lâu hơn). Số "sang": Freq 1.0 / Amp 0.02 cho đường dài (hQCYaQKEXjY); amp 0.1–0.15 / freq 1.8 / decay 3, mặc định 0.1 / 3.8 / 6 "thấy cứng" (ElngAB36euY, 25 fps); Bouncr 25 (V9) · 30 (-bAV3ADcNGg) · 10 (XvRQHrGlPTc) · 35 % (Wu-utPlKHHs); Amplitude 100 → 50 khi các dòng nảy chồng lên nhau (0I-WQh-ccUk); 0.3 / 1.2 trên chữ (VRpX57jdl2I). Pop có nảy: key 2 Linear + Elastic, Easy Ease thì nảy quá ít (Nu14O9ge-bU). Overshoot 110 % bằng Animator 2 trễ 2–3 f (sZX-0JycXso). Mỗi chuyển động 1 bộ amp / freq riêng (7NVLnG3DCzs). | zEZqDXClPe4 + các ID trong ô |

> **⚖ Influence 65 / 70 / 80 / 85 và "2 đầu bằng nhau".** Erfan: "easing 2 đầu phải bằng nhau (80/80); 80/60 thì không khớp" (-bAV3ADcNGg). Kreative Fusion ngược lại: 85 % lúc vào, 65–75 % lúc hãm (rL70SGtv_hk). bentomotion 0/100 · 100/0 (uUWssfof2eE); Shadow 100/30 cho trượt vào, 100/0 + kéo tay nắm sát "tường" cho bật mạnh (d8taJABaT54). Thực ra không chọi nhau: "bằng nhau" là cho đoạn DI CHUYỂN trong khung (đỉnh giữa); lệch là cho VÀO / RA / bật. **Khuyến nghị:** mỗi video chọn 1 bộ, ghi ở đầu script. Video Việt (mềm, cinematic): di chuyển + camera + con trỏ **65–70 đối xứng, key giữa Continuous**; vào = đỉnh ở frame đầu rồi hãm influence 80–85; ra = gương của vào. 85 / "sharp graph" chỉ khi brief playful (Lovable, Base44). (suy ra từ gu Việt "vào nhanh rồi chậm dần rất lâu", `_KIEN-THUC-gu-viet-chieu-sau-mem.md` mục 3.2.)
>
> **⚖ Bounce.** "Expression bounciness làm animation trông premium hơn" (CuNMrDHDdg0); "clients pay for cute" (Qn4X02as7Ao); nảy 4 frame Bouncr 25 (V9) ↔ "nhiều bounce quá trông không đẹp", bỏ bounce preset (S_TswZL-Qbw); prompt Hera "tránh bouncy hoặc jittery" (7rPa1GvX4Do); "nảy phải có nhưng không lộ" (Qn4X02as7Ao). Otaru chia 2 dòng khách: Zillow sạch, nghiêm túc ↔ Lovable "character appeal" (DC2ICNt9MPo). **Khuyến nghị cho video Việt:** phe "sạch". Không nảy nhiều nhịp, không elastic; overshoot ≤ 108 % (luật POP của xưởng) hoặc bounce expression biên độ rất thấp (amp ≤ 0.05, decay cao) chỉ cho chip / nút UI; chữ và camera không nảy. Nảy rõ chỉ khi brief playful.
>
> **⚖ Luôn chồng ↔ xong cái này mới tới cái kia.** Đa số: chuyển động sau bắt đầu trước khi cái trước dừng (S30). Nhưng: "anim trước phải xong rồi anim sau mới vào" (Nu14O9ge-bU), "mỗi lúc chỉ 1 card trên khung" (7rPa1GvX4Do), toggle giữ 9–10 f (EicGPYk7cFc). **Không chọi:** chuyển động (camera, container, null) thì chồng nhau, không có điểm dừng; **ý / nội dung để đọc** thì tuần tự, mỗi lúc 1 ý, có giữ.

#### 2. Null / camera rig
| # | Luật + thông số | Nguồn |
|---|---|---|
| S30 | **Null stacking = gốc của "mượt".** Mỗi chuyển động = 1 null mới, 2 key. Null mới làm CHA null cũ. Key của null mới bắt đầu GIỮA đoạn key của null cũ → đà liền, không "dead spot". Scale + Position chồng nhau cho đường cong "quay" thay vì thẳng (tới 7 controller, YXOSnWXWo_I). Nhồi nhiều key lên 1 layer = cứng, rẻ (QmXThvJSwCY). "1 controller không làm được master fluidness" (GKnaC9rcQlo). Số mẫu: null dưới đi 20 f, null trên bắt đầu sau 5 f, dài 20 f, đi ngược chiều, influence 65–70 → văng rồi hãm (VRpX57jdl2I). Cách nhân: chọn null, U, xoá key cũ, null cũ làm con null mới, đổi màu label. | QmXThvJSwCY, VFpIPGZ9Eq0, YXOSnWXWo_I, -vOouetMTno, GKnaC9rcQlo, VRpX57jdl2I, HRdweRE8_HM, EGX4G2omDlg, d1BlxJvfPCg, u302hpxNDFs, jp-XjJGxXHg, YJqFFifvPJY, rNUrjy5XGd4 |
| S31 | **Mỗi null 1 việc.** Đặt tên theo việc (P1 = position, S1 = scale, "text control", "click"). Cú thứ hai dùng null riêng để không phá cú thứ nhất. Click trên null riêng. Con trỏ không được ăn scale của thẻ: split layer đúng lúc đó, parent sang null khác. Dời vị trí mà không đụng key: parent vào null tạm, dời, xoá null. | LF3h0mZbR-I, 6AC8huip1kY, xFHdvuwtOBs, Nu14O9ge-bU, iqhcdoWrdZM, F2kdVbDCdrk, _pvHr5913Ns |
| S32 | **1 hệ = 1 bộ điều khiển** (mở rộng S8, có số). Proximity không cần key: `dist = Math.abs(toComp(anchorPoint)[1] - null.position[1])`; Scale `linear(dist, 0, 500, 120, 60)`, Opacity `linear(dist, 0, 500, 100, 0)`; tác giả chỉnh tay: đỉnh 160, sàn opacity 30, bán kính 200; null focus đứng giữa khung, danh sách trôi qua (d1BlxJvfPCg). Vòng video 3D: null + slider spread / radius / orbitX / orbitY, Z 12 000, radius 6 000 → 0 = hút vào tâm (TFe8iJqiFYQ). Rig orbit 6 slider: rotation 115, base scale 30, active scale 19, focus angle −141, radius 350 (XvRQHrGlPTc). Size = 2 slider X / Y (iqhcdoWrdZM). Property link Size / Roundness của viền + bóng vào main shape (wf31LDtmuuE, V1). 4 góc khung link vào 1 bản gốc, chỉ đổi Offset (iqhcdoWrdZM). Vòng avatar: rotation từng avatar = rotation null × −1 → đầu luôn thẳng (u302hpxNDFs). Con trỏ bám cuối chữ: `sourceRectAtTime(time).width` (kCuo_hyPJ-4). | các ID trong ô |
| S33 | **"Camera" 2D = chuỗi null scale / position**, không cần camera 3D. Mỗi cảnh thêm 1 null cha; chuyển cảnh = zoom null tới khi nền trống phủ kín khung rồi nối cảnh sau (u302hpxNDFs). Cả cảnh scale 108 → 100 + null cha 150 → 100 trong ~1 s, value graph gắt (um7FEfxzHoo). Null scale 1500 → 100, đỉnh ở đầu (HRdweRE8_HM). Logo null 150 → 50 trong ~1.5 s, influence ~80 (r4o9bQTd5CA). Camera hậu kỳ: adjustment + Transform, scale 110 → 125 / 105 / 115 / 100 (kJ32A9OJZiI). Nảy theo beat: null scale 100 → 105 → 110 → 115 → 120 → giữ → 115 → 110 → 105, mỗi bước 1 f, Hold key (ZvtZ4FLlFsE, 30 fps). Rung tay: Transform trên adjustment, key đầu = key cuối, giữa lệch ngẫu nhiên (1MRYPWrKXOU). | các ID trong ô |
| S34 | **Camera 3D thật: luôn là con của null 3D** ("di camera trực tiếp là địa ngục", rMpxu4461GU). Tiêu cự: **35 mm** (50 mm ít parallax, 28 mm quá sâu — ElngAB36euY; cũng d9WR9auQh6g, a-gaDikR468, 9cZB_yzOe54), 50 mm (kCuo_hyPJ-4, GJw01sU_HS8), 19 mm cho zoom out rộng (1MRYPWrKXOU), 20 → 24 mm để khớp phối cảnh ảnh gốc (rMpxu4461GU); model 3D: camera Z −35 000 + Zoom 35 000 cho hết méo (uUWssfof2eE). Đổi góc tức thì: Hold key + Orientation (gom XYZ), sau cú đổi thêm 1 key trôi nhẹ (1MRYPWrKXOU). Bay xuyên vật: null Rotation Z −35° → 35° → 210° → 360° → 45° (44o_BmTAohc). Camera X Rotation 18° → 0 trong ~1 s đầu cảnh (Z11_SvXNemM). DOF: bật DOF, key Focus Distance bám vật, giảm Blur Level nếu nhoè quá (a-gaDikR468, f3O1aWNTKNQ). DOF giả: adjustment Gaussian 25 kẹp giữa lớp chính và lớp nền (um7FEfxzHoo); Camera Lens Blur với map = Ramp link null "focus", radius 20 (tcRCqapoODw). | các ID trong ô |

> **⚖ 1 controller hay nhiều controller.** S8, Tarık "1 null điều khiển cả scene" (EicGPYk7cFc), Mhd "1 cảnh nằm trên 1 null chính" (gnoBfDFE2NA) ↔ Otaru "1 controller không làm được" (GKnaC9rcQlo), Bart chuỗi 7 controller (YXOSnWXWo_I). **Không chọi:** 1 bộ điều khiển cho **hệ** (vị trí tương đối giữa các phần tử: proximity, carousel, size); nhiều null nối chuỗi cho **thời gian** (mỗi cú 1 null, chồng nhau). **Khuyến nghị:** cả cảnh treo dưới 1 null gốc (để dời / scale cả cảnh) + chuỗi null cho từng cú; phần tử nhỏ rải rác thì không dồn vào 1 null (2C6LdssDoGQ).
>
> **⚖ Parent vào null trước hay sau.** Đa số parent trước rồi key null. Shyamxmov nhấn 2 lần: animate xong hết rồi mới parent vào null ở bước cuối (KiQd34xKwj4). Khi dựng bằng script thì thứ tự không quan trọng (suy ra); chỉ cần null có anchor đúng tâm trước khi parent (Hc2l_n2QjsU, NQkoPnaCjPc).

#### 3. Chuyển cảnh
| # | Luật + thông số | Nguồn |
|---|---|---|
| S35 | **Cắt / đổi ĐÚNG ĐỈNH speed graph** (mở rộng S3, áp cho mọi thứ). Match cut camera: pan null ~2 s, F9, đỉnh = điểm cắt (BLUFOYXjKLA). Cắt layer (Alt+] / Ctrl+Shift+D) đúng đỉnh. Đổi Source Text đúng đỉnh → mắt không thấy cú đổi (2C6LdssDoGQ). Đổi con trỏ mũi tên → bàn tay đúng đỉnh (HRdweRE8_HM). Đổi iPhone → MacBook ở giữa 2 key, lúc nhanh nhất (cXbcQuS2frM). Mhd: marker −5 f / +10 f quanh đỉnh, đổi hình 1–3 f sau đỉnh (60 fps [≈ −2.5 / +5 f@30]). Chữ xuất hiện đúng đỉnh của cú camera / model rồi trôi nhẹ (uUWssfof2eE). | + 6AC8huip1kY, Jccbzpicst8, LF3h0mZbR-I, Nu14O9ge-bU, EGX4G2omDlg, fTiP6Km-jbs, hQCYaQKEXjY |
| S36 | **2 graph chuyển cảnh phải nhớ.** Cuối cảnh A "chậm → rất nhanh" (tăng tốc ra); đầu cảnh B "nhanh → chậm" (lao vào rồi hãm), cùng hướng; key ra = đảo của key vào. Snipzyae dùng như hằng số: null cha + 2 key cách đúng **14 frame**, đẩy 740 / 760 / 1 160 px hoặc scale 80 / 120 / 125 / 150 (wf31LDtmuuE ở 60 fps ≈ 0.23 s; d9WR9auQh6g, kY6Hz6zkgxA ở 30 fps ≈ 0.47 s: cùng số frame, khác thời gian). Trong cảnh: null 1 trôi (Position lệch 250 → 0, zoom out chậm), null 2 chỉ lo cú chuyển (d9WR9auQh6g). Match cut scale 110 → 100 trong 20 f, velocity 85, cắt giữa chuyển động (rL70SGtv_hk). | d9WR9auQh6g, 1MRYPWrKXOU, S_TswZL-Qbw, 6In4U9Wb29U + ô |
| S37 | **Che mối nối ở đỉnh bằng 2–14 f "nhiễu".** Blur spike: Fast Box Blur 0 → 35 → 0 theo cú máy (44o_BmTAohc); Gaussian 50 trên adjustment chỉ dài 2 frame (EGX4G2omDlg); BCC Fast Lens Blur cao → 0 trong 15 f + null đẩy 200 (kY6Hz6zkgxA, 30 fps); adjustment ~14 f Gaussian + Exposure 0 → đỉnh → 0 (9cZB_yzOe54); blur 0 → 30 → 0 trong 10 f (V8). Flash: Deep Glow Exposure 0 → 0.93 → 0 đúng đỉnh — "gây nhiễu cho mắt khỏi thấy mối nối" (1MRYPWrKXOU); Exposure flash ở frame click về 0 sau 10 f (LhgQKkxSliE); adjustment Exposure 1–1.5 → 0 (c5LVYoSRsAA, 60 fps). Solid trắng opacity 0 → 100 khớp key thoát = chuyển trắng (r-AuNLNYdGQ). | các ID trong ô |
| S38 | **Hình cuối cảnh A = hình đầu cảnh B (match shape).** Rect bo co dần + tròn dần 5–6 bước tới đúng chấm của cảnh sau (VPw2HPyvliI). Mask phủ comp co lại thành nút, góc vuông → tròn (1MRYPWrKXOU). Thẻ Size → 1920 × 1080, Roundness → 0 (VRpX57jdl2I); khung cuối Roundness 41 → 0 (5T4cY895Lt4); corner radius 40 → full khung (pbFpqYPbg1o). Ô search → trang web: trang bắt đầu đúng size ô (bóp Y), Opacity 0 → 100 rất sớm, Roundness nền rất cao → bình thường trong ~2 s, **key cuối A = key đầu B** (vào precomp soát) (GKnaC9rcQlo). Ảnh có / không vật (xoá bằng AI) cùng khung, parent nhau (VRpX57jdl2I). Loader nhân 3 bản, 1 bản stroke → fill làm matte mở cảnh sau (1MRYPWrKXOU). Con trỏ cảnh sau bắt đầu đúng chỗ con trỏ cảnh trước dừng (8Kb75mLG6z4). Chụp frame cuối A ghim lên màn để dựng frame đầu B; B = duplicate A rồi xoá vật thừa (2KTvvhEDIDU). Cross-fade bản hiệu ứng ↔ bản sạch ±20 f, graph 95/95 (5T4cY895Lt4, 60 fps [≈ ±10 f@30]). | các ID trong ô |
| S39 | **Cảnh B phải đang chạy lúc lộ ra; B bắt đầu khi A còn chạy.** "Comp sau đứng là chết" (1MRYPWrKXOU). Cảnh sau chồng 10–15 f lên cảnh trước (ZvtZ4FLlFsE, 30 fps); cắt cảnh 3–4 f trước khi hết animation (fLoVccro0Mw, 29.97 fps). Pacing: "logo vẽ được nửa thì cắt camera" (2KTvvhEDIDU). Lỗi hay gặp: chuyển cảnh bắt đầu khi chữ chưa kịp xong → kéo key chữ sớm lên (wf31LDtmuuE). Làm chuyển cảnh SAU CÙNG, khi 2 cảnh đã xong (hQCYaQKEXjY). | các ID trong ô |
| S40 | **Vật làm cầu nối, có số.** Iris: mask tròn nhỏ Expansion −50 → phủ khung trong 1 s, Feather ~140 (Z11_SvXNemM). Sao 4 cánh xuyên Z (Inner 30 / Outer 80, Inner Roundness 200 %, Outer 10 %): Z −2595 → −2140 → 0, Rotation −45° → 90° → 270°, influence 70 / 50 / 90, key giữa Continuous; cảnh trước dùng sao làm alpha matte (iRkEN4doyeQ). CC Lens: Size 100 → 4 (nghe không chắc), Convergence 0 → 100, Center bám đúng vật (wf31LDtmuuE). Vòng tròn trắng blur nở (zrnIQqWUnIE). Con trỏ "kéo" nền mới (solid 4-Color, chung 1 null) lên, câu mới vào cùng hướng kéo (zfm8fveZUgg). Loop liền: cuối zoom in 100 → 400 (graph 90), cắt ở đỉnh; đầu comp zoom in 25 → 100 (Nu14O9ge-bU). | các ID trong ô |
| S41 | **Chuyển cảnh chấm / gradient kiểu Base44** (nặng, render riêng). Dot: CC Ball Action Grid Spacing 10, Ball 38–40, Shading 0 + Tint trắng; Block Dissolve đặt ĐẦU stack, 50–100 → 0 trong 1 s / 90 f, graph fast-in; trộn Gradient Wipe (map = shape trắng Fast Box Blur 148–156) 58 → 0; bản trùng lệch 4 f; Ball 38 → 76 ở 20 f cuối để lấp kín. Gradient Wipe theo depth map + Colorama: Phase chỉ trong 0–1; Output Cycle phải mượt, màu cạnh nhau trên vòng màu (màu đối diện là xấu); Softness 50–75 %. Rough Edges Border 10 → 40 bo mềm video. Effect nặng → render ra rồi thay vào comp. | 5T4cY895Lt4, TFe8iJqiFYQ, b-HVvMLIOtw, z_pFGknc1dU, 2C6LdssDoGQ, gnoBfDFE2NA |
| S42 | **Đổi màu nền = cú chạm thêm.** Nền solid + effect Fill, key màu theo cảnh: "đổi màu = thứ làm UI animation hơn hẳn" (cXbcQuS2frM). 4-Color Gradient key màu / điểm (u302hpxNDFs, kJ32A9OJZiI); màu brand "tràn vào" đúng lúc vật xoay, cùng graph (Hc2l_n2QjsU). Đổi nền "vô hình": nhân đôi nền + 4-Color, Opacity 100 → 0 trùng cú camera (kCuo_hyPJ-4). Tint "Map Black to" đen → trắng 12 f (XvRQHrGlPTc). Tách nền (Ctrl+Shift+D) ngay đỉnh transition (Jccbzpicst8). Đổi màu trong 3–5 f (Nu14O9ge-bU). Lật nền đen → trắng đúng lúc hero lướt qua, hoặc Invert 100 → 0 (_pvHr5913Ns). | các ID trong ô |

> **⚖ Đổi màu lúc nào.** "Đặt lúc vật gần đứng yên, không giữa cú scale" (Nu14O9ge-bU) ↔ "đổi đúng điểm cắt" (2C6LdssDoGQ). Không chọi: đổi màu GIỮA cảnh thì đặt lúc vật gần đứng; đổi màu Ở CÚ CẮT thì đặt đúng đỉnh để cú cắt che.

#### 4. Chữ
| # | Luật + thông số | Nguồn |
|---|---|---|
| S43 | **Text Animator chuẩn SaaS — dải số** (củng cố công thức V2 / V4). Animator: Opacity 0 + Position Y 10–100 (+ Blur 2–30, + Fill màu lúc đầu). Range Selector → Advanced: Based On Words hoặc Characters (Excluding Spaces cho tinh), Shape Ramp Up, **Ease High 20–25 · Ease Low 100**, key Offset −100 → 100 trong ~12 f – 1 s tuỳ độ dài câu (12 f ở 60 fps của -bAV3ADcNGg [≈ 6 f@30]). Biến thể: Units Index + Start 0 → 100 (kJ32A9OJZiI); Ease High −50 / Low 100 với Offset −50 → 100 (um7FEfxzHoo; rMpxu4461GU nghe không chắc); Ease 50 / 50 (ZUoGfmYDPT4); Ease High 50 / Low 100 (hjvi_SwKAgk, nghe không chắc tên 2 trường). Ra = Offset 100 → −100. Làm 1 lần, copy animator sang layer khác. | FYJD8u14HDU, x18mEAYUIGk, IBrgDq_96vA, 2lx2ClP-cZg, 44o_BmTAohc, 8pPk9c7eSM4, ElngAB36euY, -vOouetMTno + ô |
| S44 | **Thư viện kiểu chữ có số.** Cinematic: per-character 3D, Position Z −5000, Opacity 0, Blur 100, Randomize Order, Offset −100 → 100 trong 1 s (8pPk9c7eSM4). Ethereal: Scale 150 + Opacity 0 + Blur 40, Characters, Ramp Up, 2 s (sZX-0JycXso). Tracking: Opacity 0 + Tracking 20–25 + Blur 10–11, Ease 50 / 50, 2 s (sZX-0JycXso); Opacity + Tracking ~30, căn trái (r4o9bQTd5CA); snapping Tracking −17 + Position + Opacity (zEZqDXClPe4); Tracking Amount từ âm về gốc (8Kb75mLG6z4). Variable font: Font Weight mỏng → đậm + Tracking cùng 1 curve (uUWssfof2eE). Pop 110 %: Animator 2 Scale 110 trễ 2–3 f (sZX-0JycXso). Blur-in theo ký tự: Gaussian 100 → 0 trong 10 f, xong ở 15 f (8pPk9c7eSM4). Chữ 3D: per-char 3D, Z ~1700 + Opacity 0 (Jccbzpicst8, 25 fps). Giải mã ký tự: Character Value, Units Index, Offset 8, 4 animator 35 / 91 / 36 / 126, Toggle Hold Keyframe (LF3h0mZbR-I, nghe không chắc). | các ID trong ô |
| S45 | **Gõ chữ (typewriter).** 12 ký tự/s là tự nhiên nhất (4 = chậm, 20 = nhanh). Gõ cứng: Range Start + Smoothness 0. Type-on 2 animator: A1 Scale 0 + Smoothness 0 (để gắn con trỏ), A2 tạo RIÊNG Opacity 20 % + Smoothness 80–90 (mờ dần vào); chữ căn TRÁI; dừng gõ = copy 1 key Offset sang sau (đoạn phẳng); con trỏ bám cuối chữ bằng `sourceRectAtTime`, tắt ngay trước khi gõ xong. Gõ khớp từng tiếng gõ trong audio. Animator 2 Fill màu, Shape Round, Smoothness 100, chạy lệch → vệt màu lướt qua chữ đang gõ. Ô chat cao thêm theo từng dòng, chữ dời về tâm, icon trượt xuống. | 8pPk9c7eSM4, hjvi_SwKAgk, RE4e7ssCvKA, kCuo_hyPJ-4, fTiP6Km-jbs, Wu-utPlKHHs, r-AuNLNYdGQ |
| S46 | **Câu ghép từng từ, null giữ câu ở giữa.** Mỗi từ mới vào thì null dời cả câu để luôn căn giữa (V4, 6In4U9Wb29U). Từ: Fill xanh nhạt → trắng + Deep Glow Exposure → 0 (loé) + Transform Y + opacity + Bouncr; màu / glow sớm hơn chuyển động 1 frame (6In4U9Wb29U). Tách từ / ký tự bằng Text Exploder, lệch 2–3 f (gnoBfDFE2NA, 7NVLnG3DCzs). Mỗi cụm chữ 1 layer; icon chèn vào khoảng trắng trong câu, parent vào chữ (u302hpxNDFs, zfm8fveZUgg). Từ "Build" đứng giữa, "Apps" vào thì đẩy (2C6LdssDoGQ). | các ID trong ô |
| S47 | **Lộ / đổi chữ bằng matte trượt, không fade tại chỗ.** "Reveal bằng opacity không đẹp" → rectangle alpha matte trượt + chút blur ngang (G5ui2VpZEJc). Rect + Fast Box Blur ~45 làm matte trượt (9cZB_yzOe54, VFpIPGZ9Eq0). Mask path + Mask Feather ~90 thay fade (sZX-0JycXso). Đổi chữ trong "cửa sổ": mask rounded rect, Feather ~10, chữ cũ trượt ra, chữ mới trượt vào (FYJD8u14HDU). Linear Wipe −90, Feather 200–350; bản 2 tô màu lệch 1–3 f → màu chạy trước, trắng theo sau (KiQd34xKwj4). Thanh trắng trượt, chữ chạy trễ 1 f sau thanh (TFe8iJqiFYQ). Quét gradient → trắng: 2 bản chữ Alpha Matte + Alpha Inverted Matte cùng 1 mask Feather 200–250 (6AC8huip1kY). Màu chạy trong chữ: ellipse stroke blur làm matte quét ngang (FYJD8u14HDU); radial gradient Hard Light 3 màu trượt (_pvHr5913Ns). Chữ mờ 2 mép: shape tròn Fast Box Blur 115 làm matte (zrnIQqWUnIE); giấu chữ dưới thanh search: shape Fast Box Blur 50 làm matte (HRdweRE8_HM). | các ID trong ô |
| S48 | **Chữ "đắt".** Không đen / trắng thuần: Gradient Ramp navy → xanh sáng thay đen (wZTi6NroBbc, EicGPYk7cFc); "chữ đen pha gradient đen → xám mới premium" (u302hpxNDFs). Chữ phụ hạ opacity 70 % (wf31LDtmuuE, kY6Hz6zkgxA, TFe8iJqiFYQ) hoặc tầng 72 / 67 / 34 % (u302hpxNDFs). 1–2 font, Bold tiêu đề + Regular / Medium phụ (V2, IBrgDq_96vA). Exit ngắn: chỉ trượt 70–80 px, "trượt ra nhiều px thấy kỳ" (pbFpqYPbg1o). Không phải từ nào cũng động: chữ đẹp = kiểm soát mắt nhìn đâu, đọc gì trước (8pPk9c7eSM4). Chữ sáng theo giọng: Fill màu nhấn, chữ gốc trắng xám (không trắng thuần), End 0 → 100 theo lời, Deep Glow Radius 10 (sZX-0JycXso). | các ID trong ô |
| S49 | **Số đếm.** Slider Control + Source Text `Math.round(effect("Slider Control")("Slider"))` (IBrgDq_96vA); hậu tố "%", "GB" viết trong expression (lsJ_yMYdeJQ); `.toFixed(1) + "%"` (44o_BmTAohc). Không bắt đầu từ 0 ($13, hệ số ×10) (Wu-utPlKHHs). Dải nhỏ (1324 → 1342) vì dải lớn chạy quá nhanh, không đọc được (_pvHr5913Ns). Số đổi số chữ số thì dời để luôn giữa (V8); "K" parent theo số (XvRQHrGlPTc). Nhãn "+$312" xanh lá trượt lên + mờ đúng frame click (Wu-utPlKHHs). Cuộn số kiểu cơ: cột số trong matte + Posterize Time 12 (S_TswZL-Qbw). | các ID trong ô |

> **⚖ Tracking.** "Chữ nhỏ hơn + tracking rộng hơn = sang" (tYRvoI04pJk) ↔ đa số SaaS để tracking âm cho tiêu đề: SF Pro −33 (V9, BLUFOYXjKLA), −40 (IBrgDq_96vA, EGX4G2omDlg), −25 (zfm8fveZUgg), −5 … −8 (PKzrVam6Nds). Rộng cho chữ nhỏ / nhãn phụ; âm cho tiêu đề to. Việt đã chốt tracking âm nhẹ cho chữ chính (memory font) → theo Việt; chữ nhãn nhỏ thì được nới (suy ra).

#### 5. UI, con trỏ, click, hover
| # | Luật + thông số | Nguồn |
|---|---|---|
| S50 | **Ngữ pháp con trỏ.** Anchor ở đầu mũi. Đường đi là cung (Spatial Bezier / Convert Vertex / Continuous Bezier), cung lõm vào; "đi thẳng trông thô, giả". Xoay nhẹ −13° / −16° "người ta không thấy nhưng có" (5CvXz53QNn4); −10° → 15° khi đi (Z11_SvXNemM). Orient Along Path. Vào từ ngoài khung, đỉnh tốc độ ở đầu: 20–40 f (RY7MtvhnMyA, 60 fps [≈ 10–20 f@30]), 60 f (VRpX57jdl2I, fps không nói), 0.75 s (Z11_SvXNemM). Key Rotation đúng đỉnh speed graph của Position. Thoát: chậm đầu rồi rất nhanh, nhỏ lại; "slow in, fast out". Không xoay / twist thêm "gây phân tâm". Con trỏ cùng màu nền hoặc màu chữ + Drop Shadow để tách; con trỏ "bay" trên thẻ: DS 60 % / 75 / 100 (LF3h0mZbR-I). Vệt: bản dưới Echo + Fast Box Blur ~5, blur 0 → giá trị trong 10 f để lúc đứng thì nét. Con trỏ 3D: Advanced 3D extrude + Bevel Concave (d8taJABaT54); renderer Cinema 4D, Extrusion 500, hạ anchor cho con trỏ "chúi" vào thẻ (LF3h0mZbR-I). Kéo thả: parent vật vào con trỏ rồi cắt layer để thả (a-gaDikR468). | Qn4X02as7Ao, 7NVLnG3DCzs, gnoBfDFE2NA, LF3h0mZbR-I, 0I-WQh-ccUk, 5CvXz53QNn4, d8taJABaT54, a-gaDikR468, Nu14O9ge-bU, EGX4G2omDlg, kJ32A9OJZiI, YXOSnWXWo_I |
| S51 | **Click có số** (bảng ngay dưới). Thứ tự tự nhiên: con trỏ xuống trước → nút phản hồi → con trỏ lên → nút về (1MRYPWrKXOU). Click rơi đúng đỉnh của đường scale (8Kb75mLG6z4). Click "sớm": đặt cú click 2 key trước vị trí cuối của con trỏ (5CvXz53QNn4). Click impact = scale cả con trỏ lẫn UI bên dưới cùng lúc (nlZY5yhXaLs). Click phải xong ngay trước khi controller dừng (YXOSnWXWo_I). | các ID trong ô + bảng |
| S52 | **Vật bị bấm PHẢI phản ứng** (mở rộng S11). Click đúng: nút NHỎ lại + TỐI đi (key Exposure); sai là to / sáng lên (Jccbzpicst8). Tint trắng → xám nhạt → trắng (Wu-utPlKHHs); Fill tối rồi trở lại (Nu14O9ge-bU, zfm8fveZUgg). Mũi tên 17 → 15 → 17 % đúng frame nhấn; phần tử kế tiếp trồi ra ngay frame đó (PKzrVam6Nds). Turbulent Displace size 14, Amount 0 → 50 → 0 (9 f mỗi nửa) + Wave World Height Map Screen làm sóng (Z11_SvXNemM). Đổi màu / hình / bóng đúng frame bấm (iqhcdoWrdZM). Sau click: CC Light Sweep chạy qua thanh, Sweep Intensity bật trước 2–5 f, + Linear Wipe chữ cùng key, cùng hướng (GKnaC9rcQlo); Light Sweep chạy qua bar + Deep Glow Exposure bật rồi tắt dần (YXOSnWXWo_I). "Mọi vật cùng chuyển động theo cú impact" (2KTvvhEDIDU). Click đẩy cả khối xuống nhường chỗ (1MRYPWrKXOU). Thêm SFX click (YXOSnWXWo_I). | các ID trong ô |
| S53 | **Gợn click.** Vòng tối scale 0 → 170 % trong ~40 f (RY7MtvhnMyA, 60 fps [≈ 20 f@30]), graph nhanh đầu, parent vào con trỏ, opacity 80–90, Fast Box Blur. Ripple stroke: Trim Paths Start +15–20 % / End −15–20 % + Stroke Width 40–48 + Rotation 180° trong ~10 f, opacity 70 → 0 (xFHdvuwtOBs). Circle trắng scale 0 → to, opacity 50 → 0 (5CvXz53QNn4). 4 vạch "burst" tản ra (8Kb75mLG6z4). Vòng stroke 49 + Fast Box Blur 9 / 29 (hQCYaQKEXjY). Vòng đồng tâm opacity 5 → 15 %, mỗi lớp lệch 1 f (Jccbzpicst8). Repeater 24 bản, end opacity 0, offset −5 → 0 (Zfx5oL3pPmk). Pulse: stroke width + scale ~30 f, nhân bản lệch pha (GJw01sU_HS8). | các ID trong ô |
| S54 | **Hover.** Hover sáng: ellipse + Fast Box Blur 50–70 parent vào con trỏ, làm track matte cho (1) layer trắng 75 % và (2) layer viền Deep Glow → chỉ chỗ con trỏ lướt qua sáng lên; sáng NỀN thôi, không sáng nút (-vOouetMTno). Hover scale nhẹ 70 → 72 (um7FEfxzHoo); nút 100 → 109 + mũi tên trượt ra; null cả khối 100 → 110 (-vOouetMTno). Proximity không key (S32). Selection rectangle + bóng nở khi con trỏ tới (YXOSnWXWo_I). | các ID trong ô |
| S55 | **Container = Rectangle + Size + Roundness.** Mọi shape (kể cả tròn) là Rectangle chỉnh Size + Roundness → morph dễ. Đổi kích thước bằng **Size, không Scale** (giữ stroke / roundness). 1 main shape dưới cùng làm matte + cha cho mọi thứ bên trong; fade cả cụm chỉ cần opacity layer chính hoặc solid đè. Anchor = Size / 2 để chỉ mọc 1 phía (lx44Y6Wusv4). Giãn khi đang chạy: key Size giữa đường trượt; co bề ngang nút lúc bay. Morph 25–30 f "rất nhanh đầu, rất chậm cuối" (VRpX57jdl2I, fps không nói). Morph không cần key Path: vẽ shape mới đè lên, cùng cha, bắt đầu đúng key Scale cuối (Qn4X02as7Ao). Bounce dán vào Rectangle Size → nút "giãn lỏng" (tYRvoI04pJk). Thanh dock nở chỉ trục X 83 → 98 %, icon con tản 2 bên (fTiP6Km-jbs). Matte đảo ở đáy hộp: phần tử ra khỏi hộp tự biến mất (hQCYaQKEXjY). | VRpX57jdl2I, -bAV3ADcNGg, ODJrI0iDUS4, F2kdVbDCdrk, 2lx2ClP-cZg, fTiP6Km-jbs, 7f74XjwXyv8, 7NVLnG3DCzs, LF3h0mZbR-I, Nu14O9ge-bU + ô |
| S56 | **Thành phần UI có số.** Vòng %: Trim End 15 → 98 % trong 2 s, chậm–nhanh–chậm + Slider 0 → 85 (IBrgDq_96vA); vòng tiến độ Start = End = 15 % rồi tăng End (xFHdvuwtOBs). Bar chart: stroke 17 round cap, Trim lệch 3 f (IBrgDq_96vA); 7 cột stroke 115, cột cuối ra khỏi khung làm chuyển cảnh (5CvXz53QNn4). Donut: Trim 0 → 100 trong 1 s + Rotation −200° → 0 cùng lúc (w80bcb_mtiU). Skeleton loading: fill xám + CC Light Sweep 45°, quét 5–10 f, 2–3 bản lệch key (Wu-utPlKHHs). Loading → tick: ellipse stroke 4, Trim End 80–90 % xoay → Convert to Bezier, key path thành tick (Wu-utPlKHHs). Bôi đen chữ: line dày bằng chiều cao chữ, Multiply opacity 60, Trim từng dòng lệch 3 f (HRdweRE8_HM). Highlight bút dạ: Create Nulls From Paths → Points Follow Nulls, Multiply (0I-WQh-ccUk, ZVl-pNZoTEs). Đoạn line chạy: Trim Start / End lệch 1 hằng số (4; bản nhỏ 1–3) (7NVLnG3DCzs). Waveform: rect scale Y 20 → 90 → 20 + `loopOut("pingpong")`, lệch từng thanh (CdKRO7dAnmM). Scanner: thanh blur + track matte + `loopOut()` (_pvHr5913Ns). Khung snapshot 4 góc: Trim + Flip (_pvHr5913Ns). | các ID trong ô |
| S57 | **Lấy UI thật, không vẽ lại từ đầu.** Dùng UI / màu / font của chính brand; mục tiêu "giống UI 90 %". Figma Community → Copy as SVG → Illustrator "Web Large 1920 × 1080" → xoá clipping mask → Release to Layers (Sequence) → lưu .ai → import Composition – Retain Layer Sizes → bật Continuously Rasterize; extension Figma → AE làm mất chất lượng + mask (a-gaDikR468). Xẻ screenshot: duplicate + mask từng mảnh, solid cùng màu nền đè chỗ cũ. "Nheo mắt" để biết phần UI nào thật sự cần hiện, bỏ vụn (rNUrjy5XGd4). Thứ chỉ hiện 2–3 f thì đừng tốn công (VRpX57jdl2I). Screenshot thô / screen recording chán = rẻ. | E1sGbc8eSK8, XtGgfCs7czo, zrnIQqWUnIE, a-gaDikR468, d8taJABaT54, hu06BPmKf2s, FyqYCDEpqUI + ô |

**Bảng click** (con trỏ và vật bị bấm; fps nguồn trong ngoặc):

| Nguồn | Con trỏ | Vật bị bấm |
|---|---|---|
| Z11_SvXNemM (không nói) | 100 → 60 % (7 f) → 100 % (7 f) | thẻ 100 → 80 % đúng giữa click |
| zy3y3qgXLZc (60) | 100 → 70 → 100 trong 2–3 f (1 f là ít) [≈ 1–1.5 f@30] | — |
| RY7MtvhnMyA (60) | 3 key cách 10 f [≈ 5 f@30], influence giữa 5–15, 2 đầu 80–95 | folder Rotation −3°, scale xuống + bounce |
| ODJrI0iDUS4 (60) | key giữa Scale 75 + bounce, 6–7 f vào / 6–7 f ra | null cha Rotation −1…−2°, scale xuống nhẹ, Fill đổi màu |
| VRpX57jdl2I, 7NVLnG3DCzs | Scale + Orientation ở −5 / 0 / +5 f | chữ được bấm scale cùng lúc |
| Nu14O9ge-bU | null riêng 100 → 95 → 97 → 100 trong vài f, graph giãn giữa | nút tối đi + nhún theo |
| a-gaDikR468 | 100 → 97 → 100, mỗi key cách 2 f ("giảm 2 là quá ít") | — |
| RyDlCtUxKII (CapCut) | — | −2 % trong 3 f, về 100 trong 3 f + nền xám sau thẻ phóng ra rồi tan |
| d8taJABaT54 | −5 % (2D), −4 % (3D) | — |
| -bAV3ADcNGg (60) | 85 % | 91–95 % + rotation ±4° |
| 5CvXz53QNn4 | scale 4 → 3.5 → 4 (≈ 88 %), rotation −16° | — |

> **⚖ Mức nén click.** Con trỏ 60–97 %, vật 80–98 %. **Khuyến nghị:** con trỏ (vật nhỏ, cần thấy rõ) 70–85 %, 2 f xuống + 3–5 f lên @30; vật to (nút, thẻ) chỉ 94–97 % kèm tối đi; 60 % / 80 % kiểu Sharp Motion chỉ cho brief playful. kitSaaS hiện là con trỏ 100 → 70 → 100 (2 + 3 f), vật 94 % → nằm trong khuyến nghị.
>
> **⚖ Anchor con trỏ.** Đầu mũi (đa số) ↔ đáy con trỏ "để nhấn giống cổ tay" (8Kb75mLG6z4) / hạ anchor cho con trỏ 3D "chúi" (LF3h0mZbR-I). Khuyến nghị: đầu mũi cho click 2D (tâm gợn trùng điểm click, S1); anchor thấp chỉ cho con trỏ 3D nghiêng.
>
> **⚖ Nhiều chi tiết hay ít.** "Mẹo premium: thêm nhiều chi tiết càng tốt" (EeIa-pAZH1A); thêm shape nền để frame không trống (XtGgfCs7czo) ↔ "nheo mắt, bỏ vụn" (rNUrjy5XGd4), "1 chuyển động mạnh là đủ" (ZUoGfmYDPT4). Không chọi: chi tiết TĨNH (viền, bóng, vạch, nhãn phụ) thì thêm cho khung "đầy"; CHUYỂN ĐỘNG thì chỉ 1 cú chính mỗi beat.

#### 6. Nền, màu, ánh sáng, kính
| # | Luật + thông số | Nguồn |
|---|---|---|
| S58 | **Nền không phẳng, không trắng / đen thuần.** Off-white ngả xanh (kiểu Stripe), hơi vàng, kem ấm, trắng ngà; màn chuyển trắng ngà, không trắng thuần (kY6Hz6zkgxA). Apple: gradient siêu mềm xám rất nhạt → trắng; "nền không bao giờ phẳng" (8s4kFPc6qPs). 4-Color Gradient: 2 điểm trắng gần nhau giữa khung + 2 điểm màu **đẩy ra ngoài khung**. Nền tối: radial tím đậm → đen (kJ32A9OJZiI); thêm 1 lớp đen base để dựng contrast (lsJ_yMYdeJQ). Nền hơi tối / ấm hơn thẻ trắng → thẻ nổi, khỏi cần bóng (ElngAB36euY). | -vOouetMTno, GVSKq40wWiA, rNUrjy5XGd4, d8taJABaT54, zrnIQqWUnIE, EicGPYk7cFc, wZTi6NroBbc + ô |
| S59 | **Công thức nền sống có số** (bổ sung S10). Blob tròn + Gaussian 300 (tắt Repeat Edge Pixels) + Noise 12 % đơn sắc; cảnh khác blur 150, opacity 30 % (EicGPYk7cFc, wZTi6NroBbc). 3 hình màu palette + Fast Box Blur ~200, con của null Rotation `time*20`, precomp opacity 60 (EGX4G2omDlg); `time*68` + Gaussian ~500 + opacity 20 (zfm8fveZUgg). 4 shape ngẫu nhiên KHÔNG đều, opacity ~75, mỗi cái blur khác nhau, null xoay (BLUFOYXjKLA). Sao 5 cánh + Fast Box Blur 80 + 2 Wave Warp Uni-Circle (speed 0.2) + Noise 7 % + Rotation `time*50` (n7Wq8CjlnjQ). Base44: Fractal Noise Dynamic, Spline, Scale 450, Complexity 2, Evolution `time*80` → Colorama Phase `time*15` → Turbulent Displace 400 → Gaussian 120 → Bulge (TFe8iJqiFYQ). 4-Color: Jitter 100 %, Blend ~262, 4 điểm key mỗi ~20 f + `loopOut()` (ZvtZ4FLlFsE). Ellipse + Fast Box Blur 121, iterations 3 + wiggle từng ellipse (fTiP6Km-jbs). Floating gradient Lovable: 3–4 bản to dần, Gaussian 120 / 80 / 150–160, chung 1 null, lệch nhau vài frame, Scale chỉ trục Y, Opacity tắt dần (Qn4X02as7Ao). Đồ trang trí xoay "gần như không động", blur 7–15 (u302hpxNDFs). Tốc độ expression hay dùng: xoay `time*20–68`; Turbulent Evolution `time*80–300` (`time*200`, 300–400 = nhanh, 8Kb75mLG6z4); Wave Warp speed 0.1–0.2. Thiếu Turbulent Displace thì nền "đứng chết" (8Kb75mLG6z4). | các ID trong ô |
| S60 | **Gradient sang.** Project 16 hoặc 32 bpc (8 bpc = banding). Base 4-Color 3 màu rất tối + 1 màu; vài mảng gradient mềm Fast Box Blur lớn, mode Add; Glow 4 tầng intensity 0.1 / 2 / 1 / 0.1, bán kính tăng dần (nghe không chắc thứ tự) (HU1RVhgdV7E). Chống banding: 4-Color Jitter 100 % (ZvtZ4FLlFsE, Jccbzpicst8), Noise 1, "2 là quá" (5CvXz53QNn4), Ramp Scatter ~80 (rNUrjy5XGd4). Colorama: màu cạnh nhau trên vòng màu, đừng dùng preset, hút màu từ "soft color palette" (2C6LdssDoGQ); palette lấy bằng ChatGPT / Claude "deconstruct colors" từ ảnh ref (z_pFGknc1dU, b-HVvMLIOtw). | HU1RVhgdV7E, 0F2JApjPiGM, 5CvXz53QNn4, VZm3g34L704 + ô |
| S61 | **Màu: ít, nhẹ, đúng brand.** SaaS dùng 2–3 màu, có thể gradient (5CvXz53QNn4). Xanh / đỏ quá sáng = rẻ; đèn đỏ / vàng / xanh nhạt, không xanh lá gắt (tYRvoI04pJk). Màu nổi quá "phá thẩm mỹ", chỉnh cho đều (LF3h0mZbR-I). Màu nhẹ để cả phim liền mạch; ép mọi asset về 1 theme brand (2KTvvhEDIDU). Màu theo trạng thái câu chuyện: lạnh → ấm khi bấm (V3, V6). Màu chữ lấy từ màu nền rồi chỉnh sáng / tối (ElngAB36euY). Hero giữ màu; vai phụ Tint đen trắng + Lumetri Whites 50 (d9WR9auQh6g) hoặc Tint + Drop Shadow 20 / 40 đẩy về sau (hjvi_SwKAgk). Grade ảnh nền: Lumetri "Hue vs Sat" giữ 1 màu, khử phần khác + CC Radial Blur mép + Tint 20 % (EeIa-pAZH1A). | các ID trong ô |
| S62 | **Màu theo độ sáng (CC Toner / Tritone).** Shape trắng blur trên nền đen → CC Toner gán palette cho shadows / mid / highlights; animate Size + blur radius = đổi lượng màu cả khung, chỉ sửa 1 shape (8nZ26IlEjP8). Quả cầu gradient: radial tối giữa → sáng mép + Inner Shadow + CC Toner + Camera Lens Blur (lx44Y6Wusv4). Tritone midtones = màu brand (V7). Orb: Deep Glow radius 1000 → Curves hạ sáng, tăng contrast → giảm Saturation → Noise → Curves → B&C âm; animate Curves cho chìm về đen (lsJ_yMYdeJQ). | các ID trong ô |
| S63 | **Kính — 4 công thức có số** (bổ sung S12). (a) 2D nhanh: shape bật Adjustment + Fast Box Blur 5 + Transform Scale 105 + CC Lens Size 350 + Chromatic Aberration; bản sao chỉ stroke trắng 0.5 px (Z11_SvXNemM); hoặc Fast Box Blur 30 + CA + stroke 5 (XvRQHrGlPTc). (b) 3 layer (dùng được cả 3D): Adjustment + Fast Box Blur 15 / fill 14–20 % không stroke / stroke trắng 2 không fill; parent vào layer giữa; kính nền fill 8, stroke 5 (E1sGbc8eSK8, C896WUsGAtw). (c) CC Glass: Softness 25, Height 35–60, AE Lights + Ambient 200, Brightness −35 / −40, Gaussian 5; viền stroke 2, opacity 40–50, Overlay; bóng Fill đen + Fast Box Blur 65–70 + track matte đảo (wf31LDtmuuE, V1). (d) Window opacity 40 + Drop Shadow 50 % / distance 0 / softness 150 + adjustment cùng hình Gaussian 15–20 (-vOouetMTno); liquid glass: shape Adjustment + Fast Box Blur + CC Toner + bản stroke trắng 1 px (VRpX57jdl2I). Kính + Hue/Sat giảm Lightness (BLUFOYXjKLA). Kính chỉ "ra kính" khi phía sau có hình (V2, 2KTvvhEDIDU). | các ID trong ô |
| S64 | **Viền sáng.** Viền glow chạy quanh UI "đơn giản, tối giản mà cực premium" (r-AuNLNYdGQ). CC Light Sweep: Sweep Intensity 0, Light Reception Cutout, Edge Thickness 2–8, Direction `time*30` + bản 2 `+180` (M3y2H5to1mw), `time*150` (d1BlxJvfPCg) hoặc key → −360° (w80bcb_mtiU); Edge Intensity 25 cho nút kính (tYRvoI04pJk) … 400 (hu06BPmKf2s). Trim Paths đoạn ngắn (End 12 %, có offset), Round Cap, Taper 12–75, Glow ×3 (radius 50 / 30 / 20); chỉ sáng 1 đoạn, không bao hết thẻ (IBrgDq_96vA, r-AuNLNYdGQ, hHm3NVHBHBc). Viền gradient màu brand: Fast Box Blur 10 → CC Composite Stencil Alpha → Levels kênh Alpha → Colorama 4 điểm; Deep Glow Radius 50, Exposure 0.15 (r-AuNLNYdGQ, ZVl-pNZoTEs). Inner glow sạch: stroke 25–30 + Fast Box Blur ~15 + track matte vào chính shape, không dùng Layer Style (kXwiTtGr2sg). Light Sweep gắn toạ độ comp → dời layer thì phải dời tâm (tYRvoI04pJk). | các ID trong ô |
| S65 | **Bóng premium = rất mềm, rất nhạt, có màu.** Apple: Drop Shadow 20 %, distance 0, softness 150; mặc định trông "cartoonish" (YXOSnWXWo_I). Panel 10 % / 1 / 230 · nút 12 % / 2 / 27 · thẻ lớn 20 / 20 / 110 (EicGPYk7cFc, wZTi6NroBbc). Bóng nhuộm xám xanh / màu brand, không đen (wZTi6NroBbc). Card ~5 % (Jccbzpicst8); thẻ 15 % / 150° / 150 / 500 (um7FEfxzHoo). Nền trắng: softness 50–60 %, opacity rất thấp, "không cần bóng giả" (Wu-utPlKHHs). Bóng theo độ cao: key Distance 0 → 100, Opacity 0 → 45 khi thẻ nhấc Z (hu06BPmKf2s); expression gắn Z (w80bcb_mtiU). Bóng chỉ hiện lúc chuyển cảnh (hQCYaQKEXjY). Neumorphism: 2 Drop Shadow màu + trắng ngược hướng (n7Wq8CjlnjQ). | các ID trong ô |

#### 7. 3D & chiều sâu
| # | Luật + thông số | Nguồn |
|---|---|---|
| S66 | **Vật / kính 3D thật trong AE.** Advanced 3D khi cần extrusion / bevel; Classic 3D cho layer chỉ cần xoay, không dính đèn (um7FEfxzHoo). Environment Light: Source = HDRI studio, hoặc shape gradient trắng → đen làm "softbox", intensity 50 %; xoay light X / Y = hướng sáng; key X Rotation của light ~200° = ánh quét như kim loại (uT-V_v7I00k). HDRI màu theo brand → phản chiếu đúng màu (Z11_SvXNemM). Số: thẻ extrusion 6 · bubble 4 · kính 10–12 · logo 50–75 · nút 80; Bevel Convex 5–10 (nút 12; thân đồng hồ max 100, nghe không chắc ô nào); Shininess 90–100, Metal 80. Spot màu brand + giảm Environment cho spot nổi (Hc2l_n2QjsU); Point light intensity 0 → n để rim không chói (uT-V_v7I00k); Mac Studio: Ambient 18–28 %, Spot radius 5 000–9 000, 2 spot sát mép = rim, Point dưới đáy (uUWssfof2eE). Material kéo quá tay "trông yếu" (dHxuEtTpR5k); giảm Shadow Darkness (QXUWtXTKBdI). Deep Glow mono + **Levels đặt TRÊN Deep Glow** = "bán" hiệu ứng (uT-V_v7I00k). Renderer Cinema 4D: Extrusion 100, anchor Z = 50, Side Color qua Group rỗng (T9l2o583sEU). | uT-V_v7I00k, Z11_SvXNemM, HRdweRE8_HM, E1sGbc8eSK8, Iw9j7sQU1s4, Hc2l_n2QjsU, vye0_xIG5HY, V3 + ô |
| S67 | **Bẫy 3D trong AE.** Bật 3D cho layer 2D làm văng khỏi khung → parent cả nhóm vào null, bật 3D, Ctrl+Home null (BLUFOYXjKLA, F2kdVbDCdrk). Bật 3D bị đổi màu vì nhận đèn → tắt Accepts Lights (d9WR9auQh6g, MDzoU5nrhZ0). Z-fighting → lệch Z 1 đơn vị (MDzoU5nrhZ0, HRdweRE8_HM, 8nZ26IlEjP8). Track matte mất khi 3D → precomp lại hoặc dùng mask (d9WR9auQh6g, _pvHr5913Ns). GLB chỉ chạy Advanced 3D, kính blur chỉ chạy Classic 3D → precomp model riêng (NQkoPnaCjPc, BLUFOYXjKLA, hezZiay9gpw). Adjustment layer đặt giữa các layer 3D tách không gian 3D làm 2 (44o_BmTAohc). Precomp 3D → bật Collapse Transformations, mọi layer trong cũng phải 3D (w80bcb_mtiU, kY6Hz6zkgxA). Extrude (free) phải áp sau khi precomp (hjvi_SwKAgk). Luôn xoay kiểm tra mọi góc, "AE đánh lừa bạn"; center anchor TRƯỚC khi parent (Hc2l_n2QjsU, dHxuEtTpR5k). | các ID trong ô |
| S68 | **Chiều sâu không cần 3D thật.** Tách 1–2 phần tử UI ra layer riêng, đẩy lệch Z → "nhiều chiều sâu hơn hẳn"; luôn lệch Z giữa các phần tử (Iw9j7sQU1s4, C896WUsGAtw). Xoè 5 card: null scale 150 → 100; card ±10° scale 90 %; ±20° scale 70–80 %; rack focus: card gần Gaussian 12 → 0 trong 20 f, card xa giữ 8 (wZTi6NroBbc, EicGPYk7cFc). Blur theo tầng: Fast Box Blur 13 cho lớp trên (S_TswZL-Qbw), 7–15 cho đồ trang trí (u302hpxNDFs); ảnh phụ Gaussian 10 + opacity 75 (d9WR9auQh6g); UI nền Fast Box Blur 0 → 4 khi thẻ nổi (hu06BPmKf2s). Có cả tiền cảnh lẫn hậu cảnh, vật chính Z = 0, Orient Towards Camera (f3O1aWNTKNQ). Parallax từ 1 ảnh AI: ChatGPT tách 4 lớp (nền rỗng / vật / phần dưới / tiền cảnh), mỗi lớp 1 null, zoom 30–40 f (R3ablyDL__8, 60 fps). Hầm UI: expression index Z × 500, ~20 bản (V7etNYvRZzc). Luma Set Matte từ đốm sáng → UI tự chìm ở vùng tối (lsJ_yMYdeJQ). Outer Glow đen làm ranh giới chiều sâu cho đường kẻ (1MRYPWrKXOU). | các ID trong ô |
| S69 | **Giấu lỗi trong chuyển động.** Chỗ lỗi (nắp xuyên nhau) → cho vật bay ra khỏi khung / xoay đúng lúc lỗi xảy ra (QXUWtXTKBdI); zoom vào để giấu mép xấu (dHxuEtTpR5k). Nhanh thì "không cần hoàn hảo, tốc độ che" (1MRYPWrKXOU). "Không cần hoàn hảo, chỉ cần đáng tin"; chi tiết người xem không thấy thì đừng mô phỏng (2KTvvhEDIDU). Dựng khung CUỐI trước (vị trí chốt, xoay chút để thấy 3D) rồi lùi về khung đầu; Spatial Bezier để vật bay vòng, không xuyên (Iw9j7sQU1s4). Opacity kết thúc sớm 6 f để giấu phần thừa (7NVLnG3DCzs). | các ID trong ô |

> **⚖ DOF camera thật.** Bật DOF + key Focus Distance (a-gaDikR468, f3O1aWNTKNQ) ↔ "không bật DOF" (ElngAB36euY), Kram gần như không dùng camera (null 3D). Khuyến nghị: UI phẳng thì DOF giả bằng blur theo tầng (S68), nhẹ máy, chỉnh được; camera DOF thật chỉ khi cảnh có nhiều lớp Z thật. Kit hiện có `camera()` DOF qua slider focusZ (kit.jsx).
>
> **⚖ Precomp.** "Luôn làm precomp" (lsJ_yMYdeJQ) ↔ "precomp làm mất nét khi zoom sát, chữ vector mất sắc → chỉ precomp khi không zoom" (QmXThvJSwCY). Khuyến nghị: precomp + bật Continuously Rasterize / Collapse Transformations khi phải phóng to (a-gaDikR468, kY6Hz6zkgxA).

#### 8. Hoàn thiện (glow, blur, grain, motion blur, posterize)
| # | Luật + thông số | Nguồn |
|---|---|---|
| S70 | **Glow — mức có số** (bổ sung S13). Deep Glow Exposure 0.1–0.5 cho thẻ / chữ / vật (V4 0.5; V7 0.1; hạ xuống 0.3 vì "glow quá nhiều", wf31LDtmuuE; 0.4 / 0.2, có chỗ 0.02, kY6Hz6zkgxA); Glow gốc Exposure 0.2 + Screen (44o_BmTAohc). Glow tổng (adjustment) Exposure 0.07, Radius 250–300, chỉ BẬT ở vài khoảnh khắc; phủ cả video làm bợt mọi thứ (_pvHr5913Ns). Glow không plugin: Glow ×3 radius 50 / 100 / 150, intensity 2 (tYRvoI04pJk); Glow ×2 radius lớn intensity thấp + bản mạnh (V5, V6). Glow "loé" lúc vào: Exposure 0 → đỉnh → 0 (V9 0 → 39 → 0; Radius 0 → 300 → 0, Exposure 0.2, 7f74XjwXyv8; Radius 0 → 1000, Exposure 0 → 0.2, mio5uSxh61o). Glow chữ = bản sao blur opacity 30–35 % (u302hpxNDFs); glow phụ = bản sao gradient + Gaussian, opacity 70–75 % (LF3h0mZbR-I); chữ 4-Color + Glow 0.2–0.5 + Add Grain mono (LF3h0mZbR-I). Thứ tự: CC Light Sweep TRƯỚC Deep Glow; chữ 2 màu cần glow thì dùng Gradient Ramp (effect), không dùng Gradient Overlay (F2kdVbDCdrk, h_lELxynAhY). Chữ không muốn dính glow để ở comp ngoài (uT-V_v7I00k). Nới comp để glow không bị cắt mép (d1BlxJvfPCg). | các ID trong ô |
| S71 | **Motion blur.** Bật cho mọi layer chuyển động, kể cả trong precomp, ở bước cuối; "không dùng motion blur là sai" (VPw2HPyvliI); "đẹp ngay" (Hc2l_n2QjsU); chỉ bật lúc render cho nhẹ máy (BLUFOYXjKLA). Bật trên null là vô nghĩa (QmXThvJSwCY). Bổ sung: Fast Box Blur 0 → 8 vài frame trên layer nhanh (hHm3NVHBHBc); adjustment CC Force Motion Blur Samples 10, Shutter 90 (w80bcb_mtiU), có mask đảo + feather (6AC8huip1kY). | + _pvHr5913Ns |
| S72 | **Posterize Time = chất "handmade / giật" có chủ ý.** 12 fps (Base44, Figma; 8 = hoạt hình hơn; 15 = nhanh hơn) (2C6LdssDoGQ, Nu14O9ge-bU); 10–15 cho Notion stop-motion (rNUrjy5XGd4); 16–18 trên chữ = jumpy (RE4e7ssCvKA); 20 = "tĩnh điện" (VPw2HPyvliI); 16 trên precomp icon (_pvHr5913Ns); 12 cho cuộn số version (S_TswZL-Qbw); riêng cho con trỏ (nlZY5yhXaLs). Chữ đặt TRÊN adjustment posterize để chữ vẫn mượt (rNUrjy5XGd4). | các ID trong ô |
| S73 | **Grain / noise nhẹ.** Noise 7 trên adjustment, không key (thử 5 / 35 / 15: 15 ổn chỗ nhiều màu nhưng quá tay ở mảng phẳng) (GKnaC9rcQlo). Noise 5 (kJ32A9OJZiI, ZUoGfmYDPT4). Noise 12 % đơn sắc trên blob (EicGPYk7cFc). Add Grain monochrome ~1.5 (LF3h0mZbR-I); Add Grain 0.5, Viewing Mode Final Output (VJRrD6N7zjM, V7etNYvRZzc); Add Grain Kodak mono trên adjustment chuyển cảnh (kXwiTtGr2sg); Add Grain cho footage màn hình bớt "trơn giả" (V10). Turbulent Displace rất nhẹ, Evolution `time*90` cho chất handmade (Nu14O9ge-bU). | các ID trong ô |
| S74 | **Lớp hoàn thiện trên cùng (chọn 2–3, đừng bật hết).** Mép khung mờ, giữa nét: Fast Box Blur 13 + Chromatic Aberration, mask tròn đảo Feather 500 (Z11_SvXNemM); Gaussian 35 + mask ellipse đảo Feather 150 (um7FEfxzHoo); Gaussian 13 + mask ellipse đảo feather ~200 (rL70SGtv_hk). CC Vignette rất nhẹ (tYRvoI04pJk, P9Qr1hbQvsA). Brightness & Contrast +25 + Noise 5 (kJ32A9OJZiI); Curves tương phản để "gom" cảnh (V3). Lumetri Creative "Blue Steel" 60 (um7FEfxzHoo). Fast Box Blur 4 → 0 trong 20 f đầu cảnh; Transform scale 115 → 100 (um7FEfxzHoo). Chromatic Aberration ~5 (EeIa-pAZH1A). Rung: Wave Warp + wiggle position 7 + Deep Glow Exposure 0 → 1 → 0 (_pvHr5913Ns); S_Shake Amplitude 0 → 1 → 0 trong 10–20 f (KiQd34xKwj4). | các ID trong ô |

> **⚖ Wiggle cho vật chính.** Wiggle 0.4 lần/s, 40 px để vật "luôn sống" (V9); wiggle cho chữ 3D trôi (wf31LDtmuuE); dấu hỏi wiggle speed 3 (EicGPYk7cFc, wZTi6NroBbc); icon `wiggle(0.5, 10)` (EGX4G2omDlg); thẻ nền Wiggle Position 0.3 / 60 (um7FEfxzHoo) ↔ Manas bỏ `wiggle(1, 30)` trên camera và bỏ wiggle trên box vì "đánh nhau" với chuyển động chính (_pvHr5913Ns); "twist thêm gây phân tâm" (Nu14O9ge-bU). **Khuyến nghị:** wiggle chỉ cho nền / vật phụ đã nhoè, ≤ 0.5 lần/s, ≤ 10–40 px; hero và camera dùng drift có hướng (cộng vận tốc nhỏ, S20) thay vì wiggle. Gu Việt "không frame chết" = drift + nền sống, không phải rung (suy ra từ `_KIEN-THUC-gu-viet-chieu-sau-mem.md` 3.3).
>
> **⚖ Motion blur luôn bật ↔ tắt có chủ ý.** Mặc định bật (S71). Tắt có chủ ý: Notion không motion blur, không feather mask để giấy "cứng" (rNUrjy5XGd4); Toms tắt motion blur cho chữ là lựa chọn phong cách (tYRvoI04pJk). Tắt chỉ khi style giấy / stop-motion / posterize.

#### 9. Quy trình (script → storyboard → design → animate → sound) & làm việc với khách
| # | Luật + thông số | Nguồn |
|---|---|---|
| S75 | **Câu thoại → ý → hình.** Hiểu người nói đang nói gì; cắt câu VO thành 3 phần, mỗi phần 1 hình, rồi nối các hình (shape cảnh 1 thành shape cảnh 2) (XvRQHrGlPTc). Chia script theo cụm nghĩa, mỗi cụm 1 màu, mỗi cụm 1 frame storyboard + ảnh inspiration (XtGgfCs7czo). "Việc chính của editor là biến từ đang được nói thành hình để người xem hiểu ngay"; dạng video này 30–40 % là chữ (XtGgfCs7czo). 4 câu cực ngắn, mỗi câu 1 hình: vấn đề → hậu quả (Jil1naw2WYI). ChatGPT gợi ý ẩn dụ hình cho từng câu VO rồi duyệt (tcRCqapoODw). "Trigger → reaction": mỗi chuyển động có nguyên nhân + dư chấn (vye0_xIG5HY). | các ID trong ô |
| S76 | **Giao tiếp trước, tạo hình sau.** Mỗi phần tử có mục đích; motion dẫn mắt; spacing tạo rõ; hierarchy quyết định đọc gì trước (Z11_SvXNemM). "1 hiệu ứng không ra look; chồng nhiều thành 1 style, và mọi thứ phải có lý do" (lsJ_yMYdeJQ). Ngôn ngữ thiết kế nhất quán để mọi hiệu ứng trông có chủ ý, không phải thấy gì gắn nấy (2C6LdssDoGQ). "Thiết kế sạch thì 1 chuyển động mạnh là đủ, đừng chồng 5 effect" (ZUoGfmYDPT4). "Better graphics ≠ more effects" (Jil1naw2WYI, P9Qr1hbQvsA). Explainer phải "mọi lứa tuổi hiểu" (S_TswZL-Qbw). "Luôn ưu tiên khoảng trống sạch" (F2kdVbDCdrk). | các ID trong ô |
| S77 | **Tiền kỳ và brief.** Brief có: mục tiêu (show đủ tính năng trong N giây), ref, hiệu ứng bắt buộc, **nhạc nào + dùng đoạn nào**, bảng màu; ~90 % học viên chọn sai nhạc / lệch màu vì không đọc brief. 6 bước: đọc brief → nghiên cứu → ý tưởng hình → storyboard → design khi animate → sound. Không kế hoạch → 1 animation 2–5 s làm lại 3 lần (8s4kFPc6qPs). 5 bước: chủ đề → tính năng → script hook / body / CTA → kho cảm hứng → storyboard (giữ cả bản bị loại); hook 3 kiểu tích cực / tiêu cực / thông tin; tự viết 50–70 %, AI 20–30 % (S_TswZL-Qbw). Hook: câu đối "didn't just X — Y", câu hỏi chạm nỗi đau (d9WR9auQh6g, kY6Hz6zkgxA); số lớn + yếu tố sốc + demo "đẹp đến khó tin" (FyqYCDEpqUI). Script: nỗi đau → mất giờ / ngày / tuần → "Meet X" → tính năng → 3 lợi ích → CTA (1MRYPWrKXOU). "Video yếu thì phân phối không cứu" (FyqYCDEpqUI). | các ID trong ô |
| S78 | **Từ ref sang bản của mình.** Giữ LAYOUT của ref, thay "đặc tính" bằng brand khách (màu, font, bo góc, kiểu ảnh) = "chôm sáng tạo" (8s4kFPc6qPs). Copy y nguyên = bị nhận ra / không tạo khác biệt, phải trộn style (8s4kFPc6qPs, 2C6LdssDoGQ, V10). "Đừng bắt chước 100 %, messy cũng được" (XvRQHrGlPTc). Mỗi thay đổi so với ref phải có lý do (thêm nút "Send now" để khỏi bị hiểu là nhận tiền; đổi màu hộp sau 2 frame giống nhau) (XtGgfCs7czo). Mạnh design yếu animation thì recreate có ích; rõ animation rồi thì recreate hoài không lớn gu (2C6LdssDoGQ). Dựng lại reel mẫu: tách ~35 frame mốc, dựng tĩnh từng frame trước rồi mới animate (KiQd34xKwj4). Ảnh ref làm lớp canh bố cục rồi tắt (Z11_SvXNemM); ảnh ref đặt cạnh comp để khớp tư thế 3D (8Kb75mLG6z4). | các ID trong ô |
| S79 | **Trình tự dựng trong AE.** VO / nhạc vào comp trước, marker có tên ở từng beat, key khớp marker (tYRvoI04pJk, ElngAB36euY, S_TswZL-Qbw, fTiP6Km-jbs, ZvtZ4FLlFsE); mỗi vật vào đúng chữ VO (hjvi_SwKAgk). Thiết kế cấu trúc xong mới animate (ODJrI0iDUS4, IBrgDq_96vA, 7NVLnG3DCzs). Chuyển động trước, màu + ánh sáng sau (dHxuEtTpR5k); animation chính → glow / effect → motion blur (_pvHr5913Ns); camera sau (S15, C896WUsGAtw, hjvi_SwKAgk); chuyển cảnh sau cùng (hQCYaQKEXjY); sound cuối (MDzoU5nrhZ0, 8s4kFPc6qPs). Render phần effect nặng ra video rồi thay vào (gnoBfDFE2NA). Nhân comp bằng Ctrl+D trong Project panel để sửa bản sao không lan (7NVLnG3DCzs, lsJ_yMYdeJQ). Đặt tên + label màu theo cụm (IBrgDq_96vA); cắt layer ngay khi ra khỏi khung (BLUFOYXjKLA); size dùng số chẵn (QXUWtXTKBdI). "Phép màu là ở keyframe", "tweak không ngừng" (-vOouetMTno, Hc2l_n2QjsU). | các ID trong ô |
| S80 | **Thị trường, thời gian, công cụ AI.** "1 tiếng cho 3 giây animation" (2C6LdssDoGQ); explainer 28 giờ (EP2ScxtJ8qA, theo mô tả); template thật ~1 tuần (6AC8huip1kY). Khách trả cao cho "cute" (floating gradient + bouncy) (Qn4X02as7Ao); 2 dòng khách: Zillow sạch ↔ Lovable "character appeal", làm được cả 2 thì không mất khách (DC2ICNt9MPo). "Khách tìm intro UI chính là chỗ editor kiếm tiền" (YXOSnWXWo_I). Addx đang chuyển từ MG launch sang talking-head vì view cao hơn (FyqYCDEpqUI) — hợp hướng talking-head + MG xen của Việt. Hera (AI, trả phí, affiliate): hợp prototype, không hợp keyframe chính xác; prompt mẫu đáng chép làm brief: "mỗi lúc 1 card, premium / smooth / elegant, tránh bouncy / jittery, smooth easing + blur-in, phần tử trong card stagger" (7rPa1GvX4Do). CapCut làm được SaaS ad: keyframe Transform + Blend, Cubic Out vào / Cubic In ra, compound clip thay precomp, mask Film strip / Circle feather (RyDlCtUxKII). Jitter (free, web): scale 130 → 100, blur slide-in 60–120 px (pbFpqYPbg1o). | các ID trong ô |

### c) Công thức dựng 1 cảnh SaaS trong AE + Checklist soát
Áp cho 1 cảnh MG 2–7 s chen giữa talking-head 9:16, project 30 fps, dựng bằng script (`kitSaaS.jsx` / `kit3.jsx` ở `TRAM\2\QC\_AE\script\jsx\`). Số mặc định = "nhịp nhà v0" trong `_GU-MG-SAAS.md` mục 3 (đề xuất, chờ Việt duyệt). Hàm kit ghi trong ngoặc; việc kit chưa làm được: `_saas-ae-vong2\_NANG-CAP-KIT.md`.

**Công thức từng bước**
0. **Chốt nhịp nhà 1 lần cho cả video** (S17, S18). Ghi ở đầu script: influence di chuyển (đề xuất 65–70, đối xứng, key giữa Continuous); vào = đỉnh ở frame đầu, hãm 80–85; ra = gương của vào; chuyển cảnh 10–14 f; stagger 2 f (phần tử) / 3 f (thẻ); click con trỏ 70 % (2 f xuống, 3 f lên), vật 94 % + tối đi. Số của nguồn 60 fps thì chia đôi.
1. **Đọc câu thoại** (S75, S79). Lấy timing từng từ (`words.json`). Tìm 1–2 từ mang ý. Đặt marker có tên tại frame từ khoá. Không phần tử nào hiện trước khi từ đó được nói (luật neo theo từ của xưởng).
2. **Chia ý → chọn hình** (S75, mục 6 vòng 1). 1 cảnh = 1 ý; câu dài thì tách 2–3 cụm, mỗi cụm 1 hình, các hình nối nhau bằng chính hình (S38).
   - vấn đề / câu hỏi → thanh prompt gõ chữ → click gửi (S45, S51)
   - hành động / công cụ → con trỏ đi cung → click → vật phản ứng (S50–S52)
   - con số → đếm / vòng % (S49, S56)
   - "N cách / N bước" → stack trồi lệch / proximity / xoè card (S24, S32, S68)
   - trước → sau / so sánh → container morph, ảnh có / không vật (S55, S38)
   - kết quả / chốt → thẻ kính + tick, hoặc từ khoá chốt loé nhẹ (S56, S63, S70)
3. **Bố cục khung CHỐT trước** (Iw9j7sQU1s4). Dựng frame cuối của cảnh trước, rồi mới lùi về frame đầu. Hero giữa khung (S9); UI ~70 % bề ngang; 1–2 font; hierarchy rõ (S76); nheo mắt bỏ chi tiết vụn (S57). Safe zone 9:16, không đè mặt (ghép thử lên frame A-roll). Màu: nền teal tối + mint #00F7A9 chỉ cho đúng 1 thứ đang được tương tác.
4. **Dựng tĩnh, chưa key** (S79). Project 16 bpc (S60). Nền gradient + 3–4 quầng blur + noise nhẹ (S58, S59 → `bgS`). Container = Rectangle Size + Roundness, 1 main shape làm matte + cha (S55). Kính / bóng / viền (S63–S65 → `glassS`, `pillS`). Chữ theo hệ chữ của Việt (`sTxt`, `pTxt`, `lockS`). Con trỏ (`cursorS`). Center anchor mọi khối (S67). Lưu 1 PNG frame chốt (`qc.jsx`) để soát bố cục TRƯỚC khi animate.
5. **Animate bằng null**, không key thẳng lên layer nội dung (S30, S31).
   - a. Mỗi khối 1 null "vào": opacity xong trong 2–3 f; position / scale theo graph VÀO (đỉnh đầu) 6–10 f; stagger theo thứ tự đọc (S16, S24). Overshoot ≤ 108 % (⚖ bounce).
   - b. Chữ hiện theo từ, đúng frame nói; blur → nét + trồi nhẹ; không nảy (S43, S46 → `reveal`, `anMask`, `anRise`).
   - c. Tương tác: con trỏ vào từ ngoài khung theo cung, đỉnh tốc độ ở đầu (S50 → `cursorGo`); click đúng frame (bảng click, S51); vật phản ứng cùng frame ±1 + gợn tâm đúng điểm click (S52, S53 → `pressN`); phần tử kế tiếp trồi ra ngay frame click (PKzrVam6Nds).
   - d. Container morph: key Size + Roundness (không Scale), nội dung đổi đúng frame hình đổi (S7, S55).
   - e. "Camera" 2D: chuỗi null, mỗi cú 1 null cha mới, bắt đầu GIỮA cú trước (S30 → `nstack`); cả cảnh có 1 lớp trôi chậm (null scale 100 → 104, `camS`) để không frame nào chết (S20).
   - f. Đỉnh tốc độ các lớp đi cùng trùng frame; key giữa Continuous (S19, S21 → `K` kiểu 'c').
6. **Chuyển cảnh** (làm SAU khi 2 cảnh đã xong — S39).
   - Vào từ A-roll: frame 0 của clip MG đã đang chuyển động (cú "bung", đỉnh ở frame đầu) để Việt nối bằng transition CapCut (suy ra từ ref 107: Việt dùng Lumin Flash / Swoosh Blur / Lens Blur).
   - Giữa 2 cảnh MG: A tăng tốc ra 10–14 f, cắt đúng đỉnh; B nhận cùng hướng, cùng tốc độ rồi hãm (S35, S36); che mối nối bằng blur spike hoặc flash 2–6 f (S37); ưu tiên match shape (S38).
   - Ra về A-roll: tăng tốc ra, cắt ở đỉnh, có nhoè hướng (`outFast`).
7. **Hoàn thiện** (chọn ≤ 3 thứ, S74). Glow chỉ cho 1–2 vật, loé rồi dịu (S70); motion blur mọi layer chuyển động + trong precomp (S71); noise nhẹ đơn sắc (S73). Không posterize, không CA / mép mờ dày nếu Việt sẽ tự thêm Chrome Blur / Radial Blur trong CapCut (suy ra từ ref 107).
8. **Soát** (checklist dưới). Tờ frame: frame 0, giữa mỗi cú bung, sau khi lắng, frame cuối + 10 frame liên tiếp quanh mỗi cú cắt / click (`qc.jsx`). Đo chênh lệch frame liên tiếp để bắt frame chết (memory keyframe-gu-viet). Xem 0.5× tắt chữ.
9. **Âm thanh + giao.** SFX click đúng frame click, whoosh ở đỉnh tốc độ (S52, gu SFX Việt). Giao tách lớp theo quy trình xưởng.

**Checklist soát 1 cảnh MG SaaS** (30 mục; [M] = nhìn bằng mắt, [S] = đo bằng số / script)
*Ý và bố cục*
1. [M] Cảnh minh hoạ đúng 1 ý; chỉ ra được nó minh hoạ từ nào trong câu thoại.
2. [S] Không chữ / UI nào hiện trước frame của từ tương ứng.
3. [S] Frame chốt: hero lệch tâm ≤ 10 % bề ngang; UI ~60–75 % bề ngang.
4. [S] Chữ và UI nằm trong safe zone 9:16; ghép frame A-roll không đè mặt ở mọi frame.
5. [M] Tối đa 2 font; tối đa 2–3 màu + 1 nhấn mint, nhấn chỉ cho thứ đang được tương tác hoặc từ khoá.
6. [S] Không trắng thuần (#FFFFFF) cho mảng lớn, không đen thuần cho chữ (S48, S58).
*Nhịp*
7. [S] Không frame nào mà mọi lớp cùng đứng yên (hold có chủ đích ≤ 10 f và nền vẫn sống thì được).
8. [S] Key giữa trên đường camera / null / con trỏ không có tốc độ 0 (Continuous).
9. [S] Graph đúng vai: vào đỉnh ở đầu, ra đỉnh ở cuối, di chuyển đỉnh ở giữa.
10. [S] Cả cảnh dùng 1 số influence nhà; liệt kê được mọi chỗ ngoại lệ.
11. [S] Đỉnh tốc độ của các lớp đi cùng lệch nhau ≤ 1 f.
12. [S] Stagger 1–3 f, không 2 phần tử cùng vào 1 frame (trừ khi cố ý); thứ tự = thứ tự đọc.
13. [S] Opacity vào xong trong ≤ 1/3 thời lượng cú vào.
14. [S] Overshoot ≤ 108 %; không nảy nhiều nhịp; chữ và camera không nảy.
15. [M] Chữ chốt giữ đủ đọc (≥ 1 s ở vị trí đọc, camera ≤ 30 px/s).
*Tương tác*
16. [M] Con trỏ đi đường cong, anchor ở đầu mũi, xoay ≤ 15°, vào từ ngoài khung.
17. [S] Click: con trỏ nén 70–85 %, vật 94–98 %; đỉnh nén đúng frame click.
18. [S] Vật bị bấm phản ứng (scale / tối đi / đổi màu) trong frame click ±1; tâm gợn lệch điểm click ≤ 5 px.
19. [M] Container morph: nội dung đổi đúng frame hình đổi; không có gì lòi ra ngoài container.
20. [S] Shape có stroke / roundness đổi cỡ bằng Size, Scale vẫn 100 %.
*Chuyển cảnh*
21. [S] Cắt / đổi ở frame tốc độ cao nhất; tốc độ 2 bên vết cắt chênh ≤ 20 %, cùng hướng.
22. [S] Frame đầu của cảnh sau đã chuyển động (không đứng).
23. [M] Mối nối có che (blur / flash 2–6 f, vật che, hoặc match shape).
*Hoàn thiện*
24. [S] Glow chỉ trên 1–2 vật; Deep Glow Exposure ≤ 0.5 (Glow gốc intensity ≤ 1 khi giữ), loé ≤ 6 f rồi dịu; glow không dính da / ảnh.
25. [S] Bóng thẻ: opacity ≤ 20–25 %, softness ≥ 100, màu tối của nền (không đen thuần); chữ không bóng.
26. [S] Không wiggle trên camera / hero; wiggle nền ≤ 0.5 lần/s.
27. [S] Motion blur bật cho mọi layer chuyển động (cả trong precomp); không bật cho null.
28. [S] Project 16 bpc; soi vùng gradient tối không thấy dải (banding).
29. [M] Có ≥ 3 lớp khác nhau về tốc độ / độ nét / độ sáng (gu chiều sâu Việt).
30. [M] Số đếm: dải đủ chậm để đọc, chữ số không nhảy vị trí, không bắt đầu từ 0 nếu không cần.

### d) Chưa đọc được / còn nghi ngờ
**Không xem được / bỏ qua (14 video):**
- Members-only (3): #36 BvLAdYNqMCo, #64 6NtYTSKBItU, #71 SRtvUWzTMlI (Motion with Nas).
- Bỏ qua vì lạc đề / ad mẫu (9): #2, #51, #74, #110, #126, #137, #162, #163, #165. Trùng vòng 1 (2): #78 = V6, #139 = V9. Video thứ 166 bị ẩn, không thấy trên trang.

**Có ghi chép nhưng gần như không có lời (6) → muốn học phải trích frame:**
- Không transcript, chỉ mô tả: zCX8fKqE9GQ (#37, 2.5 h không lời), EP2ScxtJ8qA (#96), k0lqThij2Lg (#121), 9Yo3GFsKN-E (#145), JMAJ1JSjatM (#125, chỉ đọc được tên chapter cuối về Blender).
- Toàn nhạc: YlWjUcDC5P0 (#62). Gần như không lời sau 2:30: A24p6PuLU4o (#18).

**Đọc chưa trọn (khoảng 24 video):**
- Đọc lọc (chỉ câu có số / từ khoá, kèm vài đoạn toàn văn): -bAV3ADcNGg (thiếu > 85 %), hezZiay9gpw, rNUrjy5XGd4 (bản phụ lục đọc thiếu ~20 phút cuối), pbFpqYPbg1o, DC2ICNt9MPo (là bản ghép P1 + P2 của Otaru), GKnaC9rcQlo, 44o_BmTAohc, d9WR9auQh6g, kY6Hz6zkgxA, XtGgfCs7czo (phần animate), KiQd34xKwj4 (toàn văn 0–25:30), u302hpxNDFs, Wu-utPlKHHs, S_TswZL-Qbw (~50 phút mỗi video).
- Transcript thưa: P9Qr1hbQvsA, Jil1naw2WYI (chủ yếu thao tác im lặng), lx44Y6Wusv4, 2C6LdssDoGQ (bản YouTube tự dịch từ tiếng Bangla), zrnIQqWUnIE (cụt ở 2:00:53 / 4:07:55).
- Thiếu đoạn: tYRvoI04pJk (46:40–49:00), ElngAB36euY (~4 phút cuối), iRkEN4doyeQ (35:00–44:48 trống), 0I-WQh-ccUk (1:06–2:47).
- ASR không phải tiếng Anh (chỉ ghi điều chắc nghĩa): Hindi / Urdu — uSZvgm65NBM, zy3y3qgXLZc, d1BlxJvfPCg, HRdweRE8_HM, EGX4G2omDlg, zfm8fveZUgg, XtGgfCs7czo, lsJ_yMYdeJQ, 8Kb75mLG6z4, KiQd34xKwj4; Bengali / Bangla — 8s4kFPc6qPs, 2C6LdssDoGQ, zrnIQqWUnIE; Bồ Đào Nha — d8taJABaT54. MotionRam (r4o9bQTd5CA, G5ui2VpZEJc, LF3h0mZbR-I, 6AC8huip1kY, Nu14O9ge-bU) nói giọng Nga, ASR hay nghe nhầm.

**Không có số dù đọc đủ → graph chỉ học được bằng mắt:**
- Zakaria HQ (mọi video) chỉ nói "copy my graph / settings"; Editwithtrix "làm graph y như tôi"; Snipzyae không đọc influence; Mhd đọc số preset Flow (2500…), không phải influence %.
- Expression không đọc ra: các expression bounce (Bricks, Easy Bounce, comment của Bart_VFX, pin của Motion Nations), expression controller của Motion Mirror (VJRrD6N7zjM, w80bcb_mtiU), script carousel (A24p6PuLU4o), SaaS Kit trả phí của Solair (GVSKq40wWiA). Proximity chỉ có bản trong mô tả (d1BlxJvfPCg).
- Vòng 2 chỉ đọc transcript, **chưa có tờ frame**: các nhận xét về "đẹp / rẻ" là lời tác giả, chưa đối chiếu bằng hình.

**Số "nghe không chắc" (giữ nguyên, đừng dùng như hằng số khi chưa thử):**
- Ease High −50 (V2); Ease High / Low "50 / 100" (hjvi_SwKAgk), "−50 và 100" (rMpxu4461GU), Ease High ~100 / Low −25 / −50 (G5ui2VpZEJc).
- Bounce amplitude 0.2 hay 0.02 (xFHdvuwtOBs); bounce text "1.2 / 3" (2lx2ClP-cZg); "4 và 3" (7NVLnG3DCzs).
- CC Lens Size 100 → 4 (wf31LDtmuuE); Echo Time −3 (tYRvoI04pJk); Glow 4 tầng 0.1 / 2 / 1 / 0.1 — thứ tự (HU1RVhgdV7E); Add Grain size 0.5–3 (VZm3g34L704); "3 frame / 3 s" (sZX-0JycXso).
- Wiggle của nền: `wiggle(.5, 1200)` (nlZY5yhXaLs), `wiggle(1, 10000)` (VJRrD6N7zjM), 115 / 17 / 9 / 110–120 (n7Wq8CjlnjQ).
- Bevel Convex "max 100" là ô nào (Hc2l_n2QjsU); layer style "Satin" (um7FEfxzHoo); comp 23 fps (um7FEfxzHoo); màn iPhone "1206 × 2622" (rMpxu4461GU); camera "50 mm / 15 mm" (Zfx5oL3pPmk).
- Keyframe Velocity 65/65 · 100/50 · 150 là speed hay influence (8nZ26IlEjP8); 70 / 75 / 80 % của Motion Tools Pro có phải influence (-bAV3ADcNGg); "80 và 80" (XtGgfCs7czo).
- Character Value 35 / 91 / 36 / 126 (LF3h0mZbR-I); Trim key 15 / 49 / 65 (G5ui2VpZEJc); Extract 98 / 255 (RE4e7ssCvKA); Exposure "đặt 2" (gnoBfDFE2NA); click −35 → −55 (8Kb75mLG6z4); "đoạn out 20–30, đoạn in 40–50" (KiQd34xKwj4); CC Mosaic 17 × 17, 70 % và các giá trị Repetile (Uhk0BFZ7Kf0); Jitter 600 / 400 / 200 ms, saturation ~14 (pbFpqYPbg1o); "4.8 %" và chiều scale 90 ↔ 100 (fTiP6Km-jbs); tên plugin "Prezify", "E3", "Moi Bounce", "graphin edge", "BCC half…".

**Mâu thuẫn nội tại trong số liệu:**
- "Mọi chuyển động 24 frame / 1.5 s" (G5ui2VpZEJc): 24 f chỉ bằng 1.5 s ở 16 fps → một trong hai số nghe sai.
- Snipzyae giữ **14 frame** cho chuyển cảnh ở cả comp 60 fps (wf31LDtmuuE, 0.23 s) lẫn 30 fps (d9WR9auQh6g, kY6Hz6zkgxA, 0.47 s) → "hằng số" của anh là số frame, không phải thời gian.
- Toggle "đi ~1 s" (wZTi6NroBbc) ↔ "chuyển 5 f" (EicGPYk7cFc) cho cùng một kiểu toggle.

**Nguồn cần đọc dè dặt:** FyqYCDEpqUI (chiến lược phát hành, không phải kỹ thuật); 8s4kFPc6qPs (buổi gọi cộng đồng); 7rPa1GvX4Do (Hera, có link affiliate); GVSKq40wWiA (dựa vào script trả phí); Uhk0BFZ7Kf0 (video tài trợ). Addx nói đang chuyển từ MG sang talking-head vì view cao hơn (FyqYCDEpqUI) — ngược xu hướng MG, chỉ là 1 agency.

---

# PHỤ LỤC VÒNG 2 — ghi chép theo video

## W2-A · mẹo ngắn + Sharp Motion + Joseph + dnyxstudios (17 video, đều có transcript)
**TFe8iJqiFYQ · Sharp Motion · AI Companies (Base44)**
- Nền vô hạn: solid đen → Fractal Noise (Dynamic, Spline, Scale 450, Complexity 2, Evolution `time*80`) → Colorama (Phase Shift `time*15`) → Turbulent Displace (Size 400, Complexity 2) → Gaussian Blur 120 → Bulge kéo qua mép.
- Lưới chấm sóng: ảnh icon + Fractal Noise (Brightness −30, Scale 310, Evo `time*200`) precomp → adjustment CC Ball Action, Columns 20 / Rows 12 = đếm đúng số icon thật.
- Dot transition: CC Ball Action (grid 10, ball 40, shading 0) + Tint trắng + Block Dissolve đặt đầu stack (block 10×10, Transition 50 % → 0 trong 1 s, curve dựng). Bản trùng +4 f dùng Colorama (Cycle Repetitions 0 → 5), bản 3 lùi thêm 4 f. Ball Size 36 → 125 trong ±10 f quanh điểm cắt. Scale 160 → 80 %, curve dựng khớp cắt. Rough Edges (Sharpness 10, Fractal Influence 0, Border 10 → 40) để bo góc video.
- Chữ lộ: thanh trắng trượt 2 s; chữ dùng Animator Opacity 0 + Fill, Start 0 → 100 % chạy **sau thanh 1 f**. Chip đổi màu mỗi 3 f (flicker 7 màu). Subtext opacity 70 %.
- Orbit cầu video: khoảng 10 comp video 3D, null Controller 4 slider (Spread, Radius, OrbitX, OrbitY), position theo Fibonacci sphere; null Z 12000, Radius 6000; Radius về 0 bằng curve ease-out gắt.
- Mosaic ký tự: comp 20×20 px chứa 1 ký tự → CC RepeTile → Mosaic (1920/20 × 1080/20) làm matte. Extract bậc thang (1–40, 41–60…, mỗi lớp +20) × 10 lớp ký tự = ảnh ghép chữ theo độ sáng.
- Hero vào **trễ nền 1 s** (xe đạp sau nền); nền scale 55 → 130 %.

**XvRQHrGlPTc · Sharp Motion · Creating Process**
- Mindset: nghe câu thoại → tách 3 ý → mỗi ý 1 hình (shape → reels → thẻ IG). "Không có công thức, chỉ kinh nghiệm."
- Shape ping: 7 shape, mỗi cái hiện 4–7 f rồi cắt (mỗi frame chỉ 1 shape), 7 màu, Glow ×2 (radius 350 + 90).
- Rig orbit (của Mhd Labs): 8 precomp + null 6 slider; tại 1s20f Rotation 115, Base Scale 30, Active Scale 19, Focus Angle −141, Radius 350; lúc đầu Rotation 350, scale 0 (xoáy vào). Gộp 2 key giữa thành 1 để khỏi dừng. CC Lens (Size 100, Convergence 54) Size 114 → 500 trong 1 s.
- Reels 3D: 4 rect xếp dọc cách 805 px, X Rotation 0 → −15, null đẩy lên.
- Thẻ IG: bản blur (Fast Box Blur 30 + Chromatic Aberration) + stroke 5 px. Pop lệch: logo 3 f, vòng +5 f; Bouncr amplitude 10; counter 92 → 114, chữ "K" parent theo số. Mỗi icon key lùi 1 f + lệch 2–5 f; 10 tim bay, offset ngẫu nhiên ≤ 10 f.

**Z11_SvXNemM · Sharp Motion · FREE Masterclass**
- **"Communication before creation":** mỗi element có mục đích; motion dẫn mắt, spacing tạo độ rõ, hierarchy quyết định đọc gì trước. Đặt ảnh ref làm lớp canh bố cục rồi tắt.
- Mây PNG vào từ 2 phía, lệch 2 f/lớp; camera X Rotation 18° → 0 ngay đầu cảnh.
- Viền sáng núi: stroke 30 px + Fast Box Blur 17 + Glow 70, mode Overlay, opacity 55 %.
- Thẻ kính: bật Adjustment switch + Fast Box Blur 5 + Transform 105 + CC Lens 350 + Chromatic Aberration; viền trắng 0.5 px; flash lúc vào: Glow opacity 15 % → 0 trong 6 f.
- Cursor tới thẻ trong 0.75 s. **Click = scale 100 → 60 % (7 f) → 100 % (7 f); thẻ co 80 % đúng giữa click.** Phản hồi: Turbulent Displace Amount 0 → 50 → 0 (9 f mỗi đoạn) + solid Wave Warp mode Screen lấp lánh.
- Chuyển cảnh: thẻ scale 200 % trong 1 s + mask tròn nở (Expansion −50 → phủ khung), Feather ~140.
- Logo 3D: SVG → Advanced 3D, Bevel Convex depth 5, Extrusion 50, Shininess 100 %; rotation (−36, −4, 6) → (36, 4, −6) trong 1.5 s, scale 0 → 15 %; Environment Light + HDRI màu.
- List 4 card cách nhau 150 px, lệch 24 f; card cũ bị đẩy lên khi card mới vào.
- Hoàn thiện: adjustment Fast Box Blur 13 + Chromatic Aberration, mask tròn đảo Feather 500.

**kJ32A9OJZiI · Joseph · Trailer P2** (phần 2 của V4; khoảng 5 phút là quảng cáo khoá học)
- Nút Unlock: nền Radial Ramp tím đậm → đen; nút roundness 98 + 4-Color Gradient (trắng / xanh nhạt / hồng nhạt) + Inner Glow trắng size 45. Nút 3D xoay Y/X lúc vào, đổi chiều lúc ra. Cursor trên null 3D riêng: slow in, fast out.
- Thẻ khoá học: Rough Edges + CC Light Sweep vàng nhạt + Deep Glow (Threshold 102) + Drop Shadow (Distance 40, Opacity 15 %, Softness 47) + Inner Glow 60 / 35 %.
- Gợn xếp lớp: 4 vuông bo (roundness 61) tím đậm → nhạt, scale 0 → 90 lệch nhịp; Deep Glow Exposure 0.1 → 0.5 → 0.1; Brightness 150 → 0 = loé lúc vào.
- Camera giả: adjustment Transform scale 110 → 125 → 105 → 115 → 100 theo từng đoạn. Hoàn thiện: vignette blur + Brightness/Contrast +25 + Noise 5 + Motion Blur.

**z_pFGknc1dU (MahdiEdits) + b-HVvMLIOtw (Mhd Labs) · Gradient Wipe theo độ sâu**
- Save Frame → depth map: ảnh thì dùng web AI; video thì effect Depth Scanner (Extreme / Medium), **render ra rồi import lại**. Đặt 2 bản screenshot nằm trên depth map.
- Colorama Output Cycle: lấy palette bằng cách đưa screenshot ref cho ChatGPT/Claude "deconstruct colors". **Phase chỉ key trong 0–1** (vượt là ra màu xấu).
- Gradient Wipe: Gradient Layer = depth map, Softness ~50 %, Completion 0 → 100 % đúng điểm cắt. F9 rồi kéo curve dựng.

**VAk5lMgzdl0 · MahdiEdits · 3 transition**
- Match cut: hero cố định, parent vào null; scale ~115 % vài frame trước/sau cắt; đỉnh speed đúng điểm cắt.
- UI morph 2 shape: tắt Constrain Proportions của Rectangle Path Size. **Shape A phình thêm 10–20 % tại điểm cắt, shape B bắt đầu nhỏ hơn 10–20 % rồi về.**
- Mockup: UI đang chạy giữ nguyên tốc độ/hướng khi chui vào khung máy.

**jp-XjJGxXHg (MahdiEdits) + YJqFFifvPJY (hypr) · chồng keyframe**
- A → B → C không dừng ở B: đoạn 2 đặt trên **null cha**, key đầu của null bắt đầu **ở giữa đoạn 1**. Chồng nhiều null cho nhiều đoạn.
- Curve đủ nhọn thì đổi hình tại đỉnh gần như vô hình. Overshoot bằng expression có 2 tham số frequency / decay; script Overact.

**i9NDmRJ_QC8 (Motion Ape) · vyoM6Bmv-CI (Nazmul) · M3y2H5to1mw (Poser) · HU1RVhgdV7E (Motion Nations)**
- Mobar: null cho từng vertex/handle + master null cho nhóm điểm. GridLock (script free): precomp cùng cỡ, Vertical, Align Center, Gap 0 hoặc âm; scale 1 item thì các item khác tự dịch; item mới vào cách 20 f.
- Viền sáng xoay: bản duplicate rect + CC Light Sweep (Sweep Intensity 0, Edge Thickness 2, Light Reception Cut Out), Direction `time*30`, track matte Alpha theo rect + Deep Glow; bản 2 `time*30+180` = 2 điểm sáng đối nhau.
- Gradient đắt: **Project 16/32 bpc** (8 bit bị banding). Ellipse Linear Gradient + Fast Box Blur lớn làm "đèn màu"; nền 4-Color Gradient 3 màu rất tối + 1 tím; mode Add; adjustment Glow ×4 (intensity 0.1 / 2 / 1 / 0.1, radius tăng dần).

**9cZB_yzOe54 · VFpIPGZ9Eq0 · mio5uSxh61o · dnyxstudios (Apple style)**
- Match cut camera: camera 35 mm parent null, null trượt ~1 s, cắt; camera 2 + null mới, chữ mới vào từ phía đối diện. Ở chỗ cắt đặt adjustment ~14 f: Gaussian Blur + Exposure 0 → đỉnh → 0.
- Word bounce ~7 f (position + scale + opacity) + Bounce, stagger từng từ. Bounce quá nảy thì hạ amplitude về 25.
- Nhịp key: shape chính ~5 f, lớp con ~4 f, luôn stagger. Thanh size + roundness 8–10 f phủ thành nền.
- Từng từ bừng màu: Tint Amount (đỏ → 0 trong 6–8 f) + Deep Glow Radius 0 → 1000, Exposure 0 → 0.2, rồi key ngược về trắng.
- Chữ lộ: rect + Fast Box Blur ~45 làm matte trượt trái → phải.

**uSZvgm65NBM · Media Master Works (Hindi, không có số)**
- Dashboard: 5 thẻ parent null, cuộn bằng Anchor Point; expression cho thẻ gần tâm to + sáng (scroll focus).
- Timeline: line scale + vòng nhỏ ở điểm chạm + Glow. Workflow: Trim Paths + vòng pop khi nét vẽ tới.

## W2-B · Mhd Labs phần 1 (7 video, comp 1920×1080 **60 fps**; plugin Flow, Motion 4, Text Exploder, Deep Glow 2)
- Số "2500 / 1500 / 6565 / 8080" là preset Flow (influence ra/vào), không phải ms.

**gnoBfDFE2NA · Real Client Project**
- CC Ball Action trong 80 f: Ball Size 100 → 68, Grid Spacing 0, Shading −100, Displacement 0 → 20.6, Twist Angle 0 → −86; graph dốc đầu, êm cuối. **Effect nặng: render ra rồi thay bằng bản render.**
- Exposure flash: key ở frame 2, về 0 sau 20–30 f. Lens Blur 57.7 → 0. Vignette bằng nhiều mask Subtract feather cao, trượt vào dần.
- Match cut vuông → vòng: Size + Roundness (bỏ link tỉ lệ); cảnh sau chép giá trị nhưng chuyển sang Scale, Roundness ~53, graph đảo (trước dốc cuối, sau dốc đầu).
- **Click con trỏ = 5 f – 4 f – 4 f** (key giữa scale xuống + bounce); path con trỏ vẽ Pen cho cong, anchor ở đầu ngón.
- Reveal: vòng stroke nở (Stroke Width 0 → lớn) làm matte cho lưới bi; bản fill làm matte cho video 2. Time Freeze clip cuối cảnh trước làm nền.

**RE4e7ssCvKA · ChatGPT ad + script**
- Ma trận số: comp 40×40 chứa 1 chữ số → CC RepeTile (Expand 1920/1080); footage + Mosaic (48×27) + Extract làm Alpha Matte.
- Viền sáng: duplicate nền + Find Edges + Screen + Fast Box Blur 2 → precomp blur 6–7.
- Chữ: Text Exploder theo ký tự, Position 7 f, Fill flash ~10 f, lệch 3 f; null controller scale 135 → 100.
- **Posterize Time 16–18 fps** trên chữ/chấm = cảm giác jumpy. 4 chấm ±175 / ±70 px, bung trong 7 f.
- Gõ jumpy: Animator Opacity 0, Smoothness 0. Animator 2: Fill cam, Shape Round, Smoothness 100, chạy lệch animator 1 → vệt cam lướt qua chữ.
- **Cuộn chậm dần bằng tay:** khoảng key 4–5 f → 8 → 10 → 15 → 20, thêm key giữa nhích 1 f (anticipation).

**R3ablyDL__8 · Box animation**
- Pipeline AI: ref Pinterest → ChatGPT tách 4 ảnh (nền / vật chính / đáy / tiền cảnh) → mở rộng canvas nền để còn chỗ cho camera. Key Light, Curves từng kênh để khớp màu. Bóng: CC Slant + Fill đen + Fast Box Blur.
- Mỗi vật 1 precomp + null riêng → tất cả về 1 main controller. Zoom vào trong 30–40 f, graph rất dốc; rải position/rotation ngẫu nhiên trước khi vào để có depth.
- Blur 12 → 0 + CC Radial Blur ~5 rồi 1–2. Secondary movement: null cha key scale giữa chuyển động để không có đoạn dừng.
- Box: Rectangle Size + Roundness, graph 100/100, key giữa lùi 1 f / 7 f; bản dưới Gaussian Blur + Tint = kính. Stroke có Taper 55/55, opacity lệch 10–20 f.

**hQCYaQKEXjY · Entra ad**
- 3 ảnh = shape alpha matte, anchor ở đáy, xoay/position 7–8 f, lệch 3–5 f. **Chuyển động dài thì bounce nhẹ: Frequency 1.0, Amplitude 0.02** ("premium").
- Matte đảo ở đáy box: ảnh ra khỏi box thì tự biến mất.
- Đặt marker −5 f / +10 f quanh đỉnh speed; đổi hình 1–3 f sau đỉnh.
- Chữ biến khi con trỏ đi qua: opacity 5 f. CC Toner lấy màu tối nhất của ảnh + Fast Box Blur + stroke 1–1.5.
- Vòng stroke 49 scale nở + Fast Box Blur 9–29, matte vào box = flash khi box "đập".
- Text Animator: Fill + Blur 5–11 + Opacity, Ease High 25 / Low 100. **Làm chuyển cảnh sau cùng.**

**5T4cY895Lt4 · Dot transition Base44**
- CC Ball Action (1920×1080): Grid Spacing 10, Ball 38, Shading 0; ball 38 → 76 ở cuối để lấp kín.
- Colorama, **Invert đặt trước** để lật sáng/tối; Phase key 1 → 5.2 trong 6–7 s.
- Reveal có hướng + ngẫu nhiên: Block Dissolve 100 → 30 + Gradient Wipe 58 → 0 trong cùng ~90 f, graph 2500. Map = nền đen + shape trắng + Fast Box Blur 148–156. Có mảng lớn chỉ hiện ở 1 % cuối thì tô thêm trắng vào map.
- 5 lớp chấm (duplicate, đổi palette) chồng lệch nhịp.
- **Match cut nét:** bản ảnh gốc ở trên, Opacity key ±20 f quanh điểm xong, graph 95/95.
- Khung cuối: Roundness 41 → 0 + scale full khung.

**RY7MtvhnMyA · Smooth Motion & Premium Look**
- Continuous keyframe: bỏ điểm dừng 0 ở key giữa. Rove Across Time: path nhiều key vẫn chỉ 1 graph. Hold: kiểu stop-motion.
- **6 luật:**
  1. Vào khung = nhanh → chậm.
  2. Ra khung = chậm → nhanh.
  3. Key giữa dùng để nối.
  4. Không để dừng hẳn: null mới trôi nhẹ.
  5. Phản ứng thật: folder bị click thì xoay −3° + scale nhẹ + bounce.
  6. Tương tác có ripple/glow.
- Ảnh vào 10 f, rotation bắt đầu 3–4°, opacity 5 f.
- **Click 10 f / 10 f; influence ở giữa 5–15 (đỉnh nhọn), hai đầu 80–95.**
- Nhịp dồn: lặp cụm key, mỗi lần nửa khoảng (10 → 5 → 1 f).
- Vòng tối scale 0 → 170 trong 40 f, parent con trỏ, matte vào folder. Puppet Pin cho folder.

**7f74XjwXyv8 · Creatoroly recreate**
- Vòng chính stroke 29 → 124 → co. 4 vòng trong opacity 70/70/30/30 %, scale 10 f → +30 f, graph 60/65, stroke 9–10.
- Chữ "portal": Opacity 0 + Fill xanh + **Randomize Order**, Offset −100 → 100 trong 70 f; Deep Glow tắt dần sau 60 f.
- Con trỏ emoji: scale 18, Position 40 f, path cong, Continuous để hết điểm dừng.
- Ẩn cả nhóm: phủ solid đen rồi key opacity của solid (nhanh hơn key từng layer). Nền ảnh: Tint ~30, opacity → 40 % trong 10 f.
- Khối UI = text + hình + ảnh + "map" matte (tắt hiển thị), parent hết vào map, 1 key position cho cả khối.
- Mask Expansion 20 f + bản "shading" lệch vài frame + Deep Glow.
- Star chip: Fill trắng → màu → trắng (20 / 7 / 20 f), Deep Glow Radius 0 → 300 → 0 (Exposure 0.2).

## W2-E · TomsProject + Simply Put (8 video, transcript EN; TomsProject dùng 4K 25 fps)
**Jccbzpicst8 · Master SaaS MG in 30 Min**
- BG 4-Color Gradient (off-white + xanh nhạt), Blend cao, **Jitter 100 % chống banding**.
- Card roundness ~60, stroke xám rất nhạt, Drop Shadow angle 90° size lớn, **opacity ~5 %**. Nút gradient + Inner Glow nhẹ. Bounce làm tay bằng graph.
- **Click đúng: nút NHỎ lại + TỐI đi (key Exposure); sai là to/sáng lên.**
- Vòng đồng tâm opacity 5 → 15 %, mỗi lớp lệch 1 frame.
- Match cut: parent mọi thứ (trừ BG) vào null, trượt 0.5–1 s, cắt đúng đỉnh (Alt+]). Cursor đặt **Z −2000** để chạy nhanh hơn nền (parallax). Null 2 làm cha, trôi liên tục.
- Đổi nền sáng → tối: Ctrl+Shift+D tách BG ngay đỉnh transition.
- Chữ 3D: Enable Per-character 3D, Z ~1700 + Opacity 0, Offset −100 → 100.
- Scale-through: 2 key đầu Hold, sau đó Linear chậm; Motion Blur toàn bộ.

**tYRvoI04pJk · Every Technique** (đọc thiếu khoảng 46:40–49:00)
- "Xanh/đỏ quá sáng trông rẻ."
- Fly-in: classic 3D, chỉ X Rotation + Position, giữ nghiêng nhẹ. Expression Selector bounce trên Amount của chữ.
- Glow không plugin: Glow ×3 (Radius 50 / 100 / 150, Intensity 2). Stroke gradient thêm stop tối/sáng = shimmer; Trim Paths.
- Nút kính: CC Light Sweep Edge Intensity 25, nhân 2–3 bản Direction ±180. Tâm Light Sweep gắn theo comp nên phải dời tay.
- Bounce dán vào Rectangle Path Size → nút nở theo chiều ngang. Null mới bắt đầu khi null trước chưa xong.
- Notes app: Grid width ~100, mask Subtract Feather ~500, opacity 40 %.
- Orb: Wiggle Paths + 2 Radial Blur ngược tâm → CC Sphere (Rotation `time*50`) + Turbulent Displace `time*100`; Echo (time −3, 3–5 echo).
- Chữ: Gaussian 25 → 0; spacing rộng = "luxurious".

**uT-V_v7I00k · Kính 3D**
- Advanced 3D. Environment Light lấy Source = shape gradient trắng → đen (làm softbox), Intensity 50 %, xoay light X/Y để chọn vệt sáng.
- Shininess 90 %, Extrusion 10, Transparency 70 %; lớp trong Extrusion 12, Transparency 100 %.
- **Deep Glow Mono Color + Levels đặt TRÊN Deep Glow** ("bán hiệu ứng").
- Icon metal glass: key X Rotation của Environment Light (~200°) = ánh sáng quét qua icon (thay CC Light Sweep).
- Nút: Extrusion 80, Bevel Convex; Point Light Intensity key từ 0. Chữ không muốn dính glow thì để ở comp ngoài, Classic 3D.

**ZUoGfmYDPT4 · 3 Trending**
- **"Thiết kế sạch thì 1 chuyển động mạnh là đủ, đừng chồng 5 hiệu ứng."**
- Bevel & Emboss size 3. Opacity animator Based On Characters Excluding Spaces.
- Ánh sáng bay theo highlight: Deep Glow Radius 500, Exposure 0.1, Gaussian ~40; mask path biến dạng 3 bước rồi tan.
- Sao 4 cánh: Inner 250 / Outer 600 + Gaussian 120 + Deep Glow. Null 2 đẩy cụm đi **trước khi** anim xong.
- Carousel 3D: expression ép ảnh về ~500 px, null 3D, Auto-Orient Towards Camera, xoay null Y. Noise ~5 trên adjustment.

**FYJD8u14HDU · 23 min**
- Chữ: Blur 10 + Opacity, Offset 1 s, Ease High 25 / Low 100.
- Gradient lên chữ: ellipse stroke tím → xanh, blur, làm track matte, quét ngang.
- Gradient nền: pen shape + Gaussian 200 + Turbulent Displace ~60 + Deep Glow 0.2; các lớp màu nối nhau bằng key Linear.
- Đổi chữ qua "cửa sổ": mask rounded rect chia đôi, feather 10.
- Trang web: Basic 3D Tilt −20, đi lên có khựng giữa.

**x18mEAYUIGk · 30 min**
- Text Animator: Position Y 80–85 + Blur 20 + Fill + Opacity.
- Icon scale 0 → 75 → 100, mỗi bước ~10 f.
- **Simple Choker trên precomp** (13 / 40 / 12) = hai hình dính rồi tách như giọt.
- **1 curve dùng chung cả cảnh.** Mũi tên lùi rồi tiến.

**PKzrVam6Nds · 20 min**
- Sao 4 cánh Inner Roundness 80, blend Multiply. Plus kính: Fast Box Blur 10 + Adjustment. Chữ Tracking −5 … −8.
- **Mũi tên 17 → 15 → 17 % đúng frame nút bị nhấn; phần tử kế tiếp trồi ra ngay frame đó.**
- Rotation chạy tiếp sau khi xong. Phần tử cuối phải đúng giữa khung ở frame cuối.

**LhgQKkxSliE · Explainer cho client**
- Logo nảy Y kèm bản glow Opacity 50 → 100 → 0. Exposure flash ở frame click, về 0 sau 10 f.
- Mũi tên chạy theo đường cong: copy Path keyframe dán vào Position + Auto-Orient Along Path.
- "Spatial expansion": search box bay lên, hạ nhẹ rồi nghỉ; nội dung track matte vào box.
- Easy Copy (free) để copy key + ease giữa các nhóm. Blob nền Gaussian ~1000.

## W2-F · TomsProject brand + Tarık + Bart_VFX (5 video, EN)
**ElngAB36euY · Slack** (thiếu khoảng 4 phút cuối)
- Bounce expression nhẹ: **amplitude 0.15, frequency 1.8, decay 3** (mặc định 0.1 / 3.8 / 6 thấy cứng).
- Camera 1-node **35 mm** (50 mm ít parallax, 28 mm quá sâu), không DOF; dolly ease-out gắt.
- Blob dính kiểu chất lỏng: các vòng hút về tâm (phồng 110 % trước khi hút) + adjustment Gaussian ~80 + Simple Choker tăng tới hết mờ.
- Slot slider + Echo (10 echo, time ~0.003) = vệt; null scale ~200 % "spike" làm punch.
- Rolodex: 5 lớp scale 90 / 80 / 70 / 60 / 50, opacity 75; null scale đẩy tới; opacity bậc thang.
- Chuyển cảnh = null spike + cắt lớp cũ đúng đỉnh; null lồng null. Nền tile icon Multiply trượt ~2 s "để luôn có chuyển động".

**rNUrjy5XGd4 · Notion** (thiếu khoảng 20 phút cuối)
- Nền kem ấm (không trắng tinh). Footage AI Multiply + Levels. Giấy bay: CC Page Turn, key Fold Position.
- Look stop-motion: **Posterize Time 10–15 fps trên adjustment** + Mosaic 1000+; chữ đặt trên adjustment để vẫn mượt. Không motion blur, cố ý (Notion = cứng).
- Viền kép: stroke 5 đen + Layer Style Stroke 15 trắng. Post-it scale từ ~158 (không từ 0).
- Glow nền: Gradient Ramp radial + Ramp Scatter ~80 chống banding. "Nheo mắt": chỉ dựng thứ nổi, UI giả đủ giống là được.

**EicGPYk7cFc · Tarık 2026**
- Nền: 4-Color Gradient + circle Gaussian 300 + Noise 12 %.
- Drop Shadow card: opacity 10 %, distance 1, softness 230. Nút: 12 % / 2 / 27.
- **Toggle: chuyển 5 f, GIỮ 9–10 f ("dừng 1 nhịp thay vì phản ứng ngay"), rồi lặp.**
- Chữ cuộn: mỗi từ cách nhau +120 px Y, di 10 f, nghỉ 5 f, influence ~80 %, có motion blur. Trim Paths line 10 f.
- 5 card xếp quạt quanh null: scale 150 → 100; card phụ rotation ±10 / ±20, scale 70–90; **Gaussian 12 → 0 cho card gần, 8 cố định cho card xa**; shadow softness 300.
- Panel blur-in: Gaussian 40 → 0 + opacity trong 20 f. Kết: kéo key null thêm 1 s.

**IBrgDq_96vA · Tarık dashboard**
- Viền glow chạy: Trim Paths end 12 % offset 16, round cap, Taper 50 %, Glow ×3. Panel: Trim start 66 / end 88 + taper 33/50.
- Light Sweep search bar: width 1400, edge 40 / 4.
- Icon scale 0 → 100 trong ~1 s + opacity 13 f, lệch 5 f. Chữ Position Y +10, Ease 25 / 100. Panel lên vài px + opacity 15 f, lệch 2 f.
- Vòng Trim 15 → 98 % trong 2 s. Số đếm: `Math.round(effect("Slider Control")("Slider"))`, 0 → 85 trong 2 s; bar Trim lệch 3 f.

**cXbcQuS2frM · Bart_VFX Apple UI** (4K 30 fps)
- BG dùng effect Fill để key được màu nền.
- 1 khung xanh (roundness 95) biến hình nút → card iPhone → MacBook bằng Position / Size / Rotation + bounce; lệch thời gian giữa các thuộc tính = "bậc thang". Rotation âm giữa chừng rồi về 0.
- Icon con parent vào khung, lệch 2 / 4 f; mọi icon/text track matte vào khung → ra ngoài khung là biến mất.
- **Đổi iPhone → MacBook ở giữa 2 key, lúc nhanh nhất.** Chữ dùng Expression Selector theo từ. Motion blur bật ở cuối.

## W2-H · Motion with Nas + keyframelord + Kreative Fusion (7 video, EN)
**vye0_xIG5HY · Appgen** (30 fps)
- Nền grid precomp:
  - Grid border 2, width 96 / height 90, opacity 9.
  - Fractal Noise Spline: contrast 243, brightness −123, scale 30, evo `time*100`.
  - Mosaic 20×12 + Extract, opacity 4.
  - Solid mask feather ~433 ở giữa khung để chữ nổi.
- Chữ: Text Exploder, Separate Dimensions chỉ animate Y bằng **value graph**: +6 f → +4 f, overshoot −12.
- Match cut chữ: chữ cũ lấy đà xuống ~15 rồi vọt lên −6 trùng frame chữ mới vào (+5 f lên −37, +5 f xuống 8, +4 f về 0).
- **Copy-paste key đã ease sang layer khác, chỉ sửa value** → cả bộ cùng 1 ease.
- Fill đổi màu mỗi 2 f bằng hold key. Opacity Randomize Seed `time*1000`.
- Adjustment Transform scale 120 ↔ 100 (~13 f) để "củng cố" chuyển động; lộ mép thì dùng CC RepeTile. Script Void tạo null ở tâm comp.
- Logo 3D (Overlord): extrusion 80, bevel 6.5.
- **"Trigger → reaction":** mỗi chuyển động có nguyên nhân + dư chấn (logo rơi kéo chữ nhích theo).
- Cuộn app 3D: Offset effect, tốc độ khác nhau mỗi cột; Stencil Luma + blur ở đuôi = DOF giả.
- Shape blend **Silhouette Alpha** đục lỗ cảnh trên để lộ cảnh dưới.

**CdKRO7dAnmM · Sygnos**
- B-roll xếp stack, mỗi clip scale giảm liên tục. Optics Compensation động nhẹ để nền "thở".
- Text preset Explode Out / Flicker In / Typewriter. Viền stroke 8 px + CC Light Sweep cutout + Deep Glow.
- Waveform giả: rect scale Y 20 → 90 → 20 + `loopOut("pingpong")`, lệch từng thanh.
- Cursor kéo thả: nhấc Z lên rồi thả + glow flash. Script Roundabout xếp vòng + Auto-Orient.

**tcRCqapoODw · Subscribfy**
- Tiền kỳ: xin client asset Figma; ChatGPT gợi ý ẩn dụ hình cho từng câu VO rồi duyệt.
- Tritone xanh giảm dần về màu thật.
- Trim Paths viết logo: chữ đầu ease-out, chữ giữa linear, chữ cuối ease.
- Comp rộng 4000×1080 để xếp card. Exposure sáng lên đúng từ VO để nhấn card.
- **DOF tự chế:** adjustment Camera Lens Blur, map = Ramp trắng/đen, vị trí ramp link null "focus", radius 20.
- Bóng 3D: Light + Ambient; Casts/Accepts Shadow On, Accepts Lights Off.

**0F2JApjPiGM · Mention Network**
- Nền chấm nở: Ellipse + Repeater + Elastic; Time Displacement với map gradient → chạy từ tâm ra; Simple Choker + Deep Glow.
- Card: Bevel & Emboss + CC Light Sweep cutout; glitch preset vài frame. Text dọc dài: Corner Pin + Offset + Linear Wipe.
- Hoàn thiện: Noise + **project 16 bpc** chống banding. Mindset: tái dùng pack/asset đã làm.

**ZVl-pNZoTEs · Google Search UI**
- Gõ chữ: script Type + Fill animator, Start nâng lên để chỉ phần vừa gõ có màu.
- Null camera scale 133 → 114.
- **Viền màu chạy theo nét:** stroke trắng tapered → Box Blur → Composite Stencil Alpha → Levels kênh Alpha → Colorama Interpolate Palette → Deep Glow.
- Highlight kiểu bút dạ: Create Nulls from Paths, chuột kéo theo. Chữ Elastic overshoot 41, nhóm lệch nhau.

**rL70SGtv_hk · Zelios (Kreative Fusion)**
- Chữ Poppins Light 100. **Keyframe velocity 85 % lúc vào, 65–75 % lúc hãm.**
- Gaussian 13 + mask ellipse đảo feather ~200 = vignette blur.
- Nút scale 115 → 100 trong 10 f (velocity 75/65). Light Sweep tự làm: shape mask feather 35, blend Add, trượt trong 1 s.
- Null camera rotation Z −5. PDF card rotation −38 / −31, Drop Shadow distance 0.
- **Match cut scale 110 → 100 trong 20 f (velocity 85), cắt giữa chuyển động.**
- Invoice: rotation X 32, Y −51 → 0 trong 1 s. Time-Reverse Keyframes để chữ ra phía ngược lại.

**JAgbK9TYexY · Search bar (Kreative Fusion)**
- SF Pro Display Regular 40 pt. Text Offset −100 → 0 trong 10 f (Characters) / 30 f (Words).
- Matte rect scale X 0 → 100 trong 10 f.
- Cursor null key 10 f, highlight parent theo; nhấp nháy bằng hold key opacity.