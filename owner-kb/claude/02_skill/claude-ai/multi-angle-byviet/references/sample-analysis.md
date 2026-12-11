# GIẢI PHẪU PROMPT MẪU "VƯỜN TIỆC TRƯA"

Prompt gốc nằm ở `example-garden-lunch.md`. File này giải thích vì sao prompt giữ được nhất quán qua 13 góc máy, trích bank từ khóa theo chức năng, và chỉ ra chỗ phải sửa để đạt chuẩn project.

## Mục lục
1. Prompt làm gì
2. Kiến trúc năm khối
3. Bảng 13 shot
4. Mười hai kỹ thuật then chốt
5. Bank từ khóa theo chức năng — 12 nhóm
6. Nhịp dựng của chuỗi
7. So với chuẩn project: giữ gì, sửa gì
8. Kết quả chạy script trên prompt mẫu

---

## 1. Prompt làm gì

- Output: 30.000 s, 16:9, 13 shot, 12 cú cắt cứng.
- Input: một video tham chiếu diễn xuất và một ảnh asset con chó. Video là một bản dựng có sẵn — "the supplied to_upscale.mp4 edit" — nên đây là **Mode B**: dựng lại bản dựng với chất lượng cao hơn, giữ mọi mốc cắt, chèn thêm một con chó.
- Ý tưởng lõi: 13 shot là 13 máy quay của cùng một buổi quay, chạy chung một đồng hồ với video gốc.

---

## 2. Kiến trúc năm khối

| Khối | Vai trò | Câu then chốt |
|---|---|---|
| REFERENCE INPUTS | khai vai trò từng input, đóng tập input, nêu nguồn của timeline | `Use these two inputs only.` |
| MASTER DIRECTION | hợp đồng tổng: thông số, khái niệm đồng thời, công thức t = t, danh sách giữ nguyên, cấm chạy lại, giữ mốc cắt, cách kết | `output time t depicts the corresponding reference time t` |
| CONTINUITY | danh tính năm người, kiểm kê bối cảnh và đạo cụ, luật thế giới–màn hình, luật trạng thái, đoạn con chó | `the people and furniture retain their physical positions` |
| TIMECODED CAMERA SEQUENCE | 13 shot; mỗi shot là một dòng tiêu đề — số shot, mốc giây, tên ngắn — và 4–7 câu | `Hard cut to …` |
| FINISH | giữ chất ảnh, khoanh vùng hiệu ứng, danh sách cấm, câu chốt hợp đồng | `Keep special glass distortion and bottle-mounted rolling motion only in their assigned shots.` |

Khung này trùng cấu trúc bốn phần chính thức của Seedance 2.5: tham chiếu → câu tóm tắt → sự kiện theo mốc → ràng buộc kết. Tiêu đề shot có dạng `01 | 0.000-2.569 seconds | Frontal introduction, pulling back`.

---

## 3. Bảng 13 shot

