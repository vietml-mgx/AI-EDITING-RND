# Olaf Focus In — cấu trúc đầy đủ (đọc từ preset gốc, 2026-12-11)

Dùng file này để AI dựng lại preset từ project trống. Thứ tự: (1) tạo text layer, (2) thêm effect điều khiển đúng tên, (3) với mỗi animator: thêm thuộc tính, thêm **Expression Selector**, dán expression Amount, đặt giá trị / expression của thuộc tính.

## Layer

- 3D layer: false
- Source Text: tracking -52, justification 7415 (7415 = center)
- More Options › Grouping Alignment (`ADBE Text Anchor Point Align`) = [0, -50]

## Effect điều khiển (layer › Effects)

| Tên effect | matchName | Thuộc tính đã đổi |
|---|---|---|
| TA Duration | `ADBE Slider Control` | Slider=20 |
| TA Stagger | `ADBE Slider Control` | Slider=4 |
| TA Delay | `ADBE Slider Control` | mặc định (0 / tắt) |
| TA Exit | `ADBE Slider Control` | Slider=10 |
| TA Reverse Order | `ADBE Checkbox Control` | mặc định (0 / tắt) |
| TA Blur | `ADBE Slider Control` | Slider=18 |
| TA Scale | `ADBE Slider Control` | Slider=120 |
| TA Tracking | `ADBE Slider Control` | Slider=350 |

## Text Animators (1)

### 1. Focus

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
var t = (time - inPoint) / fd - dl - idx * sg;
function cl(x){ return Math.min(Math.max(x, 0), 1); }
function eo(p){ p = cl(p); return (1 - Math.pow(2, -10 * p)) / (1 - Math.pow(2, -10)); }
function co(p){ p = cl(p); return 1 - Math.pow(1 - p, 3); }
function bo(p, s){ p = cl(p) - 1; return p * p * ((s + 1) * p + s) + 1; }
var q = ex > 0 ? cl(((time - outPoint) / fd + ex - (textTotal - 1 - idx) * sg * 0.5) / Math.max(ex * 0.6, 1)) : 0;
selectorValue * Math.max(1 - co(t / du), q);
```


Thuộc tính (giá trị = trạng thái khi selector = 100 %):

| Thuộc tính | matchName | Giá trị | Expression |
|---|---|---|---|
| Scale | `ADBE Text Scale 3D` | [120, 120, 100] | có (xem dưới) |
| Opacity | `ADBE Text Opacity` | 0 |  |
| Tracking Amount | `ADBE Text Tracking Amount` | 350 | có (xem dưới) |
| Blur | `ADBE Text Blur` | [18, 18] | có (xem dưới) |

Scale expression:

```js
var s = effect("TA Scale")(1).value; [s, s, 100];
```

Tracking Amount expression:

```js
effect("TA Tracking")(1).value
```

Blur expression:

```js
var b = effect("TA Blur")(1).value; [b, b];
```
