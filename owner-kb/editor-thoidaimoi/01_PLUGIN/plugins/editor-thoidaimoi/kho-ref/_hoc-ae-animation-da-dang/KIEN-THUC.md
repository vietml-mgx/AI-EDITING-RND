# HỌC AE: ANIMATION CHỮ + ELEMENT ĐA DẠNG, CHIỀU SÂU, ELEMENT ĐẸP (07/12/2026)

Mục đích: thoát kiểu "chỉ pop-up scale/opacity", "element vẽ code xấu", "typo rời rạc". Catalog dưới đây dịch được hết sang ExtendScript cho **AE 2027 (27.0, Windows)**.
Áp cho dự án hiện tại: talking-head **4:3 2880×2160, 30 fps**, palette tím `#48235C #6E3481 #A569BD #E8DDF0 #F6ECFA`, chữ **Futura Regular thường** (`SFUFuturaVML-Regular`) + từ nhấn **Playfair Display Bold Italic** (`PlayfairDisplay-BoldItalic`), MG clean kiểu Apple / Higgsfield launch film.

Không lặp lại kiến thức đã có, đọc kèm:
- `refs\_KIEN-THUC-AE-transition-tracking-3D-talkinghead.md`: 15 luật vàng, rack focus bằng `length(...)`, chữ sau người, tracking.
- `refs\_KIEN-THUC-saas-animation-AE.md` + `refs\_GU-MG-SAAS.md`: luật S1–S80 (nhịp SaaS, CC Glass, light sweep cơ bản).
- Gu keyframe của Việt: vào 2–4 frame, giữ nhưng luôn trôi, ra tăng tốc, đỉnh tốc độ đúng frame cắt.

**Đổi số từ tutorial sang comp của Việt:** tutorial gần như toàn 1920×1080. Khoảng cách px (dịch chữ, padding, blur, displacement) **nhân 1,5** (theo bề ngang 2880/1920). Tracking (đơn vị 1/1000 em), %, độ, frame thì giữ nguyên.

---

## 0. TOP 12 NÊN ÁP NGAY (thay cho pop-up)

| # | Kỹ thuật | Thay cho | Mục |
|---|---|---|---|
| 1 | Chữ rơi so le kiểu Apple (char −105 px, Ramp Up, Ease Low 80, opacity tách animator) | pop scale | T01 |
| 2 | Hiện theo từ, màu tím → trắng lúc đang mờ (Fill Color trong cùng animator) | fade trắng phẳng | T02 + T25 |
| 3 | Từ nhấn đổi sang Playfair Bold Italic bằng **per-character style expression** (chữ quanh tự dạt ra) | đổi font cứng | T06 |
| 4 | Vệt highlight quét câu bằng Expression Selector (karaoke từ khoá) | đổi màu cả từ | T07 |
| 5 | Pill tự co giãn theo chữ + viền sáng chạy (trim + taper + glow matte trong pill) | khung chữ nhật vẽ tay | T08 |
| 6 | Chữ chui ra khỏi vạch (trim 50/50 → 0/100 + alpha matte) | slide từ mép | T09 |
| 7 | Vào/ra chồng nhau qua null (không khựng giữa 2 chuyển động) | key vào rồi key ra | T04 |
| 8 | Match cut câu sang câu bằng biểu thức kế thừa chuyển động + lật nền | cắt cứng giữa 2 câu | T13 |
| 9 | Mẹo 3 key: không bao giờ đứng hẳn (drift liên tục) | khung đứng chết | T14 |
| 10 | Camera 3D bay giữa các cụm chữ, speed graph "gai" + đổi Focus Distance theo cụm | chữ phẳng một lớp | T22 + mục 3 |
| 11 | Kính khúc xạ thật (Displacement Map + nguồn sáng trôi sau kính + rim Add) | thẻ bo góc phẳng | E1 |
| 12 | Khối UI/ chữ dày Advanced 3D (extrude + bevel + env light ngược + sàn chỉ nhận bóng) | đổ bóng giả | E6 / E7 |

---

## 1. VIDEO ĐÃ HỌC (18 video, tờ frame trong thư mục này)

| # | Kênh · tiêu đề | Link | Lượt xem · tuổi | Học được | Tờ frame |
|---|---|---|---|---|---|
| V01 | Stephan Zammit · The Right Way to Animate Text | https://www.youtube.com/watch?v=c-Q06JnT6mE | 562K · 2 năm | từ trượt + quint, câu luôn giữa, chọn 1 từ bằng index, từ nhấn đổi serif + skew, câu 2 nhịp | `V01_zammit-right-way-text_intro.png` |
| V02 | SonduckFilm · Ultra 3D Typography in AE 27 | https://www.youtube.com/watch?v=eoBEBx1PbS4 | 63K · 3 tuần | Advanced 3D extrude/bevel, Material override + Randomize Offset (mới 27), env light ngược, sàn Accepts Shadows Only, chữ 3D per-char bay qua camera, vòng chữ lặp | `V02_..._tong.png`, `_chinh.png` |
| V03 | Ben Marriott · 5 Essential Type Animations | https://www.youtube.com/watch?v=jS1YMWkm4DQ | 196K · 6 năm | dịch ngắn + hãm dài, fill đỏ → trắng, chữ chui khỏi vạch, sink, tracking cinematic, stroke "bình minh" | `V03_benmarriott-5-essential-type_tong.png` |
| V04 | Ben Marriott · 5 MORE Essential Type Techniques | https://www.youtube.com/watch?v=8EjtQPULbbE | 104K · 6 năm | typewriter tự nhiên, write-on, chữ dễ đọc trên footage (kính mờ có viền) | `V04_benmarriott-5-more-type_tong.png` |
| V05 | Ben Marriott · Ultimate Text Morph | https://www.youtube.com/watch?v=5mu8Iku7xMA | 584K · 5 năm | morph chất lỏng: Turbulent → Gaussian → Levels alpha | `V05_..._tong.png`, `_chinh.png` |
| V06 | Stephan Zammit · Auto Highlight & Animate Instantly | https://www.youtube.com/watch?v=NR0kAj6J8DU | 99K · 1 năm | highlight quét bằng Expression Selector, pill `sourceRectAtTime`, viền sáng trim taper + 3 glow | `V06_..._tong.png`, `_chinh.png` |
| V07 | Stephan Zammit · High-End SaaS Panels: Vibrant Glass UI | https://www.youtube.com/watch?v=fJJ6YhaUWB8 | 207K · 10 tháng | kính khúc xạ bằng Displacement Map, nguồn sáng trôi, rim Add, nội dung luma matte tối dần mép | `V07_..._tong.png`, `_chinh.png` |
| V08 | Jake In Motion · Beautiful easing curves | https://www.youtube.com/watch?v=6zrEKEuJGKs | 99K · 2 năm | 3 tầng easing, slider offset + post-expression graph, key thứ 3 | `V08_jakeinmotion-easing-curves_tong.png` |
| V09 | Mograph Mindset ft. Kyle Hamrick · Text Style Expressions in AE 2025 | https://www.youtube.com/watch?v=yG8UbiKKeYw | 35K · 1 năm | `style.setFont(v, start, num)`… per-character, reflow, slider chạy dọc câu | `V09_kylehamrick-text-style-expressions_tong.png` |
| V10 | SonduckFilm · 5 Trendy Motion Graphic Styles | https://www.youtube.com/watch?v=LCcMaNMJWHU | ~2 tuần | vòng thẻ Anchor Z, xoắn ốc, thẻ chạy theo path, chiều sâu 60 s, đĩa 3D có chữ | `V10_..._tong.png`, `_chinh.png` |
| V11 | Motion Nations · 3D Camera Text Animation | https://www.youtube.com/watch?v=VW8nK_G0UJo | 150K · 1 năm | camera bay tới từng từ, speed graph gai, Focus Distance theo từ | `V11_..._tong.png`, `_chinh.png` |
| V12 | Lambodar Motion · The SECRET to Smooth Text Animation | https://www.youtube.com/watch?v=Ph91d0Mb9sQ | 235K · 1 năm | Range Selector hiểu đúng, null chồng vào/ra, chữ vòng 3D First Margin, skew quán tính | `V12_..._tong.png`, `_chinh.png` |
| V13 | Motion By Scott · How To Animate Text Like Apple | https://www.youtube.com/watch?v=Z_HE-jfK02s | 299K · 2 năm | +70 px 7 khung gắt đầu, chữ rơi so le, match cut parent + lật nền, mẹo 3 key, gạch chân run | `V13_..._tong.png`, `_chinh.png` |
| V14 | SonduckFilm · Hyper-Real SaaS Motion Graphics | https://www.youtube.com/watch?v=WTzsFUHdDa0 | ~3 tuần | studio sàn + env light, widget thành khối, GLB, AI Assistant viết expression rải vật | `V14_..._tong.png`, `_chinh.png` |
| V15 | Amin Ameri · Smooth 3D Text Morph Animation | https://www.youtube.com/watch?v=SXInx1rlxJI | 283K · 1 năm | lật từng chữ 3D, đổi chữ ở khung nằm ngang, anticipation ±9°, light sweep chỉ trên mặt chữ, sao 4 cánh | `V15_..._tong.png`, `_chinh.png` |
| V16 | WINBUSH · New AE Depth of Field in Advanced 3D | https://www.youtube.com/watch?v=PiecalXI1tw | 9.8K · 9 tháng | DOF Advanced 3D: two-node, Focus Area Width, Near/Far Blur Level, Link Focus Distance to Layer | `V16_winbush-advanced3d-dof_tong.png` |
| V17 | Jake In Motion · Camera Lens Blur | https://www.youtube.com/watch?v=EPw0nMrhP8E | 85K · 4 năm | DOF giả 2D: blur map, rack bằng dời mức xám nét, bokeh 32 bpc | `V17_jakeinmotion-camera-lens-blur_tong.png` |
| V18 | Obinary · Create Apple Inspired Thermal Gradient | https://www.youtube.com/watch?v=kZkGeJpUN4E | 70K · 1 năm | gradient nhiệt ôm theo hình bằng Time Displacement (video không transcript, thông số đọc từ khung) | `V18_obinary-thermal-gradient_tong.png` |