| # | Giây | Dài | Thiết lập | Tầng | Độ cao | Chuyển động | Vì sao ở đây |
|---|---|---|---|---|---|---|---|
| 01 | 0.000–2.569 | 2.57 | cận trung chính diện, lùi máy hé lộ | T1.3 | tầm mắt ngồi | dolly lùi | hook, giới thiệu nhân vật chính, mở bàn tiệc |
| 02 | 2.569–5.038 | 2.47 | overhead 85–90° | T3.1 | trên đỉnh | trôi rất nhẹ | định vị 5 chỗ ngồi và con chó |
| 03 | 5.038–7.074 | 2.04 | trung cảnh ngang mặt bàn qua ly | T2.5 + T2.10 | mặt bàn | gần như cố định | "nạp" cho sự kiện: tay bắt đầu với chai |
| 04 | 7.074–9.877 | 2.80 | máy gắn vai chai, góc cực thấp | T4.1 | gắn vật | cứng theo chai, chân trời lăn | sự kiện đạo cụ: mở nút, nghiêng rót |
| 05 | 9.877–11.645 | 1.77 | máy trong ly nhìn lên | T4.2 | trong vật | cố định trong ly | payoff của cú rót |
| 06 | 11.645–14.147 | 2.50 | overhead nghiêng 45–55° qua lá | T3.2 | cao | trôi nhẹ | tái định vị, reset trục, thấy lại con chó |
| 07 | 14.147–16.483 | 2.34 | two-shot ngược trục, viền qua vai | T2.9 + T1.5 | tầm mắt ngồi | — | trao bánh giữa hai người |
| 08 | 16.483–18.018 | 1.54 | trung cảnh chính diện cô áo xanh | T1.7 | mặt bàn | gần như cố định | phản ứng |
| 09 | 18.018–21.355 | 3.34 | ba lớp, trôi ngang + chuyển nét | T2.6 | tầm mắt ngồi | trôi ngang, chuyển nét | nối cuộc trò chuyện qua bàn |
| 10 | 21.355–23.757 | 2.40 | cận con chó sát cỏ, góc rộng | T3.3 + T1.9 | sát đất | — | yếu tố chèn + cái chạm, vuốt đầu |
| 11 | 23.757–25.259 | 1.50 | qua vai cô áo xanh | T1.6 | tầm mắt ngồi | gần như đứng yên | anh chính quay sang nói với cô |
| 12 | 25.259–27.661 | 2.40 | cận sạch anh chính | T1.4 | tầm mắt | — | đỉnh cảm xúc, ánh nhìn |
| 13 | 27.661–30.000 | 2.34 | nhóm ba người + đẩy máy | T1.10 | tầm mắt ngồi | dolly tiến, bị cắt cụt ở 30 s | kết, soi gương với shot 1 |

Tỉ lệ tầng: 5 shot Tầng 1, 3 shot Tầng 2, 3 shot Tầng 3, 2 shot Tầng 4.

---

## 4. Mười hai kỹ thuật then chốt

**K1. Đồng hồ chung.** `output time t depicts the corresponding reference time t` — một công thức thay cho 13 câu "shot này ứng với đoạn nào". Mọi shot chạy trên cùng một trục thời gian.

**K2. Khái niệm đồng thời.** `as if the camera setups captured the same event simultaneously` biến danh sách shot thành một buổi quay nhiều máy: mỗi cú cắt là chuyển máy, không phải take mới.

**K3. Danh sách giữ nguyên có thứ tự.** `Preserve the original speed, dialogue, gestures, pauses, interactions and action order` kể tên từng thứ model hay tự ý đổi — kể cả khoảng lặng.

**K4. Thế giới khác màn hình.** `The camera may change screen positions; the people and furniture retain their physical positions` cho phép trái/phải đổi theo máy nhưng cấm người đổi chỗ thật.

**K5. Trạng thái có tên.** `Match object states across cuts: cork removal, bottle tilt, liquid level, passing food, hand contacts and releases` gọi tên từng trạng thái để model theo dõi được; chữ "releases" chặn lỗi tay vẫn cầm sau khi đã buông.

**K6. Biệt danh hình ảnh.** Mỗi người phân biệt bằng 1–2 đặc điểm nổi nhất — tóc xoăn và ria, áo ngà, áo xanh, tóc bạc và kính. Không cần tên riêng.

**K7. Neo kép cho yếu tố chèn.** Vị trí thật `beside the main man's physical RIGHT leg/chair, in the gap toward the ivory-clad woman` đi kèm bản dịch ra màn hình cho một góc cụ thể: `screen-left of the main man in the overhead views`.

**K8. Lịch hiện diện và quyền vắng mặt.** `Show it naturally in shots 2, 6 and 10` + `Let it remain outside the frame or hidden in other shots` + `honest partial occlusion` + `only as this perspective permits`. Vì không bị ép vào mọi khung, model không phải dời con chó để giữ nó trong hình.

**K9. Số đo thay tính từ.** `approximately 85-90-degree bird's-eye view looking almost vertically down`, `45-55 degrees`, `seated eye level`, `table level`, `grass level`, và mốc ba chữ số thập phân khớp từng khung của bản dựng.

**K10. Ngôn ngữ cú gắn máy.** `apparently fixed low on the green bottle's shoulder`, `moves rigidly with it`, `the surrounding world rolls and tilts`, `rolling horizon`, `This entire movement is one shot`, `Keep a full rectangular image without a circular vignette`.

