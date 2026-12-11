# PROMPT STANDARD V4 — LỚP OPTICS VÀ CAMERA

## Chuẩn viết prompt video AI cinematic — Seedance 2.5 / Higgsfield — 02/11/2026 · by Việt

> **V4 không thay thế V3 hay V3.1.**
> - Đọc theo thứ tự: V3 (`PROMPT_STANDARD_byviet.md`, 25/10/2026) → V3.1 (`claude/PROMPT_STANDARD_V3.1_byviet.md`) → V4 (tài liệu này).
> - V3 giữ nguyên làm gốc. V3.1 giữ nguyên làm lớp cập nhật thứ nhất.
> - V4 là lớp cập nhật thứ hai. Nó đổi cách viết hai tầng: OPTICS (tầng 7) và CAMERA (tầng 8). Kèm theo là vài dòng ở FORMAT MODE, FIRST FRAME AND SPATIAL BLOCKING và POSITIVE CONSTRAINTS, bảng lỗi và checklist.
> - Mọi luật V4 không nhắc tới thì giữ nguyên theo V3 và V3.1.
>
> **Quyết định của Việt (QĐ26, chốt 02/11/2026):**
> - Từ nay viết khối OPTICS và CAMERA theo V4, đúng 17 điểm đề xuất rút từ phim Listen to Meh.
> - Điểm 7 (FOV đổi giữa shot), điểm 14 (khóa cứng) và điểm 17 (mốc giây) giữ chuẩn cũ.
> - Micro-zoom vô ý chỉ dùng có điều kiện.
>
> **Nguồn:**
> - `claude/LISTEN_TO_MEH_OPTICS_CAMERA_STUDY_byviet.md` (viết tắt **LTM**): 498 prompt Seedance 2.5 và 42 khung của phim giải nhất Higgsfield Global Film Festival 2026.
> - V3 chương 4–5.
> - V3.1 mục 2.1, 2.5, 2.8, 2.9.
> - Bộ Kiến Thức Cinematography (file 05).
>
> **Nhãn** (cùng nghĩa với V3.1):
> - **[GIỮ]** — chuẩn cũ đúng, V4 chỉ làm rõ.
> - **[THÊM]** — cộng thêm, không bỏ gì.
> - **[THAY]** — thay đúng một luật hoặc một cách viết; câu cũ được ghi lại.
> - **[THEO MODEL]** — chỉ áp cho model được ghi.
>
> **Viết tắt:** KT = `claude/AI_FILMMAKING_KNOWLEDGE_byviet.md`; LTM như trên; "điểm n" là số thứ tự trong danh sách 17 điểm Việt duyệt (mục 9).

---

## 0. Ba bản đi cùng nhau thế nào

### 0.1 Thứ tự ưu tiên khi mâu thuẫn

1. Yêu cầu mới nhất của Việt trong chat.
2. Project instructions của CINEMATOGRAPHY VIỆT.
3. V4, ở các điều khoản [THAY] và [THEO MODEL].
4. V3.1, ở các điều khoản [THAY], [THEO MODEL] và [CHỜ CHỐT] đang dùng mặc định tạm.
5. V3.
6. KT, các case study và các tài liệu khác của project.

Nhãn [THÊM] ở V4 và V3.1 chỉ cộng vào, không đè lên bản trước.

**Hệ quả:**
- V3 và V3.1 không phải sửa câu chữ. Chỗ nào của V3.1 bị V4 thay thì V3.1 có ghi chú trỏ sang V4.
- Thay đổi sau này về OPTICS và CAMERA đi vào V4, hoặc V4.1 nếu cần.
- Bản V3 trên ổ G luôn còn đúng khi đọc cùng V3.1 và V4.

### 0.2 Bản đồ tài liệu (bổ sung bảng ở V3.1 mục 0.3)

| Tài liệu | Vai trò | Đọc khi |
|---|---|---|
| prompt-standard-V4 (project + ổ G) | Luật viết khối OPTICS và CAMERA từ 02/11/2026; template đầy đủ hiện hành | Trước khi viết mọi prompt video, ngay sau V3.1 |
| LISTEN_TO_MEH_OPTICS_CAMERA_STUDY (project) | Bằng chứng và câu mẫu cho V4: giải nghĩa khối OPTICS, 14 kỹ năng optics, 14 kỹ năng camera, số liệu, khung hình | Khi cần lý do, ví dụ hoặc muốn học sâu |

### 0.3 V4 không đổi những gì

- Ánh sáng: camera luôn ở phía tối, tỉ lệ theo mood (QĐ8, V3.1 mục 2.5).
- Ngân sách chữ khoảng 1.000 từ (QĐ1, mặc định tạm). Khối OPTICS và CAMERA của V4 dài hơn một chút; phần bù nằm ở mục 2.1 và 3.1.
- Prompt viết bằng tiếng Anh (QĐ7). Không tên hãng máy, ống, phim (V3 0.13).
- Kiến trúc 16 tầng (V3 1.1) và thứ tự tầng.
- Luật mặt: mặt không lên ống rộng; ống rộng cách mặt ít nhất 3 m (V3 4.2, style-prefix).
- Không chép từ Listen to Meh những thứ trái luật của Việt (mục 5).

---

## 1. Sửa đổi theo điều khoản