---

## 2. BỘ HELPER EXTENDSCRIPT DÙNG CHUNG (ES3)

MatchName đánh dấu ✔ = **đã đo trên AE 2027** (dump `D:\viet-work\5_12\ae\dump3d.txt`, `jim_dump.txt` của dự án 5_12). Không ✔ = đúng theo các bản AE trước, **kiểm lại trên AE 2027** (dò bằng hàm `dumpP` như `5_12\_AE\script\jsx\_dbg.jsx`).

```js
var FPS = 30; function F(f) { return f / FPS; }
function TP(l) { return l.property("ADBE Text Properties"); }                                    // ✔
function anim(l, name) {                                                                            // ✔
	var a = TP(l).property("ADBE Text Animators").addProperty("ADBE Text Animator"); a.name = name; return a;
}
function aprop(a, mn, v) { var p = a.property("ADBE Text Animator Properties").addProperty(mn); if (v !== undefined) p.setValue(v); return p; }
// Range Selector. o.by: 1 ký tự, 2 ký tự trừ khoảng trắng, 3 từ, 4 dòng
// o.shape: 1 vuông, 2 ramp up, 3 ramp down, 4 tam giác, 5 tròn, 6 mượt
function rsel(a, o) {
	o = o || {};
	var s = a.property("ADBE Text Selectors").addProperty("ADBE Text Selector");                   // ✔
	var adv = s.property("ADBE Text Range Advanced");                                               // ✔
	if (o.units) adv.property("ADBE Text Range Units").setValue(o.units);                           // 1 %, 2 index (kiểm lại)
	if (o.by) adv.property("ADBE Text Range Type2").setValue(o.by);                                 // đã chạy trong kit3
	adv.property("ADBE Text Range Shape").setValue(o.shape || 2);                                   // ✔
	if (o.hi !== undefined) adv.property("ADBE Text Levels Max Ease").setValue(o.hi);               // ✔ Ease High
	if (o.lo !== undefined) adv.property("ADBE Text Levels Min Ease").setValue(o.lo);               // ✔ Ease Low
	if (o.smooth !== undefined) adv.property("ADBE Text Selector Smoothness").setValue(o.smooth);   // đã chạy trong kit3
	if (o.amount !== undefined) adv.property("ADBE Text Selector Max Amount").setValue(o.amount);   // ✔ Amount
	if (o.random) adv.property("ADBE Text Randomize Order").setValue(1);                            // kiểm lại
	return s;
}
// Expression Selector: Amount phải trả về mảng 3 phần tử
function xsel(a, ex) {
	var s = a.property("ADBE Text Selectors").addProperty("ADBE Text Expressible Selector");       // đã chạy trong d1_v6
	s.property("ADBE Text Expressible Amount").expression = ex; return s;
}
// Key + ease. ks = [[frame, value, inInfluence, outInfluence], ...]. Influence 0.1–100, speed 0
function K(p, ks) {
	var i, d, n, t = p.propertyValueType;
	n = (t == PropertyValueType.TwoD_SPATIAL || t == PropertyValueType.ThreeD_SPATIAL) ? 1 : (t == PropertyValueType.ThreeD ? 3 : (t == PropertyValueType.TwoD ? 2 : 1));
	for (i = 0; i < ks.length; i++) p.setValueAtTime(F(ks[i][0]), ks[i][1]);
	for (i = 0; i < ks.length; i++) {
		var k = p.nearestKeyIndex(F(ks[i][0])), ei = [], eo = [];
		for (d = 0; d < n; d++) { ei.push(new KeyframeEase(0, ks[i][2] || 33.33)); eo.push(new KeyframeEase(0, ks[i][3] || 33.33)); }
		p.setTemporalEaseAtKey(k, ei, eo);
	}
}
function hold(p, f) { p.setInterpolationTypeAtKey(p.nearestKeyIndex(F(f)), KeyframeInterpolationType.HOLD); }
// Tìm thuộc tính theo tên hiển thị hoặc matchName, đệ quy (cho effect có nhóm con)
function findP(g, nm) {
	for (var i = 1; i <= g.numProperties; i++) {
		var p = g.property(i); if (p.name == nm || p.matchName == nm) return p;
		if (p.propertyType != PropertyType.PROPERTY) { var r = findP(p, nm); if (r) return r; }
	}
	return null;
}
function fxAdd(l, mn, vals, name) {
	var e = l.property("ADBE Effect Parade").addProperty(mn); if (name) e.name = name;
	for (var k in vals) { var p = findP(e, k); if (p) p.setValue(vals[k]); }
	return e;
}
```

**Bẫy ExtendScript gặp trong các bài này:**
- Thêm effect/animator mới làm **mất hiệu lực** tham chiếu cũ trên cùng layer ("Object is invalid"): lấy lại theo tên sau mỗi `addProperty`.
- Tham số kiểu layer (Displacement Map Layer, Blur Map Layer, Time Displacement Layer) đặt bằng `setValue(chỉ số layer)`. Mặc định lấy **Source** (bỏ qua effect của layer đó); chọn "Effects & Masks" bằng script khó → **precomp lớp bản đồ** rồi trỏ vào precomp.
- Màu gradient của Shape Gradient Fill (`ADBE Vector Grad Colors`) **không set được** bằng script → dùng effect Gradient Ramp `ADBE Ramp` / 4-Color Gradient `ADBE 4ColorGradient` trên layer.
- Layer Styles (Inner Glow…) không có `addProperty`; muốn bật phải `app.executeCommand(app.findMenuCommandId("Inner Glow"))` với layer đang chọn (kiểm lại), hoặc thay bằng shape stroke + blur.
- `layer.parent = x` giữ nguyên vị trí thế giới (có bù); `setParentWithJump(x)` thì không bù. Đặt parent **trước** khi key.

---

## 3. CATALOG KỸ THUẬT (25 chữ + 12 element ở mục 5)

Quy ước nhịp: **30 fps**. "k1 out 8 / k2 in 90" = influence của tay cầm ra ở key 1 là 8 %, tay cầm vào ở key 2 là 90 % (= vào gắt, hãm dài, kiểu Apple).

### T01 · Chữ rơi so le kiểu Apple (V13)
- **Trông:** từng ký tự rơi nhẹ từ trên xuống chỗ, so le mượt, opacity còn thấp thoáng sau khi vị trí đã đậu. "Cực tinh", không nảy.
- **Dùng khi:** câu chính, tiêu đề cảnh, mọi chỗ trước đây dùng pop.
- **Nhịp:** dịch −105 px (−70 ở 1080). Offset 14–18 khung cho 1 dòng ngắn. Opacity chạy dài hơn vị trí ~30 %.
- **AE tay:** Animate > Position Y −105 → Range: Based On Characters, Shape Ramp Up, Ease High 0, Ease Low 80, Offset −100 → 100. Animator thứ 2 chỉ Opacity 0, Shape Square, Offset 0 → 100 dài hơn.
```js
var a = anim(t, "ROI"); aprop(a, "ADBE Text Position 3D", [0, -105, 0]);
var s = rsel(a, { by: 1, shape: 2, hi: 0, lo: 80 });
K(s.property("ADBE Text Percent Offset"), [[f0, -100, 33, 10], [f0 + 16, 100, 90, 33]]);
var b = anim(t, "HIEN"); aprop(b, "ADBE Text Opacity", 0);
var s2 = rsel(b, { by: 1, shape: 1 });
K(s2.property("ADBE Text Percent Offset"), [[f0, 0, 33, 33], [f0 + 22, 100, 70, 33]]);
```
- Bản cả layer (1–2 từ): Position +105 px → 0 trong **7 khung**, k1 out 5 / k2 in 90 (đầu gắt, không ease-in).

