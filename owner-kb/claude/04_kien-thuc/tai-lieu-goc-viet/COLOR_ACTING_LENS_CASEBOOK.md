# CASEBOOK — MÀU / DIỄN XUẤT / CHẤT LIỆU CAMERA
## Rút từ phân tích 5 prompt thực chiến — Lớp bổ sung cho UNIVERSAL_CINEMATIC_STANDARD & ACTING_CINEMATIC_KNOWLEDGE

> Tài liệu này KHÔNG thay thế hai tài liệu chuẩn hiện có.
> Đây là lớp "case study nâng cao" — ghi lại kỹ thuật cụ thể phát hiện qua
> việc mổ xẻ 5 prompt thực chiến (không thuộc project nào cố định), dùng để
> bổ sung ví dụ áp dụng thực tế cho phần lý thuyết đã có.
>
> Dùng file này khi: cần kỹ thuật cụ thể cho transition không cắt, cần công
> thức khóa màu/lens qua nhiều hard-cut, hoặc cần cấu trúc diễn xuất cho
> cảnh cảm xúc cao trào / chờ-rồi-vỡ (delayed reaction).

---

# CHƯƠNG 0 — NGUỒN CASE STUDY

| # | Case | Paradigm chính | Đặc điểm cấu trúc |
|---|---|---|---|
| 1 | Hoverbike POV | Time-freeze speed-ramp | Trigger vật lý → phản xạ involuntary → hệ quả thời gian (240fps) |
| 2 | Monologue 5-stage | Light-as-editor | Ánh sáng di chuyển thay cho cut, trong 1 continuous take |
| 3 | Morph vũ trụ | World-bridge transition | Object morph + camera "cưỡi" theo vật thể + color echo |
| 4 | Sitcom 3-segment | Continuity lock | Công thức lens/light lặp y hệt qua hard-cut để giữ cảm giác 1 máy |
| 5 | Roco blood/terror | Extreme stillness → delayed reaction | State-lock nhiều lớp + motion hierarchy + phân tầng nguyên nhân cảm xúc |

Ba trục phân tích xuyên suốt cả 5 case: **MÀU**, **DIỄN XUẤT**, **CHẤT LIỆU CAMERA**. Mỗi case đóng góp ít nhất 1–2 kỹ thuật không lặp lại với case khác — dưới đây là toàn bộ kỹ thuật đã rút ra, viết dạng có thể copy trực tiếp vào prompt mới.

---

# CHƯƠNG 1 — MÀU (COLOR)

## 1.1 Hai trường phái khai màu: Explicit Ratio vs Implicit Seeded Palette

**Explicit ratio** (hoverbike): khai tỷ lệ % ngay từ đầu.
```
Color: 60:30:10 — dominant [hue] X% / secondary [hue] Y% / accent [hue] Z%.
```
Dùng khi: cảnh có nhiều hue cạnh tranh cùng lúc trong khung hình (môi trường kỳ ảo, nhiều nguồn sáng màu) — cần ràng buộc cứng để tránh loãng màu.

**Implicit seeded palette** (morph, sitcom, Roco): không khai ratio, màu được "gieo" qua mô tả vật liệu/vật thể/ánh sáng rải rác trong toàn bài, rồi lặp lại ở nhiều điểm để tự khóa.

→ Chọn explicit ratio khi cảnh phức tạp nhiều hue; chọn implicit seeded khi cảnh cần cảm giác tự nhiên, photoreal, không "công thức hóa".

## 1.2 Anchor-Hue Echo — gieo nhỏ, nở lớn (từ case Morph)

Kỹ thuật bắc cầu màu giữa hai thế giới khác nhau trong 1 continuous take:

```
1. Chọn 1 accent hue RẤT NHỎ đã có sẵn trên vật thể sẽ morph
   (vd: "faded pink markings" trên vỏ tàu con thoi — chi tiết rất nhỏ)
2. Cho hue đó "nở" thành cả một environment ở world mới
   (vd: "dusty pink and magenta clouds" — cả bầu trời nebula)
3. Cho hue đó vọng lại lần 3 trên vật thể lớn khác ở cuối cảnh
   (vd: "faint magenta subsurface glints" trên tàu mẹ khổng lồ)
```
3 lần xuất hiện ở 3 quy mô (chi tiết nhỏ → environment → vật thể lớn) khiến world mới cảm giác là **sự mở rộng tự nhiên** của world cũ, không phải bị dán ghép vào.