| Điều | Nhãn | Nội dung V4 | Điểm | LTM |
|---|---|---|---|---|
| V3 1.2, dòng OPTICS | [THAY] | **Câu cũ:** "FOV theo độ cho từng loại shot, điểm nét, khẩu, bằng chứng anamorphic." **Câu mới:** một dòng cho mỗi cut: cỡ cảnh → FOV và vai trò ống → chỗ đứng của máy bằng số → ý đồ khung → nét; cuối khối là câu khóa quang học (mục 2.1) | 1, 2 | O2 |
| V3 1.2, dòng CAMERA | [THAY] | **Câu cũ:** "Cú máy có động cơ; máy đứng yên khi cơ thể nhân vật là sự kiện." **Câu mới:** khối năm ngăn: người quay và giá máy → chuyển động nền → sự kiện → imperfection khác → biên (mục 3.1). Động cơ của mỗi cú máy giữ nguyên như V3 | 9, 10, 12, 13 | C4, C3, C7, C9 |
| V3 4.2 Chọn tiêu cự | [THÊM] | Bộ ống của phim có tên vai trò; thêm 12°, 24°, 140°; chọn FOV theo thứ phải vừa khung (mục 2.2) | 6 | O1 |
| V3 4.3 Neo blur | [THÊM] | Bản đồ lớp nét có khoảng cách tới ống; bản cho cảnh cực rộng (mục 2.6) | 5 | O7, O8 |
| V3 4.7 Khóa ống kính | [GIỮ] + [THÊM] | Ống cố định trong shot (điểm 7 giữ chuẩn cũ). Câu "no drift" thay bằng câu khóa quang học rõ nghĩa. Dải cỡ cảnh do khoảng cách. Ngoại lệ micro-zoom (mục 2.5) | 2, 3, 7, 11 | O3, O4 |
| V3 4.8 Lỗi → sửa | [THÊM] | Bảng lỗi ở mục 6 | — | — |
| V3 5.3 Góc máy | [THÊM] | Chéo 3/4 là mặc định khi có hành động; ba trường hợp chính diện có chủ đích và cách ghi (mục 3.9) | 15 | C11 |
| V3 5.4 và V3.1 dòng 5.4 | [GIỮ] + [THÊM] | QĐ9 giữ nguyên: khóa cứng chỉ khi Việt chỉ định (điểm 14). Thêm ba kiểu đứng yên; mặc định là cầm tay nhưng không di chuyển (mục 3.5) | 14 | C2 |
| V3 5.6 Người cầm máy cụ thể | [THAY] | **Câu cũ:** "Handheld luôn có người cầm máy cụ thể: ngồi sau xe máy, ngồi xổm trên vỉa hè..." **Câu mới:** người quay là một người có thân thể (chỗ đứng, độ cao, tư thế, nhịp riêng, phản ứng trễ), và giá máy phải làm được cú máy về mặt vật lý (mục 3.2) | 9, 16 | C4, C13 |
| V3 5.7 Coverage nhiều shot | [THÊM] | Vị trí người quay cuối cut này là điểm bắt đầu cut sau; trạng thái mọi thứ đi tiếp qua cú cắt (mục 4) | 9 | C5 |
| V3 6.4 First frame | [THÊM] | Khóa tỉ lệ, bố cục chia cột bằng mét, danh sách thứ nằm ngoài khung (mục 2.7) | 4 | O10, O11, O5 |
| V3 7.1 Timeline | [GIỮ] + [THÊM] | Giữ mốc giây nguyên (điểm 17 giữ chuẩn cũ). Thêm câu "máy không tự cắt trong một cut" (mục 4) | 17 | C14 |
| V3 8.6 Positive constraints | [THÊM] | Ba dòng mới: ống của mỗi cut; chủ thể trong khung ở mọi khung hình; bất ổn thuộc về máy (mục 4) | 2, 11, 13 | C6, C9 |
| V3 10 Checklist; V3.1 mục 5 | [THÊM] | Checklist ở mục 7 | — | — |
| V3 11 Template; V3.1 mục 2.7 | [THAY] | Template đầy đủ hiện hành ở mục 8. Template V3 cộng dòng chèn V3.1 vẫn đúng ở mọi tầng khác | — | — |
| V3.1 2.9.1 ý 4 | [THAY] | **Câu cũ:** "Imperfection có biên độ bằng số và có nguyên nhân: cm, độ; xảy ra một lần (mối ray, bước chân, cơn gió). Không viết rung phủ đều cả shot, vì chữ 'shake' chung chung dễ ra rung số, đều tần số." **Câu mới:** được viết một lớp nền liên tục nếu nó là nhịp của cơ thể người (thở, dồn trọng tâm) và không đều; mọi cú lớn hơn là một sự kiện có nguyên nhân, có mốc giây, có biên độ bằng số. Vẫn cấm chữ "shake" chung chung và rung đều tần số (mục 3.4) | 10 | C3 |
| V3.1 2.9.2 Chữ nên dùng | [THÊM] | Thang cường độ 7 nấc (mục 3.3) | 10 | C3 |
| V3.1 2.2 Ngân sách chữ, dòng OPTICS và CAMERA | [THAY] | **Câu cũ:** OPTICS 40–60 từ, CAMERA 40–60 từ. **Câu mới:** OPTICS 25–45 từ mỗi cut, cộng câu khóa khoảng 30 từ; CAMERA 80–150 từ, tới khoảng 180 từ khi có ba cut. Bù lại: ngăn Camera trong ACTION TIMING chỉ ghi vị trí và cú máy chính, không tả lại rung; dòng Camera của style-prefix do khối CAMERA phủ (V3.1 mục 2.2) | 1, 9 | — |
| V3.1 mục 2.1, dòng "Máy viết bằng số" | [GIỮ] | Áp cho cả khối OPTICS: khoảng cách, độ cao, góc của máy bằng mét, cm, độ | 1 | — |

---

## 2. Khối OPTICS (tầng 7)

### 2.1 Cấu trúc, luật viết, ngân sách chữ

```
OPTICS
CUT 1 — [shot size, or a size range and its cause]; about [X]° diagonal field of view ([lens role]); the camera [d] m from [subject], lens at [h] m, [side and angle to the subject]; [framing intent]; focus on [named point].
CUT 2 — ...
[Layers line — only when the shot has depth layers (2.6).]
[Scale line — only when a figure is small or must not be enlarged (2.7).]
[Lens-surface or exposure trace — only when the scene gives a reason (2.10).]
[Optical lock line (2.5).]
```

**Luật viết:**
1. **Một dòng cho mỗi cut.**
   - Một take liền thì viết một dòng.
   - Cỡ cảnh đổi theo chặng thì ghi dải và nguyên nhân (2.4).
2. **Thứ tự trong dòng:** cỡ cảnh → FOV và vai trò ống → chỗ đứng của máy → ý đồ khung → nét.
3. **FOV:** cut đầu ghi đủ `about X° diagonal field of view`, các cut sau ghi gọn `about X°`; luôn kèm vai trò lấy từ bộ ống của phim (2.2).
4. **Chỗ đứng ghi bằng số:**
   - khoảng cách (m);
   - độ cao ống (m, hoặc neo vào cơ thể hay vật: `lens at saddle height, about 1.6 m`);
   - phía và góc so với chủ thể (`three-quarters off his eyeline, on his shadow side`).
5. **Ý đồ khung là một cụm có nghĩa,** không chỉ con số. Ví dụ:
   - `an observer at a distance`;
   - `candid, as if caught by chance`;
   - `scale — small in a large land`;
   - `intimate`;
   - `identity close portrait`.
6. **Nét:** một điểm có tên. Có lớp chiều sâu thì dùng bản đồ lớp ở 2.6.
7. **OPTICS không tả chuyển động máy.** Câu khóa ở cuối khối nhắc rằng khung chỉ đổi qua chuyển động của người quay, tả ở CAMERA.
8. **Giữa các cut, đổi ít nhất một trong hai:** FOV hoặc chỗ đứng (V3 5.7).
9. **Anamorphic:** khi [LENS] của style-prefix là anamorphic và trong khung có nguồn sáng mạnh, ghi bằng chứng oval và flare vào dòng của cut đó, gắn vào vật có tên (V3 4.4).
10. **Ngân sách:** 25–45 từ mỗi cut, cộng câu khóa khoảng 30 từ. Một take liền có dải cỡ cảnh: tới khoảng 70 từ.

### 2.2 Bộ ống của phim

| FOV chéo | Tương đương | Vai trò (nhãn tiếng Anh, dùng y nguyên) | Dùng khi | Ghi chú |
|---|---|---|---|---|
| ~8° | 300mm | extreme-tele observer | Quan sát cực xa, nền thành mảng | Bắt buộc có tiền cảnh hoặc sương (V3 4.2). Khung 9:16 chỉ còn khoảng 4° ngang |
| ~12° | 200mm | long-tele observer | Quan sát từ xa, nén mạnh; nấc "lén" (2.9) | Rung tay bị ống dài khuếch đại: nấc 2–3 đã thấy rõ |
| ~18° | 135mm | close portrait, identity-preserving | Cận cảm xúc, giữ nhận diện mặt | Nét mỏng ở mắt gần |
| ~24° | 100mm | tight portrait compression | Cận chặt, chi tiết tay | — |
| ~29° | 85mm | portrait compression | Chân dung, trung cận | Mặc định cho cận mặt người thật |
| ~40° | 60mm | medium close | Trung cận hơi nén | — |
| ~47° | 50mm | neutral, natural human perspective | Mặc định cho diễn, trung cảnh | 9:16 ở 3 m: vừa toàn thân |
| ~57° | 40mm | tight interior | Nội thất chật (V3 4.2) | — |
| ~63° | 35mm | observational wide | Toàn cảnh quan sát, có lớp chiều sâu | — |
| ~84° | 24mm | wide, space | Không gian, địa lý | Không đưa lên mặt; ống cách mặt ít nhất 3 m |
| ~107° | 16mm | extreme wide, scale | Quy mô lớn | Tiền cảnh phình, đường thẳng vẫn thẳng |
| ~140° | 8mm | ultra-wide scale | Người rất nhỏ giữa trời đất | Mép kéo giãn; không có mặt người ở gần |