### T02 · Hiện theo từ: dịch ngắn, hãm dài, nhoè → nét (V01, V03)
- **Trông:** từng từ trượt rất ngắn từ phải sang, mờ và nhoè rồi nét. Dịch ít mà sang.
- **Dùng khi:** câu dài 5–10 từ, phụ đề nhấn.
- **Nhịp:** 75 px (50 ở 1080), offset 24–30 khung cho 8 từ. Blur 22 → 0.
```js
var a = anim(t, "TU VAO");
aprop(a, "ADBE Text Position 3D", [75, 0, 0]); aprop(a, "ADBE Text Opacity", 0);
aprop(a, "ADBE Text Blur", [22, 22]);
aprop(a, "ADBE Text Fill Color", [0.647, 0.412, 0.741]);   // #A569BD: lúc mờ là tím, đậu là trắng (xem T25)
var s = rsel(a, { by: 3, shape: 2, hi: 0, lo: 100 });
K(s.property("ADBE Text Percent Offset"), [[f0, -100, 33, 8], [f0 + 27, 100, 92, 33]]);
```
- **Câu 2 nhịp (V01):** thêm key giữa ở Offset ≈ 0 (giữa câu), kéo influence 2 phía key giữa về 80–90 → nửa câu hiện, dừng theo lời nói, rồi nửa sau. Khớp nhịp nói tự nhiên hơn chạy đều.

### T03 · Câu luôn ở giữa khi hiện dần (V01)
- **Trông:** chữ căn giữa nhưng hiện từ trái; cả dòng từ từ dạt sang trái cho cân, kết thúc đúng giữa.
- **Dùng khi:** câu căn giữa trên talking-head (không để từ đầu nằm lệch nửa khung).
- **AE tay:** animator thứ 3 Based On Lines, Position X = +½ bề rộng dòng → 0, cùng khoảng thời gian với T02, k2 in 90.
```js
var w = t.sourceRectAtTime(F(f0), false).width;
var c = anim(t, "CAN GIUA"); var px = aprop(c, "ADBE Text Position 3D", [0, 0, 0]);
rsel(c, { by: 4, shape: 1 });                                // cả dòng được chọn, hiệu lực 100 %
K(px, [[f0, [w / 2, 0, 0], 33, 20], [f0 + 27, [0, 0, 0], 90, 33]]);
```

### T04 · Vào và ra chồng nhau qua null (V12)
- **Trông:** chữ chưa đậu hẳn đã bắt đầu ra, một đường liền không khựng.
- **Dùng khi:** cụm chữ sống ngắn (≤ 1,2 s), chuyển cụm theo lời nói nhanh.
- **Nhịp:** vào 10–14 khung (k2 in 85), ra 6–8 khung tăng tốc (k1 out 85, k2 in 5), ra bắt đầu khi vào còn ~30 %.
```js
var n = comp.layers.addNull(); n.name = "NULL " + t.name; n.transform.position.setValue(t.transform.position.value);
t.parent = n;                                                // parent TRƯỚC khi key
var p = t.transform.position, v = p.value;
K(p, [[f0, [v[0] + 120, v[1]], 33, 8], [f0 + 12, v, 85, 33]]);
var q = n.transform.position, u = q.value;
K(q, [[f0 + 9, u, 33, 85], [f0 + 16, [u[0] - 180, u[1]], 5, 33]]);
```

### T05 · Vào và ra trong một animator, đi xuyên qua vạch (Jake In Motion "Peekaboo", đo cấu trúc trong jim_dump)
- **Trông:** chữ trồi từ dưới vạch lên, giữ, rồi tiếp tục bay lên khỏi vạch (cùng hướng, không quay đầu).
- **Cấu trúc ✔:** 1 animator Position, 2 Range Selector: "In" Shape Ramp Up, Offset −100 → 100; "Out" Shape **Ramp Down**, **Amount −100**, Offset −100 → 100 ở cuối. Ease High 0 / Low 100 cả hai. Che bằng matte vạch (T09).
```js
var a = anim(t, "XUYEN VACH"); aprop(a, "ADBE Text Position 3D", [0, 150, 0]);
var si = rsel(a, { by: 1, shape: 2, hi: 0, lo: 100 }); si.name = "In";
K(si.property("ADBE Text Percent Offset"), [[f0, -100, 33, 10], [f0 + 18, 100, 90, 33]]);
var so = rsel(a, { by: 1, shape: 3, hi: 0, lo: 100, amount: -100 }); so.name = "Out";
so.property("ADBE Text Percent Offset").setValue(-100);
K(so.property("ADBE Text Percent Offset"), [[f1 - 14, -100, 33, 80], [f1, 100, 10, 33]]);
```
- Soát bằng khung trước khi dùng (hướng ra phụ thuộc Mode cộng của selector).

### T06 · Từ nhấn đổi sang Playfair Bold Italic bằng per-character style (V09 + V01) ★
- **Trông:** câu Futura thường, đúng 1 từ chuyển sang Playfair Bold Italic tím, **các chữ quanh tự dạt ra** cho vừa (animator Scale không làm được điều này).
- **Dùng khi:** mỗi câu 1 từ khoá. Thay hẳn việc tách layer riêng cho từ nhấn.
- **Cách:** slider `tu nhan` (số thứ tự từ, 0 = tắt). Biểu thức Source Text:
```js
// expression của Source Text (AE 2025+ có tham số startIndex, numChars)
var s = text.sourceText, w = s.split(" "), k = Math.round(effect("tu nhan")("Slider"));
var sty = text.sourceText.style;
if (k > 0 && k <= w.length) {
	var st = 0; for (var i = 0; i < k - 1; i++) st += w[i].length + 1;
	var n = w[k - 1].length, c = hexToRgb("A569BD");
	sty = sty.setFont("PlayfairDisplay-BoldItalic", st, n).setFillColor([c[0], c[1], c[2]], st, n).setFontSize(sty.fontSize * 1.12, st, n);
}
sty;
```
```js
// ExtendScript gắn vào layer
fxAdd(t, "ADBE Slider Control", { "Slider": 3 }, "tu nhan");
TP(t).property("ADBE Text Document").expression = EXPR_TU_NHAN;   // chuỗi biểu thức trên
```
- Đổi từ nhấn theo lời nói: key slider dạng HOLD (mỗi từ 1 key). Muốn chuyển mượt: thêm animator Skew 0 → 12 + Position Y −10 dùng Range Units Index (Start = st, End = st + n) cùng thời điểm, 4–6 khung (V01: skew + đổi font cách nhau 1 khung là đủ che chỗ nhảy).
- Bẫy: khoảng trắng tính 1 ký tự; xuống dòng thủ công tính 1 với style nhưng **không** tính với animator (lệch 1). `setJustification(...)` đặt cuối chuỗi.

### T07 · Vệt highlight quét câu (Expression Selector + slider) (V06) ★
- **Trông:** một vệt màu/độ nâng chạy dọc câu; Based On Characters + falloff lớn = dải gradient lan; Based On Words + falloff 0 = karaoke từng từ.
- **Dùng khi:** nhấn cụm từ đang nói, đọc danh sách.
- **Nhịp:** vị trí −35 → 130 % (bù falloff) trong thời lượng câu nói; kết thúc kéo `hl amount` 100 → 0 trong 6 khung để xoá vệt.
```js
fxAdd(t, "ADBE Slider Control", {}, "hl pos"); fxAdd(t, "ADBE Slider Control", { "Slider": 100 }, "hl amount");
fxAdd(t, "ADBE Slider Control", { "Slider": 4 }, "hl radius");
var a = anim(t, "HIGHLIGHT");
aprop(a, "ADBE Text Fill Color", [0.647, 0.412, 0.741]); aprop(a, "ADBE Text Position 3D", [0, -12, 0]);
xsel(a, 'var pos = effect("hl pos")("Slider") / 100 * textTotal;\n' +
	'var r = Math.max(0.001, effect("hl radius")("Slider"));\n' +
	'var v = effect("hl amount")("Slider") * Math.max(0, 1 - Math.abs(textIndex - pos) / r);\n[v, v, v];');
K(findP(t.property("ADBE Effect Parade").property("hl pos"), "Slider"), [[f0, -35, 33, 20], [f1, 130, 20, 33]]);
```
- Đồng bộ chữ hiện ra **đúng lúc vệt đi qua**: Offset của animator hiện (T01/T02) = biểu thức `effect("hl pos")("Slider")`.

