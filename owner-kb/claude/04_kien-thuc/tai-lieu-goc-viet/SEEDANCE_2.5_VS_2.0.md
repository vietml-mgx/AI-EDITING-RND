# SEEDANCE 2.5 — KHÁC BIỆT SO VỚI SEEDANCE 2.0
## Tài liệu tham chiếu nhanh — Không thay thế hệ thống @tag hiện tại

> Tài liệu này CHỈ ghi nhận sự khác biệt giữa hai phiên bản model.
> Không đụng đến hệ thống đặt tên element/@tag đang dùng ở Seedance 2.0 —
> phần đó giữ nguyên trong các tài liệu project khác.
> Dùng file này để: (1) biết khi nào nên cân nhắc 2.5, (2) biết cái gì
> KHÔNG hoạt động giống 2.0 nếu chuyển sang, (3) tránh nhầm lẫn năng lực.

---

# CHƯƠNG 1 — BẢNG SO SÁNH NHANH

| Hạng mục | Seedance 2.0 | Seedance 2.5 |
|---|---|---|
| Độ dài video tối đa | Ngắn hơn (theo cấu hình chuẩn) | **Tới 30 giây** |
| Số reference asset / request | Giới hạn thấp hơn | **Tới 50** (ảnh + audio + video) |
| Timestamp | ❌ Không phản hồi — chỉ hiểu "Shot N" | ✅ Hiểu timestamp giây (`0–3s`, `[1s–4s]`) |
| Multi-view reference image | Không khuyến khích | ✅ Hỗ trợ (dưới 5 subject) |
| Aspect ratio | 6 tỉ lệ cố định | ✅ Linh hoạt, khoảng **[0.4, 2.5]** |
| Output format cho edit/extend | Không có MOV ưu tiên | ✅ **MOV** — giữ màu/sáng/audio liên tục tốt hơn |
| Ngôn ngữ dialogue native | Giới hạn | ✅ Hơn 10 ngôn ngữ |
| 3D clay-model reference | ❌ Không có | ✅ Có (coarse-grained & fine-grained) |
| Video instruction editing (add/remove/modify có timestamp) | Hạn chế | ✅ Đầy đủ, theo mốc thời gian |
| Seamless video transition (nối 2 video) | ❌ Không có | ✅ Có |
| One-click video creation (ghép ảnh/video thành clip) | ❌ Không có | ✅ Có |
| Phân loại Locked/Unlocked task | Không phân biệt | ✅ Có — quyết định aspect ratio/duration có bị khoá hay không |

---

# CHƯƠNG 2 — LOCKED vs UNLOCKED TASK (khái niệm mới ở 2.5)

Seedance 2.0 không phân biệt điều này. Seedance 2.5 chia mọi task thành 2 nhóm:

## 2.1 LOCKED — output bị khoá theo input

Áp dụng cho: **Editing, First/Last-frame, Extension**

```
— Aspect ratio: KHOÁ CỨNG theo asset input (video gốc hoặc ảnh first-frame)
— Duration:
   • Editing        → xấp xỉ bằng input (có thể lệch ~0.3s)
   • First/Last-frame → tự chọn được
   • Extension      → tự chọn được
— Trigger keyword bắt buộc trong prompt:
   • Editing    → "edit video", "add", "remove", "modify", "replace", "change to"
   • Extension  → "extend forward/backward", "continue", "continue from"
```

## 2.2 UNLOCKED — output tự do

Áp dụng cho: **Reference tasks, Storyboard, Keyframe**

```
— Aspect ratio: người dùng tự chọn
— Duration: người dùng tự chọn
— Lưu ý riêng:
   • Storyboard → video KHÔNG bám sát storyboard 1:1, chỉ tham chiếu plot
     tổng thể. Muốn bám sát tuyệt đối → dùng Keyframe thay vì Storyboard.
   • Keyframe   → video bám khá sát các ảnh keyframe đã cho.
```

**Ứng dụng thực tế:** Nếu prompt cần giữ đúng tỉ lệ khung hình gốc của 1
video có sẵn (edit / extend) → không cần khai báo aspect ratio, model tự
khoá theo input. Nếu tạo video mới từ đầu bằng reference → vẫn cần khai
báo aspect ratio như bình thường.