**Luật:**
- **Mỗi dự án chọn 4–6 ống** trong bảng, ghi vào visual bible, và dùng đúng nhãn đó ở mọi prompt. Cùng ống, cùng nhãn thì hình nhất quán giữa các cảnh, như bộ ống của một đoàn phim thật (LTM O1).
- **Chọn theo nội dung:** khi FOV được chọn để chứa một thứ, ghi ra: `just wide enough to hold the horse's whole front and both people`.
- **Mặt:** theo V3 4.2. Cận mặt dùng 18–29°; trung cảnh dùng 47°.

### 2.3 Cỡ cảnh, khoảng cách, khung dọc

**Cỡ cảnh = FOV × khoảng cách × tỉ lệ khung.**
- Phối cảnh và độ nén do khoảng cách quyết định (Bộ Kiến Thức Cinematography, file 05).
- Bề ngang khung = 2 × khoảng cách × tan(FOV ngang / 2).

| FOV chéo | 16:9 ngang / dọc | 9:16 ngang / dọc | Người 1,75 m ở 3 m chiếm (16:9 / 9:16) | Bề ngang khung ở 3 m (16:9 / 9:16) |
|---|---|---|---|---|
| 29° | 25° / 15° | 15° / 25° | 230% / 129% | 1,35 m / 0,76 m |
| 47° | 42° / 24° | 24° / 42° | 137% / 77% | 2,3 m / 1,3 m |
| 63° | 56° / 33° | 33° / 56° | 97% / 55% | 3,2 m / 1,8 m |
| 84° | 76° / 48° | 48° / 76° | 66% / 37% | 4,7 m / 2,65 m |

Bảng đủ hơn ở LTM mục 1.2–1.3.

**Khung 9:16:**
- **Góc ngang chỉ còn khoảng một nửa con số chéo.** Chủ thể chạy ngang sẽ băng qua khung rất nhanh và dễ bị cắt đầu đuôi.
- **Hướng chuyển động:** cho chuyển động đi theo chiều sâu hoặc theo đường chéo.
- **Dùng chiều dọc** cho trời, kiến trúc, đường dẫn từ trên xuống dưới (style-prefix, dòng Composition).
- **Cùng FOV và cùng khoảng cách, khung dọc cho cỡ cảnh rộng hơn khung ngang:** 47° ở 3 m là trung cảnh trong 16:9 nhưng vừa toàn thân trong 9:16.

### 2.4 Dải cỡ cảnh

Chỉ dùng khi khoảng cách thay đổi trong cut. Luôn ghi ai đổi khoảng cách, từ bao nhiêu mét tới bao nhiêu mét.

```
Wide to medium at about 47° (neutral): the size changes only because she walks from about 6 m to about 2 m toward the lens; the lens itself never zooms.
```

```
Medium to medium close-up at about 47° (neutral): the operator's own uneven walking keeps closing and opening the distance between 2.5 m and 1.5 m, so the frame breathes; the lens never changes.
```

### 2.5 Câu khóa quang học (thay câu "no drift")

**Nhiều cut:**

```
Each cut keeps one lens from its first frame to its last: the field of view never changes and the lens never zooms; framing changes only through the operator's motion described in CAMERA.
```

**Một take liền:**

```
One lens for the whole take, about [X]°: the field of view never changes and the lens never zooms; the framing changes only as [he walks / the operator moves].
```

**Ngoại lệ 1 — đổi FOV trong shot** (điểm 7: chỉ khi Việt chỉ định):

```
The field of view opens progressively from about [X]° to about [Y]° over [N] seconds in one continuous change, never in a jump, and holds at [Y]° afterwards.
```

**Ngoại lệ 2 — micro-zoom vô ý** (điểm 11):
- Chỉ dùng cho shot hỗn loạn kiểu tài liệu.
- Không dùng ở cận mặt.
- Tối đa hai lần mỗi shot.

```
The lens holds about [X]°, except for two small involuntary zoom nudges of a few percent — a nervous operator riding the zoom — each corrected within a second.
```

### 2.6 Bản đồ lớp nét

Bản mở rộng của V3 4.3 (điểm nét có tên, khoảng cách, wide open, lớp tan):

```
Layers, held for the whole cut: foreground about [0.5] m from the lens — [what], soft, only [one readable detail] still reads; midground about [2.5] m — [who], sharp; background about [4] m — [what], very soft. Focus stays on [who] from the first frame to the last.
```

**Bản cho cảnh cực rộng:**

```
Deep focus across the land: only the [grass blades] closest to the lens fall soft; the plain, the rider and the horizon stay sharp; haze softens only the farthest distance.
```

**Luật:**
- Ba khoảng cách, ghi bằng mét.
- Lớp nét là chủ thể.
- Tiền cảnh mờ chỉ giữ một chi tiết đọc được khi chi tiết đó mang truyện.
- Câu "focus stays on [X]" chặn rack focus tự phát.

**Rack focus có chủ đích** (một lần mỗi shot):

```
One rack only, at [N]s: the focus drops to [detail] for about half a second and returns to [subject], where it stays.
```

### 2.7 Khóa tỉ lệ, bố cục chia ô, thứ nằm ngoài khung

**Dòng tỉ lệ** (OPTICS, hoặc FIRST FRAME AND SPATIAL BLOCKING):

```
SCALE: the frame covers about [W] m across. [Subject] fills only about [a tenth] of the frame height — small because the camera is [12 m above him / 40 m away], and that size is correct. [Comparison: the branch crossing the top-right corner is about 2 m thick; seen from above, the whole horse is shorter than that.]
```

**Bố cục chia ô** (FIRST FRAME AND SPATIAL BLOCKING). Khung 16:9 chia ba cột; khung 9:16 chia ba hàng:

```
Frame map, vertical frame in three rows: top row — [what fills it]; middle row — [subject], in the right half, turned three-quarters to frame left; bottom row — [foreground element], soft. [Object A] sits about [1.5] m to the left of [object B].
```

**Danh sách thứ nằm ngoài khung** (khi giữ cú crop tele):

```
The roof fills the frame edge to edge; its corners, eaves, gable ends, the walls and the ground all stay outside the frame.
```

**Kiểm tra trước khi gửi:** số mét khung phủ, FOV và khoảng cách phải khớp công thức ở 2.3. Ví dụ ở LTM 1.3: khung phủ 9 m ở khoảng cách xiên 13 m, tức khoảng 43° chéo.

### 2.8 Tele kể chuyện

Ghi cả nguyên nhân quang học lẫn hệ quả nhìn thấy, để model có lý do giữ cú crop (LTM O5):

```
Long tele, about 12° (long-tele observer): the [roof] fills the whole background; because of the compression the [sheep on the ridge] reads large and close behind him, and when he walks away he barely shrinks and slowly comes into focus.
```

**Biến thể 9:16:** dùng tele để một khối kiến trúc lấp kín phần trên khung dọc phía sau chủ thể (tòa nhà, bức tường, dãy màn hình), thay cho một nền rộng nhiều chi tiết.

### 2.9 Vantage quan sát: ba nấc

| Nấc | FOV | Tiền cảnh | Nghĩa với khán giả | Câu mẫu |
|---|---|---|---|---|
| Lén | 8–12° | Che 20–25% khung; sương giữa máy và chủ thể | Có người đang rình | `a hidden observer's view from about 30 m behind the barn door, its edge covering about a fifth of the frame, soft` |
| Quan sát | 29–63° | Một góc mềm, dưới 10% khung | Tài liệu, khách quan | `an observer at a modest distance; a soft corner of the doorframe at the frame edge; natural documentary framing` |
| Sạch | Bất kỳ | Không che | Rõ ràng, trung tính | — |

- Nấc "lén" mang nghĩa giám sát, theo dõi. Chỉ dùng khi truyện cần; Listen to Meh đã thử rồi hạ nấc (LTM O9).
- Ba nấc đều dùng được để giấu mặt ở cảnh rộng.

