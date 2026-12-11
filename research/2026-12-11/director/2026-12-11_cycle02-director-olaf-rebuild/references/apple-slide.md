# Olaf Apple Slide — cấu trúc đầy đủ (đọc từ preset gốc, 2026-12-11)

Dùng file này để AI dựng lại preset từ project trống. Thứ tự: (1) tạo text layer, (2) thêm effect điều khiển đúng tên, (3) với mỗi animator: thêm thuộc tính, thêm **Expression Selector**, dán expression Amount, đặt giá trị / expression của thuộc tính.

## Layer

- 3D layer: false
- Source Text: tracking -52, justification 7415 (7415 = center)

## Effect điều khiển (layer › Effects)

| Tên effect | matchName | Thuộc tính đã đổi |
|---|---|---|
| TA Delay | `ADBE Slider Control` | mặc định (0 / tắt) |
| TA Stagger | `ADBE Slider Control` | Slider=0.6 |
| TA Duration | `ADBE Slider Control` | Slider=9 |
| TA Blur | `ADBE Slider Control` | Slider=20 |
| TA Slide | `ADBE Slider Control` | Slider=40 |
| TA Exit | `ADBE Slider Control` | Slider=2 |
| TA Color | `ADBE Checkbox Control` | Checkbox=1 |
| TA From Right | `ADBE Checkbox Control` | mặc định (0 / tắt) |
| TA Color 1 | `ADBE Color Control` | Color=[0.5059, 0.3412, 0.7059, 1] |
| TA Color 2 | `ADBE Color Control` | Color=[0.8078, 0.6196, 0.8235, 1] |
| TA Color 3 | `ADBE Color Control` | Color=[0.6863, 0.8235, 0.8627, 1] |

## Text Animators (6)

### 1. TA Slide

Selector: **Expression Selector** (`ADBE Text Expressible Selector`)

- Based On (`ADBE Text Range Type2`) = 2
Amount expression (`ADBE Text Expressible Amount`):

```js
var fd = thisComp.frameDuration;
var sgRaw = effect("TA Stagger")(1).value;
var sg = Math.abs(sgRaw);
var flip = (effect("TA From Right")(1).value ? 1 : 0) !== (sgRaw < 0 ? 1 : 0);
var du = Math.max(effect("TA Duration")(1).value, 0.001);
var idx = flip ? Math.max(textTotal - textIndex, 0) : (textIndex - 1);
var t = (time - inPoint) / fd - effect("TA Delay")(1).value - idx * sg;
function cl(x){ return Math.min(Math.max(x, 0), 1); }
var k = 5;
var p = cl(t / (du * 3));
selectorValue * (1 - (1 - Math.exp(-k * p)) / (1 - Math.exp(-k)));
```


Thuộc tính (giá trị = trạng thái khi selector = 100 %):

| Thuộc tính | matchName | Giá trị | Expression |
|---|---|---|---|
| Position | `ADBE Text Position 3D` | [40, 0, 0] | có (xem dưới) |
| Tracking Amount | `ADBE Text Tracking Amount` | 4 | có (xem dưới) |

Position expression:

```js
[effect("TA Slide")(1).value, 0, 0];
```

Tracking Amount expression:

```js
effect("TA Slide")(1).value * 0.1;
```

### 2. TA Fade Blur

Selector: **Expression Selector** (`ADBE Text Expressible Selector`)

- Based On (`ADBE Text Range Type2`) = 2
Amount expression (`ADBE Text Expressible Amount`):

```js
var fd = thisComp.frameDuration;
var sgRaw = effect("TA Stagger")(1).value;
var sg = Math.abs(sgRaw);
var flip = (effect("TA From Right")(1).value ? 1 : 0) !== (sgRaw < 0 ? 1 : 0);
var du = Math.max(effect("TA Duration")(1).value, 0.001);
var idx = flip ? Math.max(textTotal - textIndex, 0) : (textIndex - 1);
var t = (time - inPoint) / fd - effect("TA Delay")(1).value - idx * sg;
function cl(x){ return Math.min(Math.max(x, 0), 1); }
var p = cl(t / du);
selectorValue * Math.pow(1 - p, 3);
```


Thuộc tính (giá trị = trạng thái khi selector = 100 %):

| Thuộc tính | matchName | Giá trị | Expression |
|---|---|---|---|
| Opacity | `ADBE Text Opacity` | 0 |  |
| Blur | `ADBE Text Blur` | [20, 20] | có (xem dưới) |

Blur expression:

```js
var b = effect("TA Blur")(1).value; [b, b];
```

### 3. TA Color 3

Selector: **Expression Selector** (`ADBE Text Expressible Selector`)

- Based On (`ADBE Text Range Type2`) = 2
Amount expression (`ADBE Text Expressible Amount`):

