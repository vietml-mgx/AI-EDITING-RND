# Olaf Gravity Drop — cấu trúc đầy đủ (đọc từ preset gốc, 2026-12-11)

Dùng file này để AI dựng lại preset từ project trống. Thứ tự: (1) tạo text layer, (2) thêm effect điều khiển đúng tên, (3) với mỗi animator: thêm thuộc tính, thêm **Expression Selector**, dán expression Amount, đặt giá trị / expression của thuộc tính.

## Layer

- 3D layer: false
- Source Text: tracking -52, justification 7415 (7415 = center)

## Effect điều khiển (layer › Effects)

| Tên effect | matchName | Thuộc tính đã đổi |
|---|---|---|
| TA Fall | `ADBE Slider Control` | Slider=11 |
| TA Stagger | `ADBE Slider Control` | Slider=1.6 |
| TA Delay | `ADBE Slider Control` | mặc định (0 / tắt) |
| TA Drop Height | `ADBE Slider Control` | Slider=600 |
| TA Bounce Height | `ADBE Slider Control` | Slider=110 |
| TA Bounce Speed | `ADBE Slider Control` | Slider=7 |
| TA Bounce Damping | `ADBE Slider Control` | Slider=6 |
| TA Spin | `ADBE Slider Control` | Slider=18 |
| TA Squash | `ADBE Slider Control` | Slider=22 |
| TA Exit | `ADBE Slider Control` | Slider=12 |
| TA Reverse Order | `ADBE Checkbox Control` | mặc định (0 / tắt) |

## Text Animators (6)

### 1. Gravity Fall

Selector: **Expression Selector** (`ADBE Text Expressible Selector`)

Amount expression (`ADBE Text Expressible Amount`):

```js
var fd = thisComp.frameDuration;
var T = Math.max(effect("TA Fall")(1).value, 1);
var sg = effect("TA Stagger")(1).value;
var dl = effect("TA Delay")(1).value;
var ex = effect("TA Exit")(1).value;
var rv = effect("TA Reverse Order")(1).value;
var idx = rv ? Math.max(textTotal - textIndex, 0) : (textIndex - 1);
var t = (time - inPoint) / fd - dl - idx * sg;
function cl(x){ return Math.min(Math.max(x, 0), 1); }
var b = t - T;
var q = ex > 0 ? cl(((time - outPoint) / fd + ex - idx * sg * 0.5) / Math.max(ex * 0.7, 1)) : 0;
var k = cl(t / T);
selectorValue * (t <= 0 ? 1 : 1 - k * k);
```


Thuộc tính (giá trị = trạng thái khi selector = 100 %):

| Thuộc tính | matchName | Giá trị | Expression |
|---|---|---|---|
| Position | `ADBE Text Position 3D` | [0, -600, 0] | có (xem dưới) |

Position expression:

```js
[0, -effect("TA Drop Height")(1).value, 0]
```

### 2. Gravity Bounce

Selector: **Expression Selector** (`ADBE Text Expressible Selector`)

Amount expression (`ADBE Text Expressible Amount`):

```js
var fd = thisComp.frameDuration;
var T = Math.max(effect("TA Fall")(1).value, 1);
var sg = effect("TA Stagger")(1).value;
var dl = effect("TA Delay")(1).value;
var ex = effect("TA Exit")(1).value;
var rv = effect("TA Reverse Order")(1).value;
var idx = rv ? Math.max(textTotal - textIndex, 0) : (textIndex - 1);
var t = (time - inPoint) / fd - dl - idx * sg;
function cl(x){ return Math.min(Math.max(x, 0), 1); }
var b = t - T;
var q = ex > 0 ? cl(((time - outPoint) / fd + ex - idx * sg * 0.5) / Math.max(ex * 0.7, 1)) : 0;
var bp = Math.max(effect("TA Bounce Speed")(1).value, 1);
var dm = effect("TA Bounce Damping")(1).value;
var a = b > 0 ? Math.abs(Math.sin(b / bp * Math.PI)) * Math.exp(-dm * b * fd) : 0;
selectorValue * a;
```


Thuộc tính (giá trị = trạng thái khi selector = 100 %):

| Thuộc tính | matchName | Giá trị | Expression |
|---|---|---|---|
| Position | `ADBE Text Position 3D` | [0, -110, 0] | có (xem dưới) |

Position expression:

```js
[0, -effect("TA Bounce Height")(1).value, 0]
```

### 3. Gravity Spin

Selector: **Expression Selector** (`ADBE Text Expressible Selector`)

Amount expression (`ADBE Text Expressible Amount`):