### 2.10 Dấu vết trên ống kính và phơi sáng

**Luật imperfection "có chủ đích nhưng sạch":**
- Chỉ dùng khi cảnh có lý do: mưa, bụi, khói, chớp.
- Tối đa hai dấu vết mỗi shot.
- Không che mặt ở trung cảnh và cận cảnh.

```
A few raindrops land on the lens in the second half and stay there, softening small patches of the image; nobody wipes them.
```

```
Exposure is set once and never adjusted: when the sky darkens, the image darkens with it, and each lightning pulse blows the frame to white for an instant before it falls back.
```

```
Dry leaves and dust blow past close to the lens, blurring the frame for an instant.
```

- **Cháy trắng do phơi sáng:** dùng ở toàn cảnh và trung cảnh, không dùng ở cận mặt cần khóa nhận diện.
- **Tương thích với ánh sáng của Việt:** chớp là nguồn có động cơ. Đặt chớp phía sau chủ thể và máy nhìn về phía đó, để máy vẫn ở phía tối (V3.1 2.5.1).

### 2.11 Chuyển cảnh bằng nét (tùy chọn)

Dùng cho một quãng thời gian trôi, khi Việt muốn thay cú cắt cứng:

```
At the end of CUT 1 the focus slips away until the frame is a soft blur; it holds for a beat, then CUT 2 opens on the same blur and pulls back into focus, the group now further along the road.
```

### 2.12 Ví dụ khối OPTICS hoàn chỉnh

**A — 16:9, bão, ba cut** (bản viết lại khối của Listen to Meh, LTM 1.4):

```
OPTICS
CUT 1 — wide, about 63° diagonal field of view (observational wide); the camera about 40 m from the riders' path at chest height, an observer at the field's edge; horse and rider are one small shape in the lower third.
CUT 2 — the same 63°, from a fixed spot about 10 m off the path, low behind a soft fence post covering the left fifth of the frame; candid, as if caught by chance; medium-wide at their closest, then shrinking as they ride away.
CUT 3 — wide side profile, about 84° (wide, space); the camera runs parallel to the gallop about 12 m to their left at saddle height; horse and rider fill a quarter of the frame height, storm land and sky the rest.
In CUT 3 rain lands on the lens and stays, softening small patches of the image.
Each cut keeps one lens from its first frame to its last: the field of view never changes and the lens never zooms; framing changes only through the operator's motion described in CAMERA.
```

**B — 9:16, phòng dựng ban đêm, ba cut:**

```
OPTICS
CUT 1 (0–4s) — wide, about 63° diagonal field of view (observational wide); the camera in the dark doorway about 4 m behind @viet, lens at 1.4 m; he is seen from behind, small in the lower half; the soft door jamb covers the left tenth.
CUT 2 (4–8s) — medium, about 47° (neutral); the camera about 2 m away on his shadow side, three-quarters off his eyeline, lens at seated eye height 1.15 m; head and shoulders in the upper third; focus on his near eye.
CUT 3 (8–12s) — close portrait, about 29° (portrait compression, identity-preserving); the camera about 1.6 m away on the same side, slightly below eye level; head and shoulders fill the upper half; focus on the near eye, the monitors melting behind him.
Each cut keeps one lens from its first frame to its last: the field of view never changes and the lens never zooms; framing changes only through the operator's motion described in CAMERA.
```

**C — 9:16, một take liền, cỡ cảnh đổi theo khoảng cách:**

```
OPTICS
Single take — wide to medium at about 47° diagonal field of view (neutral): only her walk from about 6 m to about 2 m toward the lens changes the size; the camera 1.5 m off the corridor's centre line at her eye height, three-quarters to her path; her face stays in shadow until the window at about 3 m; focus follows her face. One lens for the whole take, never zooming.
```

---

## 3. Khối CAMERA (tầng 8)

### 3.1 Cấu trúc năm ngăn

```
CAMERA
Operator and rig: [who operates the camera; where they physically are; lens height; posture; how they move; the rig — per cut if it changes]. [Their position at the end of each cut is where the next cut begins.]
Base motion: [the constant layer, in the words of the chosen step of the ladder (3.3)]; never an even rate.
Events: [each change caused by the scene, with its second: what happens → how the camera reacts (late, overshoot, settle)].
Other imperfection: [one or two traces: hand-pulled focus that lands late, a horizon tilt levelled by hand, a late reframe].
Bounds: [position, travel, height and angle as positive bounds]; [subject] stays inside the frame in every frame; all instability belongs to the camera and every layer moves with it in parallax; the camera stays on [his] shadow side.
Every move has a human operator behind it: uneven acceleration, late landings, small corrective trims; the camera never moves at a constant speed and never stops instantly.
```

**Luật:**
1. **Ngăn nào cũng có điều kiện riêng:**
   - Ngăn 1 (người quay và giá máy), ngăn 2 (chuyển động nền) và ngăn 5 (biên) luôn có. Shot đứng yên vẫn có ngăn 2, ở nấc 1.
   - Ngăn 3 (sự kiện) có khi cảnh có thứ làm máy phản ứng, tức là ở hầu hết các shot.
   - Ngăn 4 (imperfection khác) tối đa hai dấu vết.
2. **Một cú máy chính mỗi shot** (V3.1 2.9.1 ý 5). Cú máy chính đặt ở ngăn 1 (giá máy di chuyển) hoặc ngăn 3 (phản ứng với sự kiện).
3. **Giá không cầm tay** (chân máy, dolly, crane, xe): ngăn 1 và 2 viết theo câu mẫu ở V3.1 2.9.3, vẫn đủ năm ngăn.
4. **Nhiều cut:** trong mỗi ngăn ghi theo từng cut.
5. **Câu đuôi:** giữ đuôi khóa của V3.1 2.9.3 ở cuối khối.
6. **Ngân sách:** 80–150 từ cho clip một hoặc hai cut; tới khoảng 180 từ khi có ba cut. Ngăn Camera trong ACTION TIMING chỉ ghi vị trí và cú máy chính, không tả lại rung. Clip ba cut mà cả prompt vượt khoảng 1.300 từ thì tách gen (V3.1 2.2).

### 3.2 Người quay và giá máy (thay V3 5.6)

Người quay là một người có thân thể (LTM C4):
- đứng ở đâu, bằng gì (trên cành, dưới hố, nằm trên cỏ, trong thùng xe);
- ống ở độ cao bao nhiêu;
- tư thế ra sao, vì tư thế quyết định độ cao và kiểu rung;
- có nhịp riêng, khác nhịp nhân vật;
- phản ứng trễ;
- chịu tác động của thời tiết và địa hình.

```
Operator and rig: one operator on foot a few metres from him, camera on his shoulder, rain soaking his own jacket; the image moves with his body — his breathing, his weight shifting from leg to leg, a slip on the wet grass, a stop that comes a beat late. He keeps his own rhythm, so the distance between them keeps changing and the framing breathes with it.
```

**Kiểm tra vật lý của giá máy** (điểm 16). Hỏi ba câu trước khi viết:

1. **Giá máy có theo kịp chủ thể không?**
2. **Người quay có đứng được ở chỗ đó không?** Nếu là chỗ khó tới (trên cành, trên mái, dưới hố), viết luôn họ đã lên hay xuống đó thế nào.
3. **Địa hình và thời tiết có làm chuyển động thay đổi không?** Bùn, cát, gió, thùng xe xóc.

Câu 1 hoặc câu 2 trả lời "không" thì đổi giá máy (xe, người cưỡi ngựa khác, dolly) hoặc đổi cú máy thành pan theo từ một chỗ đứng. Câu 3 trả lời "có" thì viết tác động đó vào ngăn chuyển động nền hoặc ngăn sự kiện.