```js
var fd = thisComp.frameDuration;
var sgRaw = effect("TA Stagger")(1).value;
var sg = Math.abs(sgRaw);
var flip = (effect("TA From Right")(1).value ? 1 : 0) !== (sgRaw < 0 ? 1 : 0);
var du = Math.max(effect("TA Duration")(1).value, 0.001);
var idx = flip ? Math.max(textTotal - textIndex, 0) : (textIndex - 1);
var t = (time - inPoint) / fd - effect("TA Delay")(1).value - idx * sg;
function cl(x){ return Math.min(Math.max(x, 0), 1); }
var p = cl(t / (du * 1.2));
var m1 = 0.2, m2 = 0.45;
function sm(x){ x = cl(x); return x * x * (3 - 2 * x); }
var a = 0;
a = p < m2 ? 1 : 1 - sm((p - m2) / (1 - m2));
selectorValue * a * (effect("TA Color")(1).value ? 1 : 0);
```


Thuộc tính (giá trị = trạng thái khi selector = 100 %):

| Thuộc tính | matchName | Giá trị | Expression |
|---|---|---|---|
| Fill Color | `ADBE Text Fill Color` | [0.6863, 0.8235, 0.8627, 1] | có (xem dưới) |

Fill Color expression:

```js
effect("TA Color 3")(1).value;
```

### 4. TA Color 2

Selector: **Expression Selector** (`ADBE Text Expressible Selector`)

- Based On (`ADBE Text Range Type2`) = 2
Amount expression (`ADBE Text Expressible Amount`):

```js
var fd = thisComp.frameDuration;
var sgRaw = effect("TA Stagger")(1).value;
var sg = Math.abs(sgRaw);
var flip = (effect("TA From Right")(1).value ? 1 : 0) !== (sgRaw < 0 ? 1 : 0);
var du = Math.max(effect("TA Duration")(1).value, 0.001);
var idx = flip ? Math.max(textTotal - textIndex, 0) : (textIndex - 1);
var t = (time - inPoint) / fd - effect("TA Delay")(1).value - idx * sg;
function cl(x){ return Math.min(Math.max(x, 0), 1); }
var p = cl(t / (du * 1.2));
var m1 = 0.2, m2 = 0.45;
function sm(x){ x = cl(x); return x * x * (3 - 2 * x); }
var a = 0;
a = p < m1 ? 1 : (p < m2 ? 1 - sm((p - m1) / (m2 - m1)) : 0);
selectorValue * a * (effect("TA Color")(1).value ? 1 : 0);
```


Thuộc tính (giá trị = trạng thái khi selector = 100 %):

| Thuộc tính | matchName | Giá trị | Expression |
|---|---|---|---|
| Fill Color | `ADBE Text Fill Color` | [0.8078, 0.6196, 0.8235, 1] | có (xem dưới) |

Fill Color expression:

```js
effect("TA Color 2")(1).value;
```

### 5. TA Color 1

Selector: **Expression Selector** (`ADBE Text Expressible Selector`)

- Based On (`ADBE Text Range Type2`) = 2
Amount expression (`ADBE Text Expressible Amount`):

```js
var fd = thisComp.frameDuration;
var sgRaw = effect("TA Stagger")(1).value;
var sg = Math.abs(sgRaw);
var flip = (effect("TA From Right")(1).value ? 1 : 0) !== (sgRaw < 0 ? 1 : 0);
var du = Math.max(effect("TA Duration")(1).value, 0.001);
var idx = flip ? Math.max(textTotal - textIndex, 0) : (textIndex - 1);
var t = (time - inPoint) / fd - effect("TA Delay")(1).value - idx * sg;
function cl(x){ return Math.min(Math.max(x, 0), 1); }
var p = cl(t / (du * 1.2));
var m1 = 0.2, m2 = 0.45;
function sm(x){ x = cl(x); return x * x * (3 - 2 * x); }
var a = 0;
a = p < m1 ? 1 - sm(p / m1) : 0;
selectorValue * a * (effect("TA Color")(1).value ? 1 : 0);
```


Thuộc tính (giá trị = trạng thái khi selector = 100 %):

| Thuộc tính | matchName | Giá trị | Expression |
|---|---|---|---|
| Fill Color | `ADBE Text Fill Color` | [0.5059, 0.3412, 0.7059, 1] | có (xem dưới) |

Fill Color expression:

```js
effect("TA Color 1")(1).value;
```

### 6. TA Exit

Selector: **Expression Selector** (`ADBE Text Expressible Selector`)

- Based On (`ADBE Text Range Type2`) = 2
Amount expression (`ADBE Text Expressible Amount`):

```js
var fd = thisComp.frameDuration;
var ex = effect("TA Exit")(1).value;
var q = ex > 0 ? Math.min(Math.max((time - (outPoint - ex * fd)) / (ex * fd), 0), 1) : 0;
selectorValue * q;
```


Thuộc tính (giá trị = trạng thái khi selector = 100 %):

| Thuộc tính | matchName | Giá trị | Expression |
|---|---|---|---|
| Opacity | `ADBE Text Opacity` | 0 |  |
