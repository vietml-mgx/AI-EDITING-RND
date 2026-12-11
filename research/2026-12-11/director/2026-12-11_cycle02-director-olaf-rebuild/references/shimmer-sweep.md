# Olaf Shimmer Sweep — cấu trúc đầy đủ (đọc từ preset gốc, 2026-12-11)

Dùng file này để AI dựng lại preset từ project trống. Thứ tự: (1) tạo text layer, (2) thêm effect điều khiển đúng tên, (3) với mỗi animator: thêm thuộc tính, thêm **Expression Selector**, dán expression Amount, đặt giá trị / expression của thuộc tính.

## Layer

- 3D layer: false
- Source Text: tracking -52, justification 7415 (7415 = center)
- More Options › Grouping Alignment (`ADBE Text Anchor Point Align`) = [0, -50]

## Effect điều khiển (layer › Effects)

| Tên effect | matchName | Thuộc tính đã đổi |
|---|---|---|
| TA Base Color | `ADBE Color Control` | Color=[0.4314, 0.4314, 0.4627, 1] |
| TA Sweep Duration | `ADBE Slider Control` | Slider=36 |
| TA Pause | `ADBE Slider Control` | Slider=24 |
| TA Band Width | `ADBE Slider Control` | Slider=4 |
| TA Lift | `ADBE Slider Control` | Slider=103 |
| TA Fade In | `ADBE Slider Control` | Slider=10 |
| TA Light Color | `ADBE Color Control` | Color=[1, 1, 1, 1] |

## Text Animators (3)

### 1. Shimmer Base Color

Selector: **Expression Selector** (`ADBE Text Expressible Selector`)

Amount expression (`ADBE Text Expressible Amount`):

```js
selectorValue;
```


Thuộc tính (giá trị = trạng thái khi selector = 100 %):

| Thuộc tính | matchName | Giá trị | Expression |
|---|---|---|---|
| Fill Color | `ADBE Text Fill Color` | [0.4314, 0.4314, 0.4627, 1] | có (xem dưới) |

Fill Color expression:

```js
effect("TA Base Color")(1).value
```

### 2. Shimmer Light

Selector: **Expression Selector** (`ADBE Text Expressible Selector`)

Amount expression (`ADBE Text Expressible Amount`):

```js
var fd = thisComp.frameDuration;
var sd = Math.max(effect("TA Sweep Duration")(1).value, 1);
var cyc = sd + Math.max(effect("TA Pause")(1).value, 0);
var tf = ((time - inPoint) / fd) % cyc;
var w = Math.max(effect("TA Band Width")(1).value, 0.5);
var p = Math.min(tf / sd, 1);
p = p * p * (3 - 2 * p);
var c = -w + p * (textTotal - 1 + 2 * w);
var d = Math.abs((textIndex - 1) - c) / w;
var k = tf < sd ? Math.max(1 - d, 0) : 0;
k = k * k * (3 - 2 * k);
selectorValue * k;
```


Thuộc tính (giá trị = trạng thái khi selector = 100 %):

| Thuộc tính | matchName | Giá trị | Expression |
|---|---|---|---|
| Scale | `ADBE Text Scale 3D` | [103, 103, 100] | có (xem dưới) |
| Fill Color | `ADBE Text Fill Color` | [1, 1, 1, 1] | có (xem dưới) |

Scale expression:

```js
var s = effect("TA Lift")(1).value; [s, s, 100];
```

Fill Color expression:

```js
effect("TA Light Color")(1).value
```

### 3. Shimmer Fade In

Selector: **Expression Selector** (`ADBE Text Expressible Selector`)

Amount expression (`ADBE Text Expressible Amount`):

```js
var f = (time - inPoint) / thisComp.frameDuration / Math.max(effect("TA Fade In")(1).value, 1);
selectorValue * (1 - Math.min(Math.max(f, 0), 1));
```


Thuộc tính (giá trị = trạng thái khi selector = 100 %):

| Thuộc tính | matchName | Giá trị | Expression |
|---|---|---|---|
| Opacity | `ADBE Text Opacity` | 0 |  |
