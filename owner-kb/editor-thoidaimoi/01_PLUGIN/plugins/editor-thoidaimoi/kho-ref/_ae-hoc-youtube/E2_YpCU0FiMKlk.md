# E2 — Reach Script (After Effects): easing preset, Influence/Speed, công cụ keyframe (học YouTube, 17/11/2026)

- **Video:** "The After Effects Script You Didn't Know You Needed! - Reach Script Full Beginners Guide!"
- **Kênh:** Editing Empire (38,8K sub) · 43K view · đăng ~1 năm trước · **11:12** · https://www.youtube.com/watch?v=YpCU0FiMKlk
- **Bản chất video:** review/hướng dẫn **một script trả phí (Reach)**, KHÔNG phải bài dạy transition. Phần có giá trị cho lỗi "giật cục / hard cut" là đoạn **easing preset + Influence/Speed (1:26–2:47)**. Mình đã **đo chuyển động thật** của 3 quả bóng demo (tâm từng frame) nên có số liệu đường cong cụ thể. Các nút còn lại là tiện ích workflow (reverse, loop, tách chiều, guide, stagger layer, bake expression, thư viện expression bounce).
- **Nguồn dữ liệu:** transcript đầy đủ (đọc 100 %) + 14 tờ khung trong `E2_YpCU0FiMKlk\`. Comp demo 29,97 fps, key Position ở 0 s và 2 s.
- Quy ước: *(đo)* = số đo từ khung hình; *(suy từ hình)* = suy luận từ hình; *(ngoài video)* = kiến thức AE chuẩn / khuyến nghị của mình, video không nói.

---

## 1. Tóm tắt theo mốc thời gian

| Mốc | Nội dung (theo transcript + hình) |
|---|---|
| 0:00–0:55 | Giới thiệu: Reach gom nhiều script lẻ (center anchor, easing, unprecompose…) vào 1 panel; là script trả phí, không phải tài trợ. |
| 0:55–1:26 | Lưới **9 chấm** = đặt anchor point về 9 góc/tâm cho nhiều layer cùng lúc; hàng nút **Align to the 1st Selected Object**. |
| 1:26–2:09 | **Easing preset**: 3 shape layer (quả bóng), mỗi layer 2 key Position (0 s → 2 s). Chọn 2 key → bấm 1 icon preset là xong. Tác giả chê cách "chọn key → chuột phải → Easy Ease". 2:02 phát lại: mỗi bóng chạy theo preset đã chọn. "Nhìn icon đường cong là hình dung được trước khi áp" (2:02–2:09). Tờ `03_`, `14_`. |
| 2:09–2:47 | 2 thanh trượt: **Influence** và **Speed**. Demo: bóng 1 = influence 100, bóng 2 = speed 100 %, bóng 3 = cả hai. Câu chốt: influence càng cao thì càng mượt khi tiến vào key, **đồ thị càng nhọn ở giữa** (2:35–2:41). Speed graph lúc 2:41 hiện **gai nhọn, thang 5000 px/s** (tờ `05_`). |
| 2:47–3:10 | Nút paste key sau playhead (tác giả: dùng Ctrl C/V cũng được). |
| 3:10–3:18 | **Reverse keyframes**: đảo cả animation phức tạp (lưới 9 chấm đỏ) bằng 1 nút. |
| 3:18–3:33 | **Loop keyframes**: lặp lại cụm key đã chọn. |
| 3:33–4:05 | **Separate dimensions**: tách X/Y/Z; ứng dụng: copy **chỉ key X** sang layer khác mà không đè Y. |
| 4:05–4:39 | Nút vẽ **guide** quanh layer (không render) → giữ Shift kéo chữ để snap cùng giá trị Y. |
| 4:39–4:53 | Duplicate precomp "sâu" (nhân cả comp con; Ctrl+D chỉ nhân lớp ngoài). |
| 4:53–5:21 | Center layer; Fit to comp width / Shift = height / Alt = cả hai. |
| 5:21–5:52 | Round caps (ăn cả điểm giao nét, không chỉ đầu nét); Shift = trả lại. |
| 5:52–6:16 | Group / ungroup shape layer: Shift + nút = **gộp nhiều shape layer thành 1**. |
| 6:16–6:30 | Pre-compose **từng layer riêng** một lượt. |
| 6:30–7:12 | **Unprecompose** (lý do chính tác giả dùng Reach: text từ Dynamic Link bị nhốt mỗi chữ 1 precomp). |
| 7:12–7:35 | **Bake expression** = thay expression bằng keyframe (để file sạch, người không có plugin vẫn mở được). |
| 7:35–7:51 | Reset layer: xoá hết effect, layer style, key, expression. |
| 7:51–8:22 | **Reach Layer Shifter** (nút nhiều màu): dời layer theo **màu nhãn**, ô *Shift* / *Offset* (frames), *Asc/Desc*, *PUSH!*, *Back To 0* → **stagger** nhiều layer thay vì dời key tay. Khung 494 s: Offset = −8 frames, timeline thành bậc thang (tờ `09_`, `10_`). |
| 8:22–8:50 | Thanh zoom viewer; nhảy N frame tới/lui. |
| 8:50–9:51 | Favorites, lệnh native AE, menu FX (áp effect cho nhiều layer; bấm 2 lần = gỡ), preset, launcher script. |
| 9:51–10:19 | "83 Utilities" (Trim Layers to Keyframes, Unprecompose, Toggle Shy…) + **expression injector**: Blink/Wink, Bounce Back, Elastic WoOoOw [Needs Keys], Explosive Overshoot [Needs Keys], Center Anchor Point [For Ever!]… (tờ `11_`, `13_`). |
| 10:19–10:44 | **Thư viện expression**: lưu sẵn bounce expression dùng cho trend "Apple style animation". Hình 10:34 cho thấy bộ tham số inertial bounce: **amp 0.1, freq 2.0, decay 5.0, time_max 4** (tờ `12_`). |
| 10:44–10:57 | Purge disk cache. |

**Video KHÔNG dạy:** match cut, camera ảo, morph shape/logo, motion blur, transition giữa 2 cảnh. Các luật về những phần đó bên dưới là *(ngoài video)*, nối từ số đo của video.

---

## 2. Số đo: 3 đường cong easing trong demo (phần giá trị nhất)

Đo tâm từng quả bóng mỗi 1/15 s (= 2 frame comp) trong 2 lần phát lại (2:00–2:05 và 2:31–2:35); chu kỳ 2,0 s; 2 lần đo trùng nhau từng giá trị *(đo)*. p = % quãng đường, t = % thời gian giữa 2 key.

| t | A · "nhọn giữa" | B · "xuất phát nhanh" | C · "về đích nhanh" |
|---|---|---|---|
| 3 % | 0 | **24 %** | 0 |
| 10 % | 0,4 % | 45 % | 0,4 % |
| 20 % | 1,7 % | 63 % | 1,7 % |
| 30 % | 4,6 % | 75 % | 3,7 % |
| 40 % | 11,7 % | 83 % | 7,1 % |
| 46,7 % | 23 % | — | — |
| 50 % | **69 %** | 89 % | 11,7 % |
| 60 % | 90 % | 93 % | 18 % |
| 70 % | 95 % | 97 % | 27 % |
| 80 % | 98 % | 98 % | 40 % |
| 90 % | 99,6 % | 99,6 % | 59 % |
| 96,7 % | — | — | **84 %** |

Thiết lập trên panel (tờ `14_`; gán bóng theo thứ tự layer *(suy từ hình)*):
- **A** = preset icon 6 + Influence 100 % + Speed 100 → khớp đúng `cubic-bezier(1,0,0,1)` = AE **influence 100 % / 100 %, speed 0 / 0**. 40 % thời gian đầu chỉ đi 12 %, **20 % thời gian giữa đi 78 % quãng**, 1/30 chu kỳ quanh tâm đi 45 % → gai speed graph (tờ `05_`).
- **B** = preset icon 1 + Influence 1 % + Speed 100 → khởi động ngay ở **~7× tốc độ trung bình**, nửa thời gian đã xong 89 %, nửa sau "bò" 11 % còn lại. Gần đúng AE: key 1 out **influence ~4–5 %, speed ~7–10× TB**; key 2 in **influence ~80 %, speed 0** *(fit đường đo, sai ±0,03)*.
- **C** = preset icon 10 + Influence 100 % + Speed 0.01 → gần đối xứng của B: chậm rãi, **chạm key cuối ở ~5× tốc độ TB** (rồi loop giật về đầu).
- Bóng demo **không bật motion blur**: ở đỉnh của A, bóng nhảy ~11 % bề ngang khung **mỗi frame** (≈ 200 px/frame ở 1920) → nhìn thấy rõ là "nhảy" *(đo + suy từ hình, tờ `06_`)*.

**Công thức rút ra** *(ngoài video, khớp số đo A)*: 2 key cùng influence i, speed 0 → **tốc độ đỉnh / tốc độ TB = 1 / (1 − i)**.

| influence | 33 % (Easy Ease) | 50 % | 66 % | 75 % | 85 % | 90 % | 100 % |
|---|---|---|---|---|---|---|---|
| đỉnh / TB | 1,5× | 2× | 3× | 4× | 6,7× | 10× | ∞ (nhảy cóc 1 frame) |

Độ dời mỗi frame ở đỉnh = (quãng / thời lượng) × 1/(1 − i) / fps. Ví dụ thẻ đi 1080 px trong 0,5 s @30 fps, i = 75 % → 288 px/frame.

---

## 3. Luật áp dụng

> Mỗi luật ghi: làm gì → số → cách làm bằng ExtendScript/expression → trị lỗi nào trong lời chê ("giật cục", "hard cut", "match cut chuyển động", "easing liền mạch", "thẻ chuyển động liên tục", "logo morph").

**L1 · Không Easy Ease 33 % đại trà; mỗi key có speed + influence chủ ý.** Video dựng mọi chuyển động bằng preset có chủ ý thay cho chuột phải → Easy Ease. ExtendScript (đúng số chiều của ease array):
```js
function setEase(p, k, inSpd, inInf, outSpd, outInf) {           // influence 0.1–100
  var t = p.propertyValueType;
  var n = (t == PropertyValueType.TwoD) ? 2 : (t == PropertyValueType.ThreeD) ? 3 : 1; // Position spatial = 1, Scale = 3
  var a = [], b = [];
  for (var i = 0; i < n; i++) { a.push(new KeyframeEase(inSpd, inInf)); b.push(new KeyframeEase(outSpd, outInf)); }
  p.setInterpolationTypeAtKey(k, KeyframeInterpolationType.BEZIER, KeyframeInterpolationType.BEZIER);
  p.setTemporalEaseAtKey(k, a, b);
}
```
→ trị **"easing liền mạch"** (nền cho mọi luật dưới).

**L2 · Influence quyết định độ "nhọn" — chọn theo công thức 1/(1−i), đừng để 100/100 cho chuyển động trong khung.** A (100/100) = đứng 40 % → vụt 20 % → đứng 40 %: mắt đọc là **đứng–nhảy–đứng = giật**. Thẻ/logo di chuyển liên tục trong khung (không có cắt): i = 60–80 % (đỉnh 2,5–5×) *(ngoài video)*. Chỉ dùng 90–100 % khi **điểm cắt nằm đúng đỉnh** (L4) hoặc có motion blur mạnh (L5). → trị **"giật cục, không mượt"**.

**L3 · Speed ≠ 0 ở key = vật đi qua key với vận tốc, không dừng chết.** B (đi ra ~7× TB) và C (về ~5× TB) là 2 nửa của một cú "whip". Key nằm giữa chuỗi chuyển động (thẻ chỉ "đi qua" một vị trí) thì in/out speed bằng nhau và ≠ 0; chỉ key kết thúc hẳn mới speed 0. Kiểm: không có frame nào speed graph chạm 0 giữa đoạn (đúng luật gu Việt 13/11 "không khung đứng chết"). → trị **"thẻ chuyển động liên tục"**, **"giật cục"**.

**L4 · Match cut chuyển động = nối vận tốc qua điểm cắt (C | B).** Shot A kết bằng đường **C** (vào cắt ở vận tốc v), shot B mở bằng đường **B** (ra khỏi cắt ở cùng v, **cùng hướng trên màn hình**). Số: v ≈ 4–7× tốc độ TB của đoạn; phía xa cắt influence 75–90 % speed 0; phía cắt influence ≈ **0,6 ÷ (v/TB)** (v = 5× → ~12 %, v = 7× → ~8 %), tức giữ **(v/TB) × influence ≤ ~0,6** để tay cầm không vượt quãng đường gây vọt/khựng *(ngoài video; đường B đo được ứng với ~10× × 4 % = 0,4)*. Trong AE: `setEase(pA, lastKey, v, 10, 0, 33)` và `setEase(pB, 1, 0, 33, v, 10)` với v tính bằng px/s **cùng hệ toạ độ comp** (nếu layer bị scale/parent thì quy về px màn hình). Cắt **đúng frame đỉnh** (A tách đôi tại t = 50 % chính là C|B). Khớp thẻ T1 trong `D_transition.md` và công cụ `dB = dA·M/N` của `MatchCutTest`. → trị **"hard cut"**, **"match cut chuyển động"**.

**L5 · Động nhanh > ~1/3 bề rộng vật mỗi frame thì bắt buộc motion blur.** Demo không blur → bóng nhảy ~200 px/frame trông rời rạc *(suy từ hình)*. ExtendScript *(ngoài video)*: `L.motionBlur = true; comp.motionBlur = true; comp.shutterAngle = 180; comp.shutterPhase = -90;` (whip qua cắt: 270–360°). Footage AI trong thẻ precomp: bật motion blur cho chính layer thẻ ở comp ngoài. → trị **"giật cục"**.

**L6 · Reverse keyframes để có "ra" đối xứng với "vào".** Video: 1 nút đảo cả animation phức tạp. ExtendScript *(ngoài video)*: đọc mọi key (time, value, in/out temporal ease, interpolation, spatial tangent) → xoá → ghi lại ở `t0 + t1 − t` → **đổi chỗ in ↔ out** của ease và tangent (`setTemporalEaseAtKey(k, oldOut, oldIn)`, `setSpatialTangentsAtKey(k, oldOutTan, oldInTan)`). Đảo xong thì đường C thành B: thẻ rời cảnh bằng đúng chất chuyển động nó vào. → trị **"easing liền mạch"**, **"hard cut"** (vào/ra cùng ngôn ngữ).

**L7 · Loop cho vật không bao giờ đứng yên.** Video: nút loop lặp cụm key. Tương đương *(ngoài video)*: expression `loopOut("pingpong")` (trôi qua lại, không giật đầu chu kỳ) cho linh vật 3D, thẻ nổi, khung ngắm; **không** dùng `loopOut("cycle")` cho chuyển động không khép kín (đường C trong demo loop cycle giật cục về đầu ở mỗi 2 s — nhìn rõ ở tờ `06_`). Biên độ trôi nhỏ, ≥ 1 px/frame (`driftOk`). → trị **"thẻ chuyển động liên tục"**.

**L8 · Separate Dimensions để tách trục "nối" và trục "đáp".** Video dùng để copy riêng key X. Ứng dụng match cut: trục chuyển động chính (vd X) chạy liên tục C|B qua cắt; trục còn lại (Y/scale) có ease/overshoot riêng. ExtendScript: `L.transform.position.dimensionsSeparated = true;` rồi dùng `L.transform.property("ADBE Position_0")` / `"ADBE Position_1"`. Value graph chỉ sửa được Position khi đã tách chiều (khớp V9 trong `D_transition.md`). → trị **"match cut chuyển động"**.

**L9 · Căn chính xác điểm nối: anchor ở tâm + guide.** Video: 9 chấm đặt anchor; guide quanh layer + Shift snap để cùng Y. Với match cut, tâm thẻ/logo ở frame cuối shot A phải trùng **đúng pixel** với tâm vật ở frame đầu shot B. ExtendScript *(ngoài video)*: anchor động `r = sourceRectAtTime(time,false); [r.left + r.width/2, r.top + r.height/2]` (= "Center Anchor Point [For Ever!]"); guide `comp.addGuide(0, y)` (0 = ngang, 1 = dọc). Scale/rotate quanh tâm, không trôi lệch. → trị **"match cut"**, **"logo morph"** (2 hình phải chung tâm trước khi biến).

**L10 · Overshoot bằng inertial bounce — chỉ chạy khi vật VỀ key có vận tốc.** Video lưu bounce expression cho kiểu "Apple style"; tham số hiện trên hình: amp 0.1 · freq 2.0 · decay 5.0 · time_max 4. Expression lấy **vận tốc ngay trước key** để tạo dao động tắt dần → nếu key cuối ease 100 %/speed 0 thì vận tốc ≈ 0 ⇒ **không có nảy**. Vậy: phía về dùng đường C (in-influence thấp 5–20 %, có vận tốc) rồi để bounce làm phần "đáp". Bản viết lại *(ngoài video, tham số khuyến nghị cho UI: amp 0.03–0.06, freq 1.5–2.5, decay 6–8 → 1 nhịp nảy, đúng gu "không bounce nhiều nhịp")*:
```js
var amp = 0.05, freq = 2.0, decay = 7.0, win = 1.0;
var k = (numKeys > 0) ? nearestKey(time).index : 0;
if (k > 0 && key(k).time > time) k--;
var dt = (k > 0) ? time - key(k).time : 0;
if (k > 0 && dt > 0 && dt < win) {
  var v = velocityAtTime(key(k).time - thisComp.frameDuration / 10);
  value + v * amp * Math.sin(2 * Math.PI * freq * dt) / Math.exp(decay * dt);
} else { value; }
```
Gắn bằng `prop.expression = "..."` trong kit.jsx. → trị **"overshoot"**, **"giật cục"** (thay cú dừng chết bằng cú đáp có đà).

**L11 · Stagger bằng dời layer theo bước frame đều (Layer Shifter).** Video: chọn nhóm theo màu nhãn, Offset N frame, Asc/Desc đổi thứ tự, thành bậc thang (khung 494 s: −8 f). ExtendScript: `layers[i].startTime = base + i * step * comp.frameDuration;` Số *(ngoài video, theo gu nhà)*: cụm thẻ/chữ 2–4 frame; chuỗi thẻ bay nối đuôi qua 1 cắt có thể 3–6 frame để tạo "dòng chảy" liên tục thay vì cả cụm đổi cùng lúc. → trị **"thẻ chuyển động liên tục, gần như không hard cut"**.

**L12 · Gộp shape vào 1 layer trước khi morph.** Video: Shift + nút group = gộp nhiều shape layer thành 1. Morph path chỉ nội suy được giữa các key **Path trong cùng 1 property** *(ngoài video)* → gộp hình logo + hình khung/thẻ vào cùng 1 shape layer, mỗi phần 1 path, key Path tại đầu/cuối, cùng số điểm và cùng first vertex; ease theo L2 (60–80 %). Video không demo morph. → trị **"logo biến hình chứ không cắt"** (chuẩn bị).

**L13 · Giữ mọi thứ trong 1 comp khi cần camera ảo xuyên suốt.** Video: Unprecompose để không bị nhốt mỗi thứ 1 precomp. Camera AE chỉ "thấy" layer 3D ở comp chứa nó *(ngoài video)* → thẻ, chữ, logo cần đi chung một đường camera thì unprecompose (hoặc bật collapse transformations) vào comp chính, đặt 1 camera + null điều khiển, ease camera theo L2/L3 (không dừng giữa chừng). → trị **"camera ảo xuyên suốt"**, **"hard cut"**.

**L14 · Bake expression trước khi QC đồ thị / giao file.** Video: bake = đổi expression thành keyframe. Sau khi dùng bounce/loop expression, bake để xem được speed graph thật và chỉnh tay. ExtendScript: chọn property rồi `app.executeCommand(app.findMenuCommandId("Convert Expression to Keyframes"));` → hỗ trợ kiểm L3/L4 (soát đỉnh tốc độ đúng frame cắt).

**L15 · Soát bằng số, không bằng mắt.** Như mình đo ở mục 2: trích tâm vật mỗi 1–2 frame từ bản render → bảng p(t). Đạt khi (a) frame cắt là frame có độ dời lớn nhất, (b) vận tốc 2 bên cắt lệch ≤ 15 %, (c) không có ≥ 3 frame liền độ dời ≈ 0 giữa đoạn chuyển động, (d) đỉnh mỗi frame ≤ 1/3 bề rộng vật nếu không blur *(ngoài video, khuyến nghị)*.

### Bảng luật ↔ lời chê
| Lời chê | Luật trị |
|---|---|
| Giật cục, không mượt | L2, L3, L5, L10, L15 |
| Chuyển cảnh hard cut | L4, L6, L13 |
| Match cut chuyển động | L4, L8, L9 |
| Easing liền mạch | L1, L2, L6 |
| Thẻ chuyển động liên tục | L3, L7, L11 |
| Logo morph, không cắt | L9, L12 (video không dạy morph) |
| Camera ảo xuyên suốt | L13 |
| Overshoot | L10 |

---

## 4. Tờ khung (`E2_YpCU0FiMKlk\`)
| File | Nội dung |
|---|---|
| `01_tong-quan_5-665s_moi20s.jpg` | Toàn video, 20 s/khung |
| `02_easing_86-166s_moi2.5s.jpg` | Đoạn easing preset + influence/speed |
| `03_reach-panel_easing-presets_influence-speed_101s-111s.jpg` | Phóng panel: 10 icon preset, thanh Influence/Speed |
| `04_influence-vs-speed_144-162s_moi0.5s.jpg` | Demo influence vs speed |
| `05_speed-graph_influence100-speed100_161s.jpg` | Speed graph gai nhọn (thang 5000 px/s) |
| `06_1-chu-ky-3-bong_151.9-153.9s_moi1-15s.jpg` | 1 chu kỳ 2 s, mỗi 2 frame comp (nguồn số đo mục 2) |
| `07_paste-reverse-loop-separate-dim_178-244s.jpg` | Paste/reverse/loop/tách chiều |
| `08_offset-layers-stagger_476-511s.jpg` | Layer Shifter |
| `09_reach-layer-shifter_494s.jpg` | Cửa sổ Layer Shifter (Shift/Offset/Asc/PUSH) |
| `10_layer-shifter_timeline-bac-thang_484-502s.jpg` | Timeline bậc thang khi kéo offset |
| `11_expression-buttons-library_590-660s.jpg` | Expression injector + thư viện |
| `12_bounce-expression-tham-so_634s.jpg` | Tham số bounce expression |
| `13_expression-list-blink_603-617s.jpg` | Danh sách expression, demo Blink |
| `14_preset-click-influence-speed_94-120s.jpg` | Thời điểm bấm từng preset + giá trị slider |