**K11. Khoanh vùng hiệu ứng hai tầng.** Trong shot: `Remain inside this same glass throughout the shot`. Ở FINISH: `Keep special glass distortion and bottle-mounted rolling motion only in their assigned shots`.

**K12. Chặn tăng tốc ở shot bị cắt cụt.** `Continue only through reference time 30.000 seconds. End during the push-in on the frontal medium framing… His right hand is raised beside his face near the endpoint.` Khi giới hạn 30 s cắt ngang một cú máy, model có xu hướng tăng tốc để hoàn tất nó; mô tả khung kết cụ thể giữ nó lại.

Thêm năm thói quen nhỏ đáng học: thang tĩnh–động (`nearly stationary`, `nearly fixed`, `mostly fixed`, `restrained drift`, `gently floating`); giữ hướng nhìn gốc (`Preserve the reference's gaze direction`); tên shot = thiết lập + mục đích (`Bottle-mounted extreme low angle`, `Woman in blue, reaction`); tay đúng (`with his correct hands and grip`); trạng thái kết của shot (`until the view becomes immersed and obscured`).

---

## 5. Bank từ khóa theo chức năng

### A. Hợp đồng thời gian
- `as if the camera setups captured the same event simultaneously` — nhiều máy, một sự kiện
- `The performance continues through every cut` — diễn xuất không đứt ở cú cắt
- `output time t depicts the corresponding reference time t` — đồng hồ chung
- `Preserve the original speed, dialogue, gestures, pauses, interactions and action order` — danh sách giữ nguyên
- `Keep every existing cut time` — Mode B: giữ mốc cắt
- `capped at 30.000 seconds` — giới hạn rõ khi video gốc dài hơn
- `stop the final shot at 30.000 seconds without speeding up, freezing or adding a fade` — cách kết

### B. Thế giới và vị trí
- `the people and furniture retain their physical positions` — vị trí thuộc thế giới
- `all five diners in their unchanged seats` — nhắc chỗ ngồi trong shot định vị
- `occupies the far short end of the table` — vị trí theo hình học vật neo
- `physical RIGHT … appears screen-left … in the overhead views` — dịch thế giới → màn hình
- `never relocate it to maintain a fixed screen position` — cấm "giữ chỗ trên màn hình"

### C. Trạng thái
- `Match object states across cuts: …` — kèm danh sách trạng thái có tên
- `Show the original cork removal with his correct hands and grip` — đúng tay, đúng cách cầm
- `until the view becomes immersed and obscured` — trạng thái kết của shot

### D. Danh tính và đếm
- `the curly-haired, mustached main man in the loose fine-striped white shirt` — biệt danh hình ảnh
- `exact faces, hair, ages, clothes, seated positions, expressions and performance` — danh sách khóa danh tính
- `exactly ONE dog` · `Use these two inputs only` · `two reference inputs only` — đếm và đóng tập

### E. Yếu tố chèn
- `Use [image] to define exactly ONE dog's identity: …` — ảnh chỉ quy định danh tính
- `Preserve its reference scale, posture and action` — giữ tỉ lệ thật
- `Show it naturally in shots 2, 6 and 10, with correct occlusion by chairs, people and tablecloth` — lịch hiện diện
- `Let it remain outside the frame or hidden in other shots` — quyền vắng mặt
- `Reveal … only as this perspective permits, with honest partial occlusion` — che khuất trung thực
- `Keep the dog grounded beside the same chair` — neo lại trong shot cận

### F. Thiết lập máy
- `seated eye level` · `low table-level` · `table height` · `grass level` · `very low, wide-angle camera`
- `approximately 85-90-degree bird's-eye view looking almost vertically down`
- `high three-quarter view looking down at approximately 45-55 degrees`
- `Hard cut across the table` — góc ngược
- `seated-eye-level over-shoulder composition`

### G. Bố cục và tiền cảnh
- `blurred clear glassware, pitcher edges, dishes and passing hands as foreground layers`
- `Out-of-focus near-side diners create over-shoulder framing at the edges`
- `Soft leaves frame the upper edges` · `through softly blurred sunlit leaves and branches`
- `[her] blurred hair and shoulder fill the LEFT foreground; [he] occupies the RIGHT`
- `The bottle neck anchors the lower center while he towers above against the roofline and sky`