```js
var fd = thisComp.frameDuration;
var T = Math.max(effect("TA Fall")(1).value, 1);
var sg = effect("TA Stagger")(1).value;
var dl = effect("TA Delay")(1).value;
var ex = effect("TA Exit")(1).value;
var rv = effect("TA Reverse Order")(1).value;
var idx = rv ? Math.max(textTotal - textIndex, 0) : (textIndex - 1);
var t = (time - inPoint) / fd - dl - idx * sg;
function cl(x){ return Math.min(Math.max(x, 0), 1); }
var b = t - T;
var q = ex > 0 ? cl(((time - outPoint) / fd + ex - idx * sg * 0.5) / Math.max(ex * 0.7, 1)) : 0;
var s = (idx % 2) ? 1 : -1;
selectorValue * s * (t <= 0 ? 1 : Math.max(0, 1 - t / T));
```


Thuộc tính (giá trị = trạng thái khi selector = 100 %):

| Thuộc tính | matchName | Giá trị | Expression |
|---|---|---|---|
| Rotation | `ADBE Text Rotation` | 18 | có (xem dưới) |

Rotation expression:

```js
effect("TA Spin")(1).value
```

### 4. Impact Squash

Selector: **Expression Selector** (`ADBE Text Expressible Selector`)

Amount expression (`ADBE Text Expressible Amount`):

```js
var fd = thisComp.frameDuration;
var T = Math.max(effect("TA Fall")(1).value, 1);
var sg = effect("TA Stagger")(1).value;
var dl = effect("TA Delay")(1).value;
var ex = effect("TA Exit")(1).value;
var rv = effect("TA Reverse Order")(1).value;
var idx = rv ? Math.max(textTotal - textIndex, 0) : (textIndex - 1);
var t = (time - inPoint) / fd - dl - idx * sg;
function cl(x){ return Math.min(Math.max(x, 0), 1); }
var b = t - T;
var q = ex > 0 ? cl(((time - outPoint) / fd + ex - idx * sg * 0.5) / Math.max(ex * 0.7, 1)) : 0;
var bp = Math.max(effect("TA Bounce Speed")(1).value, 1);
var dm = effect("TA Bounce Damping")(1).value;
var a = 0;
if (b >= 0) {
  var ph = (b % bp) / bp;
  var near = Math.min(ph, 1 - ph) * bp;
  a = Math.exp(-near * 0.9) * Math.exp(-dm * b * fd);
}
selectorValue * a;
```


Thuộc tính (giá trị = trạng thái khi selector = 100 %):

| Thuộc tính | matchName | Giá trị | Expression |
|---|---|---|---|
| Scale | `ADBE Text Scale 3D` | [122, 78, 100] | có (xem dưới) |

Scale expression:

```js
var s = effect("TA Squash")(1).value; [100 + s, 100 - s, 100];
```

### 5. Gravity Visibility

Selector: **Expression Selector** (`ADBE Text Expressible Selector`)

Amount expression (`ADBE Text Expressible Amount`):

```js
var fd = thisComp.frameDuration;
var T = Math.max(effect("TA Fall")(1).value, 1);
var sg = effect("TA Stagger")(1).value;
var dl = effect("TA Delay")(1).value;
var ex = effect("TA Exit")(1).value;
var rv = effect("TA Reverse Order")(1).value;
var idx = rv ? Math.max(textTotal - textIndex, 0) : (textIndex - 1);
var t = (time - inPoint) / fd - dl - idx * sg;
function cl(x){ return Math.min(Math.max(x, 0), 1); }
var b = t - T;
var q = ex > 0 ? cl(((time - outPoint) / fd + ex - idx * sg * 0.5) / Math.max(ex * 0.7, 1)) : 0;
selectorValue * (t < 0 ? 1 : 0);
```


Thuộc tính (giá trị = trạng thái khi selector = 100 %):

| Thuộc tính | matchName | Giá trị | Expression |
|---|---|---|---|
| Opacity | `ADBE Text Opacity` | 0 |  |

### 6. Gravity Exit

Selector: **Expression Selector** (`ADBE Text Expressible Selector`)

Amount expression (`ADBE Text Expressible Amount`):

```js
var fd = thisComp.frameDuration;
var T = Math.max(effect("TA Fall")(1).value, 1);
var sg = effect("TA Stagger")(1).value;
var dl = effect("TA Delay")(1).value;
var ex = effect("TA Exit")(1).value;
var rv = effect("TA Reverse Order")(1).value;
var idx = rv ? Math.max(textTotal - textIndex, 0) : (textIndex - 1);
var t = (time - inPoint) / fd - dl - idx * sg;
function cl(x){ return Math.min(Math.max(x, 0), 1); }
var b = t - T;
var q = ex > 0 ? cl(((time - outPoint) / fd + ex - idx * sg * 0.5) / Math.max(ex * 0.7, 1)) : 0;
selectorValue * q * q;
```


Thuộc tính (giá trị = trạng thái khi selector = 100 %):

| Thuộc tính | matchName | Giá trị | Expression |
|---|---|---|---|
| Position | `ADBE Text Position 3D` | [0, 900, 0] | có (xem dưới) |
| Rotation | `ADBE Text Rotation` | -25.2 | có (xem dưới) |

Position expression:

```js
[0, effect("TA Drop Height")(1).value * 1.5, 0]
```

Rotation expression:

```js
-effect("TA Spin")(1).value * 1.4
```
