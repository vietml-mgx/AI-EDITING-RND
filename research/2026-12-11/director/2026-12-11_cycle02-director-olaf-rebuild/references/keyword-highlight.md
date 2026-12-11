# Olaf Keyword Highlight — cấu trúc đầy đủ (đọc từ preset gốc, 2026-12-11)

Dùng file này để AI dựng lại preset từ project trống. Thứ tự: (1) tạo text layer, (2) thêm effect điều khiển đúng tên, (3) với mỗi animator: thêm thuộc tính, thêm **Expression Selector**, dán expression Amount, đặt giá trị / expression của thuộc tính.

## Layer

- 3D layer: false
- Source Text: tracking -52, justification 7415 (7415 = center)
- More Options › Anchor Point Grouping (`ADBE Text Anchor Point Option`) = 2
- More Options › Grouping Alignment (`ADBE Text Anchor Point Align`) = [0, -50]

## Effect điều khiển (layer › Effects)

| Tên effect | matchName | Thuộc tính đã đổi |
|---|---|---|
| TA Word # | `ADBE Slider Control` | Slider=4 |
| TA Word Count | `ADBE Slider Control` | Slider=2 |
| TA Accent Color | `ADBE Color Control` | Color=[0.6157, 0.5765, 1, 1] |
| TA Dim Others | `ADBE Slider Control` | Slider=55 |
| TA Lift | `ADBE Slider Control` | Slider=10 |
| TA Keyword Scale | `ADBE Slider Control` | Slider=106 |
| TA Highlight Delay | `ADBE Slider Control` | Slider=24 |
| TA Highlight Duration | `ADBE Slider Control` | Slider=14 |
| TA Duration | `ADBE Slider Control` | Slider=16 |
| TA Stagger | `ADBE Slider Control` | Slider=3 |
| TA Delay | `ADBE Slider Control` | mặc định (0 / tắt) |
| TA Exit | `ADBE Slider Control` | Slider=10 |
| TA Reverse Order | `ADBE Checkbox Control` | mặc định (0 / tắt) |
| TA Glow Intensity | `ADBE Slider Control` | Slider=1.2 |
| TA Glow Radius | `ADBE Slider Control` | Slider=40 |
| Keyword Glow | `ADBE Glo2` | Glow Based On=1; Glow Threshold=184.875 (expr); Glow Radius=40 (expr); Glow Intensity=0 (expr); Glow Colors=2; Color A=[0.6157, 0.5765, 1, 1] (expr); Color B=[0.6157, 0.5765, 1, 1] (expr) |

## Text Animators (3)

### 1. Intro Rise

Selector: **Expression Selector** (`ADBE Text Expressible Selector`)

- Based On (`ADBE Text Range Type2`) = 3
Amount expression (`ADBE Text Expressible Amount`):

```js
var fd = thisComp.frameDuration;
var du = Math.max(effect("TA Duration")(1).value, 0.001);
var sg = effect("TA Stagger")(1).value;
var dl = effect("TA Delay")(1).value;
var ex = effect("TA Exit")(1).value;
var rv = effect("TA Reverse Order")(1).value;
var idx = rv ? Math.max(textTotal - textIndex, 0) : (textIndex - 1);
var tl = (time - inPoint) / fd - dl;
var t = tl - idx * sg;
function cl(x){ return Math.min(Math.max(x, 0), 1); }
function eo(p){ p = cl(p); return (1 - Math.pow(2, -10 * p)) / (1 - Math.pow(2, -10)); }
function io(p){ p = cl(p); return p * p * (3 - 2 * p); }
var q = ex > 0 ? cl(((time - outPoint) / fd + ex - (textTotal - 1 - idx) * sg * 0.5) / Math.max(ex * 0.6, 1)) : 0;
var kw = Math.round(effect("TA Word #")(1).value) - 1;
var cnt = Math.max(Math.round(effect("TA Word Count")(1).value), 1);
var isKw = (textIndex - 1) >= kw && (textIndex - 1) < kw + cnt;
var h = eo((tl - effect("TA Highlight Delay")(1).value) / Math.max(effect("TA Highlight Duration")(1).value, 1));
h = h * (1 - q);
selectorValue * Math.max(1 - eo(t / du), q);
```


Thuộc tính (giá trị = trạng thái khi selector = 100 %):

| Thuộc tính | matchName | Giá trị | Expression |
|---|---|---|---|
| Position | `ADBE Text Position 3D` | [0, 40, 0] |  |
| Opacity | `ADBE Text Opacity` | 0 |  |
| Blur | `ADBE Text Blur` | [0, 8] |  |