### T08 · Pill tự co giãn theo chữ + viền sáng chạy (V06) ★
- **Trông:** viên thuốc bo tròn ôm chữ, dài ra khi chữ dài ra; một vệt sáng mảnh có đuôi nhọn chạy quanh viền, phát sáng nhưng chỉ trong pill.
- **Dùng khi:** từ khoá / tên tính năng / số liệu nhỏ, CTA.
- **Số ở 2880:** padding ngang 180, dọc 120, Roundness 999 (tròn hết), stroke 3, viền sáng: Trim End 0 → 100 trong 15–45 khung (ease out nhanh), Start 0 → 100 chậm rồi nhanh, Offset 0 → 270°, taper đầu 75 % / cuối 25 %, 3 glow (mặc định, 105, 300), opacity 50 %.
```js
var sh = comp.layers.addShape(); sh.name = "PILL";
var g = sh.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group"), c = g.property("ADBE Vectors Group");
var r = c.addProperty("ADBE Vector Shape - Rect");
r.property("ADBE Vector Rect Size").expression = 'var t = thisComp.layer("' + t.name + '"), b = t.sourceRectAtTime(time, false), s = t.transform.scale.value / 100;\n[b.width * s[0] + 180, b.height * s[1] + 120];';
r.property("ADBE Vector Rect Roundness").setValue(999);
c.addProperty("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").setValue([0.282, 0.137, 0.361]); // #48235C
g.property("ADBE Vector Transform Group").property("ADBE Vector Position").expression =
	'var t = thisComp.layer("' + t.name + '"), b = t.sourceRectAtTime(time, false);\nfromComp(t.toComp([b.left + b.width / 2, b.top + b.height / 2]));';
fxAdd(sh, "ADBE Ramp", { "Start Color": [0.431, 0.204, 0.506], "End Color": [0.282, 0.137, 0.361] }); // màu gradient bằng effect, không bằng G-Fill
// Viền sáng: layer shape thứ 2, cùng rect, chỉ stroke + trim, matte vào PILL
// c2.addProperty("ADBE Vector Graphic - Stroke") (Width 6, Line Cap tròn), c2.addProperty("ADBE Vector Filter - Trim")
// key "ADBE Vector Trim End" / "ADBE Vector Trim Start" / "ADBE Vector Trim Offset"; taper ở nhóm Taper của Stroke (kiểm lại matchName)
// fxAdd(vien, "ADBE Glo2", {"Glow Radius": 105}); vien.setTrackMatte(pillMatte, TrackMatteType.ALPHA);
```
- Camera zoom sát vào pill rồi lùi ra khi pill dài theo chữ (tờ chính V06) = cách giới thiệu 1 khái niệm rất "launch film".

### T09 · Chữ chui ra khỏi vạch (V03)
- **Trông:** một vạch mảnh vẽ từ giữa ra hai bên, dòng trên trồi lên từ vạch, dòng dưới tụt xuống từ vạch.
- **Dùng khi:** tiêu đề 2 dòng, tên + chức danh, "trước / sau".
- **Nhịp:** vạch 10 khung (Trim Start/End 50/50 → 0/100, k2 in 85); chữ bắt đầu sau vạch 4 khung, dịch bằng chiều cao chữ trong 12 khung, k1 out 8 / k2 in 90.
```js
// Vạch: shape path 2 điểm, stroke 3 px; trim
var tr = c.addProperty("ADBE Vector Filter - Trim");
K(tr.property("ADBE Vector Trim Start"), [[f0, 50, 33, 10], [f0 + 10, 0, 85, 33]]);
K(tr.property("ADBE Vector Trim End"), [[f0, 50, 33, 10], [f0 + 10, 100, 85, 33]]);
// Dòng trên: matte là hình chữ nhật có đáy đúng vạch
tren.setTrackMatte(matteTren, TrackMatteType.ALPHA); matteTren.enabled = false;
duoi.setTrackMatte(matteTren2, TrackMatteType.ALPHA_INVERTED);   // dòng dưới: bản sao matte, đảo
```

### T10 · Sink: lún vào nét (V03)
- **Trông:** chữ hơi to, nhoè, lún nhẹ về 100 % và vào nét như kéo focus. Rất "trailer".
- **Nhịp:** Scale 104 → 100 trong 14–18 khung, tốc độ lớn nhất ngay khung đầu (k1 out 5 / k2 in 85). Gaussian 30 → 0 trong 8 khung đầu.
```js
K(t.transform.scale, [[f0, [104, 104, 100], 33, 5], [f0 + 16, [100, 100, 100], 85, 33]]);
var gb = fxAdd(t, "ADBE Gaussian Blur 2", { "Repeat Edge Pixels": 1 });
K(findP(gb, "Blurriness"), [[f0, 30, 33, 10], [f0 + 8, 0, 80, 33]]);
```

### T11 · Tracking thở (V03 + preset "Shift In By Tracking")
- **Trông:** chữ hoa/tiêu đề nở khoảng cách chậm suốt thời gian hiển thị (trailer), hoặc co từ thưa về khít khi hiện.
- **Nhịp:** nở: Tracking 0 → 30 trong 4–5 s (gần tuyến tính, không bao giờ đứng = đúng gu "giữ nhưng trôi"). Co vào: 80 → 0 trong 18 khung + Opacity 0 → 100 trong 8 khung đầu.
```js
var a = anim(t, "TRACKING"); var tk = aprop(a, "ADBE Text Tracking Amount", 0);
rsel(a, { shape: 1 });
K(tk, [[f0, 0, 33, 60], [f0 + 140, 30, 60, 33]]);
```
- Hợp với Futura thường cỡ lớn; Playfair italic thì đừng nở (italic thưa ra trông gãy).

### T12 · Skew quán tính (V12)
- **Trông:** cả dòng trượt vào rồi phanh; các chữ cuối nghiêng như bị kéo theo, rồi bật thẳng.
- **Nhịp:** layer trượt 10 khung (k2 in 85); animator Skew −15, Shape Ramp Up; Offset 100 → 27 (6 khung) → giữ 3 khung → 100 (8 khung).
```js
var a = anim(t, "QUAN TINH"); aprop(a, "ADBE Text Skew", -15);   // kiểm lại matchName Skew
var s = rsel(a, { by: 1, shape: 2 });
K(s.property("ADBE Text Percent Offset"), [[f0, 100, 33, 30], [f0 + 6, 27, 70, 33], [f0 + 9, 27, 33, 30], [f0 + 17, 100, 80, 33]]);
```

### T13 · Match cut câu sang câu + lật nền (V13) ★
- **Trông:** câu cũ bị đẩy xuống; đúng khung đó câu mới xuất hiện và tiếp tục chuyển động của câu cũ, nền lật trắng ngà ↔ tím đậm. Liền một hơi.
- **Nhịp:** câu cũ +105 px trong 10 khung (tăng tốc, k1 out 85). Câu mới bắt đầu ở khung cắt, kế thừa chuyển động còn lại.
- **Thay parent bằng biểu thức** (không phụ thuộc bù parent, tất định):
```js
moi.transform.position.expression = 'var A = thisComp.layer("' + cu.name + '"), tc = ' + F(fCut) + ';\nvalue + (A.transform.position - A.transform.position.valueAtTime(tc));';
moi.inPoint = F(fCut); cu.outPoint = F(fCut);
// nền: 2 solid #F6ECFA / #48235C cắt đúng fCut (hoặc 1 solid + Fill key HOLD)
```
- Bản scale (V13): null 100 → 130 trong 10 khung, cả 2 câu con của null; nhớ đặt lại scale con 100 (con bị bù về 76).

### T14 · Mẹo 3 key: không bao giờ đứng hẳn (V13) — khớp gu keyframe Việt
- **Trông:** vào nhanh rồi trôi rất chậm suốt thời gian giữ, không có khung đứng chết.
- **Cách:** key 1 → key 2 (đậu "gần đúng", 85–90 % quãng) → key 3 xa ở cuối đời layer với phần còn lại. Key giữa bật Continuous, vận tốc ra bằng vận tốc trôi.
```js
var p = t.transform.position, v = p.value;
K(p, [[f0, [v[0], v[1] + 105], 33, 6], [f0 + 9, [v[0], v[1] + 10], 88, 0.1], [f1, v, 0.1, 33]]);
var k2 = p.nearestKeyIndex(F(f0 + 9)); p.setTemporalContinuousAtKey(k2, true);
// soát: trôi ≥ 1 px/khung? (10 px trong f1-f0-9 khung). Ít hơn thì tăng quãng trôi.
```

### T15 · Gạch chân vẽ tay, run nhẹ (V13)
- **Trông:** nét bút tròn đầu, vẽ dưới từ khoá, hơi run, đầu đuôi thon.
- **Nhịp:** Trim End 0 → 100 trong 12–15 khung (k1 out 10 / k2 in 85), vào sau từ khoá 3–5 khung.
- **Số:** stroke 9–12 px, Line Cap tròn, Turbulent Displace Amount 10 / Size 22, taper đầu + cuối.
```js
// shape path: c.addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape").setValue(shp) (shp: new Shape(), vertices, closed = false)
var st = c.addProperty("ADBE Vector Graphic - Stroke");
st.property("ADBE Vector Stroke Width").setValue(10); st.property("ADBE Vector Stroke Line Cap").setValue(2);
st.property("ADBE Vector Stroke Color").setValue([0.647, 0.412, 0.741]);
var tr = c.addProperty("ADBE Vector Filter - Trim"); tr.property("ADBE Vector Trim End").setValue(0);
K(tr.property("ADBE Vector Trim End"), [[f0, 0, 33, 10], [f0 + 13, 100, 85, 33]]);
fxAdd(gach, "ADBE Turbulent Displace", { "Amount": 10, "Size": 22 });
```