## 1.3 Tách Material Color khỏi Light Color — luôn 2 câu riêng

```
[VẬT THỂ]: material color = [màu vật liệu gốc, khóa cứng qua object reference]
[VẬT THỂ] dưới ánh sáng: [glint/reflection color] chỉ CHẠM vào bề mặt,
  không nhuộm toàn bộ hue vật thể.
```
Ví dụ (morph): thân tàu mẹ là *obsidian* (đen) — magenta chỉ là *subsurface glints*, không phải màu thân tàu. Nếu viết gộp ("a magenta ship") → model dễ nhuộm sai toàn bộ vật thể.

## 1.4 Achromatic Pause — khoảng phi-sắc làm điểm ngắt giữa 2 palette

```
[Trước khi đổi palette]: light/subject sinks into a deep void / flat 
low-contrast silhouette in heavy underexposure — phi-sắc hoàn toàn.
[Sau đó]: palette mới "nở" ra từ khoảng tối này.
```
Chức năng giống "silence trước dialogue" (ACTING_CINEMATIC_KNOWLEDGE 7.3) nhưng áp dụng cho màu — mắt cần một điểm nghỉ trung tính trước khi tiếp nhận palette hoàn toàn khác, nếu không sẽ thấy cú chuyển gãy nhịp.

## 1.5 Temperature-Based Subject/Background Separation (từ case Sitcom)

Khi cảnh chỉ có 1 palette nền duy nhất (không có accent tương phản), tách chủ thể khỏi nền bằng **nhiệt độ màu** thay vì hue đối lập:
```
Environment: toàn bộ thiên về [warm/cool].
Wardrobe nhân vật: chọn tông NGƯỢC nhiệt độ nhẹ (không đối lập hue mạnh)
  — vd phòng ấm (beige/amber) → trang phục grey/navy/blue trung tính.
```
Tinh tế hơn thêm accent màu sặc sỡ; giữ đúng tinh thần "grounded realism", không tạo hiệu ứng "cinematic teal-orange pop" giả tạo.

## 1.6 Selective Saturation — cô lập 1 màu bão hòa giữa nền khử-bão-hòa (từ case Roco)

```
Color grade: bleach bypass, desaturated silver, cold cyan shadow tones.
[Một chi tiết cụ thể — máu/vật thể] is the only saturated color in the frame.
```
Kỹ thuật này khác `1.4` — không phải khoảng nghỉ phi-sắc mà là **nền bị khử bão hòa toàn bộ, chỉ chừa đúng 1 điểm bão hòa** làm tâm điểm cưỡng bức thị giác. Dùng cho khoảnh khắc cần mắt khán giả bị hút về đúng 1 chi tiết (máu, vết thương, một vật thể mang ý nghĩa) mà không cần cắt cận.

## 1.7 Light Direction như "biên tập viên cảm xúc" (từ case Monologue)

Nâng nguyên tắc "side light = introspective / backlight = departure" (ACTING_CINEMATIC_KNOWLEDGE 6.2) từ mức mood-setting lên thành **cơ chế cấu trúc thay cho cut**:
```
The light moves in circles/along a path around [subject], invisible beam
smoothly circling — illumination shifts with each emotional stage:
Stage 1: [hướng sáng] → [ý nghĩa]. Stage 2: [hướng sáng mới] → [ý nghĩa mới]...
```
Chỉ dùng khi format là **1 continuous take không cắt** — đây là cách duy nhất đánh dấu nhịp cảm xúc mà không phá vỡ tính liên tục.

### Template — COLOR DECISION TREE
```
NẾU cảnh có >3 hue cạnh tranh trong khung → dùng 60:30:10 EXPLICIT RATIO (1.1)
NẾU cảnh chuyển 2 world khác nhau, 1 continuous take → ANCHOR-HUE ECHO (1.2) 
  + ACHROMATIC PAUSE (1.4) tại điểm chuyển
NẾU cảnh cần chủ thể nổi giữa nền đơn sắc → TEMPERATURE SEPARATION (1.5)
NẾU cảnh cần cưỡng bức mắt vào 1 chi tiết cảm xúc/kịch tính → 
  SELECTIVE SATURATION (1.6)
NẾU cảnh không cắt, cần đánh dấu nhiều beat cảm xúc → 
  LIGHT-AS-EDITOR (1.7)
LUÔN: tách material color khỏi light color (1.3) — mọi vật thể có màu riêng.
```

---