---

# CHƯƠNG 3 — TIMESTAMP CONTROL (chỉ có ở 2.5)

Seedance 2.0 **không phản hồi timestamp** — chỉ nhận diện theo "Shot 1",
"Shot 2"... Seedance 2.5 hiểu mốc thời gian giây thật.

## 3.1 Cách viết được hỗ trợ

```
— Khoảng thời gian liên tục:
  "0-3 seconds...3-7 seconds...7-15 seconds"
  "[1s-4s]....[4s-8s]....[8s-12s]"
  ⚠️ Timeline phải liên tục — tránh khoảng hở kiểu "0-3s... 5-6s..."

— Mốc thời điểm cụ thể:
  "Quick left sideways transition at the 5-second mark."
  "At the 2-second mark, a burst of golden lightning descends..."

— Thời gian tương đối:
  "John stands there blankly. After 3 seconds, everyone around him shakes their head."
  "The frame freezes for 1 second after the main character presses the shutter."
```

## 3.2 Nguyên tắc phân bổ nội dung theo thời gian

```
— Quá ít plot trong 1 khoảng thời gian → model tự "improvise" thêm, mất kiểm soát
— Quá nhiều nội dung nhồi vào 1 khoảng ngắn → sinh cắt cảnh thừa hoặc bỏ sót plot
— KHÔNG dùng timestamp để điều khiển hành động tần suất cao
  (vd: "lắc đầu 3 lần mỗi giây" — không nên)
```

**So với 2.0:** hệ thống `[CUT X · Xs · @reference]` hiện tại vẫn dùng được
cho 2.0, nhưng nếu chuyển sang 2.5, có thể viết timestamp trực tiếp thay vì
chỉ đánh số Shot.

---

# CHƯƠNG 4 — REFERENCE ASSET MỞ RỘNG

## 4.1 Giới hạn input (2.5)

```
— Ảnh:  tối đa 30 ảnh, độ phân giải tới 4K
— Video: tối đa 10 video, tổng thời lượng ≤ 30s
— Audio: tối đa 10 clip, tổng thời lượng ≤ 30s
— Tổng cộng: tối đa 50 asset / request
```

## 4.2 Số lượng subject khuyến nghị

| Loại reference | Khuyến nghị | Vẫn dùng được nhưng kém ổn định |
|---|---|---|
| Subject audio/video reference | 1–5 subject | 6–10 subject |
| Subject image reference | 1–8 subject | 9–12 subject |
| Video editing với reference image | 1–5 ảnh | 6–8 ảnh |

## 4.3 Multi-view image (mới ở 2.5)

```
— 1–5 subject: hỗ trợ cả single-view lẫn multi-view trong 1 ảnh
— >5 subject: nên tách thành nhiều ảnh single-view riêng biệt
  thay vì gộp nhiều góc vào 1 ảnh
```

**So với 2.0:** 2.0 không khuyến khích multi-view reference — mỗi ảnh nên
là 1 góc duy nhất. Đây là năng lực mới, không phải nâng cấp của kỹ thuật cũ.

## 4.4 Storyboard reference (mới, khác cơ chế so với 2.0)

```
— Tối ưu: ≤ 15 panel / storyboard
— Ưu tiên storyboard dạng line-art / stick-figure, tránh nhồi text vào ảnh
— Storyboard CHỈ tham chiếu plot tổng thể — không bám khung hình chính xác
— Muốn bám khung hình chính xác → dùng Keyframe reference thay thế
```

## 4.5 3D Clay-model reference (hoàn toàn không có ở 2.0)

Dùng video mô hình 3D thô (clay-model) làm reference cho chuyển động,
camera movement, lighting change — rồi "render" ra visual style thật.

```
— Coarse-grained: mô hình đơn giản (khối hình học cơ bản đại diện người/vật)
  → khuyến nghị dùng loại này, ổn định hơn
— Fine-grained: mô hình chi tiết đầy đủ, dùng để "tô màu" lại (re-render)
  → cần video clay-model sạch, không có trajectory line/coordinate line/camera cone
```

Prompt phải nói rõ đang tham chiếu phần nào của video clay-model:
```
"Refer to the camera movement and motion in [Video 1]..."
"Refer to the lighting changes, camera movement, and motion in [Video 1]..."
```