| Chủ thể hoặc giá máy | Tốc độ tham khảo |
|---|---|
| Người đi bộ | 1,2–1,4 m/s (4–5 km/h) (V3.1 2.8.3) |
| Người quay vác máy đi giật lùi | Chậm hơn đi thẳng; muốn giữ khoảng cách thì chủ thể cũng đi chậm |
| Người quay chạy, cầm máy | Khoảng 2–3 m/s (7–11 km/h) trên đất bằng; chậm hơn trên bùn, cát |
| Ngựa đi bước / nước kiệu / phi nước đại | Khoảng 1,5–2 / 3,5–5 / 11–14 m/s (phi khoảng 40–50 km/h) |
| Dolly đẩy tay chậm | 0,15–0,4 m/s (V3.1 2.8.3) |
| Xe quay song song | Bằng tốc độ chủ thể; đất xấu thì rung đứng mạnh ở mỗi ổ gà |

Các số trong bảng để tham khảo nhanh, không phải số đo.

### 3.3 Thang cường độ 7 nấc

| Nấc | Cụm tiếng Anh | Dùng khi (đi cùng mood ở bảng QĐ8) |
|---|---|---|
| 1 | a barely perceptible breathing sway; alive but almost still | Hài khô, chờ, quan sát yên; mặc định của shot đứng |
| 2 | a gentle sway with small, slightly late corrections | Đời thường yên, beauty, phần "sau" của ad |
| 3 | clearly felt handheld — weight shifts, the rhythm of footsteps, organic and imperfect | Đi bộ, căng dần, phỏng vấn đứng |
| 4 | rough and unpolished — visible jitter, small sudden corrections, late reframes | Căng, gắng sức, phần "trước" của ad |
| 5 | very shaky — hard jitter, sharp jolts, corrections that overshoot | Vật lộn, rượt đuổi, bão |
| 6 | thrown around in every direction — swinging, tilting, lurching, not just vibrating in place; it never holds a composition for more than a moment | Đỉnh hỗn loạn |
| 7 | the camera hunts for [subject], loses it, swings to [detail], overcorrects; failing to hold a clean frame is the point | Một khoảnh khắc đỉnh; tối đa một hai shot cho cả phim |

**Luật:**
- **Ống tele (12–18°) khuếch đại rung:** hạ một nấc so với cảm giác muốn có.
- **Cận mặt cần khóa nhận diện:** tối đa nấc 3. [SUY LUẬN] Rung mạnh làm mờ chi tiết mặt và dễ làm trôi mặt.
- **Từ nấc 4 trở lên:** luôn có câu "stays inside the frame in every frame".
- **Nấc 7:** thay câu trên bằng "losing the frame is never a cut", vì ở nấc này mất khung chính là ý đồ.

### 3.4 Lớp nền và lớp sự kiện (thay V3.1 2.9.1 ý 4)

**Lớp nền:**
- Là nhịp của cơ thể người: thở, dồn trọng tâm.
- Liên tục nhưng không đều.
- Viết trong một câu, dùng cụm tiếng Anh của nấc đã chọn. Số nấc chỉ ghi ở phần review sau prompt, không đưa vào prompt.

**Lớp sự kiện:**
- Mỗi lần thay đổi có nguyên nhân trong cảnh, mốc giây, biên độ bằng số (độ, cm).
- Có cách máy phản ứng: trễ, vượt, đáp, settle.

**Lớp nền đổi nhịp theo truyện:** nhanh lên một chút khi nhân vật đứng dậy, rồi trở về nhịp cũ sau cú va.

Vẫn cấm chữ "shake" chung chung và rung đều tần số (V3.1 2.9.2).

```
Base motion: a slow rise and fall as if the camera rests against a breathing chest, faint micro-corrections beneath it.
Events: at 3s he stands — the frame lifts with him half a second late and overshoots by about 2 degrees; at 7s the gallop passes within 2 m — the frame is shoved about 5 degrees right and takes a full second to settle back into the same slow breathing.
```

### 3.5 Ba kiểu đứng yên (QĐ9 giữ nguyên, điểm 14)

| Kiểu | Câu mẫu | Khi nào |
|---|---|---|
| Cầm tay nhưng không di chuyển (mặc định) | `Handheld but positionally still: the camera never travels and keeps a barely perceptible breathing sway; it pans only to keep [him] in frame.` | Mọi shot "đứng" |
| Chân máy có người vận hành | Câu mẫu tripod ở V3.1 2.9.3 | Khi cần khung rất ổn định mà vẫn sống |
| Khóa cứng | `Locked off on a tripod, no camera movement.` | Chỉ khi Việt chỉ định, ví dụ cho nhịp hài khô (LTM C2) |

Shot khóa cứng: khối CAMERA chỉ còn ngăn 1 (giá máy) và ngăn 5 (biên); bỏ ngăn chuyển động nền và đuôi khóa người vận hành để prompt không tự mâu thuẫn. Chuyển động trong khung đến từ chủ thể.

### 3.6 Máy theo nhịp kể

```
The slow handheld push follows his steps and pauses each time he stops. At 5s, the instant the [sheep] comes into view, the push ends and the camera travels no further; only the breathing sway remains.
```

```
When he runs off, the camera stays where it is and lets him leave the frame by the left edge; the operator follows with one small, late pan and gives up.
```

```
The camera does not react to the joke: no push, no pan, no reframe — only the breathing sway while the pause runs long.
```

**Luật:**
- Mỗi thay đổi của máy có một mốc trong truyện. Chủ thể khởi xướng, máy đáp trễ (V3.1 2.9.1 ý 2).
- Máy đứng lại để nhân vật đi khỏi khung là cách kết shot có trọng lượng.
- Với nhịp hài, máy đứng yên là cách tôn trò đùa.

### 3.7 Máy gắn với sự kiện vật lý

```
At 6s the branch crashes down beside him — the camera takes the impact as one sharp jolt, drops about 30 cm and settles low beside him in the mud.
```

```
The camera sits in the mud a few centimetres above the ground; the horse thunders past within a metre, every hoof strike jolting the frame; the camera neither flinches nor pans to follow.
```

```
Camera rigged to the horse's head behind its ears, looking back along the neck at the rider: it pitches forward on every stride and snaps back on the recovery.
```

Mọi cú giật có nguồn trong khung hoặc trong âm thanh: gió, va chạm, bước chân, ổ gà, sét.

### 3.8 Imperfection khác, và giới hạn "sạch"

```
Focus is pulled by hand: it arrives on her near eye a beat late, slips slightly past and settles.
```

```
The horizon tilts a few degrees as he steps over a root and is levelled by hand within a second.
```

```
Candid framing: she sits slightly off-centre and the frame catches her a moment late; the imperfection lives in framing and timing, not in shake.
```

**Giới hạn mỗi shot:**
- một lớp nền;
- các sự kiện có nguyên nhân;
- tối đa hai dấu vết ở ngăn 4;
- tối đa hai dấu vết ống kính ở OPTICS (2.10).

Không chồng thêm để tránh hình bẩn (luật imperfection sạch của project).

### 3.9 Góc và độ cao

**Mặc định khi có hành động:** máy chéo với đường hành động.

```
The camera works about 35 degrees off his line of action, three-quarters to him and on his shadow side.
```

**Ba trường hợp chính diện có chủ đích** (điểm 15). Ghi rõ chủ đích ngay trong câu:

1. **Hài khô:**
   ```
   Intentionally square-on for deadpan: the camera faces him dead centre across the basin at chest height and holds with only a breathing sway; it never reacts.
   ```
2. **Kiến trúc:**
   ```
   The shed wall stands square to the lens, so the open doorway reads as a clean rectangle in the frame.
   ```
3. **Đỉnh cảm xúc:** cận chính diện. Nhìn vào ống kính chỉ khi Việt chỉ định (V3 0.8). Riêng shot CTA thì không nhìn ống kính (QĐ11).