### H. Chuyển động và độ tĩnh
- `Smoothly dolly backward, naturally reducing his size in frame`
- `Preserve the gentle physical pullback and changing foreground parallax`
- `Match the reference's restrained drift` · `stable, gently floating framing`
- `mostly fixed` · `nearly fixed framing` · `nearly stationary camera`
- `Begin the same smooth forward dolly as the reference`

### I. Nét và chiều sâu
- `shallow depth of field and natural foreground occlusion`
- `Begin with the older man sharp. Drift laterally and transfer focus to the main man`
- `allowing the older man's head and shoulder to soften into foreground framing`
- `Preserve the distinct foreground, middle and background distances`
- `Keep his face readable against softly blurred greenery`

### J. Máy đặc biệt
- `apparently fixed low on the green bottle's shoulder, looking upward along its neck`
- `the camera moves rigidly with it: the surrounding world rolls and tilts`
- `Preserve the strong perspective and rolling horizon`
- `a camera inside the receiving clear drinking flute, near its bottom, looking upward through the circular rim`
- `concentric glass refraction` · `Preserve the glass rim and optical distortion`

### K. Canh giữ và khoanh vùng
- `This entire movement is one shot.`
- `Keep a full rectangular image without a circular vignette.`
- `Remain inside this same glass throughout the shot.`
- `Keep special glass distortion and bottle-mounted rolling motion only in their assigned shots.`
- `Continue only through reference time 30.000 seconds.`

### L. Hoàn thiện
- `Preserve the reference's natural photographic texture, warm color, sunlight direction, lens character, motion blur, focus transitions and audio` — LOOK MODE giữ chất gốc
- `Preserve the reference's gaze direction, including looking toward the camera where present` — xem mục 7: xung đột với luật tác giả
- `One finished 30.000-second video; two reference inputs only.` — câu chốt hợp đồng

---

## 6. Nhịp dựng của chuỗi

- **Độ dài:** 1.50–3.34 s, trung bình 2.31 s. Shot dài nhất là shot nhiều thông tin nhất (ba lớp, shot 9); ngắn nhất là phản ứng và qua vai (shot 8, 11).
- **Cỡ cảnh xen kẽ:** cận trung → overhead → trung → cực thấp → macro trong ly → toàn cao → two-shot → trung → ba lớp → cận thấp → qua vai → cận → nhóm. Không có hai shot liền nhau cùng cỡ và cùng độ cao.
- **Độ cao:** nửa đầu nhảy liên tục giữa tầm mắt, đỉnh, mặt bàn, gắn chai, trong ly, cao; nửa sau ổn định quanh tầm mắt — khớp nguyên tắc đặt shot khó ở nửa đầu.
- **Cụm sáng tạo:** shot 4–5 gom quanh cú rót theo chuỗi năng lượng chai → ly; shot 3 "nạp" trước bằng bàn tay bắt đầu nâng chai, shot 6 "xả" sau bằng toàn cảnh.
- **Trục:** shot 2 và 6 là hai shot trung tính; góc ngược ở shot 7 đến ngay sau shot trung tính 6.
- **Con chó:** chỉ hiện ở 2, 6, 10 — những góc thật sự nhìn được chỗ của nó cạnh ghế; ở tầm mắt, khăn bàn và ghế che nó.
- **Mở và kết:** lùi máy ở shot 1, đẩy máy ở shot 13; cả hai đặt anh chính làm trung tâm.

---

## 7. So với chuẩn project: giữ gì, sửa gì

**Giữ:** cả năm câu khóa; neo kép; lịch hiện diện và quyền vắng mặt; số đo thay tính từ; ngôn ngữ cú gắn máy; khoanh vùng hai tầng; câu chặn tăng tốc; tên shot = thiết lập + mục đích.

**Sửa:**

