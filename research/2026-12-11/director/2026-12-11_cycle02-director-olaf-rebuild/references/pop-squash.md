# Olaf Pop Squash — cấu trúc đầy đủ (đọc từ preset gốc, 2026-12-11)

Dùng file này để AI dựng lại preset từ project trống. Thứ tự: (1) tạo text layer, (2) thêm effect điều khiển đúng tên, (3) với mỗi animator: thêm thuộc tính, thêm **Expression Selector**, dán expression Amount, đặt giá trị / expression của thuộc tính.

## Layer

- 3D layer: false
- Source Text: tracking -52, justification 7415 (7415 = center)
- More Options › Grouping Alignment (`ADBE Text Anchor Point Align`) = [0, -50]

## Effect điều khiển (layer › Effects)

| Tên effect | matchName | Thuộc tính đã đổi |
|---|---|---|
| TA Duration | `ADBE Slider Control` | Slider=16 |
| TA Stagger | `ADBE Slider Control` | Slider=1.4 |
| TA Delay | `ADBE Slider Control` | mặc định (0 / tắt) |
| TA Exit | `ADBE Slider Control` | Slider=10 |
| TA Reverse Order | `ADBE Checkbox Control` | mặc định (0 / tắt) |
| TA Bounce | `ADBE Slider Control` | Slider=2.6 |
| TA Rise | `ADBE Slider Control` | Slider=40 |

## Text Animators (4)

### 1. Pop Scale X

Selector: **Expression Selector** (`ADBE Text Expressible Selector`)

Amount expression (`ADBE Text Expressible Amount`):

```js
var fd = thisComp.frameDuration;
var du = Math.max(effect("TA Duration")(1).value, 0.001);
var sg = effect("TA Stagger")(1).value;
var dl = effect("TA Delay")(1).value;
var ex = effect("TA Exit")(1).value;
var rv = effect("TA Reverse Order")(1).value;
var idx = rv ? Math.max(textTotal - textIndex, 0) : (textIndex - 1);
var t = (time - inPoint) / fd - dl - idx * sg;
function cl(x){ return Math.min(Math.max(x, 0), 1); }
function eo(p){ p = cl(p); return (1 - Math.pow(2, -10 * p)) / (1 - Math.pow(2, -10)); }
function co(p){ p = cl(p); return 1 - Math.pow(1 - p, 3); }
function bo(p, s){ p = cl(p) - 1; return p * p * ((s + 1) * p + s) + 1; }
var q = ex > 0 ? cl(((time - outPoint) / fd + ex - (textTotal - 1 - idx) * sg * 0.5) / Math.max(ex * 0.6, 1)) : 0;
var a = 1 - bo(t / du, effect("TA Bounce")(1).value);
if (q > 0) a = Math.max(a, q);
selectorValue * a;
```


Thuộc tính (giá trị = trạng thái khi selector = 100 %):

| Thuộc tính | matchName | Giá trị | Expression |
|---|---|---|---|
| Scale | `ADBE Text Scale 3D` | [0, 100, 100] |  |

### 2. Pop Scale Y (lag)

Selector: **Expression Selector** (`ADBE Text Expressible Selector`)

Amount expression (`ADBE Text Expressible Amount`):

```js
var fd = thisComp.frameDuration;
var du = Math.max(effect("TA Duration")(1).value, 0.001);
var sg = effect("TA Stagger")(1).value;
var dl = effect("TA Delay")(1).value;
var ex = effect("TA Exit")(1).value;
var rv = effect("TA Reverse Order")(1).value;
var idx = rv ? Math.max(textTotal - textIndex, 0) : (textIndex - 1);
var t = (time - inPoint) / fd - dl - idx * sg;
function cl(x){ return Math.min(Math.max(x, 0), 1); }
function eo(p){ p = cl(p); return (1 - Math.pow(2, -10 * p)) / (1 - Math.pow(2, -10)); }
function co(p){ p = cl(p); return 1 - Math.pow(1 - p, 3); }
function bo(p, s){ p = cl(p) - 1; return p * p * ((s + 1) * p + s) + 1; }
var q = ex > 0 ? cl(((time - outPoint) / fd + ex - (textTotal - 1 - idx) * sg * 0.5) / Math.max(ex * 0.6, 1)) : 0;
var a = 1 - bo((t - 2.5) / du, effect("TA Bounce")(1).value * 1.25);
if (q > 0) a = Math.max(a, q);
selectorValue * a;
```