**Ánh sáng khi máy chính diện:** vẫn giữ luật camera ở phía tối. Key đặt sau-bên, nên phần mặt hướng về ống kính phần lớn nằm trong bóng (V3.1 2.5).

**Độ cao neo vào cơ thể hoặc vật, kèm số:** `lens at seated eye height, 1.15 m`; `at the horse's flank height`; `a few centimetres above the mud`; `12 m up, at the height of the branch`.

### 3.10 Giấu mặt bằng máy

**Toàn cảnh, hoặc mặt nhỏ, hoặc ở xa** (luật của project). Có năm cách:
1. Máy sau lưng, hơi thấp hơn tầm mắt.
2. Chỉ thấy phần cơ thể máy nhìn thấy, đầu bị mép khung cắt (V3.1 2.1).
3. Silhouette ngược sáng.
4. Tiền cảnh che (2.9).
5. Cận theo mảnh: tay, chân, vật.

```
The camera stays behind him and slightly below his eye line the whole time; his face never turns toward the lens.
```

```
Close and fragmentary: the action reads in pieces — a boot, his hands, the shovel blade, a strip of wool — never the whole scene and never his face.
```

**Trung cảnh và cận cảnh:** mặt khóa kỹ với texture da thật, theo ACTIVE REFERENCES và PRIORITY OVERRIDE.

### 3.11 Câu chữa lỗi AI (đặt ở ngăn Bounds hoặc POSITIVE CONSTRAINTS)

| Lỗi | Câu |
|---|---|
| Model lắc chủ thể thay vì lắc máy | `All the instability belongs to the camera; [the hanging sheep] stays at the same height.` |
| Tiền cảnh dính chặt khi máy trôi | `Every layer moves with the camera's motion, the near leaves shifting in parallax against the ground.` |
| Rung mạnh thành mất chủ thể hoặc tự cắt | `[He] stays inside the frame in every frame; the operator's clumsiness shows only as imperfect framing, never as losing him or as a cut.` |
| Ảnh ref quyết định góc máy | `The references set the place, materials and identities; the camera position, height and framing come only from this prompt.` |
| Đứng hình, chuyển động bậc thang | `Real-time, continuous motion in every frame; no frame holds, no stepped movement.` |
| Diễn chậm bị hiểu thành slow motion | `The slowness comes from his exhaustion, never from slowed footage.` |

### 3.12 Ví dụ khối CAMERA hoàn chỉnh

**A — 16:9, bão, ba cut** (đi cùng OPTICS ví dụ A ở 2.12):

```
CAMERA
Operator and rig: CUT 1 and CUT 2 — one operator on foot in the storm, camera on his shoulder, bracing against the wind. CUT 3 — the same operator kneeling in the bed of a pickup driving beside the gallop at about 45 km/h over rough ground.
Base motion: on foot, clearly felt handheld — weight shifts, the wind pushing at him; in the truck, very shaky — hard jolts from the ruts; never an even rate.
Events: CUT 1 — at 2s a gust shoves the frame about 3 degrees right; he brings it back half a second late. CUT 2 — he picks the riders up late, pans after them, overshoots and settles.
Other imperfection: CUT 3 — the horizon tilts a few degrees and he levels it by hand.
Bounds: CUT 1 and CUT 2 — the camera's position never moves. CUT 3 — the truck holds the riders' speed and distance. Horse and rider stay inside the frame in every frame, even when badly framed.
Every move has a human operator behind it: uneven acceleration, late landings, small corrective trims; the camera never moves at a constant speed and never stops instantly.
```

**B — 9:16, phòng dựng ban đêm, ba cut** (đi cùng OPTICS ví dụ B):

```
CAMERA
Operator and rig: one operator on foot, camera on his shoulder — in the doorway for CUT 1, then inside along the wall on @viet's shadow side; each cut begins where the last one ended.
Base motion: a gentle breathing sway with small, slightly late corrections; never an even rate.
Events: CUT 1 — at 2s he leans toward the screen; the frame follows half a second late with a 2-degree pan. CUT 2 — at 6s the render bar fills and he sits back; the camera holds, then trims about 3 degrees. CUT 3 — only the breathing sway.
Other imperfection: CUT 3 — focus lands on his near eye a beat late, slips slightly past and settles.
Bounds: the camera keeps its height, never travels toward him and stays on his shadow side; his head stays inside the frame in every frame.
Every move has a human operator behind it: uneven acceleration, late landings, small corrective trims; the camera never moves at a constant speed and never stops instantly.
```

---

## 4. Dòng thêm ở các tầng khác

**FORMAT MODE** (V3 tầng 6). Giữ mốc giây nguyên ở OUTPUT và ACTION TIMING (điểm 17), rồi thêm:

```
FORMAT MODE
[N] cuts, hard cuts at the seconds given in OUTPUT. CUT 2 carries the only camera move; CUT 1 and CUT 3 hold. The camera does not cut on its own within a cut. The operator's position at the end of each cut is where the next cut begins; positions and the state of everything carry over, nothing resets.
```

**FIRST FRAME AND SPATIAL BLOCKING** (V3 tầng 5): dòng SCALE và bố cục chia ô ở mục 2.7, khi khung có người nhỏ hoặc nhiều vật cần đặt đúng chỗ.

**POSITIVE CONSTRAINTS** (V3 tầng 16). Thêm ba dòng; vẫn giữ tổng 8–14 dòng:

```
- Each cut keeps its own lens from its first frame to its last; no zoom.
- [He] stays inside the frame in every frame; the camera's clumsiness shows only as imperfect framing.
- All instability belongs to the camera.
```

Có dòng SCALE thì thêm: `[His] small size in the frame is correct.`

---

## 5. Không chép từ Listen to Meh

| Thứ | Lý do | Thay bằng |
|---|---|---|
| Tên hãng máy và "anamorphic aesthetic" trong STYLE | V3 0.13 | Ô [LENS] của style-prefix |
| "8K" | style-prefix mục 5 | Grain, phim 35mm, đen sâu |
| "no lens flare" cho mọi shot | style-prefix: flare chỉ khi có nguồn sáng mạnh trong khung | Giữ luật của prefix |
| Prompt dài 1.500–3.600 từ | QĐ1 | Ngân sách V3.1 2.2, với OPTICS và CAMERA theo mục 2.1 và 3.1 |
| Viết tiếng Tây Ban Nha | QĐ7 | Tiếng Anh |
| Câu khóa viết HOA; danh sách "không bao giờ" dài | V3 0.7 | Biên khẳng định, phủ định chỉ làm đuôi ngắn (LTM C10) |
| Ánh sáng bão phẳng, chớp chiếu đều | QĐ8 | Nguồn có động cơ, máy ở phía tối; chớp đặt sau chủ thể |
| Chuỗi cut không mốc giây | V3 7.1 (điểm 17) | Mốc giây nguyên |
| Đổi FOV giữa shot | V3 4.7 (điểm 7) | Ống cố định; ngoại lệ khi Việt chỉ định |
| Khóa cứng làm mặc định cho shot tĩnh | QĐ9 (điểm 14) | Cầm tay nhưng không di chuyển |
| Giá máy mơ hồ ("chạy hoặc cưỡi") | Luật vật lý của project | Kiểm tra ở mục 3.2 |
| Nhìn thẳng ống kính ở đỉnh cảm xúc | V3 0.8 | Chỉ khi Việt chỉ định |

---

## 6. Bảng lỗi bổ sung (thêm vào chương 9 của V3 và mục 4 của V3.1)