### 2. Dim Others

Selector: **Expression Selector** (`ADBE Text Expressible Selector`)

- Based On (`ADBE Text Range Type2`) = 3
Amount expression (`ADBE Text Expressible Amount`):

```js
var fd = thisComp.frameDuration;
var du = Math.max(effect("TA Duration")(1).value, 0.001);
var sg = effect("TA Stagger")(1).value;
var dl = effect("TA Delay")(1).value;
var ex = effect("TA Exit")(1).value;
var rv = effect("TA Reverse Order")(1).value;
var idx = rv ? Math.max(textTotal - textIndex, 0) : (textIndex - 1);
var tl = (time - inPoint) / fd - dl;
var t = tl - idx * sg;
function cl(x){ return Math.min(Math.max(x, 0), 1); }
function eo(p){ p = cl(p); return (1 - Math.pow(2, -10 * p)) / (1 - Math.pow(2, -10)); }
function io(p){ p = cl(p); return p * p * (3 - 2 * p); }
var q = ex > 0 ? cl(((time - outPoint) / fd + ex - (textTotal - 1 - idx) * sg * 0.5) / Math.max(ex * 0.6, 1)) : 0;
var kw = Math.round(effect("TA Word #")(1).value) - 1;
var cnt = Math.max(Math.round(effect("TA Word Count")(1).value), 1);
var isKw = (textIndex - 1) >= kw && (textIndex - 1) < kw + cnt;
var h = eo((tl - effect("TA Highlight Delay")(1).value) / Math.max(effect("TA Highlight Duration")(1).value, 1));
h = h * (1 - q);
selectorValue * (isKw ? 0 : h);
```


Thuộc tính (giá trị = trạng thái khi selector = 100 %):

| Thuộc tính | matchName | Giá trị | Expression |
|---|---|---|---|
| Opacity | `ADBE Text Opacity` | 45 | có (xem dưới) |

Opacity expression:

```js
100 - effect("TA Dim Others")(1).value
```

### 3. Keyword Highlight

Selector: **Expression Selector** (`ADBE Text Expressible Selector`)

- Based On (`ADBE Text Range Type2`) = 3
Amount expression (`ADBE Text Expressible Amount`):

```js
var fd = thisComp.frameDuration;
var du = Math.max(effect("TA Duration")(1).value, 0.001);
var sg = effect("TA Stagger")(1).value;
var dl = effect("TA Delay")(1).value;
var ex = effect("TA Exit")(1).value;
var rv = effect("TA Reverse Order")(1).value;
var idx = rv ? Math.max(textTotal - textIndex, 0) : (textIndex - 1);
var tl = (time - inPoint) / fd - dl;
var t = tl - idx * sg;
function cl(x){ return Math.min(Math.max(x, 0), 1); }
function eo(p){ p = cl(p); return (1 - Math.pow(2, -10 * p)) / (1 - Math.pow(2, -10)); }
function io(p){ p = cl(p); return p * p * (3 - 2 * p); }
var q = ex > 0 ? cl(((time - outPoint) / fd + ex - (textTotal - 1 - idx) * sg * 0.5) / Math.max(ex * 0.6, 1)) : 0;
var kw = Math.round(effect("TA Word #")(1).value) - 1;
var cnt = Math.max(Math.round(effect("TA Word Count")(1).value), 1);
var isKw = (textIndex - 1) >= kw && (textIndex - 1) < kw + cnt;
var h = eo((tl - effect("TA Highlight Delay")(1).value) / Math.max(effect("TA Highlight Duration")(1).value, 1));
h = h * (1 - q);
selectorValue * (isKw ? h : 0);
```


Thuộc tính (giá trị = trạng thái khi selector = 100 %):

| Thuộc tính | matchName | Giá trị | Expression |
|---|---|---|---|
| Position | `ADBE Text Position 3D` | [0, -10, 0] | có (xem dưới) |
| Scale | `ADBE Text Scale 3D` | [106, 106, 100] | có (xem dưới) |
| Fill Color | `ADBE Text Fill Color` | [0.6157, 0.5765, 1, 1] | có (xem dưới) |

Position expression:

```js
[0, -effect("TA Lift")(1).value, 0]
```

Scale expression:

```js
var s = effect("TA Keyword Scale")(1).value; [s, s, 100];
```

Fill Color expression:

```js
effect("TA Accent Color")(1).value
```
