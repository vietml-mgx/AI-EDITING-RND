# Keyframe & easing: kiến thức và con số

Nguồn đã học (diễn giải, không chép):
- iart-ai/motion-design-skills `easing-graph-editor.md` (MIT)
- aedev-tools/adobe-agent-skills `keyframes-animation.md` (Apache-2.0)
- mamoworld ebook chương Keyframe Easing
- Computerstudio Uni-AK "Motion Design 01"
- tài liệu After Effects về Keyframe Interpolation và Speed Graph
- nguyên tắc người dùng chốt 08/12/2026

## 1. Tư duy

- **Keyframe là quyết định, không phải "điểm đầu – điểm cuối".** Mỗi key trả lời 4 câu: giá trị gì · lúc nào · đổi thế nào tới key sau · vào/ra nhanh hay chậm.
- **1 key = 2 nửa ease.**
  - Nửa *in* kết thúc chuyển động đến; nửa *out* bắt đầu chuyển động đi.
  - Easy Ease In chỉ hãm phía đến, Easy Ease Out chỉ hãm phía đi.
  - Quyết định **từng phía**: phanh, tăng tốc hay va thẳng.
- **Timing ≠ spacing.**
  - Timing là số frame giữa hai key.
  - Spacing là cách tốc độ phân bố trong khoảng đó.
  - Hai chuyển động cùng 0,5 s có thể cảm giác khác hẳn nhau.
- **Thuật ngữ dễ nhầm:** trong AE và hoạt hình cổ điển, "ease in" là hãm ở phía *đến* key. CSS dùng tên ngược lại. Trong skill này luôn nói theo **influence out của key đầu / in của key cuối** cho khỏi nhầm.
- **Linear** là tốc độ đều, trông máy móc, "AI-generated". Chỉ dùng khi có lý do.

## 2. Value Graph và Speed Graph

| | Value Graph | Speed Graph |
|---|---|---|
| Thể hiện | Giá trị theo thời gian | Tốc độ theo thời gian |
| Đọc thế nào | Độ dốc = tốc độ; chuyển động mượt hình chữ S | Hình đồi = tăng tốc rồi hãm |
| Dùng khi | Chỉnh overshoot, giá trị trung gian, chỉnh riêng từng chiều khi đã tách X/Y | **Chỉnh cảm giác**: influence, độ nhọn của đỉnh tốc độ |

- Position có hai lớp: **đường đi trong không gian** (spatial, xem trong Comp) và **tốc độ theo thời gian** (temporal, xem trong Graph Editor).
- Chuyển động "lơ lửng, cong" có thể do đường cong không gian chứ không phải do ease.
- Ép đường thẳng bằng spatial tangent = 0.

## 3. Bảng preset (influence %, speed = 0 ở điểm nghỉ)

| Preset (`kf.jsx`) | out key đầu | in key cuối | Dùng cho |
|---|---|---|---|
| `vao` | 18 | 85 | UI/chữ xuất hiện: vào nhanh, đáp chậm. Phổ biến nhất |
| `vao_manh` | 10 | 92 | Cú nhấn mạnh rơi đúng beat |
| `ra` | 70 | 10, key cuối speed > 0 | Rời khung: từ từ rồi vút đi, không lưu luyến. Ngắn hơn lúc vào khoảng 40 % |
| `troi` | 60 | 60 | Trôi, lơ lửng, camera drift (2 key dài) |
| `chuan` | 33,33 | 33,33 | F9. **Chỉ là điểm xuất phát**, audit sẽ báo nếu còn sót |
| `dap` | 30 | 90 | Đoạn settle sau overshoot |
| `va` | 33 | 0 (linear phía đến) | Va chạm: giữ nguyên đà, không phanh trước khi chạm |
| `cat_ra` | 70 | 10, key cuối speed = 2× TB | Đoạn cuối cảnh A chạy vào vết cắt |
| `cat_vao` | 10, key đầu speed = 2× TB | 85 | Đoạn đầu cảnh B sau vết cắt: cùng tốc độ với `cat_ra` rồi đáp |

Công thức **overshoot tiết chế:**
- 3 key: đầu, vượt đích, đích.
- Key vượt đặt 6–10 frame trước key cuối, vượt **5–8 %** quãng đường.
- Đoạn 1 out 15 / in 60; đoạn 2 dùng `dap` (`KF.overshoot` làm sẵn).

**Anticipation (con trỏ, nút bấm):**
- Lùi nhẹ ngược hướng trong 2–4 frame, ease mềm.
- Sau đó là cú chính, out influence thấp (10–20).

