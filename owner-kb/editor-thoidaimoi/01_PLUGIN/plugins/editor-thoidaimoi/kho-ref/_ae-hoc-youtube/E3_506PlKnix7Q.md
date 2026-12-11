# E3 · "Edit 10X Faster in After Effects Using These Scripts | Free Download" (học 17/11/2026)

- **Kênh:** Nikomax (~7K subscribers) · **Dài:** 2:30 (150 s, 1920×1080, 30 fps theo thước timeline trong video) · ~25K views, đăng khoảng 6 tháng trước · AE 2020 (theo mô tả).
- **Link:** https://www.youtube.com/watch?v=506PlKnix7Q
- **Bản chất video:** video giới thiệu nhanh **5 script AE** (FX Console, Fast Layers, Flow, Textyle Studio, Duplicate Frames Remover), **không phải** bài dạy transition. Kiến thức dùng được cho lỗi "giật cục / hard cut" nằm ở 3 chỗ: (1) đoạn **Flow** (0:45–1:16) có hiện **số cubic-bezier thật** và graph editor trước/sau; (2) **cú slam thẻ** ở intro (2,5–3,1 s), mình đo từng frame; (3) cách tác giả cho mọi thứ **trôi tiếp** sau khi đáp. Video **không dạy** morph logo, camera 3D, match cut hình. Phần đó xem `D_transition.md`.
- **Đã làm:** đọc hết transcript (20 đoạn) + soi 18 tờ khung (tổng quan mỗi 5 s; dày 1/30–1/12 s ở intro và các chuyển đoạn; khung đơn full-res ở graph editor/panel).
- **Ký hiệu nguồn:** **[V mm:ss]** = video nói/hiện ra · **[H]** = suy từ hình (đo trên tờ khung, sai số ±3 px) · **[KN]** = kiến thức/khuyến nghị ngoài video (vd số easings.net), không phải lời tác giả.