### T16 · Morph chữ chất lỏng (V05)
- **Trông:** chữ cũ tan thành khối lỏng, chảy thành chữ mới. Phần "chảy" thấy được ~0,5 s.
- **Dùng khi:** đổi 1 từ thành từ khác cùng độ dài (vd "chụp" → "chuẩn"), chuyển ý.
- **Cách:** 2 layer chữ cross-fade 100 ↔ 0 trong 20 khung (k 70/70). Adjustment trên cùng (comp **không có nền**): Turbulent Displace (Size 75, Amount 0 → 50 → 0, Evolution 0 → 180°) → Gaussian (0 → 100 → 0) → Levels kênh Alpha (input đen/trắng sát giữa, chừa khe nhỏ cho mép mềm). Comp chữ riêng, đặt lên nền sau.
```js
var adj = comp.layers.addSolid([1, 1, 1], "MORPH", comp.width, comp.height, 1); adj.adjustmentLayer = true;
var td = fxAdd(adj, "ADBE Turbulent Displace", { "Size": 75 });
K(findP(td, "Amount"), [[fa, 0, 33, 60], [fa + 10, 50, 60, 60], [fa + 20, 0, 60, 33]]);
K(findP(td, "Evolution"), [[fa, 0, 33, 33], [fa + 20, 180, 33, 33]]);
var gb = fxAdd(adj, "ADBE Gaussian Blur 2", {});
K(findP(gb, "Blurriness"), [[fa, 0, 33, 60], [fa + 10, 100, 60, 60], [fa + 20, 0, 60, 33]]);
fxAdd(adj, "ADBE Pro Levels2", { "Alpha Input Black": 0.43, "Alpha Input White": 0.57 }); // Levels (Individual Controls); thang giá trị 0–1 hay 0–255: kiểm lại
```
- Hoàn thiện V05 (tuỳ): Camera Lens Blur với Fractal Noise làm blur map (≤ 6 px) + Noise 4–6 %. Bỏ Posterize Time 12 fps (Việt ghét giật).

### T17 · Typewriter theo nhịp nói (V04, V01)
- **Trông:** gõ có cụm nhanh và chỗ nghỉ đúng chỗ ngắt từ, con trỏ mảnh tím nhấp nháy; câu luôn căn giữa.
- **Cách:** Range Start (Square, Smoothness 0) key HOLD ở mỗi cuối từ theo timing lời; con trỏ = shape mảnh, Opacity `Math.floor(time * 2) % 2 ? 0 : 100` khi đứng, luôn hiện khi đang gõ.
```js
var a = anim(t, "GO"); aprop(a, "ADBE Text Opacity", 0);
var s = rsel(a, { by: 1, shape: 1, smooth: 0 });
var ps = s.property("ADBE Text Percent Start"), txt = TP(t).property("ADBE Text Document").value.text, tot = txt.length;
// moc = [[frame, so_ky_tu_da_go], ...] lấy từ timing lời (whisper)
for (var i = 0; i < moc.length; i++) { ps.setValueAtTime(F(moc[i][0]), 100 * moc[i][1] / tot); hold(ps, moc[i][0]); }
```

### T18 · Chữ chạy trên vòng tròn 3D (V12, V02)
- **Trông:** chữ cong theo vòng elip nghiêng trong không gian, xoay vào chỗ; từ phụ nhỏ nhạt, từ chính to trắng.
- **Cách:** mask elip trên layer chữ, Path Options > Path = mask 1, layer 3D, camera nhìn chéo; key First Margin (xoay chữ quanh vòng) + ease. Vòng kín: Rotation X 90 trong animator, Transform X −90, Z quay `time * -20`.
```js
var m = t.property("ADBE Mask Parade").addProperty("ADBE Mask Atom"); /* đặt Mask Shape elip */
var po = TP(t).property("ADBE Text Path Options");                                      // ✔
po.property("ADBE Text Path").setValue(1);                                               // ✔ (chỉ số mask)
K(po.property("ADBE Text First Margin"), [[f0, -1800, 33, 8], [f0 + 30, 0, 88, 33]]);   // ✔
t.threeDLayer = true; t.transform.xRotation.setValue(-62);
```

### T19 · Chữ 3D từng ký tự bay xuyên camera (V02)
- **Trông:** ký tự lao từ phía camera (nhoè DOF) về đậu thành chữ, xoay nhẹ, thứ tự ngẫu nhiên.
- **Dùng khi:** hook/tiêu đề lớn, cú chốt. Không dùng cho phụ đề.
- **Nhịp:** Offset −100 → 100 trong 30–40 khung, Ramp Up, Ease Low 100, Randomize Order. Camera DOF bật.
```js
t.threeDLayer = true; t.threeDPerChar = true;
var a = anim(t, "BAY 3D");
aprop(a, "ADBE Text Position 3D", [0, -60, -2200]);   // Z âm = phía camera
aprop(a, "ADBE Text Rotation X", 70);                  // kiểm lại matchName (Rotation X/Y per-char)
aprop(a, "ADBE Text Opacity", 0);
var s = rsel(a, { by: 1, shape: 2, hi: 0, lo: 100, random: true });
K(s.property("ADBE Text Percent Offset"), [[f0, -100, 33, 10], [f0 + 36, 100, 92, 33]]);
```
- Viền rỗng (V02): animator Front/Back Color Opacity 0 → chỉ còn thành bên. Với Advanced 3D có thể đặt thẳng `ADBE3D Opacity` của mặt Front ✔ (mục E7).

### T20 · Lật chữ 3D để đổi chữ (V15)
- **Trông:** từng chữ cái khối lật quanh trục X, lệch nhau 1 khung; khi lật về chữ đã đổi (VIBES → GOOD). Có lấy đà ngược và vượt đà nhẹ.
- **Cách:** mỗi chữ cái 1 layer 3D extrude 120 (×1,5 = 180), bevel Angular, anchor ở tâm khối. X Rotation 0 → 360 (30 khung) → 720 (80 khung); influence k1 out 20 / k2 in 85, key giữa Continuous vận tốc ~35 % để không dừng; **đỉnh tốc độ rơi vào khung chữ nằm ngang** → đổi Source Text ở đúng khung đó (HOLD). Phụ: −9° lấy đà / +9° vượt (influence 40/60, lệch 15 khung). Z +375 khi đang lật rồi lùi về. Stagger 1 khung/chữ.
```js
// Script tự tìm khung "nằm ngang" để đổi chữ không ai thấy
var rx = L.transform.xRotation, fSwap = -1;
for (var f = f0; f < f0 + 30; f++) { var a = rx.valueAtTime(F(f), false) % 180; if (a >= 90) { fSwap = f; break; } }
var sd = L.property("ADBE Text Properties").property("ADBE Text Document"), doc = sd.value;
sd.setValueAtTime(F(f0), doc); doc.text = "G"; sd.setValueAtTime(F(fSwap), doc);   // Source Text mặc định HOLD
```

### T21 · Camera bay giữa các cụm chữ 3D (V11) ★
- **Trông:** camera đứng gần như yên ở một cụm, phóng cực nhanh (motion blur) sang cụm tiếp theo ở hướng khác (trên/dưới/trái/phải), cụm đang đọc nét, cụm khác nhoè.
- **Dùng khi:** chuỗi 3–5 ý liệt kê, giải thích quy trình. Chỉ trong MG (luật 8: không camera giả lên người thật; A-roll để 2D hoặc precomp riêng).
- **Nhịp:** mỗi cụm 2 key trùng giá trị (đến / rời) giữ theo lời nói; quãng bay 10–14 khung, influence **95/95** → speed graph thành "gai". Focus Distance key cùng khung, cùng influence.
```js
var cam = comp.layers.addCamera("CAM", [comp.width / 2, comp.height / 2]);   // two-node mặc định
var co = cam.property("ADBE Camera Options Group");                          // ✔
co.property("ADBE Camera Zoom").setValue(4000);                              // ✔ = 50 mm ở bề ngang 2880
co.property("ADBE Camera Depth of Field").setValue(1);                       // ✔
// tram[i] = {fIn, fOut, pos:[x,y,z], poi:[x,y,z], fd}
for (var i = 0; i < tram.length; i++) {
	var T = tram[i];
	K(cam.transform.position, [[T.fIn, T.pos, 95, 95], [T.fOut, T.pos, 95, 95]]);
	K(cam.transform.pointOfInterest, [[T.fIn, T.poi, 95, 95], [T.fOut, T.poi, 95, 95]]);
	K(co.property("ADBE Camera Focus Distance"), [[T.fIn, T.fd, 95, 95], [T.fOut, T.fd, 95, 95]]);
}
comp.motionBlur = true; // + bật motion blur từng layer; shutter 180
```
- Giữ ở cụm nhưng vẫn trôi: thay key "rời" bằng giá trị lệch 15–30 px (T14).