# CHƯƠNG 2 — DIỄN XUẤT (ACTING)

## 2.1 Trigger → Involuntary Reaction → Consequence Chain

Chuỗi nhân-quả 3 bước xuất hiện lặp lại ở cả 3 case (hoverbike, morph, Roco) dưới các biến thể khác nhau:
```
1. KÍCH THÍCH (ngoại lai hoặc nội tại): [sự kiện/nhận thức xảy ra]
2. PHẢN XẠ INVOLUNTARY (cơ thể phản ứng trước ý thức):
   [physical behavior cụ thể — không tên cảm xúc]
3. HỆ QUẢ: [thay đổi hình ảnh/thời gian/trạng thái được JUSTIFY 
   bởi chính phản xạ ở bước 2, không phải "xảy ra suông"]
```
Nguyên tắc: hiệu ứng hình ảnh (slow-mo, world dissolve, camera shake) **không bao giờ đứng một mình** — luôn phải neo vào một phản xạ cơ thể cụ thể để có lý do tồn tại (đúng khái niệm "motivated" đã áp dụng cho ánh sáng, giờ áp dụng cho toàn bộ chuyển động).

## 2.2 Two-Truths Simultaneous — chơi 2 trạng thái đối lập cùng lúc

```
A [action A] bursts through [action B — đối lập với A] — 
[mô tả duy nhất 1 câu chứa cả 2 trạng thái mâu thuẫn tồn tại đồng thời].
```
Ví dụ (monologue): "hysterical laugh bursts forth through her tears — mixture of sobs and laughter". Đây là performance level 5 theo thang điểm ACTING SKILL §13 — một cảm xúc "sạch" không mâu thuẫn sẽ đọc như giả tạo ở cận cảnh.

## 2.3 State-Not-Transition — "đã ở trong trạng thái từ frame 0"

```
FROM FRAME ZERO [CHARACTER] is ALREADY in the full [trạng thái] — 
the [biểu hiện] must read at t=0, NOT build up gradually.
```
Trực tiếp áp dụng ACTING SKILL §10 ("Video generation models fail transitions and nail states"). Case Roco dùng kỹ thuật này triệt để — nhân vật vào cảnh đã bracing hoàn toàn, không có quá trình "bắt đầu căng thẳng". Dùng khi: shot ngắn, cần cảm xúc đỉnh điểm đọc được ngay lập tức, không có thời gian cho arc xây dựng.

## 2.4 Zero-Reaction như một beat diễn xuất chủ động (không phải thiếu sót)

```
THROUGHOUT [PHASE X] [CHARACTER] DOES NOT REACT AT ALL. [Kích thích] 
lands on him but he registers ZERO physical response — [liệt kê rõ 
từng bộ phận KHÔNG phản ứng: eyes remain X, jaw still Y, breath still Z].
He does NOT flinch/startle/recoil. [Kích thích] happens but his body 
completely ignores it.
```
Đây là kỹ thuật hiếm nhưng mạnh: **sự vắng mặt của phản ứng chính là nội dung diễn xuất**, không phải khoảng trống cần lấp. Phải liệt kê tường minh từng chi tiết "không đổi" (không chỉ nói chung "he doesn't react") để model không tự ý thêm micro-reaction — vì mặc định model có xu hướng luôn thêm chuyển động nhỏ khi có kích thích xuất hiện trong khung hình.

## 2.5 Deliberate vs Reflexive — phân biệt rõ 2 kiểu phục hồi hành động

```
[CHARACTER] [hành động] SLOWLY AND DELIBERATELY — not a sudden reflex 
snap from [nguyên nhân ngoại lai], not a startle. The [hành động] is 
gradual, over about [X]s. [Trạng thái sau hành động]: he has not yet 
[phản ứng tiếp theo] — [lý do tại sao chưa, để tránh model dồn 2 beat 
cảm xúc vào 1 khoảnh khắc].
```
Case Roco: mắt mở lại **chậm, chủ động** — không phải giật mình bởi máu chạm vào mặt. Đây là điểm dễ bị model hiểu sai nhất nếu không ghi rõ (mặc định AI hay đọc "eyes open" gần một kích thích vật lý = phản xạ giật mình). Tách rõ "hành động chủ động" khỏi "phản xạ bị động" là khóa quan trọng cho pacing đúng ý đồ.

## 2.6 Cause Hierarchy — chỉ rõ CHÍNH XÁC cái gì kích hoạt cảm xúc