| Vấn đề | Luật | Viết lại |
|---|---|---|
| `<<<video_1>>>`, `<<<image_1>>>` | V3 6.1; < > là ký tự hiệu ứng âm thanh của Seedance 2.5 | `@video1`, `@image1` hoặc tag người dùng đặt, kèm bảng đối chiếu |
| `Do not restart a performance when the camera changes.` | V3 0.7 viết khẳng định | `Each new angle joins the performance mid-action; nothing restarts at a cut.` |
| `Do not add another dog, a new person or any extra reference-derived object.` | V3 0.7 | `Exactly one dog and exactly five people exist in the whole video; every object comes from @video1.` |
| `Do not accelerate the move to reach the tighter portrait…` | V3 0.7 | `The push-in keeps its reference speed and is still moving at 30.000 s, ending on [framing].` |
| `No additional cuts, transition morphs, invented actions, altered seating…` | V3 0.7; phủ định chỉ chắc ăn với phụ đề và âm thanh | `Exactly thirteen shots and twelve hard cuts; every action comes from @video1 at its original moment; seats stay as mapped. No music, no subtitles, no titles.` |
| Shot 1, 8, 13 chính diện và đặt giữa | luật tác giả | 3/4 trước 20–35° phía bóng, lệch tâm; giữ chính diện chỉ khi chủ ý và ghi lý do |
| Shot 12 `looking toward the camera where present` | luật tác giả: không nhìn ống kính trừ khi chủ ý | Chủ ý → giữ, ghi lý do. Không chủ ý → máy lệch ≥15° khỏi trục máy gốc, `the look passes beside the lens` |
| Chỉ có `warm sunlight and shadows` | luật ánh sáng tác giả | Khối LIGHT AND LOOK: hướng nắng theo thế giới, khoảng 8:1, phía bóng cho từng shot |
| Không có OUTPUT, WORLD MAP, BACKGROUND, FOV, FIRST FRAME, POSITIVE CONSTRAINTS | V3 0.5, 6.3, 6.4, 4.1, 8.6 | Thêm theo template trong SKILL.md |
| `Smoothly dolly backward` | chuyển động không đều | `dolly backward, easing out of the move as he settles` |
| Không có tech tail | V3 0.10 | Chọn một LOOK MODE: tech tail film của project, hoặc giữ câu `Preserve the reference's … texture` — không trộn |
| Shot 3 và 5 không neo diễn xuất gốc | khóa thời gian từng shot | `Follow @video1 from 5.038 to 7.074 s: …` |

---

## 8. Kết quả chạy script trên prompt mẫu

**check_multiangle.py** — 1 lỗi, 11 cảnh báo. Lỗi: placeholder `<<<…>>>` ×6. Cảnh báo: ký tự `< >` ×18; cả 13 shot thiếu BACKGROUND; shot 1, 3, 7, 8, 9, 11, 12, 13 không ghi FOV; shot 3, 5 không neo diễn xuất gốc; 4 câu mở bằng phủ định; góc chính diện và đặt giữa ở shot 1, 8, 13; nhìn ống kính ở shot 12, 13; thiếu OUTPUT, FIRST FRAME, POSITIVE CONSTRAINTS. Đạt cả năm câu khóa.

**screen_map.py** với `assets/plan-example.json` — chỗ ngồi dựng lại từ câu chữ của prompt; hướng nắng và vị trí máy gốc là giả định minh họa. Script tái hiện đúng các câu vị trí của prompt: overhead, tay phải thật của anh chính = trái màn hình và con chó ở bên trái anh; shot 7, chàng trai trái và bà áo ngà phải, ngược sáng; shot 9, ông tóc bạc ở tiền cảnh phải 77% với profile trái 89°, cô áo xanh giữa, anh chính sâu bên trái; shot 11 và 13. Script cắm cờ: anh chính gần chính diện ở shot 1, 3, 9, 12, 13 và cô áo xanh ở shot 8; shot 1, 3, 9, 12, 13 nằm trên trục máy gốc nên mọi cái nhìn về đó thành nhìn ống kính; ba chỗ có thể vượt trục anh chính–cô áo xanh: 07→08, 10→11, 11→12. Bàn nhiều người đổi trục theo cặp đang tương tác, nên đây là chỗ cần xem lại chứ chưa chắc là lỗi.