### T22 · Vòng thẻ / xoắn ốc 3D (V10)
- **Trông:** 8 thẻ (ảnh, footage AI, UI) xếp thành vòng trụ quay chậm; hoặc ~100 ảnh xoắn ốc cầu thang.
- **Dùng khi:** "nhiều kết quả / nhiều học viên / nhiều prompt", màn mở đầu cảnh.
- **Số ở 2880:** Anchor Z = 3000 (2000 ở 1080), thẻ i xoay Y = 360·i/n, null 3D xoay Y `time * 12`. Xoắn ốc: Anchor Z 3750, mỗi bản +Anchor Y 60 và +Y rot 14°.
```js
for (var i = 0; i < n; i++) {
	var L = comp.layers.add(the[i]); L.threeDLayer = true; L.parent = nulVong;
	L.transform.anchorPoint.setValue([the[i].width / 2, the[i].height / 2, 3000]);
	L.transform.position.setValue([0, 0, 0]); L.transform.yRotation.setValue(360 * i / n);
}
nulVong.transform.yRotation.expression = "time * 12";
```

### T23 · Vệt sáng quét chỉ trên mặt chữ + sao 4 cánh (V15)
- **Trông:** vệt trắng mềm, hơi gợn, lướt qua mặt chữ (không lan ra nền), một ngôi sao 4 cánh loé ở góc rồi tắt.
- **Dùng khi:** cú chốt, logo, từ đắt nhất của video. Tối đa 1 lần / cảnh.
- **Số:** vệt = shape chữ nhật cao, nghiêng 20°, Fast Box Blur 14, Turbulent 20, Add, opacity 60 %, đi qua chữ trong 12–16 khung. Sao: Polystar 4 cánh, inner 38 / outer 98 px, scale 0 → 100 → 0 trong 12 khung (influence 80) + xoay 0 → 45°.
```js
vet.setTrackMatte(matChu, TrackMatteType.ALPHA);   // matChu = bản sao chữ (với chữ 3D: precomp Extrusion 0 = chỉ mặt trước)
fxAdd(vet, "ADBE Box Blur2", { "Blur Radius": 14 }); fxAdd(vet, "ADBE Turbulent Displace", { "Amount": 20 });
vet.blendingMode = BlendingMode.ADD;
var sao = c.addProperty("ADBE Vector Shape - Star");
sao.property("ADBE Vector Star Type").setValue(1); sao.property("ADBE Vector Star Points").setValue(4);
sao.property("ADBE Vector Star Inner Radius").setValue(38); sao.property("ADBE Vector Star Outer Radius").setValue(98);
sao.property("ADBE Vector Star Inner Roundess").setValue(116); sao.property("ADBE Vector Star Outer Roundess").setValue(24); // AE viết sai "Roundess"; kiểm lại
```

### T24 · Màu chữ đổi lúc đang hiện + gradient trên từ nhấn (V03, V01)
- **Trông:** chữ hiện ra mang màu tím #A569BD, đậu xong về ngà #F6ECFA (học title Stranger Things: lúc mờ có màu). Từ nhấn: gradient #6E3481 → #A569BD "đổ" vào khi câu đọc xong.
- **Cách:** Fill Color trong **cùng animator** với opacity/position (T02). Gradient: Gradient Ramp trên layer từ nhấn, Blend With Original 100 → 0 trong 10 khung.
```js
var gr = fxAdd(tuNhan, "ADBE Ramp", { "Start Color": [0.431, 0.204, 0.506], "End Color": [0.647, 0.412, 0.741] });
K(findP(gr, "Blend With Original"), [[fDone, 100, 33, 10], [fDone + 10, 0, 85, 33]]);
```

### T25 · Easing nâng cao (V08, V03, V13) — áp cho mọi kỹ thuật trên
| Đường | Influence | Dùng cho |
|---|---|---|
| Apple vào | k1 out 5–10 / k2 in 85–95 | mọi chuyển động vào (gắt đầu, hãm dài) |
| Ra tăng tốc | k1 out 85–95 / k2 in 5–10 | thoát, đỉnh tốc độ đúng khung cắt |
| S mạnh | 75–90 / 75–90 | camera, panel mở, lật |
| Gai | 95 / 95 + key giữ trùng giá trị | camera bay giữa trạm (T21) |
| 3 key | key giữa Continuous, vận tốc = vận tốc trôi | giữ mà vẫn sống (T14) |
- **Tầng 3 (V08):** slider phụ cộng/trừ vào giá trị để tạo đường cong mà 2 key không làm được (lao vào nhanh hơn, hạ cánh gọn hơn). Key slider ở chỗ vận tốc lớn nhất; xem "Show Post-Expression Graph".
```js
fxAdd(t, "ADBE Slider Control", {}, "y offset");
t.transform.position.expression = 'value - [0, effect("y offset")("Slider")]';
K(findP(t.property("ADBE Effect Parade").property("y offset"), "Slider"), [[f0 + 2, 100, 33, 20], [f0 + 10, 0, 90, 33]]);
```
- Thực tế 99 % (V08): thêm **key thứ 3** và nặn đường cong; luật: đồ thị tốc độ phải trơn, không gãy, không lõm.

---

## 4. CHIỀU SÂU: CAMERA 3D, DOF THẬT VÀ GIẢ, PARALLAX, BÓNG + ÁNH SÁNG

### 4.1 Chọn renderer ✔
`comp.renderer` nhận: `"ADBE Advanced 3d"` (Classic 3D), `"ADBE Calder"` (Advanced 3D, mặc định mới), `"ADBE Ernst"` (Cinema 4D).
- **Advanced 3D (Calder):** extrude + bevel cho chữ/shape, Material theo mặt (Front/Bevel/Side/Back), Environment Light + HDRI, bóng mềm, DOF mới (Focus Area Width, Near/Far). Dùng cho: chữ khối, widget khối, sàn bóng.
- **Classic 3D:** blend mode giữa lớp 3D, track matte, motion blur ổn định, render nhanh. Dùng cho: lớp phẳng 2.5D (thẻ, chữ phẳng, parallax) có matte/blend.
- Cần cả hai thì tách precomp (kiểm lại khả năng matte/blend trên lớp 3D của Advanced 3D bản 27 trước khi quyết).

### 4.2 Camera và Zoom
- Zoom ứng với tiêu cự: `zoom = bề ngang comp × tiêu cự / 36`. Ở 2880: **24 mm = 1920 · 35 mm = 2800 · 50 mm = 4000** ✔ (dump: Zoom 4000) **· 85 mm = 6800**.
- Góc rộng (24–35 mm) cho cảnh lật chữ / bay qua chữ (phối cảnh mạnh, V15); 50–85 mm cho UI/thẻ (phẳng, sang).
- Two-node (mặc định của `addCamera`) để DOF và orbit null đúng (V16). Orbit null: null 3D làm parent của camera, xoay null = quay vòng trưng bày (V14).

### 4.3 DOF thật
| | Classic 3D | Advanced 3D (AE 27) |
|---|---|---|
| Bật | `ADBE Camera Depth of Field` = 1 ✔ | như Classic ✔ |
| Khẩu | `ADBE Camera Aperture` 300–400 ở 1080 → **450–600 ở 2880**, nhẹ 150–250 | thang khác: **~55 đã nhoè mạnh** (V16), nhẹ 15–30, mặc định 25,3 ✔ |
| Độ dày vùng nét | không có | `ADBE Camera Focus Area Width` ✔: 150–400 px giữ trọn 1 cụm chữ nét |
| Tiền / hậu cảnh | 1 mức `ADBE Camera Blur Level` ✔ | `ADBE Camera Split Blur Level` ✔ (Near, Far, bỏ link): đề xuất Near 100 / Far 60 cho MG talking-head |
| Bokeh | – | `ADBE Iris Shape/Roundness/Aspect Ratio/Diffraction Fringe/Highlight Gain/Threshold/Saturation` ✔ |
- **Focus theo vật (V16 "Link Focus Distance to Layer"):** bằng biểu thức, chiếu khoảng cách lên trục nhìn của camera (giả định trục +Z cục bộ của camera là hướng nhìn: kiểm lại bằng 1 khung soát):
```js
// expression trên Focus Distance của camera
var L = thisComp.layer("NET"), p = L.toWorld(L.anchorPoint);
var c = toWorld([0, 0, 0]), dir = normalize(toWorld([0, 0, 1]) - c);
Math.max(10, dot(p - c, dir));
```
  Rack focus = key Position của null "NET" (hoặc dùng công thức `length(...)` đã có trong `_KIEN-THUC-AE-transition-tracking-3D-talkinghead.md`).