```
⚠️ THE [CẢM XÚC ĐỈNH ĐIỂM] IS TRIGGERED BY [nguyên nhân ĐÚNG], 
NOT BY [nguyên nhân GẦN nhưng SAI mà model dễ nhầm].
```
Case Roco: "terror is triggered by the vision, NOT by the blood on his face." Khi có 2 kích thích cùng xuất hiện gần nhau trong 1 shot (máu chạm mặt + nhìn thấy điều gì đó off-screen), model rất dễ gán cảm xúc cho kích thích sai (cái gần/rõ hơn — máu) thay vì kích thích đúng theo ý đồ đạo diễn (cái nhìn thấy). Câu phủ định tường minh này là bắt buộc trong mọi cảnh có >1 kích thích cạnh tranh.

## 2.7 Redundant Constraint Ladder — lặp lại cùng 1 khóa ở 3 tầng cho cảnh độ chính xác cao

```
TẦNG 1 — Inline trong PHASE/BEAT: mô tả chi tiết đầy đủ tại đúng thời điểm.
TẦNG 2 — STATE LOCK block riêng: tóm tắt lại toàn bộ constraint xuyên 
  suốt shot, tách khỏi timeline.
TẦNG 3 — POSITIVE CONSTRAINTS ở cuối: liệt kê lại lần cuối, đặc biệt 
  các điểm có ⚠️ (rủi ro cao nhất).
```
Case Roco lặp lại gần như y nguyên các constraint quan trọng (mouth stays closed, no reaction to blood, side profile không đổi góc) ở cả 3 vị trí trong prompt. Không phải dư thừa — đây là kỹ thuật chống drift cho những chi tiết mà nếu sai sẽ phá hỏng toàn bộ ý đồ cảnh (vd: nếu miệng hé mở dù chỉ 1 frame, cả hiệu ứng "terror qua mắt, không qua miệng" sẽ mất). Chỉ dùng redundancy ở mức này cho các constraint **thật sự tối quan trọng** — lặp lại quá nhiều chi tiết nhỏ sẽ làm loãng prompt và không còn tác dụng nhấn.

### Template — HIGH-PRECISION EMOTIONAL BEAT
```
[BEAT/PHASE X — TÊN TRẠNG THÁI]
FROM FRAME ZERO/START: [CHARACTER] is ALREADY in [trạng thái đầy đủ] 
— must read immediately, NOT build up gradually.
[Liệt kê chi tiết từng bộ phận cơ thể ở trạng thái này — mắt/mày/hàm/
miệng/vai/hơi thở — theo physical behavior, KHÔNG dùng tên cảm xúc]

[BEAT/PHASE X+1 — KÍCH THÍCH XUẤT HIỆN]
[Mô tả kích thích cụ thể, có hướng/nguồn rõ ràng]
⚠️ [CHARACTER] DOES NOT REACT — [liệt kê rõ từng phần cơ thể KHÔNG đổi]

[BEAT/PHASE X+2 — CHUYỂN ĐỔI CHỦ ĐỘNG, KHÔNG PHẢI PHẢN XẠ]
[CHARACTER] [hành động] SLOWLY/DELIBERATELY — not a reflex from [X].
[Trạng thái trung gian trước khi cảm xúc thật xuất hiện — neutral/
cautious, chưa phải cảm xúc đỉnh điểm]

[BEAT/PHASE X+3 — CẢM XÚC THẬT ĐỔ ẬP]
⚠️ THE [CẢM XÚC] IS TRIGGERED BY [nguyên nhân đúng], NOT BY [nguyên 
nhân gần nhưng sai].
[Physical markers của cảm xúc đỉnh điểm — pupils/brow/jaw/breath]
```

---

# CHƯƠNG 3 — CHẤT LIỆU CAMERA / LENS

## 3.1 Contained Light Source Rule — signature xuyên suốt cả 5 case

Xuất hiện dưới nhiều cách diễn đạt nhưng cùng 1 quy tắc, đủ nhất quán để chính thức hóa thành dòng chuẩn:
```
Every light source stays a soft, round, contained glow within its own 
source. No visible fixtures, no lamp/chandelier geometry in frame — 
only the light itself and how it falls on the subject.
```
Nên thêm câu này làm chuẩn mặc định cho MỌI prompt cinematic — hiện `UNIVERSAL_CINEMATIC_STANDARD` mới dừng ở nguyên tắc "motivated light" (Ch.6.1), chưa có câu lock-syntax cụ thể này.