**Bounce:** chỉ khi có lý do vật lý.
- Làm bằng key tay, 3–4 nảy, biên độ giảm khoảng một nửa mỗi lần.
- Đỉnh nảy speed = 0; lúc chạm sàn tốc độ nhọn.

## 4. Mỗi property một nhịp

| Property | Cách đặt |
|---|---|
| Position | Dẫn đầu. Nhịp chính là đường `vao` / `ra` |
| Scale | Trễ 1–2 frame, ngắn hơn; vào thì `vao`, từ 92–96 % lên 100 % (không phải 0 lên 100) |
| Opacity | Xong ở khoảng 40 % thời lượng chuyển động, ease nhẹ (`troi` hoặc 30/60). Không để mờ dần lê thê |
| Blur (motion/gaussian) | Đỉnh blur trùng đỉnh tốc độ, về 0 trước khi position dừng |
| Rotation | Riêng một curve, biên độ nhỏ, không xoay trang trí |

- **Tách X/Y** khi một chiều cần nhịp khác, ví dụ rơi xuống (Y) nặng hơn trượt ngang (X).
- Đã tách thì Position gộp chỉ đọc được, phải ghi vào `ADBE Position_0/_1`.

## 5. Theo từng loại phần tử (SaaS / UI / talking-head MG)

- **Xuất hiện:** vào nhanh, settle chậm, lệch nhịp 2–4 frame giữa các thành phần.
- **Biến mất:** gọn, ngắn, không kéo dài.
- **Chart/data:** reveal có nhịp: cột/điểm lệch nhau 2–3 frame, không bung cùng lúc.
- **Cursor/click:** lùi 2–4 frame → di chuyển `vao` → nhấn (scale 100 → 92 → 100 trong 4–6 frame) → hiệu ứng phản hồi.
- **Modal/card:** scale 96 → 100 + y 24 → 0 + opacity 0 → 100, ba property lệch 1–2 frame.
- **Chữ:** hiện theo từ hoặc cụm từ khớp lời. Mỗi từ là một nhóm key `vao` lệch theo mốc lời, không dùng một animator chung chạy đều.
- **Camera (null cha):** vào/ra cảnh dùng `vao`/`ra`. Giữa cảnh dùng 2 key `troi` dài cho khỏi khung chết.

## 6. Nhịp theo nhạc

- Beat map tính ra frame: `frame = round(giây × fps)`.
- Đỉnh tốc độ của cú chuyển phải rơi đúng frame beat. Với `vao`, đỉnh tốc độ nằm khoảng 1–3 frame sau key đầu, nên đặt key đầu sớm hơn beat 1–2 frame.
- Cú chuyển cảnh qua cắt: đoạn cuối cảnh A dùng `cat_ra`, đoạn đầu cảnh B dùng `cat_vao` (cùng tốc độ ở vết cắt), và vết cắt rơi đúng beat.
- Nhịp chuẩn đã đo ở ref UI nhanh: khoảng 1,8–2,4 cú/giây, khung chết ≤ 15 %. Ref nhẹ nhàng: 0,8–1,2 cú/giây.

## 7. ExtendScript: đặt ease đúng

```js
// tốc độ theo đơn vị/giây; influence 0.1–100
prop.setInterpolationTypeAtKey(k, KeyframeInterpolationType.BEZIER, KeyframeInterpolationType.BEZIER); // TRƯỚC khi ease
prop.setTemporalEaseAtKey(k, [new KeyframeEase(0, 85)], [new KeyframeEase(0, 18)]);
```

- **Số phần tử của mảng ease:**
  - Property **spatial** (Position, Anchor Point, Point Control) chưa tách chiều: **1** phần tử, vì tốc độ đo dọc theo đường đi.
  - Property không spatial: TwoD = 2, ThreeD = 3. Scale của layer là ThreeD nên cần 3.
  - Còn lại (Opacity, Rotation, Slider): 1.
- Đặt nhiều key một lần bằng `setValuesAtTimes`, rồi mới ease từng key.
- Xoá key phải đi từ chỉ số cao xuống thấp.
- Không gọi `setValue` lên property đã có key.
- Không dùng roving ở key đầu và key cuối.
- Spatial tangent (Position) tính **tương đối** so với giá trị key; `[0,0]` cả hai phía là đường thẳng.
- Hold: `setInterpolationTypeAtKey(k, KeyframeInterpolationType.HOLD, ...)`.

## 8. Tránh

- Linear mặc định.
- Bounce/wiggle vô lý.
- Overshoot > 8 %.
- Tất cả layer bắt đầu cùng frame.
- Mọi property cùng một ease.
- F9 để nguyên.
- Opacity lê thê.
- Expression thay cho key (trừ khi người dùng yêu cầu).