Thuộc tính (giá trị = trạng thái khi selector = 100 %):

| Thuộc tính | matchName | Giá trị | Expression |
|---|---|---|---|
| Scale | `ADBE Text Scale 3D` | [100, 0, 100] |  |

### 3. Pop Rise

Selector: **Expression Selector** (`ADBE Text Expressible Selector`)

Amount expression (`ADBE Text Expressible Amount`):

```js
var fd = thisComp.frameDuration;
var du = Math.max(effect("TA Duration")(1).value, 0.001);
var sg = effect("TA Stagger")(1).value;
var dl = effect("TA Delay")(1).value;
var ex = effect("TA Exit")(1).value;
var rv = effect("TA Reverse Order")(1).value;
var idx = rv ? Math.max(textTotal - textIndex, 0) : (textIndex - 1);
var t = (time - inPoint) / fd - dl - idx * sg;
function cl(x){ return Math.min(Math.max(x, 0), 1); }
function eo(p){ p = cl(p); return (1 - Math.pow(2, -10 * p)) / (1 - Math.pow(2, -10)); }
function co(p){ p = cl(p); return 1 - Math.pow(1 - p, 3); }
function bo(p, s){ p = cl(p) - 1; return p * p * ((s + 1) * p + s) + 1; }
var q = ex > 0 ? cl(((time - outPoint) / fd + ex - (textTotal - 1 - idx) * sg * 0.5) / Math.max(ex * 0.6, 1)) : 0;
selectorValue * Math.max(1 - eo(t / du), q);
```


Thuộc tính (giá trị = trạng thái khi selector = 100 %):

| Thuộc tính | matchName | Giá trị | Expression |
|---|---|---|---|
| Position | `ADBE Text Position 3D` | [0, 40, 0] | có (xem dưới) |

Position expression:

```js
[0, effect("TA Rise")(1).value, 0]
```

### 4. Pop Fade

Selector: **Expression Selector** (`ADBE Text Expressible Selector`)

Amount expression (`ADBE Text Expressible Amount`):

```js
var fd = thisComp.frameDuration;
var du = Math.max(effect("TA Duration")(1).value, 0.001);
var sg = effect("TA Stagger")(1).value;
var dl = effect("TA Delay")(1).value;
var ex = effect("TA Exit")(1).value;
var rv = effect("TA Reverse Order")(1).value;
var idx = rv ? Math.max(textTotal - textIndex, 0) : (textIndex - 1);
var t = (time - inPoint) / fd - dl - idx * sg;
function cl(x){ return Math.min(Math.max(x, 0), 1); }
function eo(p){ p = cl(p); return (1 - Math.pow(2, -10 * p)) / (1 - Math.pow(2, -10)); }
function co(p){ p = cl(p); return 1 - Math.pow(1 - p, 3); }
function bo(p, s){ p = cl(p) - 1; return p * p * ((s + 1) * p + s) + 1; }
var q = ex > 0 ? cl(((time - outPoint) / fd + ex - (textTotal - 1 - idx) * sg * 0.5) / Math.max(ex * 0.6, 1)) : 0;
selectorValue * Math.max(1 - cl(t / du * 4), q);
```


Thuộc tính (giá trị = trạng thái khi selector = 100 %):

| Thuộc tính | matchName | Giá trị | Expression |
|---|---|---|---|
| Opacity | `ADBE Text Opacity` | 0 |  |