---

# CHƯƠNG 5 — EDITING & EXTENSION (nâng cấp lớn ở 2.5)

## 5.1 Video Instruction Editing

Seedance 2.0 hạn chế khả năng edit video có sẵn bằng text. 2.5 hỗ trợ đầy đủ:

```
ADD    — thêm subject, trang phục, camera movement, hiệu ứng đặc biệt
MODIFY — sửa subject, 1 phần subject, style, background, màu, ánh sáng,
         chất liệu, chuyển động, vị trí camera
REMOVE — xoá subject, phụ đề, watermark
```

Có thể kèm timestamp để chỉ định đoạn cần sửa:
```
"Only edit the man's dialogue in Video 1: change it to 'Don't come over
here,' and adjust the accent to an American English accent..."

"Change the man's action from drinking coffee to mopping the floor from
4-6 seconds in Video 1, and leave the rest of the content unchanged."
```

## 5.2 Audio Editing (mới)

```
ADD    — thêm vocal, nhạc, sound effect
MODIFY — sửa vocal, nhạc, sound effect
REMOVE — xoá vocal, nhạc, sound effect
```

## 5.3 Video Extension

```
— Nối dài video theo hướng forward hoặc backward
— Trigger bắt buộc trong prompt: "extend forward", "extend backward",
  "continue", "continue from"
— Định dạng khuyến nghị: MOV (cho cả input và output) để giữ liên tục
  màu sắc/độ sáng/audio tốt nhất
— Nếu video gốc do chính Seedance 2.5 tạo ra → độ lệch âm lượng khi nối
  sẽ nhỏ hơn, liền mạch hơn
```

## 5.4 Seamless Video Transition (hoàn toàn mới)

Ghép 2 video lại, model tự sinh đoạn chuyển tiếp còn thiếu ở giữa —
không có ở Seedance 2.0.

---

# CHƯƠNG 6 — NEGATIVE CONTROL

```
— Chỉ hỗ trợ negative control cho: SUBTITLE và AUDIO
  "Do not add subtitles." / "No subtitles."
  "No BGM; generate only environmental sounds and action sounds."
  "No audio."
— KHÔNG có universal negative prompt block như một số model khác
```

Về cơ bản giống nguyên tắc "ưu tiên positive description" đã áp dụng ở 2.0,
nhưng phạm vi negative control ở 2.5 được xác nhận rõ ràng hơn: chỉ giới hạn
ở subtitle/audio, không mở rộng sang camera, lighting, hay vật thể khác.

---

# CHƯƠNG 7 — KHI NÀO NÊN CÂN NHẮC DÙNG 2.5 THAY VÌ 2.0

```
✅ Cần video dài hơn (tới 30s) trong 1 lần generate
✅ Cần edit/sửa 1 video đã tạo trước đó (đổi outfit, đổi câu thoại, xoá vật thể...)
✅ Cần nối dài (extend) video có sẵn mà vẫn giữ liên tục màu/audio
✅ Cần kiểm soát plot theo mốc thời gian giây chính xác
✅ Cần ghép nhiều asset tham chiếu cùng lúc (>10 tag phức tạp)
✅ Cần tỉ lệ khung hình không nằm trong 6 tỉ lệ chuẩn của 2.0
✅ Cần multi-view reference cho 1 subject
```

```
⚠️ Vẫn nên dùng 2.0 nếu:
— Workflow hiện tại đã ổn định với hệ thống @tag đang dùng
— Không cần các năng lực Locked/Unlocked, timestamp giây, hay edit/extend
— Muốn giữ tính nhất quán quy trình cho các project đang chạy dở
  (Survival game, A Dollar A Day, Vết Bợt Trên Đá, MagentX brand content)
```

---

*Tài liệu tham chiếu khác biệt phiên bản — không thay thế UNIVERSAL_CINEMATIC_STANDARD.md
hay ACTING_CINEMATIC_KNOWLEDGE.md. Dùng song song khi cần đối chiếu năng lực model.*
*Nguồn: BytePlus/Dreamina official documentation — Seedance 2.5.*
*Version 1.0 — 2026*
