# Olaf Gradient Flow — cấu trúc đầy đủ (đọc từ preset gốc, 2026-12-11)

Dùng file này để AI dựng lại preset từ project trống. Thứ tự: (1) tạo text layer, (2) thêm effect điều khiển đúng tên, (3) với mỗi animator: thêm thuộc tính, thêm **Expression Selector**, dán expression Amount, đặt giá trị / expression của thuộc tính.

## Layer

- 3D layer: false
- Source Text: tracking -52, justification 7415 (7415 = center)

## Effect điều khiển (layer › Effects)

| Tên effect | matchName | Thuộc tính đã đổi |
|---|---|---|
| TA Duration | `ADBE Slider Control` | Slider=18 |
| TA Stagger | `ADBE Slider Control` | Slider=1.2 |
| TA Delay | `ADBE Slider Control` | mặc định (0 / tắt) |
| TA Exit | `ADBE Slider Control` | Slider=10 |
| TA Reverse Order | `ADBE Checkbox Control` | mặc định (0 / tắt) |
| TA Speed | `ADBE Slider Control` | Slider=90 |
| TA Rise | `ADBE Slider Control` | Slider=40 |
| TA Color 1 | `ADBE Color Control` | Color=[1, 0.4784, 0.2392, 1] |
| TA Color 2 | `ADBE Color Control` | Color=[1, 0.2392, 0.5451, 1] |
| TA Color 3 | `ADBE Color Control` | Color=[0.5608, 0.4196, 1, 1] |
| TA Color 4 | `ADBE Color Control` | Color=[0.2392, 0.7216, 1, 1] |
| 4-Color Gradient | `ADBE 4ColorGradient` | Positions & Colors=undefined; Point 1=[489.4234, -1.4788] (expr); Color 1=[1, 0.4784, 0.2392, 1] (expr); Point 2=[-4.8775, 234.7258] (expr); Color 2=[1, 0.2392, 0.5451, 1] (expr); Point 3=[-499.1785, -1.4788] (expr); Color 3=[0.5608, 0.4196, 1, 1] (expr); Point 4=[-4.8775, -237.6833] (expr); Color 4=[0.2392, 0.7216, 1, 1] (expr); Color 4=undefined |

## Text Animators (1)

### 1. Flow Rise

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
| Opacity | `ADBE Text Opacity` | 0 |  |

Position expression:

```js
[0, effect("TA Rise")(1).value, 0]
```