| Lỗi | Nguyên nhân gốc | Cách sửa |
|---|---|---|
| Máy đứng im hẳn dù muốn cầm tay | "no drift" hoặc "static" đứng cạnh chữ handheld | Câu khóa quang học (2.5) + ngăn chuyển động nền (3.4) |
| Model zoom khi gặp dải cỡ cảnh | Ghi "MS-to-WS" mà không có nguyên nhân | Ghi ai đổi khoảng cách, từ mấy mét tới mấy mét (2.4) |
| Chủ thể bị phóng to, mất quy mô | Model tự "làm đẹp" bố cục | Dòng SCALE + "that size is correct" + vật so sánh (2.7) |
| Cú crop tele bị nới, lộ cả căn nhà | Model muốn cho thấy toàn bộ vật | Danh sách thứ nằm ngoài khung; nêu nguyên nhân quang học (2.7, 2.8) |
| Mọi thứ nét trên ống rộng | Thiếu lớp mờ có tên | Bản đồ nét cho cảnh rộng (2.6) |
| Rack focus tự phát | Không nói nét nằm ở đâu suốt shot | "Focus stays on [X] from the first frame to the last" (2.6) |
| Rung đều tần số, trông như filter | Chữ "shake" chung chung; không có người quay | Đủ năm ngăn; lớp nền nhịp thở + sự kiện có mốc giây (3.1, 3.4) |
| Chủ thể lắc thay vì máy lắc | Không tách nguồn của bất ổn | Câu ở 3.11 |
| Tiền cảnh dính chặt khi máy trôi | Model không tính parallax | Câu ở 3.11 |
| Mất chủ thể hoặc tự cắt khi rung mạnh | Nấc rung cao mà không có khóa | "stays inside the frame in every frame" + "the camera does not cut on its own within a cut" |
| Tracking trông giả hoặc sai tốc độ | Giá máy không theo kịp chủ thể | Kiểm tra vật lý ở 3.2; đổi giá máy hoặc đổi thành pan |
| Push đi quá điểm reveal | Không có điểm dừng | "the push ends at [N]s and the camera travels no further" (3.6) |
| Máy "nhấn" vào khoảnh khắc hài | Model tự thêm push-in hoặc whip | "The camera does not react to the joke" (3.6) |
| Đứng hình, chuyển động bậc thang | Lỗi nội suy, hay gặp với nhân vật cách điệu | Câu ở 3.11 + "real-time, continuous motion" ở OUTPUT |
| Giọt nước hoặc cháy sáng che mặt ở cận | Dấu vết ống kính đặt sai shot | Chỉ dùng ở toàn và trung; không che mặt (2.10) |

---

## 7. Checklist OPTICS và CAMERA (chạy sau checklist chương 10 của V3 và mục 5 của V3.1)

**OPTICS**
- [ ] Mỗi cut một dòng: cỡ cảnh → FOV và vai trò → chỗ đứng bằng số → ý đồ khung → nét.
- [ ] FOV lấy từ bộ ống của dự án. Cận mặt 18–29°, trung cảnh 47°; ống rộng cách mặt ít nhất 3 m.
- [ ] Dải cỡ cảnh có nguyên nhân: ai đổi khoảng cách, bao nhiêu mét.
- [ ] Có câu khóa quang học; không còn chữ "no drift" đứng một mình.
- [ ] Đổi FOV trong shot chỉ khi Việt chỉ định. Micro-zoom chỉ ở shot hỗn loạn, không ở cận mặt.
- [ ] Lớp nét có ba khoảng cách và câu "focus stays on"; rack focus tối đa một lần.
- [ ] Khung có người nhỏ: có dòng SCALE và câu "that size is correct"; số mét khớp với FOV và khoảng cách.
- [ ] Crop tele có danh sách thứ nằm ngoài khung.
- [ ] Khung 9:16: chuyển động đi theo chiều sâu hoặc chéo; chiều dọc được dùng.
- [ ] Dấu vết ống kính và phơi sáng chỉ khi có lý do, tối đa hai, không che mặt ở cận.

**CAMERA**
- [ ] Đủ năm ngăn; một cú máy chính mỗi shot.
- [ ] Người quay có chỗ đứng, độ cao, tư thế; giá máy qua ba câu kiểm tra vật lý.
- [ ] Chuyển động nền dùng đúng cụm của nấc đã chọn; mỗi sự kiện có nguyên nhân, mốc giây, biên độ.
- [ ] Nấc 4 trở lên có câu giữ chủ thể trong khung. Cận mặt tối đa nấc 3. Ống tele hạ một nấc.
- [ ] Shot đứng viết "cầm tay nhưng không di chuyển"; khóa cứng chỉ khi Việt chỉ định.
- [ ] Máy theo nhịp kể: push có điểm dừng; để nhân vật ra khỏi khung; trung tính ở nhịp hài.
- [ ] Góc chéo khi có hành động; chính diện chỉ khi ghi rõ chủ đích; máy vẫn ở phía tối.
- [ ] Toàn cảnh giấu mặt bằng máy; trung và cận khóa mặt.
- [ ] Có câu chữa lỗi AI khi cảnh có rủi ro (rung mạnh, vật treo, tiền cảnh gần).
- [ ] Có đuôi khóa người vận hành.
- [ ] Nhiều cut: vị trí cuối cut là điểm đầu cut sau; FORMAT MODE có câu "máy không tự cắt trong một cut".
- [ ] Phần review sau prompt báo thêm:
  - số từ của OPTICS và CAMERA;
  - nấc rung đã chọn;
  - giá máy và kết quả kiểm tra vật lý.

---

## 8. Template V4 đầy đủ (hiện hành)

Template này gộp:
- template V3 (chương 11);
- các dòng chèn của V3.1 (mục 2.7, 2.1);
- khối OPTICS, khối CAMERA và các dòng mới của V4.

Shot có start/end frame thì dùng khung prompt ở V3.1 mục 2.8.4, nhưng khối OPTICS và CAMERA viết theo V4.