## 3.2 Motivated Lens Language — mô tả kết quả quang học, không gọi tên thiết bị

Xác nhận nhất quán ở cả 5 case, đúng doctrine của CINEDANCE skill:
```
THAY VÌ: "anamorphic lens", "85mm f/1.4", "Cooke S4"
DÙNG:   "gentle horizontal squeeze, soft oval bokeh, clean crisp glass 
         with a matte finish" (đặc tính quan sát được)
        HOẶC "47° diagonal field of view, camera 3-5m from subject" 
        (kết quả đo được)
```

## 3.3 Lens-Lock Repetition qua Hard-Cut (từ case Sitcom)

```
Lặp lại NGUYÊN VĂN cụm lens-material ở cuối MỌI segment có hard-cut:
"[bokeh shape] bokeh, clean crisp glass with a matte finish" 
+ "[light sources] read as soft round contained glows"
```
Nguyên tắc: **lens character = hằng số** xuyên suốt toàn cảnh dù có bao nhiêu cut; **camera behavior/framing = biến số**, đổi theo từng segment để kể chuyện qua bố cục. Không trộn lẫn hai vai trò này.

## 3.4 Camera Motion Motivated By Narrative Element — camera không tự ý di chuyển

```
Camera [chuyển động] follows/matches the direction of [một element đang 
chuyển động trong cảnh — máu bắn/vật thể bay/nhân vật khác].
```
Case Roco: pan trái-phải của camera đi theo **đúng hướng quỹ đạo máu bắn** ("following the direction of the blood movement"), không phải một pan tùy ý. Case Morph: camera "được kéo theo" quỹ đạo bay của vật thể mới sinh ra ("turns the camera with it"). Đây là cách tránh camera move cảm giác "được đạo diễn từ ngoài" — mọi chuyển động máy phải có một lý do vật lý trong chính cảnh, đúng tinh thần "no compound camera movements... camera serves the story" (CINEDANCE + UNIVERSAL_CINEMATIC_STANDARD 6.4).

## 3.5 Motion Hierarchy — tách chuyển động thành 4 layer độc lập (kỹ thuật mới, nên chuẩn hóa)

```
MOTION HIERARCHY:
— Subject motion: [chuyển động lớn của nhân vật qua từng phase]
— Internal motion: [chuyển động vi mô không chủ ý — pupils, breath, 
  micro-tremor — tách riêng khỏi subject motion lớn]
— Camera motion: [chuyển động máy — pan/dolly/handheld — mô tả tốc độ 
  và % drift cụ thể nếu cần độ chính xác cao]
— Environmental motion: [chuyển động của element khác trong khung — 
  hạt bụi, máu bắn, vật thể bay, khói]
```
Đây là cách viết prompt "layer hóa" giúp model không gộp nhầm các loại chuyển động vào nhau (vd: không để camera-shake bị hiểu lẫn với body-tremor). Nên áp dụng cho bất kỳ shot nào có ≥3 loại chuyển động đồng thời trong khung — đặc biệt hữu ích cho cảnh action/kịch tính cao có nhiều thứ chuyển động cùng lúc.

## 3.6 Bokeh/DOF như công cụ xóa bối cảnh có chủ đích (Narrative Erasure)

```
⚠️ Background renders in EXTREMELY STRONG BLUR — completely abstract, 
NO recognizable features, NO distinguishable shapes — only soft smeared 
color/tonal wash. Extremely shallow DOF dissolves everything behind 
[subject] into a smooth featureless gradient.
```
Khác với DOF thông thường (làm mờ để hướng mắt), đây là **xóa hoàn toàn thông tin bối cảnh** — dùng khi bối cảnh không quan trọng bằng việc giữ 100% chú ý vào 1 khuôn mặt/chi tiết trong nhiều giây liên tục (ECU kéo dài). Biến thể nhẹ hơn của kỹ thuật này là shoulder-defocus trong OTS (case Sitcom) — cùng nguyên lý, mức độ nhẹ hơn để vẫn giữ ngữ cảnh không gian.