### 4.4 DOF giả 2D: Camera Lens Blur + blur map (V17)
- Đặt `ADBE Camera Lens Blur` trên **adjustment** "dof". Iris: Roundness 100 (tròn), Aspect 1 (Apple sạch) hoặc 0,75 (oval nhẹ kiểu anamorphic), Diffraction Fringe 0. Repeat Edge Pixels bật.
- Blur map tất định và script được: **precomp "BLUR MAP"** chứa solid + Gradient Ramp đen → trắng theo trục sâu. Trỏ Blur Map Layer vào precomp, **key "Blur Focal Distance"** (mức xám đang nét) = rack focus giả. Bản trắng-đen-trắng (dải nét giữa) dùng Colorama Ramp Gray + Phase Shift (khó script hơn).
- Không dùng Fast Box Blur + mask feather thay DOF: chỉ là trộn opacity, không có chuyển nhoè tự nhiên, không bokeh.
- Bokeh sáng thật: project **32 bpc linear**, màu > 1,0 (vd ánh tím [2.2, 1.4, 2.6]) + Highlight Gain/Threshold. 8 bpc thì phẳng và sọc.
```js
var dof = comp.layers.addSolid([0, 0, 0], "DOF", comp.width, comp.height, 1); dof.adjustmentLayer = true;
var lb = fxAdd(dof, "ADBE Camera Lens Blur", { "Blur Radius": 18, "Roundness": 100, "Repeat Edge Pixels": 1 });
findP(lb, "Layer").setValue(comp.layer("BLUR MAP").index);   // tên tham số trong nhóm Blur Map: kiểm lại
K(findP(lb, "Blur Focal Distance"), [[f0, 40, 33, 33], [f0 + 18, 200, 85, 85]]);
```

### 4.5 Parallax (lớp phẳng rải theo Z)
- Bù cỡ để lớp xa không bị bé đi (camera ở mặc định z = −zoom): `scale = 100 × (zoom + z) / zoom`. Với zoom 4000:

| Lớp | Z | Scale bù | Ví dụ |
|---|---|---|---|
| Tiền cảnh (nhoè) | −600 … −1200 | 85 % … 70 % | đốm sáng, mảnh kính, chữ phụ trôi |
| Mặt phẳng nét | 0 | 100 % | cụm chữ chính, thẻ chính |
| Trung cảnh | +800 … +1500 | 120 % … 137,5 % | thẻ phụ, UI mờ |
| Hậu cảnh | +3000 … +4000 | 175 % … 200 % | nguồn sáng tím, gradient, lưới chấm |
```js
L.transform.scale.expression = 'var z = transform.position[2], zm = thisComp.layer("CAM").cameraOption.zoom; var s = 100 * (zm + z) / zm; [s, s, s]';
```
- Camera chỉ cần trôi 30–60 px ngang trong cả cảnh là đủ thấy chiều sâu (không xoay, không zoom trượt).

### 4.6 Bóng và ánh sáng (V02, V14) ✔
- **Studio sàn:** solid 3D X rot 90 dưới vật, scale lớn, `ADBE Accepts Shadows` = **Only** (sàn chỉ nhận bóng, giữ màu nền; giá trị Only = 2: kiểm lại). Graphic UI tắt `ADBE Accepts Lights` để giữ đúng màu brand.
- **Environment Light** (`light.lightType = LightType.ENVIRONMENT`, kiểm lại) bật `ADBE Casts Shadows`; **luật đẹp: xoay để bóng đổ về phía camera (ngược sáng)**. `ADBE Light Shadow Diffusion` 30–80 cho bóng mềm, `ADBE Light Shadow Darkness` 40–60 %.
- Thêm Parallel light tắt bóng đặt sau, lệch phải + lên = viền sáng; Point light Falloff Smooth trước chữ bên trái = biến thiên sáng (không đều như vẽ code).
- Renderer Options > Shadow "casting box size" phủ cả cảnh nếu bóng bị cắt (V14).
- HDRI: `ADBE Light Env Atom` (Source) ✔ = layer ảnh HDRI; mặt trời thấp = bóng dài.

---

## 5. ELEMENT ĐẸP (thay element vẽ code phẳng)

### E1 · Kính khúc xạ "Vibrant Glass" (V07) ★
1. **Nguồn sáng trôi phía sau** (là toàn bộ sự sống của cảnh): elip Radial Gradient tím #A569BD → trong suốt (dùng `ADBE Ramp` radial trên solid + mask elip), Fast Box Blur 30, Glow radius 375 opacity thấp. Key vị trí trôi chậm chéo khung suốt cảnh.
2. **"base"**: chữ nhật bo góc (roundness 60–90), màu #48235C.
3. **"displacement source"** (ẩn): cùng hình (link Size/Position/Roundness bằng biểu thức), Inner Glow trắng 40 % (hoặc stroke trắng dày + blur), 2 × CC Light Sweep (Edge Intensity 100, Edge Thickness 5, Sweep Intensity thấp; bản 2 xoay xuống cạnh dưới), Fast Box Blur 4. **Precomp lớp này.**
4. **"displacement"** = adjustment cùng hình (dùng mask): Fast Box Blur 60 → Transform Scale 110 → Displacement Map (Map = precomp ở bước 3, H = Luminance **525**, V = Luminance **300** ở 2880).
5. **Rim light**: bản sao source, Add, opacity 20 %. **Outline**: stroke trắng 1,5–2 px, opacity 35 %.
6. **Nội dung trong kính**: base trắng + Inner Glow đen Multiply → nội dung dùng **Luma Matte** = base → chữ tối dần sát mép như nằm trong kính.
7. **Mở panel:** Size Y 0 → full, X 80 % → full (bỏ khoá tỉ lệ), Position đi lên, 12–16 khung, influence 85; overshoot nhỏ nhất có thể (gu Việt: không nảy).
```js
var dm = fxAdd(adjKinh, "ADBE Displacement Map", { "Max Horizontal Displacement": 525, "Max Vertical Displacement": 300 });
findP(dm, "Displacement Map Layer").setValue(comp.layer("KINH NGUON (precomp)").index);
// "Use For Horizontal/Vertical Displacement" = Luminance (giá trị dropdown: kiểm lại)
fxAdd(nguon, "CC Light Sweep", { "Edge Intensity": 100, "Edge Thickness": 5, "Sweep Intensity": 10, "Width": 300 });
rim.blendingMode = BlendingMode.ADD; rim.transform.opacity.setValue(20);
noiDung.setTrackMatte(baseMatte, TrackMatteType.LUMA);
```

### E2 · Kính mờ sau chữ, có chủ ý (V04)
- Chữ đè lên footage rối: adjustment Gaussian 60 (Repeat Edge Pixels) + mask chữ nhật bo góc ngay sau chữ, **cộng shape viền trắng 1,5 px cùng kích thước** (để thành thiết kế, không phải vá), Tint 2 màu lấy từ footage amount 20–30 %.
- Bản rẻ hơn khi không cần kính: Drop Shadow softness rất lớn, opacity cao, distance 0 (không ai thấy là bóng) hoặc elip đen 20 % feather lớn.

### E3 · Pill gradient + viền sáng chạy → xem T08.