Tờ khung: `refs\_ae-hoc-youtube\E3_506PlKnix7Q\`

| Tờ | Nội dung |
|---|---|
| `00_tongquan_1-146s_moi5s.jpg` | tổng quan cả video |
| `01_flow_44-74s_moi2s.jpg` | đoạn Flow |
| `02_flow_panel_47.5s_quart.jpg` | panel Flow, preset **quart = 0.76, 0.00, 0.24, 1.00** + danh sách 25 preset |
| `03_graph_57s_scale350-100_18f.jpg` | value graph Scale 350 → 100 % trong 18 f, CLIP → Null 5 → Null 6 |
| `04_graph_51-61s_tu-easyease-sang-expoout.jpg` | quá trình chỉnh tay: Easy Ease → expo-out |
| `05_graph_55s_easyease-33pct.jpg` | Easy Ease mặc định (tay cầm 33 %) |
| `06_graph_61s_expoout-tay-keo.jpg` | expo-out chỉnh tay (đo influence ở luật 4) |
| `07_flow_70.5s_preset-c_0.26-1-0.48-1.jpg` | preset riêng của tác giả "c" = **0.26, 1.00, 0.48, 1.00** + nút In/Both/Out |
| `08_flow_62-75.5s_moi0.5s.jpg` | áp preset rồi chạy thử |
| `09_trans_3.5-6.5s_moi1-12s_the-dipblack-title.jpg` | thẻ trôi tiếp → dip black → tiêu đề "1st Fx Console" |
| `10_trans_0.5-3.4s_moi1-12s_facecam-cut-the-slam.jpg` | facecam cắt sang thẻ "SCRIPT 1" slam + bung 5 thẻ |
| `11_trans_2.5-3.3s_tung-khung-30fps_the-slam-expoout.jpg` | **từng frame** cú slam thẻ (dữ liệu luật 4, 6, 9) |
| `12_trans_21-25.8s_moi1-6s_dipblack-flash-title.jpg` | B-roll đồng hồ → dip black → "Next / Fast Layers" → flash trắng |
| `13_trans_43.6-46.5s_moi0.1s_pan-roi-dipblack.jpg` | pan trên màn hình ghi → dip black → panel Flow trượt vào |
| `14_trans_76-80.8s_moi1-6s_dipblack-slide-flash.jpg` | zoom vào → dip black → panel trái / tiêu đề phải → flash |
| `15_textyle_86-99.8s_moi0.6s.jpg`, `16_textyle_panel_93.3s_in-out-to-characters.jpg` | Textyle Studio: In/Out cùng layer, "To Characters", Time Protected Region |
| `17_duplicate-frames-remover_108-128s.jpg` | Duplicate Frames Remover |

---

## 1. Tóm tắt theo mốc thời gian

- **0:00–0:05 Intro.** Facecam, "Stop wasting hours in After Effects". 2,55 s cắt cứng sang **5 thẻ "SCRIPT"**: thẻ giữa lao từ rất to về cỡ thật (slam), 4 thẻ còn lại bung ra hai bên từ sau lưng thẻ giữa, rồi cả cụm **co chậm dần suốt ~2 s**. Chữ "Will Change how you Edit Forever" hiện theo từng từ. ~5,0 s dip to black.
- **0:05–0:23 FX Console.** Phím tắt → gõ tên effect → áp ngay; có công cụ chụp màn hình. Tiêu đề "1st" fade vào, "Fx Console" trượt lên + fade, panel trượt vào sau đó.
- **0:23–0:45 Fast Layers.** "Create layers and parent them in a single click": chọn layer, bấm 1 lần, null được tạo và parent sẵn, khỏi tạo null rồi parent tay. B-roll đồng hồ xoáy, dip black, "Next / Fast Layers" (2 mảnh vào lệch hướng), flash trắng.
- **0:45–1:16 Flow (phần đáng học nhất).** Lời: bình thường phải mở graph editor, chỉnh tay cầm đi chỉnh lại; với Flow thì chọn keyframe → chọn **preset curve** → apply; có thể **tạo graph riêng và lưu thành preset** để dùng lại. Hình: panel Flow hiện curve dạng **cubic-bezier 4 số** (quart = 0.76, 0, 0.24, 1), 25 preset chuẩn (ease/quad/cubic/quart/quint/expo/circ/back × In/Out/InOut + linear), tab preset riêng (IN1, OUT 1, IN FULL, OUT FULL, TIME RE…, mini, NIKO IN/OUT, c, smooth, smooth 1, niko g), 3 nút **→ / ↔ / ←** (áp cho tay cầm ra / cả hai / tay cầm vào, **[H]**). Demo graph editor: Scale 350 → 100 % trong 18 f, từ Easy Ease kéo tay thành expo-out.
- **1:16–1:41 Textyle Studio.** Thư viện preset chữ; chọn animate **theo ký tự hoặc theo từ**; làm **In và Out riêng cho cùng 1 text layer** cùng lúc. Panel có "Animation In / To Characters / Animation Out", "Style Effects", "Keep Original", "Time Protected Region".
- **1:41–2:12 Duplicate Frames Remover.** Tự tìm và xoá frame trùng/đứng hình; "cleaner footage gives you smoother and faster results" khi dùng Twixtor. Panel: Accuracy (High/Low), Detect small movements, Fast Mode, Run Script **[H]**.
- **2:12–2:30 Outro.** Subscribe, link tải script miễn phí ở mô tả (mình **không tải**).

---

## 2. Luật áp dụng

Gọi **S** = tốc độ trung bình của đoạn = (giá trị key B − giá trị key A) / thời lượng (đơn vị/giây). AE gán ease bằng `KeyframeEase(speed, influence)`. Đổi từ cubic-bezier(x1, y1, x2, y2) **[KN]**:
- key A, tay cầm **ra**: influence = 100·x1 %, speed = S·y1/x1
- key B, tay cầm **vào**: influence = 100·(1−x2) %, speed = S·(1−y2)/(1−x2)

### Bảng curve dùng chung

| Tên | cubic-bezier | Key A ra (influence / speed) | Key B vào (influence / speed) | Nguồn |
|---|---|---|---|---|
| Easy Ease AE (F9) | ≈ 0.333, 0, 0.667, 1 | 33,3 % / 0 | 33,3 % / 0 | [V 0:55 hình] → **cấm làm mặc định** |
| quart in-out | 0.76, 0, 0.24, 1 | 76 % / 0 | 76 % / 0 | [V 0:47 hình] |
| "c" (preset riêng của tác giả) | 0.26, 1, 0.48, 1 | 26 % / 3,85·S | 52 % / 0 | [V 1:10 hình] (≈ quartOut) |
| expo-out chỉnh tay (slam) | đo ≈ 0.075, 0.9, 0.02, 1 | ~7,5 % / ~12·S | ~98 % / ~0,05·S | [H 1:01, đo graph] |
| quartOut | 0.25, 1, 0.5, 1 | 25 % / 4·S | 50 % / 0 | [KN easings.net] |
| quintOut | 0.22, 1, 0.36, 1 | 22 % / 4,55·S | 64 % / 0 | [KN] |
| expoOut | 0.16, 1, 0.3, 1 | 16 % / 6,25·S | 70 % / 0 | [KN] |
| expoIn | 0.7, 0, 0.84, 0 | 70 % / 0 | 16 % / 6,25·S | [KN] |
| quint in-out | 0.83, 0, 0.17, 1 | 83 % / 0 | 83 % / 0 | [KN] |
| expo in-out | 0.87, 0, 0.13, 1 | 87 % / 0 | 87 % / 0 | [KN] |

Hàm ExtendScript áp một curve cho đoạn key k → k+1 **[KN]**. Influence phải nằm trong 0,1–100. Property không gian (Position chưa tách chiều) chỉ có 1 KeyframeEase, speed ≥ 0 và tính theo quãng đường (ở đây lấy đường thẳng, path cong thì hơi lệch). Property không-không gian (Scale, Opacity, Rotation, Position đã tách chiều) mỗi chiều 1 KeyframeEase, speed có dấu.

```javascript
var EASE = { quart:[0.76,0,0.24,1], expoIO:[0.87,0,0.13,1], quintIO:[0.83,0,0.17,1],
             c:[0.26,1,0.48,1], quartOut:[0.25,1,0.5,1], expoOut:[0.16,1,0.3,1], expoIn:[0.7,0,0.84,0],
             slam:[0.075,0.9,0.02,1] };
