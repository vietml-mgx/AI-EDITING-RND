# Olaf 3D Flip — cấu trúc đầy đủ (đọc từ preset gốc, 2026-12-11)

Dùng file này để AI dựng lại preset từ project trống. Thứ tự: (1) tạo text layer, (2) thêm effect điều khiển đúng tên, (3) với mỗi animator: thêm thuộc tính, thêm **Expression Selector**, dán expression Amount, đặt giá trị / expression của thuộc tính.

## Layer

- 3D layer: true
- Source Text: tracking -52, justification 7415 (7415 = center)
- More Options › Grouping Alignment (`ADBE Text Anchor Point Align`) = [0, -20]

## Effect điều khiển (layer › Effects)

| Tên effect | matchName | Thuộc tính đã đổi |
|---|---|---|
| TA Duration | `ADBE Slider Control` | Slider=18 |
| TA Stagger | `ADBE Slider Control` | Slider=1.5 |
| TA Delay | `ADBE Slider Control` | mặc định (0 / tắt) |
| TA Exit | `ADBE Slider Control` | Slider=10 |
| TA Reverse Order | `ADBE Checkbox Control` | mặc định (0 / tắt) |
| TA Angle | `ADBE Slider Control` | Slider=-100 |
| TA Rise | `ADBE Slider Control` | Slider=30 |
| TA Shade | `ADBE Slider Control` | Slider=60 |
| TA Blur | `ADBE Slider Control` | Slider=6 |

## Text Animators (2)

### 1. Flip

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
| Position | `ADBE Text Position 3D` | [0, 30, 0] | có (xem dưới) |
| X Rotation | `ADBE Text Rotation X` | -100 | có (xem dưới) |
| Fill Brightness | `ADBE Text Fill Brightness` | -60 | có (xem dưới) |
| Blur | `ADBE Text Blur` | [6, 6] | có (xem dưới) |

Position expression:

```js
[0, effect("TA Rise")(1).value, 0]
```

X Rotation expression:

```js
effect("TA Angle")(1).value
```

Fill Brightness expression:

```js
-effect("TA Shade")(1).value
```

Blur expression:

```js
var b = effect("TA Blur")(1).value; [b, b];
```

### 2. Flip Fade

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
selectorValue * Math.max(1 - cl(t / du * 3), q);
```


Thuộc tính (giá trị = trạng thái khi selector = 100 %):

| Thuộc tính | matchName | Giá trị | Expression |
|---|---|---|---|
| Opacity | `ADBE Text Opacity` | 0 |  |