### E4 · Nền sống: gradient trôi + lưới chấm + hạt
- 2–3 elip mờ tím (#6E3481, #A569BD, #48235C) Fast Box Blur 300+, vị trí trôi `wiggle(0.15, 120)` hoặc key chậm, trên nền #48235C; lưới chấm 10 % opacity; Noise 4–6 % (V05/V06). Nền là chỗ "sống" khi chữ đứng.

### E5 · Gradient nhiệt ôm theo hình (V18) — đổi sang dải tím
- Comp "GRADIENT": dải màu ngang chảy (tím đậm → tím → ngà → trắng → tím) bằng 4-Color Gradient / Gradient Ramp có điểm di chuyển + Turbulent Displace + Fast Box Blur 60 (Iterations 3, Repeat Edge Pixels).
- Comp "MAP": hình trắng (sao 4 cánh, logo X MagentX `BrandXSvg`, vòng tròn) Gaussian rất mạnh → bản đồ sáng mềm.
- Comp cuối: GRADIENT + `ADBE Time Displacement` (Layer = precomp MAP, Max Displacement Time 1,4 s, Time Resolution 30, Stretch Map to Fit) → viền nhiệt nhiều lớp màu ôm dáng hình; animate hình trong MAP thì màu chảy theo. Glow Threshold 80 %, Radius 105, Composite Behind.
- Dùng cho: logo reveal, icon "AI", quả cầu năng lượng, cảnh chốt. Rất hợp Apple/Higgsfield.

### E6 · Widget UI thành khối (V14)
- Precomp từng widget; tấm nền chữ nhật phía sau 3D, extrude 20–40 + bevel Convex; graphic Z = −1 (sát mặt trước) parent vào tấm nền; tấm nền Specular Shininess cao = bóng loáng; tắt Cast Shadows của graphic nếu bóng lạ; sàn + env light (4.6); camera orbit null quay 8–15°.
```js
comp.renderer = "ADBE Calder";
var go = tam.property("ADBE Extrsn Options Group");          // ✔ Geometry Options
go.property("ADBE Extrsn Depth").setValue(30);                // ✔
go.property("ADBE Bevel Styles").setValue(4);                 // ✔ matchName; 4 = Convex? kiểm lại thứ tự dropdown
go.property("ADBE Bevel Depth").setValue(6);                  // ✔
var mo = tam.property("ADBE Material Options Group");         // ✔
mo.property("ADBE Shininess Coefficient").setValue(60);       // ✔ Specular Shininess
mo.property("ADBE Specular Coefficient").setValue(70);        // ✔
graphic.property("ADBE Material Options Group").property("ADBE Accepts Lights").setValue(0); // ✔ giữ màu brand
```

### E7 · Chữ khối 3D, vật liệu theo mặt (V02) ✔
- Text 3D + Advanced 3D: Extrusion 80–180, Bevel Convex nhỏ (mép tròn bắt sáng).
- **Material Assignment ✔:** `ADBE3D Material Parade` > 4 mặt `ADBE3D Material Atom Intrin` (Front / Bevel / Side / Back), mỗi mặt có `ADBE3D Roughness`, `ADBE3D Metallic`, `ADBE3D Opacity`, `ADBE3D Emission` + `ADBE3D Emission Intensity`, `ADBE3D Mat Rand Offset` (Randomize Offset: mỗi chữ texture lệch nhau, mới ở 27).
- Công thức đẹp cho palette tím: Front ngà #F6ECFA roughness 25, Side tím #6E3481 metallic 40, Bevel emission tím nhạt intensity nhỏ (viền tự sáng), env light ngược.
- Vàng kim / kim loại: Specular Shininess 100 (V02). Viền rỗng: Front Opacity 0 + Back Opacity 0.
```js
var mp = chu.property("ADBE3D Material Parade");
for (var i = 1; i <= mp.numProperties; i++) {
	var m = mp.property(i);                                   // Front, Bevel, Side, Back
	if (m.name == "Side") { m.property("ADBE3D Metallic").setValue(40); m.property("ADBE3D Roughness").setValue(35); }
	if (m.name == "Bevel") { m.property("ADBE3D Emission Intensity").setValue(15); }
}
```

### E8 · Rim + outline mảnh cho mọi thẻ
- Rim: bản sao hình, Add 15–20 %, Inner Glow/stroke mờ trắng. Outline: 1,5–2 px trắng 30–40 %. Hai thứ này làm thẻ hết "phẳng code".

### E9 · Bóng đổ mềm nhiều lớp (đề xuất của mình, gộp từ V04 + V14, chưa có trong video nào nguyên văn)
- 3 lớp Drop Shadow trên cùng thẻ, màu #1E0E28 (tím rất đậm, không đen tuyền), Direction 180, distance tăng dần: (12 px, softness 18, 22 %) + (40, 70, 14 %) + (110, 220, 8 %). Thẻ nổi khỏi nền mà không bẩn.

### E10 · Hạt + vi DOF hoàn thiện (V05)
- Noise 4–6 % (hoặc grain overlay), Camera Lens Blur dùng Fractal Noise làm blur map tối đa 6 px = DOF vi mô làm hình đỡ "sắc kiểu vector".

### E11 · Sao 4 cánh lấp lánh → xem T23.

### E12 · Đĩa / thẻ 3D có chữ hai mặt (V10)
- Shape Advanced 3D extrude 15; tiêu đề (precomp) Z −1 trên mặt trước, bản sao Z = độ dày + 1 với Flip Horizontal ở mặt sau, parent vào đĩa; Anchor X lệch để xếp vòng (kết hợp T22).

---

## 6. PRESET AE CÓ SẴN ĐÁNG DÙNG (chỉ đọc tên file; chưa xem hình, **soát bằng `saveFrameToPng` trước khi dùng**)

Thư mục: `C:\Program Files\Adobe\Adobe After Effects 2027\Support Files\Presets\` (Text 300 file, Behaviors 27, Transitions 51, Backgrounds 24, Synthetics 11, Shapes 58, Adobe Express 27).

**Áp bằng script** (mẫu đã chạy trong `5_12\_AE\script\jsx\_dbg.jsx`):
```js
var PR = Folder.appPackage.fsName + "/Presets/";   // = ...\Support Files (kiểm lại); dự phòng đường dẫn tuyệt đối ở trên
function preset(l, rel, f0) {
	var c = l.containingComp;
	for (var i = 1; i <= c.numLayers; i++) c.layer(i).selected = false;
	l.selected = true;                 // applyPreset áp cho MỌI layer đang chọn; không chọn gì thì tạo solid mới
	c.time = F(f0);                    // key của preset bắt đầu ở thời điểm hiện tại của comp
	l.applyPreset(new File(PR + rel + ".ffx"));
}
preset(t, "Text/Blurs/Blur In By Word", 30);
```
- Sau khi áp: đổi thời lượng bằng cách dời key Offset (đọc `keyTime`, đặt lại), đổi influence theo bảng T25, xoá thuộc tính thừa. Preset gốc thường dùng ease mặc định 33 % = "noob" (V08): luôn chỉnh lại.

**Nên dùng (gu clean):**
| Nhóm | Preset | Ghi chú |
|---|---|---|
| Text/Blurs | Blur In By Word · Blur and Fade In · Blur and Fade Out · Foggy In | thay pop; chỉnh blur theo 2880 |
| Text/Animate In | Fade Up Words · Fade Up Characters · Slide Up By Word · Straight In By Word · Smooth Move In · Slow Fade On · Typewriter · Blinking Cursor Typewriter Console | khung cho T01/T02/T17 |
| Text/Animate Out | Fade Out By Character · Fade Out Slow · Slide Out By Line | thoát |
| Text/Tracking | Shift In By Tracking · Shift Out By Tracking · Increase Tracking · Decrease Tracking · Contract · Extend | T11 |
| Text/Scale | Scale In By Word · Zoom Forward · Zoom Away | dùng nhẹ, không nảy |
| Text/3D Text | 3D Basic Position Z Cascade In · 3D Basic Rotate X Cascade In · 3D Flip In Rotate X · 3D Flip Out Rotate X · 3D Fly In From Behind Camera · 3D Resolve Position In · 3D Rotate in by Character X | khung cho T19/T20 |
| Text/Multi-Line | Straight In Multi-Line · Fly In By Words | đoạn nhiều dòng |
| Text/Expressions | Word List Highlight · Cycle Word List · 2D Text Box (Mask & Effects) | gần T07, T08 |
| Text/Number Counters | Percentage Counter Monospaced · Currency Counter Monospaced | số liệu thật (không bịa số) |
| Text/Fill and Stroke | Fill Color Wipe · Stroke Ease Down | T24 |
| Behaviors | Drift Over Time · Trim Paths - at layer in · Fade In+Out - frames · Wiggle - position (rất nhỏ) | trôi khi giữ (T14) |
| Adobe Express/Looping | Breathe Loop · Bob Loop | thở nhẹ cho element đứng |
| Transitions - Dissolves | Fade - overexposed · Fade - flash to white · Dissolve - vapor | chuyển cảnh mềm |
| Transitions - Movement | Stretch & Blur · Scale - Cardinal | chuyển cụm |
| Transitions - Wipes | Linear Wipe · Inky Linear Wipe · Clock Wipe · Radial Wipe - Cardinal | lộ thẻ, vòng tiến độ |
| Synthetics / Backgrounds | Holographic Foil · Chip Foil · Gold Ambiance · Silk · Sweeping Curves · Rose Light · Fog Lights | texture cho vật liệu 3D (E7) hoặc nền, đổi màu về tím |

**Tránh (sai gu MagentX):** Pop Buzz Words, Raining Characters, Spasm, Lets Dance, Bounce/Bungee/Yo-Yo, Six-Shooter, Opacity Flicker, Blur Glitch, Glitchy Text Decoder, Anime Speed Lines, Pixelated, Card Wipe pixelstorm, Wiggle - gelatin.

Bộ preset Jake In Motion (Peekaboo, Smooth Scale…) đã có ở `G:\Duc Viet\setup\CLAUDE\ae-plugins\presets\JakeInMotion_TextAnimators\` và đã đo cấu trúc trong dự án 5_12 (`D:\viet-work\5_12\ae\jim_dump.txt`).

---

## 7. GỢI Ý ÁP VÀO TALKING-HEAD 4:3 TÍM (khung, không phải luật)

| Nhịp trong video | Kỹ thuật | Ghi chú |
|---|---|---|
| Hook câu đầu | T19 hoặc T01 + T06 (1 từ Playfair) + T23 ở từ chốt | 1 cú loé duy nhất |
| Câu nói thường | T02 + T03 + T24, thoát T04 | chữ ngà, từ nhấn tím |
| Từ khoá / tên tính năng | T08 pill + T07 highlight | camera MG zoom nhẹ vào pill |
| Liệt kê 3–5 ý | T21 camera bay giữa cụm 3D + DOF | A-roll để 2D, camera chỉ ảnh hưởng MG |
| Đổi ý / so sánh | T16 morph hoặc T20 lật chữ | từ cùng độ dài |
| Chuyển câu liền mạch | T13 match cut + lật nền ngà ↔ tím | cắt đúng khung |
| Thẻ UI / kết quả | E1 kính + E6 khối + E9 bóng + E4 nền sống | không thẻ phẳng |
| Cảnh chốt / logo | E5 gradient nhiệt + T23 sao | X MagentX dùng `BrandXSvg` |

Luôn soát: chữ không đè mặt ở mọi khung (kể cả khung giữa chuyển động), không khung đứng chết (T14), mỗi hiệu ứng trả lời được "để làm gì".
