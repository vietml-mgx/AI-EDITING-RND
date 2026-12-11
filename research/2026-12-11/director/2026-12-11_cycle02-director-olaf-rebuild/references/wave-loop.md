# Olaf Wave Loop — cấu trúc đầy đủ (đọc từ preset gốc, 2026-12-11)

Dùng file này để AI dựng lại preset từ project trống. Thứ tự: (1) tạo text layer, (2) thêm effect điều khiển đúng tên, (3) với mỗi animator: thêm thuộc tính, thêm **Expression Selector**, dán expression Amount, đặt giá trị / expression của thuộc tính.

## Layer

- 3D layer: false
- Source Text: tracking -52, justification 7415 (7415 = center)

## Effect điều khiển (layer › Effects)

| Tên effect | matchName | Thuộc tính đã đổi |
|---|---|---|
| TA Amplitude | `ADBE Slider Control` | Slider=20 |
| TA Speed | `ADBE Slider Control` | Slider=0.7 |
| TA Phase | `ADBE Slider Control` | Slider=0.45 |
| TA Fade In | `ADBE Slider Control` | Slider=10 |
| TA Crest Color | `ADBE Color Control` | Color=[0.6157, 0.5765, 1, 1] |

## Text Animators (3)

### 1. Wave

Selector: **Expression Selector** (`ADBE Text Expressible Selector`)

Amount expression (`ADBE Text Expressible Amount`):

```js
var ph = (time - inPoint) * effect("TA Speed")(1).value * Math.PI * 2 - (textIndex - 1) * effect("TA Phase")(1).value;
selectorValue * Math.sin(ph);
```


Thuộc tính (giá trị = trạng thái khi selector = 100 %):

| Thuộc tính | matchName | Giá trị | Expression |
|---|---|---|---|
| Position | `ADBE Text Position 3D` | [0, -20, 0] | có (xem dưới) |

Position expression:

```js
[0, -effect("TA Amplitude")(1).value, 0]
```

### 2. Wave Crest Color

Selector: **Expression Selector** (`ADBE Text Expressible Selector`)

Amount expression (`ADBE Text Expressible Amount`):

```js
var ph = (time - inPoint) * effect("TA Speed")(1).value * Math.PI * 2 - (textIndex - 1) * effect("TA Phase")(1).value;
selectorValue * Math.max(Math.sin(ph), 0);
```


Thuộc tính (giá trị = trạng thái khi selector = 100 %):

| Thuộc tính | matchName | Giá trị | Expression |
|---|---|---|---|
| Fill Color | `ADBE Text Fill Color` | [0.6157, 0.5765, 1, 1] | có (xem dưới) |

Fill Color expression:

```js
effect("TA Crest Color")(1).value
```

### 3. Wave Fade In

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