function easeBezier(prop, k, b) { // b = [x1,y1,x2,y2]
  var T = prop.keyTime(k+1) - prop.keyTime(k), vA = prop.keyValue(k), vB = prop.keyValue(k+1);
  var pvt = prop.propertyValueType;
  var spatial = (pvt === PropertyValueType.TwoD_SPATIAL || pvt === PropertyValueType.ThreeD_SPATIAL);
  var d = [];
  if (!(vA instanceof Array)) d = [vB - vA];
  else if (spatial) { var s = 0; for (var i = 0; i < vA.length; i++) s += Math.pow(vB[i]-vA[i], 2); d = [Math.sqrt(s)]; }
  else for (var j = 0; j < vA.length; j++) d.push(vB[j] - vA[j]);
  var cl = function (x) { return Math.max(0.1, Math.min(100, x)); };
  var outA = [], inB = [];
  for (var n = 0; n < d.length; n++) {
    var S = d[n] / T;
    outA.push(new KeyframeEase(b[0] > 0 ? S*b[1]/b[0] : 0, cl(b[0]*100)));
    inB.push(new KeyframeEase(b[2] < 1 ? S*(1-b[3])/(1-b[2]) : 0, cl((1-b[2])*100)));
  }
  prop.setInterpolationTypeAtKey(k, KeyframeInterpolationType.BEZIER, KeyframeInterpolationType.BEZIER);
  prop.setInterpolationTypeAtKey(k+1, KeyframeInterpolationType.BEZIER, KeyframeInterpolationType.BEZIER);
  prop.setTemporalEaseAtKey(k, prop.keyInTemporalEase(k), outA);
  prop.setTemporalEaseAtKey(k+1, inB, prop.keyOutTemporalEase(k+1));
}
```
Chạy xong mở Speed Graph 1 lần để kiểm dấu và độ cao gai. Với key ở giữa chuỗi, hàm giữ nguyên tay cầm phía kia, giống nút **→ / ←** của Flow.

### Luật

1. **Bỏ Easy Ease 33 % làm mặc định.** Video dựng đúng cảnh "bình thường": F9 ra chữ S đối xứng 33/33 (tờ `05_`), rồi phải kéo tay mãi mới ra curve đẹp (tờ `04_`→`06_`) **[V 0:53–1:01]**. Mọi key trong script AE phải đi qua bảng `EASE` ở trên, không dùng `KeyframeEase(0, 33.33)`. → trị **"giật cục, không mượt"** (33 % tăng tốc rồi hãm cùng một kiểu nên ra cảm giác PowerPoint).

2. **Thẻ/chữ "đi vào chỗ" dùng out-curve: preset "c" hoặc expoOut.** Key đầu: influence **16–26 %**, speed **3,85–6,25 × S**. Key cuối: influence **50–70 %**, speed **0**. Tác giả lưu đúng loại này làm preset riêng ("c" = 0.26, 1, 0.48, 1) **[V 1:10 hình]**. → trị **"easing không liền mạch"**: vào nhanh, hãm dài.

3. **Thẻ/camera dời từ A sang B (đi lẫn đến đều thấy) dùng in-out mạnh:** quart **76 % / 76 %**, speed 0 **[V 0:47]**, hoặc quint 83 % / expo 87 % **[KN]**. Đoạn ngắn 8–12 f dùng quart; đoạn dài ≥ 20 f dùng expo để phần giữa đủ "vút". → trị **"giật cục"** ở các cú dời thẻ.

4. **Cú slam che vết cắt: frame đầu sau cắt là frame nhanh nhất.** Số trong video: Scale **350 % → 100 % trong 18 f @30 fps** (0,6 s) trên null **[V 0:57 hình]**. Curve đo trên graph **[H]**: key đầu influence **~7,5 %**, speed **~12·S** (≈ 4.900 %/s; S = 417 %/s). Key cuối influence **~98 %**, speed ≈ 0. Đo cú slam thẻ thật ở 2,57 s, từng frame **[H, tờ `11_`]**: thẻ co từ ~4,3× về 1×, đi được **38 % quãng đường ở frame 1, 59 % ở f2, 81 % ở f6, 90 % ở f8, ~99 % ở f12** (gần expoOut 15–24 f). Cách dùng: key 1 **đặt ngay trên frame cắt**, không để 1–2 frame đứng trước khi chạy. → trị **"chuyển cảnh hard cut"**: cắt rơi vào lúc chuyển động nhanh nhất thì mắt không thấy vết cắt.

5. **Giữ vận tốc qua điểm cắt (2 vế).** Video chỉ có vế B (facecam đứng yên → thẻ slam). Cho launch video **[KN]**: shot A **tăng tốc vào cắt** bằng expoIn (key cuối của A: influence 16 %, speed 6,25·S_A). Shot B **ra khỏi cắt** bằng expoOut (key đầu của B: influence 16 %, speed 6,25·S_B). Chỉnh Δ/T sao cho **tốc độ trên màn hình (px/s) và hướng bằng nhau**: 6,25·S_A = 6,25·S_B. Nếu thẻ B nhỏ hơn thẻ A M/N lần thì nhân theo tỉ lệ đó (công thức `dB = dA·M/N` trong `MatchCutTest`). Kiểm bằng Speed Graph: hai gai phải cao bằng nhau đúng frame cắt. → trị **"match cut chuyển động"**.

6. **Bật motion blur cho mọi layer có slam/whip.** Trên thẻ thật, nhoè chỉ thấy ở **2 frame đầu** (chữ "SCRIPT 1" nhoè ở 2,57 và 2,60 s, nét từ f2) **[H]**. AE: `comp.motionBlur = true; layer.motionBlur = true; comp.shutterAngle = 180; comp.shutterPhase = -90;` **[KN]**. Precomp: bật switch trên layer precomp (cho transform của nó) và bật cả bên trong (cho layer con). → trị **"không mượt"** (không blur thì chuyển động nhanh ra strobe).

7. **Không bao giờ có khung đứng chết: đáp xong vẫn trôi.** Sau slam, cụm 5 thẻ co thêm **~12 % trong 1,5 s** (3,5 → 5,0 s), tốc độ giảm dần từ **~4 px/frame xuống ~1 px/frame** (quy ra khung 1920) **[H, tờ `09_`]**. Tiêu đề, panel và màn hình ghi cũng trôi/pan chậm liên tục (tờ `13_`, `14_`) **[H]**. AE **[KN]**: null DRIFT riêng, 2 key trải hết shot, **key cuối đặt sau điểm cắt** (để lúc cắt vẫn còn tốc độ). Curve out dài: key đầu influence ~10 %, key cuối influence ~90 %. Scale drift 100 → 104–108 % hoặc Position 20–60 px. → trị **"giật cục"** và **"chuyển động liên tục"**.

8. **Mỗi lớp chuyển động 1 null, xếp chồng.** Trong video: **CLIP → parent Null 5 (key Scale slam) → parent Null 6** **[V 0:57 hình]**. Fast Layers sinh ra chính để "create layers and parent them in a single click" **[V 0:23–0:45]**. Cho thẻ/logo **[KN]**: `THẺ → SLAM (scale/pos expoOut) → DRIFT (trôi chậm) → RIG CAMERA (pan/zoom cả cảnh)`. Mỗi null một curve, cộng dồn với nhau, không phải sửa curve của nhau khi đổi timing. ExtendScript: `var n = comp.layers.addNull(); n.name = "SLAM"; card.parent = n;`. → trị **"movement không liền mạch"** khi chồng nhiều chuyển động trên 1 layer làm curve gãy.

9. **Thẻ bung (fan-out) có stagger theo vòng.** 4 thẻ phụ nằm **sau** thẻ giữa rồi tỏa ra hai bên. Vòng trong lộ ở **f5** sau cắt, vòng ngoài ở **f10**, xong ở **~f15**. Cùng họ curve expo-out với cú slam, vòng ngoài đi xa hơn trong cùng thời lượng nên nhanh hơn **[H, tờ `11_`]**. AE **[KN]**: stagger **2–3 f mỗi vòng**. Expression trên Position thẻ con: `d = (index - thisComp.layer("CARD_MAIN").index) * 2.5 * thisComp.frameDuration; valueAtTime(time - Math.abs(d))`, hoặc dời key bằng script. → trị **"các thẻ chuyển động liên tục"**: thẻ sinh ra từ thẻ có sẵn, không pop từ hư không.

10. **Tiêu đề vào thành nhiều mảnh lệch hướng, lệch 4–6 f.** "1st" fade trước, "Fx Console" **trượt lên + fade trong ~4 f** (5,67 → 5,92 s). "Next" vào từ trái, "Fast Layers" vào từ phải **4–6 f** sau (23,67 → 24,17 s). Panel trượt từ trái, tiêu đề trượt từ phải (77,0 → 78,2 s). Xong rồi cả cụm vẫn trôi **[H, tờ `09_`, `12_`, `14_`]**. Opacity xong trước chuyển động (khớp luật nhà).

11. **Chữ: In + Out trên cùng 1 text layer, chọn theo ký tự hoặc theo từ.** **[V 1:16–1:33]** + panel có "To Characters", "Time Protected Region" **[H]**. AE **[KN]**: 2 Text Animator (`"ADBE Text Animators"` → `"ADBE Text Animator"`). Mỗi animator có Range Selector (`"ADBE Text Selector"`), key **Offset** (`"ADBE Text Percent Offset"`). Based On (`"ADBE Text Range Type2"`): 1 = Characters, 3 = Words. Ease High/Low (`"ADBE Text Levels Max Ease"` / `"Min Ease"`) để từng ký tự cũng có ease. Đặt đoạn In/Out vào **Time-Protected Region** để kéo dài layer không làm giãn animation. Chữ editorial cho launch video: **theo từ** (đọc nhanh), stagger 2–3 f.

12. **Dip-to-black / flash trắng của tác giả: KHÔNG dùng cho bản bị chê.** Tác giả chuyển mục bằng **fade-out ~6 f → đen 2–3 f → fade-in** (5,0; 45,4; 76,5 s), và **flash trắng ~3–5 f** trước khi cắt (25,0; 79,8 s) **[H]**. Mấy cách này vẫn là "ngắt đoạn", ngược với yêu cầu "gần như không có hard cut". Nếu cần flash thì chỉ ≤ 2 f, đặt **đúng đỉnh tốc độ** của một chuyển động liên tục (luật 4–5), không đặt lên khung đứng.

13. **Footage AI phải sạch frame trùng trước khi ramp/trôi.** Frame trùng hoặc đứng hình làm chuyển động khựng; dọn trước khi dùng Twixtor cho "smoother and faster results" **[V 1:41–2:10]**. Launch video có footage AI **[KN]**: fps comp = fps footage (Seedance thường 24 fps; đặt clip 24 fps vào comp 30 fps sẽ lặp frame theo nhịp và pan bị giật). Nếu bắt buộc khác fps: `layer.frameBlendingType = FrameBlendingType.PIXEL_MOTION; comp.frameBlending = true;`. Soát bằng cách bước từng frame (Page Down) ở đoạn pan/trôi. → trị **"giật cục"** do chính footage chứ không do keyframe.

14. **Một bảng curve cho cả video, lưu thành preset.** Tác giả lưu graph riêng làm preset và dùng lại **[V 1:07–1:12]**. Trong ExtendScript: mọi key gọi `easeBezier(prop, k, EASE.xxx)`. Chỉ 3 vai: **vào chỗ = c/expoOut**, **dời = quart/expo in-out**, **slam qua cắt = slam**. Cả video cùng "tay" thì người xem thấy liền mạch. → trị **"easing liền mạch"**.

15. **Ngoài phạm vi video:** logo **morph**, **camera ảo xuyên suốt**, match cut theo hình khối. Video này không dạy. Dùng `D_transition.md`: V1 Ben Marriott morph, V3 MotionXP match cut, V4 Jake seamless rig, T1 speed graph "đỉnh tốc độ đúng frame cắt".

### Luật nào trị lỗi nào (người duyệt chê)

| Lời chê | Luật |
|---|---|
| "giật cục, không mượt" | 1, 3, 6, 7, 13 |
| "chuyển cảnh hard cut" | 4, 5, 12 (bỏ dip/flash) |
| "transition và movement phải seamless, easing liền mạch" | 2, 3, 8, 14 |
| "match cut chuyển động" | 5 (+ D_transition V3) |
| "các thẻ chuyển động liên tục, gần như không có hard cut" | 7, 8, 9, 10 |
| "logo biến hình (morph) chứ không cắt" | video không dạy (luật 15) |