### Template — LENS + MOTION BLOCK
```
LENS: [mm/FOV], [DOF character — standard shallow / extreme abstract 
blur], camera positioned [khoảng cách + góc so với subject].
[Nếu multi-cut]: repeat verbatim at close of every segment — 
"[bokeh shape] bokeh, clean crisp glass with matte finish."
Every light source: soft, round, contained glow within its own source.

CAMERA MOVEMENT: [loại chuyển động] — motivated by [element cụ thể 
trong cảnh mà camera đang follow/react to]. 
[Nếu cần độ chính xác cao]: [%] frame-width drift over [X]s, 
constant/variable rate.
NO [liệt kê các loại chuyển động KHÔNG được phép — dolly/tilt/zoom/orbit].

MOTION HIERARCHY (dùng khi ≥3 loại chuyển động đồng thời):
— Subject motion: ...
— Internal motion: ...
— Camera motion: ...
— Environmental motion: ...
```

---

# CHƯƠNG 4 — BẢNG CHÉO NHANH: CHỌN KỸ THUẬT THEO NHU CẦU SCENE

| Nhu cầu scene | Màu | Diễn xuất | Lens/Camera |
|---|---|---|---|
| Transition không cắt, đổi cả world | Anchor-hue echo (1.2) + achromatic pause (1.4) | Trigger→reaction chain (2.1) | Camera motivated by morphing object (3.4) |
| Continuous take dài, nhiều beat cảm xúc, không thoại | Light-as-editor (1.7) | Two-truths simultaneous (2.2) | Static-with-handheld-texture hybrid |
| Nhiều hard-cut, cùng bối cảnh, cần cảm giác 1 máy | Temperature separation (1.5) | — | Lens-lock repetition (3.3) |
| Cảm xúc đỉnh điểm cần đọc ngay lập tức | Selective saturation (1.6) | State-not-transition (2.3) | Extreme bokeh erasure (3.6) |
| Cảnh có 2+ kích thích cạnh tranh, cần đúng 1 cái là nguyên nhân | — | Cause hierarchy (2.6) + zero-reaction (2.4) | Motion hierarchy 4-layer (3.5) |
| Shot độ chính xác vật lý cực cao (mặt/tay/prop không được lệch dù 1 frame) | — | Redundant constraint ladder (2.7) | Lens-lock repetition (3.3) |

---

# CHƯƠNG 5 — CHECKLIST TRƯỚC KHI ÁP DỤNG CASEBOOK NÀY

```
——— MÀU ———
☐ Đã chọn explicit ratio HAY implicit seeded palette — không trộn lẫn nửa vời
☐ Nếu có world-transition: anchor hue đã được gieo ở world cũ trước khi nở ở world mới
☐ Material color và light color được viết thành 2 câu tách biệt
☐ Nếu cần cưỡng bức mắt vào 1 chi tiết: đã khử bão hòa nền + chỉ định rõ 
  "the only saturated color in frame"

——— DIỄN XUẤT ———
☐ Mọi hiệu ứng hình ảnh (slow-mo/world dissolve/camera shake) đều neo vào 
  1 phản xạ cơ thể cụ thể — không đứng một mình
☐ Nếu có ≥2 kích thích cạnh tranh: đã viết rõ TRIGGERED BY X, NOT BY Y
☐ Nếu cảm xúc đỉnh điểm cần đọc ngay từ đầu shot: dùng "FROM FRAME ZERO... 
  ALREADY in [state]", không để model tự xây dựng dần
☐ Nếu có đoạn "không phản ứng" quan trọng: liệt kê rõ từng bộ phận cơ thể 
  KHÔNG đổi, không chỉ nói chung "doesn't react"
☐ Với constraint tối quan trọng (miệng/mắt/vị trí): cân nhắc lặp lại ở 
  2-3 tầng (inline + state lock + positive constraints)

——— LENS/CAMERA ———
☐ Contained-light-source rule có mặt trong mọi prompt
☐ Lens được mô tả bằng đặc tính quang học quan sát được, không gọi tên 
  thiết bị/thông số kỹ thuật máy ảnh
☐ Nếu nhiều hard-cut cùng bối cảnh: câu lens-material lặp nguyên văn cuối 
  mỗi segment
☐ Mọi camera movement có lý do vật lý trong cảnh (follow theo element gì?)
☐ Nếu ≥3 loại chuyển động đồng thời: tách thành MOTION HIERARCHY 4 layer
```

---

*Casebook này rút từ 5 prompt case study cụ thể, không gắn với project nào.*
*Dùng song song với UNIVERSAL_CINEMATIC_STANDARD.md, ACTING_CINEMATIC_KNOWLEDGE.md,
ACTING SKILL.md và CINEDANCE HIGGSFIELD SKILL.md — không thay thế bất kỳ tài liệu nào.*
*Version 1.0 — 2026*