```
OUTPUT — NON-NEGOTIABLE
- [Only with start/end frames (QĐ5): @IMAGE1 is the first frame and @IMAGE2 is the last frame of this clip.]
- [N] seconds, [aspect ratio exactly as the job], [n] cuts: CUT 1 [0–a]s, CUT 2 [a–b]s, CUT 3 [b–N]s, whole seconds. Hard cuts [on action / on sound]. The camera does not cut on its own within a cut.
- 24 fps, 180-degree shutter, natural motion blur. Real-time, continuous motion in every frame; no frame holds.
- Real-world speed everywhere; no slow motion, no speed ramps [unless: from X to Ys only].
- Screen direction: [rule].
- Nobody looks into the lens [except: who, when — only when Việt specifies].
- Faces, hair, outfits and props exactly as their references, zero drift.
- [Location reference] sets place, materials and light only — never a still frame, never a background plate, never the camera position or framing.
- Photoreal live-action footage. No music, no score, no song, no soundtrack. No subtitles, no on-screen text.

SCENE CONTEXT
[2–5 sentences: what happens, the emotional stages, the reversal at its second, the tone line.] [FINAL FEELING: one sentence, optional.]

ACTIVE REFERENCES
@TAG — [TYPE]. Controls: [face, hair, skin tone / outfit and build / ...]. It does not set expression, eyeline, light or camera angle. [Prop in the LEFT/RIGHT hand.] [Voice: ...] 100% matches the reference. [PRIORITY OVERRIDE: if any framing or style instruction would pull the face away from @TAG, drop that instruction and keep the face.]
@TAG_FACE — expression reference only; same person as @TAG; take only the expression, exactly as strong and no stronger.
@LOCATION — controls layout, materials and practical lights: [...]. The camera position, height and framing come only from this prompt [unless a framing plate is used — V3.1 2.4].
Ignore the studio backdrops of every character sheet and reference.

LOCATION MAP
[Geometry, landmarks, positions in metres, direction of travel, camera axis — "the camera works from [side] throughout".] LIGHT ORIENTATION: [source] on [side]; the camera stays on the shadow side in every cut.

FIRST FRAME AND SPATIAL BLOCKING
THE VERY FIRST FRAME OF THE CLIP IS THIS: [...]. [Who is already mid-action.] Exactly [N] people are present in [location].
[Frame map: three rows (vertical) or three columns (horizontal) — what sits where; distances in metres between key objects.]
[SCALE: the frame covers about [W] m across; [subject] fills about [fraction] of the frame height because [distance / height]; that size is correct; [comparison object].]
BACKGROUND: [what is behind each person from this camera].

FORMAT MODE
[n] cuts, hard cuts at the seconds in OUTPUT. [Which cut carries the camera move; which cuts hold.] The operator's position at the end of each cut is where the next cut begins; positions and the state of everything carry over, nothing resets.

OPTICS
CUT 1 — [size or size range + cause]; about [X]° diagonal field of view ([lens role]); the camera [d] m from [subject], lens at [h] m, [side and angle]; [framing intent]; focus on [named point].
CUT 2 — [...]
CUT 3 — [...]
[Layers: foreground about [d] m — [what], soft; midground about [d] m — [who], sharp; background about [d] m — [what], very soft. Focus stays on [who] for the whole cut.]
[Anamorphic, only with a bright source in frame: elongated vertical oval highlights on [surface]; a horizontal [colour] streak off [source].]
[Lens-surface or exposure trace, only with a reason in the scene.]
Each cut keeps one lens from its first frame to its last: the field of view never changes and the lens never zooms; framing changes only through the operator's motion described in CAMERA.

CAMERA
Operator and rig: [who, where, lens height, posture, rig — per cut]. Their position at the end of each cut is where the next cut begins.
Base motion: [the constant layer, in the words of the chosen step]; never an even rate.
Events: [cause at its second → late reaction, overshoot, settle — per cut].
Other imperfection: [one or two traces].
Bounds: [position, travel, height, angle as positive bounds]; [subject] stays inside the frame in every frame; all instability belongs to the camera and every layer moves with it in parallax; the camera stays on [his] shadow side.
Every move has a human operator behind it: uneven acceleration, late landings, small corrective trims; the camera never moves at a constant speed and never stops instantly.

ACTION TIMING
[0–a]s — CUT 1 — @LOCATION. Camera: [position and the one main move only]. Performance: [...]. Environment and sound: [...]. BACKGROUND: [...]. End state: [...].
[a–b]s — CUT 2 — [...]
[b–N]s — CUT 3 — [...] Final second: the action completes and [subject] settles — a clean out-point.

ACTING TASK — [NAME] (fully invested in the tactic; the work happens in the eyes)
KNOWS / DOES NOT YET KNOW: [...]
SCENE DIRECTION (shared, unspoken): [...]
MOTIVE: [...]
GOAL: [...]
OBSTACLE: [...]
TACTIC: [...]
MOMENT TO MOMENT:
— "[words]" — [verb at the partner + eye-work]
— [beat] — [...]
(Safety: gaze always engaged in the task — never a frozen, glassy, unfocused stare; natural blink cadence.)

PHYSICS
[Weight, inertia, contact, cloth and hair delay; environmental physics kept light; real-world scale for every person, object and vehicle.]

LIGHTING
[One motivated key: source and its position relative to the subject; the camera on the shadow side; which cheek falls into shadow; ratio by mood (QĐ8) with its visible result; contained practicals.]

AUDIO
[Per cut: sounds in order, the loudest named.] [Dialogue language: Vietnamese. Lines: [t]s — {NAME (manner): "..."}.] No music, no score, no song, no soundtrack. No narration, no subtitles.

STYLE
[The five style-prefix lines filled once for the scene (QĐ25) — or the V3 8.4 tech tail.]

QUALITY
Readable faces and hands at held moments. Natural motion blur on fast movements. Stable temporal continuity and consistent anatomy.

POSITIVE CONSTRAINTS
- [The fragile rules of this shot, 8–14 lines in total, stated positively.]
- Each cut keeps its own lens from its first frame to its last; no zoom.
- [He] stays inside the frame in every frame; the camera's clumsiness shows only as imperfect framing.
- All instability belongs to the camera.
- [Counts: ... The output contains only one [character] throughout.]
- No music, no score, no song, no soundtrack.
```

---

## 9. Quyết định

**QĐ26 — chốt ngày 02/11/2026.** Câu hỏi: từ nay có đổi cách viết khối OPTICS và CAMERA theo 17 điểm học từ Listen to Meh không? Việt chọn: **có, theo đề xuất.**

| Điểm | Nội dung | Quyết định | Mục V4 |
|---|---|---|---|
| 1 | OPTICS mỗi cut một dòng, có chỗ đứng bằng số và ý đồ khung | Áp dụng | 2.1 |
| 2 | Thay "no drift" bằng câu khóa quang học | Áp dụng | 2.5 |
| 3 | Dải cỡ cảnh chỉ khi khoảng cách đổi, ghi nguyên nhân | Áp dụng | 2.4 |
| 4 | Khóa tỉ lệ, bố cục chia ô, danh sách thứ ngoài khung | Áp dụng | 2.7 |
| 5 | Bản đồ lớp nét có khoảng cách | Áp dụng | 2.6 |
| 6 | Bộ ống có tên vai trò; chọn FOV theo thứ phải vừa khung | Áp dụng | 2.2 |
| 7 | Đổi FOV giữa shot | Giữ V3 4.7; chỉ khi Việt chỉ định | 2.5 |
| 8 | Dấu vết ống kính và phơi sáng | Áp dụng khi có lý do, giữ sạch | 2.10 |
| 9 | Người quay có thân thể; liên tục qua cut | Áp dụng | 3.2, 4 |
| 10 | Rung hai lớp; thang 7 nấc | Áp dụng; thay V3.1 2.9.1 ý 4 | 3.3, 3.4 |
| 11 | Imperfection ngoài rung; micro-zoom | Áp dụng; micro-zoom có điều kiện | 3.8, 2.5 |
| 12 | Máy theo nhịp kể | Áp dụng | 3.6 |
| 13 | Câu chữa lỗi AI (máy và chủ thể, parallax) | Áp dụng | 3.11 |
| 14 | Khóa cứng cho hài khô | Giữ QĐ9; mặc định cầm tay không di chuyển | 3.5 |
| 15 | Góc chéo cho hành động; chính diện có chủ đích | Áp dụng cách ghi | 3.9 |
| 16 | Kiểm tra vật lý giá máy | Áp dụng | 3.2 |
| 17 | Chuỗi cut không mốc giây | Giữ V3 7.1; thêm câu khóa cắt | 4 |

- QĐ1–QĐ25 giữ nguyên như V3.1 mục 6.
- Danh sách quyết định chuẩn vẫn ở V3.1 mục 6; QĐ26 được ghi thêm vào đó.

---

## 10. Nguồn

- **Bằng chứng chính:** `claude/LISTEN_TO_MEH_OPTICS_CAMERA_STUDY_byviet.md`. Đọc 498 prompt Seedance 2.5 và 42 khung của phim Listen to Meh (Purga Studio), giải nhất Higgsfield Global Film Festival 2026.
- **Project mở:** [Listen to Meh trên Higgsfield](https://higgsfield.ai/@rococo_table_radical/projects/listen-to-meh).
- **Tài liệu project:**
  - V3 chương 4, 5, 7, 11;
  - V3.1 mục 0.4, 2.1, 2.2, 2.5, 2.8, 2.9;
  - style-prefix-byviet;
  - KT 2.3 (guide của Higgsfield ghi FOV bằng độ), KT 14.19 (thư viện câu máy hữu cơ);
  - Bộ Kiến Thức Cinematography, file 05 (phối cảnh do khoảng cách);
  - `claude/HIGGSFIELD_FESTIVAL_TOP3_CASE_STUDY_byviet.md`.

*PROMPT STANDARD V4 — lớp OPTICS và CAMERA — byviet — 02/11/2026. Đọc cùng V3 và V3.1.*
