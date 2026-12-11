# THƯ VIỆN GÓC MÁY — từ cơ bản đến sáng tạo

Thư viện của skill multi-angle-byviet, rút từ bộ kiến thức cinematography của project (ngôn ngữ shot, bố cục, quang học, chuyển động máy, ánh sáng, dựng), PROMPT_STANDARD V3 và prompt mẫu "vườn tiệc trưa". Mỗi góc ghi theo cùng một khuôn:

- **Ý nghĩa** — cảm xúc hoặc chức năng kể chuyện.
- **Dùng khi** — trong một chuỗi multi-cam, beat nào gọi góc này.
- **Prompt** — cụm tiếng Anh dán được; thay phần trong [ ].
- **Vật lý** — máy thật sự đứng đâu, cái gì che, cái gì lộ ra.
- **Rủi ro → sửa** — model hay làm sai gì và cách khóa.
- **Độ người** — một chi tiết khuyết điểm chủ đích để khung không "quá hoàn hảo".

## Mục lục
0. Cách dùng
1. Năm thang đo nền: cỡ cảnh · độ cao · góc quanh mặt · ống kính · cường độ chuyển động
2. Tầng 1 — Cơ bản: T1.1–T1.10
3. Tầng 2 — Trung cấp: T2.1–T2.11
4. Tầng 3 — Nâng cao: T3.1–T3.10
5. Tầng 4 — Sáng tạo, máy bất khả thi: T4.1–T4.9
6. Kỹ thuật phá khóa thời gian — mặc định không dùng
7. Bản đồ động cơ: nhịp → góc
8. Năm chuỗi sáng tạo
9. Công thức pha trộn cho một clip 30 giây

---

## 0. Cách dùng

1. Chọn theo beat, không theo độ "ngầu". Trả lời trước ba câu: sự kiện của khoảnh khắc là gì, ai đang nắm thế, khán giả nên đứng ở đâu — trong đầu nhân vật, bên cạnh, hay quan sát từ xa. Rồi mới chọn cỡ → độ cao → góc → ống → chuyển động.
2. Tầng càng cao, model càng dễ sai. Tầng 1–2 tin cậy cao; Tầng 3 cần số đo (độ, cm, % khung); Tầng 4 cần mô tả cơ chế gắn máy và câu khoanh vùng hiệu ứng. Một clip 30 s dùng tối đa 1–3 góc Tầng 4.
3. Mọi góc vẫn chịu năm khóa: thứ trong khung phải đúng giây, đúng chỗ, đúng trạng thái như video gốc.
4. Mặc định của tác giả áp lên mọi góc: mặt người lệch ≥20° khỏi trục nhìn — 3/4 trước 20–35° là bản "gần chính diện" an toàn; không đối xứng quá mức; máy ở phía bóng của mặt so với nguồn sáng chính, tương phản khoảng 8:1; không ai nhìn ống kính; chuyển động không đều.
5. Luật ống kính V3: mặt không bao giờ lên ~84°; chân dung ~29°, trung cảnh và toàn thân ~47°, nhóm ~63°. Với góc rộng, mặt cách ống ≥3 m hoặc mặt không phải chủ thể.

---

## 1. Năm thang đo nền

### 1.1 Cỡ cảnh

| Cỡ | Prompt | Chức năng |
|---|---|---|
| Đại viễn | `extreme wide shot, tiny figures` | choáng ngợp, cô độc, địa lý lớn |
| Viễn / toàn | `wide shot` / `full body shot` | định vị, hành động cơ thể |
| Cao bồi | `cowboy shot, mid-thigh up` | sẵn sàng, đối đầu |
| Trung | `medium shot, waist up` | hành vi, quan hệ |
| Cận trung | `medium close-up, chest up` | gần gũi |
| Cận | `close-up, shoulders and face` | nội tâm |
| Cận hẹp | `tight close-up, chin to forehead` | áp lực |
| Đặc tả | `extreme close-up of [the eyes / the hands]` | cường độ cực đại |
| Insert / macro | `macro insert of [object]` | thông tin vật chất, giác quan |

### 1.2 Độ cao máy — luôn ghi số đo, vì model hay kéo máy về tầm mắt

| Bậc | Số đo | Prompt | Cảm giác |
|---|---|---|---|
| Sát đất | 5–20 cm | `lens [10] cm above the [grass], tilted up [20]°` | quy mô, con vật, bước chân |
| Gối | ~50 cm | `lens at knee height` | trẻ con, rình, đe dọa nhẹ |
| Mặt bàn | 75–90 cm | `lens at tabletop height, level with the plates` | bữa ăn, đồ vật thành nhân vật |
| Tầm mắt ngồi | 110–125 cm | `seated eye level` | trung tính khi mọi người ngồi |
| Tầm mắt đứng | 150–170 cm | `standing eye level` | trung tính |
| Cao | 2.5–4 m | `high angle from [a balcony / a tree], about [40]° down` | yếu thế, toàn cục |
| Overhead | trên đỉnh | `approximately 85–90° bird's-eye view looking almost vertically down` | bản đồ, số phận, đồ họa |

### 1.3 Góc ngang quanh mặt — đo từ hướng nhân vật đang nhìn

| Góc | Tên | Prompt | Ghi chú |
|---|---|---|---|
| 0–15° | chính diện | `head-on frontal` | tác giả tránh, trừ khi chủ ý |
| 20–35° | 3/4 trước hẹp | `front three-quarter, camera [25]° off [his] eyeline to [his] [left]` | mặt đọc rõ, vẫn có chiều sâu |
| 40–60° | 3/4 | `three-quarter view` | mặc định cho đối thoại |
| 75–100° | profile | `clean [left] profile` | quan sát, khoảng cách |
| 120–150° | 3/4 sau | `back three-quarter, past [his] [right] ear` | đứng sau nhân vật, thấy điều họ thấy |
| 165–180° | sau lưng | `from directly behind` | bí ẩn, theo dõi |

`scripts/screen_map.py` tính góc này cho từng người trong từng shot và cắm cờ khi dưới 20°.

### 1.4 Ống kính — FOV chéo theo độ, theo V3 4.2

~107° địa lý cực rộng, tiền cảnh phình · ~84° location, không lên mặt · ~63° nhóm, location có vật chính · ~57° không gian chật, trong xe · ~47° trung cảnh, toàn thân · ~29° chân dung, insert · ~18° cận cô lập, nén nền · ~8° quan sát từ xa, bắt buộc có tiền cảnh che.

Tele cần ít nhất 4 dấu hiệu: nền nén phẳng, chỉ chủ thể nét, bokeh mịn, máy ở xa về vật lý. Góc rộng cần ít nhất 3 dấu hiệu: tiền cảnh phình, đường thẳng vẫn thẳng, thấy bối cảnh tới mép khung. Ống cố định trong một shot.

### 1.5 Cường độ chuyển động máy — thang từ khóa

`locked-off` → `nearly stationary` → `nearly fixed` / `mostly fixed` → `restrained drift` → `gently floating` → `slow lateral drift` → `slow push-in` / `slow pull-back` → `tracking at [walking] pace` → `handheld from [a named operator position]` → `rigid object-mounted motion`.

Câu "độ người" dùng chung: `the frame settles a beat after the action starts` · `a faint breathing float` · `the framing lags a fraction behind [his] gesture, then catches up` · `eases out of the move and holds`.

Một shot, một chuyển động máy chính. Máy đứng yên khi cơ thể nhân vật là sự kiện. Mọi cú máy có động cơ: một vật đang chuyển động trong cảnh, hoặc trạng thái cảm xúc của nhân vật.

---

## 2. TẦNG 1 — CƠ BẢN: coverage nền móng

Bộ góc mọi buổi quay multi-cam đều có, độ tin cậy cao. Một chuỗi tốt thường có khoảng một nửa số shot thuộc tầng này.

### T1.1 Master toàn cảnh — Wide master
- **Ý nghĩa:** định vị ai ở đâu và khoảng cách giữa họ; mọi cú cắt sau dựa vào bản đồ này.
- **Dùng khi:** shot 2–3 của chuỗi, sau hook; nhắc lại sau 4–6 shot chặt; khi cả nhóm cùng phản ứng.
- **Prompt:** `wide master from [world position], about [63]° diagonal field of view, the whole [table / room] and all [N] people readable in their fixed places`
- **Vật lý:** đặt lệch 3/4 so với trục chính của không gian để có chiều sâu; lùi đủ xa để người ngoài cùng không bị mép khung cắt.
- **Rủi ro → sửa:** mặt nhỏ dễ méo → không đặt trọng tâm vào mặt, viết `faces small but readable`; người thừa → `exactly [N] people`.
- **Độ người:** `the frame settles after a tiny pan correction`.

### T1.2 Trung cảnh đơn 3/4 — Medium single
- **Ý nghĩa:** hành vi và cảm xúc vừa phải; mặt và tay cùng đọc được.
- **Dùng khi:** một người nói câu dài, hoặc thao tác tay quan trọng.
- **Prompt:** `medium shot, waist up, front three-quarter on [epithet], camera [30]° off [his] eyeline on [his] shadow side, about 47° diagonal field of view, [him] on the [left] third looking screen-[right]`
- **Vật lý:** máy bên kia hoặc chéo bàn; người ngồi gần máy thành tiền cảnh mờ nếu máy thấp.
- **Rủi ro → sửa:** model đặt giữa và chính diện → nêu phần ba, hướng nhìn, chừa looking room.
- **Độ người:** `a faint breathing float`.

### T1.3 Cận trung — Medium close-up
- **Ý nghĩa:** gần gũi; vai và mặt.
- **Dùng khi:** câu quan trọng; phản ứng có cử chỉ tay gần mặt.
- **Prompt:** `medium close-up, chest up, [epithet] on the [right] third, about 29–35° diagonal field of view, focus on the near eye`
- **Vật lý:** máy 1.5–2.5 m; nền mềm nhưng còn đọc được.
- **Rủi ro → sửa:** mặt trôi → nhắc biệt danh và tag trong shot; mắt chết → giao nhiệm vụ cho đôi mắt, không chữa bằng ánh sáng.
- **Độ người:** `the framing lags a fraction behind his gesture, then catches up`.

### T1.4 Cận sạch — Clean close-up
- **Ý nghĩa:** nội tâm; không vật cản, mặt có toàn quyền.
- **Dùng khi:** đỉnh cảm xúc, câu chốt, khoảnh khắc quyết định — prompt mẫu shot 12.
- **Prompt:** `unobstructed close-up, shoulders and upper chest in frame, about 29° diagonal field of view, [background] soft behind`
- **Vật lý:** ống ~29°, máy cách mặt ≥1.5 m — không gí sát.
- **Rủi ro → sửa:** danh tính trôi mạnh nhất ở cận → khóa mặt theo từng bộ phận qua tag; giữ đúng hướng nhìn của video gốc.
- **Độ người:** `a single natural blink mid-line`.

### T1.5 Cảnh hai người — Two-shot
- **Ý nghĩa:** quan hệ; thấy cả nguyên nhân và kết quả trong một khung.
- **Dùng khi:** trao vật, chạm, cụng ly, đối đáp nhanh.
- **Prompt:** `two-shot at seated eye level: [A] on the left, [B] on the right, both in three-quarter; the near-side diners' out-of-focus shoulders frame the edges`
- **Vật lý:** biến thể profile 50/50, dirty two-shot, two-shot đối trục — prompt mẫu shot 7.
- **Rủi ro → sửa:** hai người đổi chỗ → BACKGROUND riêng sau lưng từng người; kiểm trái/phải bằng screen_map.
- **Độ người:** `one of them shifts weight, briefly overlapping the other`.

### T1.6 Qua vai — Over-the-shoulder
- **Ý nghĩa:** đối thoại có áp lực; khán giả đứng sau vai một người.
- **Dùng khi:** hai người đối đáp; muốn giữ cả người nghe trong khung.
- **Prompt:** `over-the-shoulder: [A]'s blurred hair and shoulder fill the [left] [25]% of frame; [B] on the [right] in medium three-quarter`
- **Vật lý:** máy sau-chéo người tiền cảnh; lưng người tiền cảnh lộ ra → dùng panel lưng của character sheet.
- **Rủi ro → sửa:** vai quá to hoặc quá nhỏ → ghi % khung và `heavily out of focus`.
- **Độ người:** `the foreground shoulder shifts slightly as she breathes`.

### T1.7 Phản ứng — Reaction single
- **Ý nghĩa:** cảm xúc thường nằm ở người nghe, không ở người nói.
- **Dùng khi:** câu thoại có chữ chốt — cắt sang người nghe ngay trên chữ đó.
- **Prompt:** `reaction single on [listener epithet], [angle and lens], [listening task in one line]`
- **Vật lý:** ở Mode A, người nghe có thể chưa từng lộ rõ mặt trong video gốc → bắt buộc có tag nhân vật và listening task.
- **Rủi ro → sửa:** mặt đơ → nhiệm vụ cho đôi mắt, ví dụ `she decides whether he means it`, thay vì tả biểu cảm.
- **Độ người:** `a small swallow before the smile`.

### T1.8 Insert đặc tả — Insert
- **Ý nghĩa:** thông tin vật chất — bàn tay, đạo cụ, trạng thái.
- **Dùng khi:** đạo cụ đổi trạng thái (mở nút chai, rót, ký tên); che một điểm nối khó.
- **Prompt:** `insert at tabletop height, about 29° diagonal field of view: [his right hand] [twisting the cork], [thumb pressing up]`
- **Vật lý:** luôn ghi tay nào, cách cầm, vị trí ngón.
- **Rủi ro → sửa:** tay hỏng → giữ insert 1.5–2.5 s, mô tả lực và tiếp xúc.
- **Độ người:** `a fingertip slips once before the grip settles`.

### T1.9 Cảnh chèn — Cutaway
- **Ý nghĩa:** thở, không khí, chi tiết thế giới — con vật, lá, bếp, người qua đường.
- **Dùng khi:** giữa hai nhịp căng; khi yếu tố chèn mới cần xuất hiện.
- **Prompt:** `cutaway to [element] at [world position], [height], [lens]`
- **Vật lý:** cutaway vẫn bị khóa thời gian — thứ trong cutaway phản ứng đúng giây của sự kiện, ví dụ con chó vểnh tai đúng lúc nút chai bật.
- **Rủi ro → sửa:** model bịa yếu tố mới → chỉ dùng thứ có trong video gốc hoặc asset đã khai.
- **Độ người:** `a leaf crosses the frame on a gust`.

### T1.10 Nhóm — Group shot
- **Ý nghĩa:** cộng đồng, cao trào chung.
- **Dùng khi:** cả nhóm cùng phản ứng; shot kết.
- **Prompt:** `three-shot: [A] slightly right of centre, [B] at frame left, [C] at frame right, the meal and glassware across the foreground`
- **Vật lý:** tránh đối xứng tuyệt đối — lệch tâm 10–15%, máy lệch trục 20–30°.
- **Rủi ro → sửa:** thêm người → đếm chính xác; đổi chỗ → nhắc chỗ theo mặt đồng hồ.
- **Độ người:** `their reactions ripple a beat apart, never in unison`.

---

## 3. TẦNG 2 — TRUNG CẤP: góc mang nghĩa, chiều sâu, độ cao

### T2.1 Góc thấp — Low angle
- **Ý nghĩa:** quyền lực, trỗi dậy, đe dọa, anh hùng.
- **Dùng khi:** nhân vật nắm thế — nâng ly chúc, tuyên bố, đứng dậy.
- **Prompt:** `low angle, lens at tabletop height, [80] cm, tilted up [15]° toward [epithet], [the roofline and sky] above [him]`
- **Vật lý:** thấy phía trên đầu nhân vật — trần, mái, trời, tán lá; gọi tên thứ đó để model tin máy thấp thật.
- **Rủi ro → sửa:** model chỉ hạ máy nhẹ → cm + độ nghiêng + vật thấy phía trên.
- **Độ người:** `a slight upward drift as the camera breathes`.

### T2.2 Góc cao — High angle
- **Ý nghĩa:** nhỏ bé, bị phán xét, yếu thế.
- **Dùng khi:** nhân vật mất thế; ghép cặp với góc thấp để cho thấy chênh lệch quyền lực.
- **Prompt:** `high angle from about [2.5] m, looking down [35]° at [epithet], the tabletop filling the lower frame`
- **Vật lý:** cần chỗ đặt máy hợp lý — ban công, cành cây, cầu thang.
- **Rủi ro → sửa:** góc cao nhẹ thành tầm mắt → số đo + gọi tên mặt bàn hoặc sàn chiếm khung dưới.
- **Độ người:** `a restrained drift`.

### T2.3 Profile — Clean profile
- **Ý nghĩa:** quan sát khách quan, khoảng cách; đẹp với ngược sáng.
- **Dùng khi:** khoảnh khắc lặng, suy nghĩ; hai người đối diện nhau.
- **Prompt:** `clean [left] profile of [epithet], camera at 90° to [his] eyeline, about [29–47]° diagonal field of view`
- **Vật lý:** profile phía bóng cho nửa mặt chìm — hợp tương phản 8:1.
- **Rủi ro → sửa:** model xoay mặt về máy → `eyes stay on [target], past the side of the lens`.
- **Độ người:** `a slow blink while he listens`.

### T2.4 Sau lưng 3/4 — Back three-quarter
- **Ý nghĩa:** đứng sau nhân vật, thấy điều họ thấy — nhập vai mà không cần POV.
- **Dùng khi:** nhân vật nhìn một sự việc; ngay trước một khoảnh khắc hé lộ.
- **Prompt:** `back three-quarter past [A]'s right ear: the back of [her] head and shoulder soft on the left, what [she] watches sharp beyond`
- **Vật lý:** dùng panel lưng của character sheet cho tóc, gáy, áo.
- **Rủi ro → sửa:** model quay mặt nhân vật lại → `[her] face stays turned away from camera`.
- **Độ người:** `a loose strand of hair lifts in the breeze`.

### T2.5 Dirty single qua tiền cảnh — Shoot-through
- **Ý nghĩa:** chiều sâu, cảm giác "nhìn lén", thân mật bữa ăn — prompt mẫu shot 3.
- **Dùng khi:** ngay trước một sự kiện đạo cụ; muốn khung có lớp.
- **Prompt:** `low table-level medium on [epithet] through blurred [clear glassware, pitcher edges and passing hands] as foreground layers; [the tall flute] stays on frame right`
- **Vật lý:** máy cách điểm nét 1–3 m, khẩu mở hết; tiền cảnh chiếm tối đa [30]% khung.
- **Rủi ro → sửa:** model làm nét tiền cảnh → gọi tên điểm nét và viết `foreground heavily out of focus`.
- **Độ người:** `a hand passes through the foreground, briefly darkening a corner`.

### T2.6 Ba lớp + chuyển nét — Three planes, focus transfer
- **Ý nghĩa:** nối hai người qua không gian; dời sự chú ý — prompt mẫu shot 9.
- **Dùng khi:** câu thoại bắc cầu giữa hai người ở hai đầu bàn.
- **Prompt:** `side view in three planes: [A]'s [left] profile in the right foreground, [B] in the middle plane, [C] deeper toward the left. Begin with [A] sharp; drift laterally [left]; by [t] seconds the focus has moved to [C] and [A] softens into foreground framing`
- **Vật lý:** ba khoảng cách phải khác nhau rõ, ví dụ 1.3 / 2.2 / 2.9 m — screen_map cho đúng những con số này.
- **Rủi ro → sửa:** rack focus có độ tin cậy thấp → viết hai trạng thái nét kèm mốc giây và tên mục tiêu; drift ngang chậm giúp cú chuyển nét đọc được.
- **Độ người:** `the focus pull overshoots a hair, then settles`.

### T2.7 Tele quan sát — Long-lens observer
- **Ý nghĩa:** cô lập, theo dõi, khoảng cách cảm xúc; nền thành mảng màu.
- **Dùng khi:** muốn khán giả là người ngoài cuộc; nhân vật cô đơn giữa đám đông.
- **Prompt:** `observed from about [12] m with an [8–18]° diagonal field of view: background compressed flat, only [epithet] sharp, creamy out-of-focus [foliage] across the near edge`
- **Vật lý:** máy rất xa → phải có chỗ đứng hợp lý; luôn có tiền cảnh che một phần.
- **Rủi ro → sửa:** model trả về trung cảnh thường → viết đủ 4 dấu hiệu tele.
- **Độ người:** `the operator's micro-corrections on the long lens`.

### T2.8 Rộng sát, không lên mặt — Wide close
- **Ý nghĩa:** nhập cuộc; không gian ôm lấy bàn tay và đồ vật.
- **Dùng khi:** thao tác tay quan trọng cần thấy bối cảnh — đồ ăn, dụng cụ.
- **Prompt:** `about 63° diagonal field of view, lens 40 cm from [his hands], the table stretching away behind, straight lines kept straight`
- **Vật lý:** mặt không lên ~84°; nếu mặt vào khung thì cách ống ≥3 m.
- **Rủi ro → sửa:** méo fisheye → `rectilinear`, lùi về ~63°.
- **Độ người:** `crumbs and a smear of sauce on the plate rim`.

### T2.9 Góc ngược đối trục — Reverse angle
- **Ý nghĩa:** đổi phía, thấy mặt bên kia của sự kiện — prompt mẫu shot 7.
- **Dùng khi:** sau khi đã định vị; khi hành động chuyển sang người bên kia bàn.
- **Prompt:** `hard cut across the table to the reverse: [A] on the left, [B] on the right, backlit by [the sun through the trees]`
- **Vật lý:** ở Mode A, góc ngược lộ không gian sau lưng máy gốc → mô tả hoặc dùng asset bối cảnh góc ngược.
- **Rủi ro → sửa:** vượt trục gây rối → chỉ cắt sang góc ngược sau một shot trung tính, hoặc khi trục đã đổi theo hành động; screen_map báo chỗ vượt.
- **Độ người:** `a veil of flare lifts as someone leans into the sun`.

### T2.10 Ngang mặt bàn — Tabletop level
- **Ý nghĩa:** đồ vật lớn lên thành nhân vật; bữa ăn thân mật.
- **Dùng khi:** trước và trong sự kiện đạo cụ.
- **Prompt:** `lens at tabletop height, level with the rims of the plates, glasses towering in the foreground`
- **Vật lý:** máy đặt trên hoặc sát mặt bàn.
- **Rủi ro → sửa:** model nâng máy → `level with the rims of the plates`.
- **Độ người:** `a water ring on the tablecloth`.

### T2.11 Theo ngang — Lateral track
- **Ý nghĩa:** đồng hành, quét qua nhóm, nối người với người.
- **Dùng khi:** giới thiệu lần lượt các nhân vật; chuyển sự chú ý dọc bàn.
- **Prompt:** `slow lateral truck [right] along the table edge at seated eye level, passing [A] then [B], foreground glasses sliding through frame`
- **Vật lý:** quãng đường hợp với thời lượng shot, khoảng 0.3–0.6 m/s; một chuyển động duy nhất.
- **Rủi ro → sửa:** model thêm pan hoặc zoom → `one lateral move only`.
- **Độ người:** `eases in and out of the move`.

---

## 4. TẦNG 3 — NÂNG CAO: hình học không gian, khung, phản chiếu

### T3.1 Overhead thẳng đứng — True overhead
- **Ý nghĩa:** bản đồ, số phận, đồ họa; reset trục 180° — prompt mẫu shot 2.
- **Dùng khi:** định vị toàn bộ chỗ ngồi; trước khi đổi trục; cho thấy yếu tố chèn nằm ở đâu.
- **Prompt:** `true overhead, approximately 85–90° bird's-eye view looking almost vertically down; the top of frame points to [landmark]; the whole [table] with all [N] people in their unchanged places; [soft leaves] along the upper edge`
- **Vật lý:** ghi hướng "đỉnh khung" để model đặt trái/phải đúng; bóng đổ phải khớp hướng nắng — screen_map ghi sẵn hướng bóng.
- **Rủi ro → sửa:** ra góc cao 60° → `looking almost vertically down`, `tops of heads and shoulders`, `the tabletop reads as a flat graphic shape`.
- **Độ người:** `a restrained drift, as from a jib arm settling`.

### T3.2 Overhead nghiêng — Inclined overhead
- **Ý nghĩa:** toàn cục nhưng vẫn thấy mặt — prompt mẫu shot 6.
- **Dùng khi:** tái định vị giữa chuỗi; chuẩn bị đổi trục; cảnh nhóm đông.
- **Prompt:** `high three-quarter view looking down at approximately 45–55°, framed through softly blurred sunlit leaves; the tabletop foreshortened; faces, seated bodies and chair backs readable`
- **Vật lý:** máy 3–4 m, từ cây, ban công hoặc cần cẩu; trong plan.json đánh dấu `"neutral": true` nếu dùng để reset trục.
- **Rủi ro → sửa:** mặt mất khi quá cao → giữ 45–55°.
- **Độ người:** `gently floating framing`.

### T3.3 Sát đất — Ground level, worm's-eye, ngang tầm con vật
- **Ý nghĩa:** quy mô, thế giới nhìn từ dưới; ngang tầm con vật cho cảm giác ngây thơ, thân mật — prompt mẫu shot 10.
- **Dùng khi:** bước chân, con vật, vật rơi; cái chạm ở tầm thấp.
- **Prompt, ngang tầm con vật:** `very low wide-angle camera [15] cm above the [grass], close to the [dog] beside [chair], its face near the lens; [the tablecloth] hangs as a large surface on frame right`
- **Prompt, worm's-eye:** `worm's-eye: lens [10] cm above the [ground], tilted up [40]°, [subject] towering against the [sky / canopy], the sky filling the top [40]% of frame`
- **Vật lý:** người lớn chỉ vào khung bằng tay hoặc thân dưới; mặt người không lên góc rộng sát.
- **Rủi ro → sửa:** chỉ ra góc thấp nhẹ → cm + độ nghiêng + % bầu trời.
- **Độ người:** `grass blades soft in the extreme foreground`.

### T3.4 Dutch — Canted frame
- **Ý nghĩa:** mất thăng bằng, bất an, rối loạn.
- **Dùng khi:** bất ổn là nội dung; tối đa một lần mỗi clip.
- **Prompt:** `canted frame, horizon tilted [15]°: the table edge runs diagonally from upper-left to lower-right`
- **Vật lý:** kết hợp được với góc thấp hoặc cao.
- **Rủi ro → sửa:** model làm thẳng → số độ + bằng chứng đường chéo.
- **Độ người:** tiết chế — tự dutch đã là một "khuyết điểm".

### T3.5 Khung trong khung — Frame within frame
- **Ý nghĩa:** giam cầm, bị quan sát, lớp lang.
- **Dùng khi:** tách một người khỏi nhóm; cảnh "bị nhìn".
- **Prompt:** `framed through the [doorway / window / arch of branches]: the [frame] covers the outer [30]% as dark soft edges`
- **Vật lý:** khung phải tồn tại thật trong bối cảnh.
- **Rủi ro → sửa:** model dựng cửa mới → gọi tên vật có thật trong video gốc.
- **Độ người:** `the edge of the frame breathes slightly out of focus`.

### T3.6 Phản chiếu — Reflection, phẳng và cong
- **Ý nghĩa:** hai mặt, tự soi xét, ảo giác; mặt cong cho cảm giác vui, lạ.
- **Dùng khi:** khoảnh khắc soi xét; chi tiết sang — ấm bạc, ly, kính râm.
- **Prompt, phẳng:** `seen only as a reflection in the [window glass / mirror / puddle]: left and right mirrored, slightly darker and cooler than the room`
- **Prompt, cong:** `seen reflected in the curved side of the [silver teapot]: the whole table bends around the curve, [his figure] stretched tall in the middle`
- **Vật lý:** phản chiếu đảo trái/phải → ghi rõ để không lẫn vị trí; ánh sáng trong phản chiếu cùng hướng nắng.
- **Rủi ro → sửa:** model vẽ cả người thật lẫn bóng phản chiếu → `the real person stays out of frame`, hoặc nêu đúng cả hai vị trí.
- **Độ người:** `a fingerprint smudge on the glass catches the light`.

### T3.7 Gầm bàn — Under-table
- **Ý nghĩa:** điều giấu kín; thế giới song song — chân, con vật, tay nắm dưới bàn.
- **Dùng khi:** căng thẳng ngầm; yếu tố chèn nằm dưới bàn.
- **Prompt:** `under the table at [30] cm: the hanging tablecloth edge across the top of frame, legs and chair feet in soft shadow, [the dog] sharp in the gap`
- **Vật lý:** ở Mode A, video gốc gần như không bao giờ thấy gầm bàn → mô tả tối giản, không bịa hành động chân.
- **Rủi ro → sửa:** thừa chân → đếm người và chân ghế.
- **Độ người:** `a napkin has slipped to the grass`.

### T3.8 Ngược sáng — Contre-jour, silhouette
- **Ý nghĩa:** huyền ảo, nhớ thương, kết thúc; tự động là "phía bóng".
- **Dùng khi:** khoảnh khắc cảm xúc lặng; shot kết.
- **Prompt:** `camera faces the sun: [epithet] edged by a warm rim, face in soft shadow at about 8:1 and still readable, flare kept to a faint veil`
- **Vật lý:** screen_map cho biết shot nào đang nhìn về phía mặt trời.
- **Rủi ro → sửa:** mặt đen thui → `face in soft shadow, still readable`.
- **Độ người:** `a faint veil of flare drifts as she moves`.

### T3.9 Quan sát lén, máy giấu trong cảnh — Voyeur, hidden-in-set
- **Ý nghĩa:** bị theo dõi, khoảng cách; hoặc ấm cúng, "nhìn trộm hạnh phúc".
- **Dùng khi:** tạo cảm giác có người đang nhìn; chèn khoảnh khắc riêng tư.
- **Prompt, từ xa:** `from behind [hedge leaves] about [8] m away, about 18° diagonal field of view, out-of-focus leaves covering the left [30]% of frame`
- **Prompt, giấu trong cảnh:** `camera hidden among the [flowers of the centrepiece]: blurred petals frame the edges, [epithet] seen through a gap`
- **Vật lý:** vật che phải có thật trong bối cảnh.
- **Rủi ro → sửa:** vật che quá nét → `heavily out of focus`.
- **Độ người:** `a petal trembles in the foreground`.

### T3.10 Cẩu lên, flycam rút lui — Crane up, aerial pullback
- **Ý nghĩa:** kết, số phận; cô đơn hoặc hạnh phúc toàn cảnh.
- **Dùng khi:** shot kết; soi gương với shot mở.
- **Prompt:** `crane up and back from tabletop height to about [6] m, the table shrinking into the garden, the building roofline entering the top of frame`
- **Vật lý:** đường đi có điểm đầu, hướng, tốc độ, khung kết.
- **Rủi ro → sửa:** méo khi bay nhanh → chậm, ngắn, một chuyển động.
- **Độ người:** `eases out and hangs for a beat at the top`.

---

## 5. TẦNG 4 — SÁNG TẠO: MÁY BẤT KHẢ THI

Máy gắn lên vật, vào trong vật, đổi tỉ lệ, đi xuyên vật. Bốn điều luôn có: một đạo cụ dẫn đường, mô tả cơ chế gắn máy, câu khoanh vùng hiệu ứng trong đúng shot, câu `this entire movement is one shot`.

### T4.1 Máy gắn vật — Object-mounted rigid camera
- **Ý nghĩa:** đồ vật thành nhân vật; khán giả "cưỡi" lên hành động — prompt mẫu shot 4.
- **Dùng khi:** vật được nhấc, nghiêng, trượt, ném — đúng giây của sự kiện.
- **Prompt:** `a wide-angle camera apparently fixed low on the [bottle's shoulder], looking up along its [neck] toward [his hands and face]; as he lifts and tilts the [bottle], the camera moves rigidly with it — the world rolls and tilts, the horizon rolls. This entire movement is one shot. Full rectangular image with straight lines kept straight, no circular vignette`
- **Vật lý:** mọi chuyển động của vật là chuyển động của khung; tay cầm đúng như video gốc.
- **Rủi ro → sửa:** viền tròn, fisheye → `full rectangular image`, `rectilinear`; vật đổi hình → tả hình dạng, màu, nhãn trơn.
- **Độ người:** `small vibrations from his grip travel into the frame`.

### T4.2 Máy trong vật — Inside-object
- **Ý nghĩa:** đích đến của hành động; cảm giác chìm vào; payoff — prompt mẫu shot 5.
- **Dùng khi:** thứ gì đó đổ, rơi hoặc được đặt vào một vật chứa.
- **Prompt:** `camera inside the receiving [clear flute], near its bottom, looking up through the circular rim; [sky and leaves] seen through concentric glass refraction; the [stream] pours toward the lens, bubbles form, foam rises until the view is immersed. Remain inside this same [glass] for the whole shot`
- **Vật lý:** vật trong suốt hoặc có miệng mở; luôn có trạng thái kết thúc — đầy, chìm, tối.
- **Rủi ro → sửa:** tỉ lệ vỡ → nêu đúng vật; khoanh vùng méo quang học trong shot đó.
- **Độ người:** `a single bubble clings to the glass wall`.

### T4.3 Góc nhìn của vật — Object POV
- **Ý nghĩa:** hài hước, bất ngờ; đồ vật "nhìn" con người.
- **Dùng khi:** đồ ăn sắp bị ăn, điện thoại sắp được nhấc, chìa khóa sắp được cầm.
- **Prompt:** `from the plate's point of view, lens at the rim of the dish looking up: [his fork] descends toward the lens, [his face] above, leaves and sky behind`
- **Vật lý:** mặt người ở xa và cao nên không méo; chỉ đồ vật ở gần ống.
- **Rủi ro → sửa:** model biến thành overhead → `looking up from the dish`.
- **Độ người:** `a crumb in the extreme foreground`.

### T4.4 Máy gắn người — Body-mounted, snorricam
- **Ý nghĩa:** say, hoảng, mất phương hướng; mặt cố định, thế giới chuyển.
- **Dùng khi:** nhân vật di chuyển mạnh; không hợp cảnh ngồi yên.
- **Prompt:** `a body-mounted camera rigged to [his chest], facing his face: his face holds the same place in frame while the [garden] swings and bobs behind him`
- **Vật lý:** chỉ dùng khi video gốc có chuyển động cơ thể đủ lớn.
- **Rủi ro → sửa:** mặt lên góc rộng sát → ~47°, cần gắn đưa máy cách mặt khoảng 0.6–0.8 m.
- **Độ người:** `the rig jolts on each step`.

### T4.5 Macro đổi tỉ lệ — Macro world
- **Ý nghĩa:** phóng đại giác quan — bọt, giọt, vụn, sợi vải.
- **Dùng khi:** khoảnh khắc cảm giác — vị, mùi, chạm; chuyển nhịp.
- **Prompt:** `macro insert: fine bubbles climbing the inside wall of the glass, each bubble a sharp bead of light, the table behind dissolved into warm blur`
- **Vật lý:** macro vẫn đúng giây — bọt chỉ có sau khi rót.
- **Rủi ro → sửa:** model làm như ảnh sản phẩm studio → giữ ánh sáng và nền của bối cảnh thật.
- **Độ người:** `a fleck of dust drifts through the focus plane`.

### T4.6 Xuyên vật — Through-object pass
- **Ý nghĩa:** nối không gian liền mạch, phép màu nhẹ.
- **Dùng khi:** chuyển cỡ cảnh trong một shot; giấu cú cắt kiểu mask transition — V3 5.7.
- **Prompt:** `the camera glides through the gap between [the two bottles] and continues toward [subject] at the same speed; nothing deforms`
- **Vật lý:** chọn khe có thật trong bối cảnh.
- **Rủi ro → sửa:** vật bị xuyên biến dạng → `passes through the gap`, `nothing deforms`.
- **Độ người:** `a glass rim flares as the lens passes it`.

### T4.7 Overhead xoay — Rotating overhead
- **Ý nghĩa:** mê hoặc, vòng lặp, "thế giới quay quanh bữa tiệc".
- **Dùng khi:** khoảnh khắc vui đồng thanh; chuyển đoạn.
- **Prompt:** `true overhead slowly rotating clockwise around the centre of the table, about [30]° over the shot`
- **Vật lý:** tâm xoay là vật neo.
- **Rủi ro → sửa:** méo, trôi chỗ khi xoay nhiều → góc xoay nhỏ, shot ngắn.
- **Độ người:** `the rotation eases in from stillness`.

### T4.8 FPV xuyên không gian — FPV dive-through
- **Ý nghĩa:** hook năng lượng, kéo khán giả vào thế giới.
- **Dùng khi:** shot mở; không dùng giữa đoạn đối thoại.
- **Prompt:** `FPV drone dive from above the trees down across the lawn, threading between [two chairs], levelling out at seated eye level behind [A]'s shoulder`
- **Vật lý:** tốc độ thật, đường đi qua khe hở có thật; không bay xuyên người.
- **Rủi ro → sửa:** model làm mượt như cần cẩu → `banking turns`, `quick level-out`.
- **Độ người:** `a slight wobble on the level-out`.

### T4.9 Cú máy bất khả thi liền mạch — Impossible continuous move
- **Ý nghĩa:** kể một nhịp bằng một chuyển động duy nhất qua nhiều vị trí "không thể".
- **Dùng khi:** thay 2–3 shot bằng một shot dài hơn; đỉnh của chuỗi.
- **Prompt:** `one continuous move: from the true overhead the camera drops to tabletop height, slips between [the pitcher and the bread basket], and ends inside [the glass] as the pour arrives — one shot, no cuts`
- **Vật lý:** mỗi chặng có điểm đầu, điểm qua, điểm cuối; giữ đúng mốc giây của sự kiện.
- **Rủi ro → sửa:** quá nhiều chặng → tối đa 3 chặng trong 3–5 s.
- **Độ người:** `a brief hesitation at the gap before it commits`.

---

## 6. Kỹ thuật phá khóa thời gian — mặc định không dùng

| Kỹ thuật | Vì sao phá khóa | Khi nào được dùng |
|---|---|---|
| Bullet time, freeze-orbit | thời gian dừng → mất t = t | người dùng yêu cầu; khoanh mốc; `everything else runs at real time` |
| Slow motion, speed ramp | đoạn output dài hoặc ngắn hơn đoạn gốc → lệch t = t, lệch tiếng gốc | như trên; tính lại toàn bộ timeline sau đoạn đó |
| Timelapse, hyperlapse | nén thời gian | không dùng trong re-coverage |
| Đảo ngược, tua lại | đảo thời gian | không dùng |
| Freeze frame cuối | dừng hình | không dùng — kết bằng hard end giữa hành động |

---

## 7. Bản đồ động cơ: nhịp → góc

| Nhịp | Tầng 1 | Tầng 2–3 | Tầng 4 |
|---|---|---|---|
| Hook 0–3 s | cận trung 3/4 có push hoặc pull | góc thấp, dirty foreground | FPV dive, object POV, macro |
| Định vị không gian | master | overhead 90°, overhead nghiêng | — |
| Một người nói | trung, cận 3/4, qua vai | profile, ba lớp | — |
| Người nghe phản ứng | phản ứng, cận sạch | tele quan sát | — |
| Trao vật | two-shot | góc ngược, ngang mặt bàn | máy gắn lên vật được trao |
| Sự kiện đạo cụ: rót, mở, cắt | insert | dirty single, ngang mặt bàn | máy gắn vật → máy trong vật, macro |
| Cái chạm | insert ở điểm chạm | sát đất, ngang tầm con vật | — |
| Nhận ra, quyết định | cận + push-in chậm | — | — |
| Chênh lệch quyền lực | cặp qua vai | cặp thấp–cao, dutch | — |
| Bí mật, che giấu | — | gầm bàn, khung trong khung, quan sát lén | máy giấu trong cảnh |
| Vui đồng thanh | nhóm | overhead nghiêng | overhead xoay |
| Kết | nhóm + push-in | ngược sáng, cẩu lên | cú máy bất khả thi |

---

## 8. Năm chuỗi sáng tạo

1. **Chuỗi năng lượng** — nguồn → đường đi → đích. Rót: tay trên chai → máy gắn chai → máy trong ly — prompt mẫu shot 3 → 4 → 5.
2. **Chuỗi trao tay** — tay người trao → vật giữa không trung, máy gắn vật → tay người nhận → mặt người nhận.
3. **Chuỗi ánh nhìn** — người nhìn → điều được nhìn, bằng sau lưng 3/4 hoặc tele → phản ứng.
4. **Chuỗi hé lộ** — chi tiết, macro hoặc insert → trung → toàn hoặc overhead; đảo chiều khi muốn dồn vào.
5. **Chuỗi âm thanh** — nguồn âm, nút chai bật → người giật mình → con vật vểnh tai, cutaway đúng giây.

---

## 9. Công thức pha trộn cho một clip 30 giây

8–13 shot: 1 hook, Tầng 1–2 có chuyển động · 1–2 định vị, Tầng 3 overhead hoặc overhead nghiêng · 4–7 coverage, Tầng 1–2 · 1–3 sáng tạo, Tầng 4, theo một chuỗi năng lượng · 1 kết, nhóm + push-in hoặc cẩu lên.

Prompt mẫu dùng 5 shot Tầng 1, 3 shot Tầng 2, 3 shot Tầng 3, 2 shot Tầng 4.

Clip 15 s: 5–7 shot, tối đa 1 góc sáng tạo. Clip 10 s: 3–5 shot, tối đa 1 góc sáng tạo — ví dụ quầy cà phê trong `example-mode-a-cafe.md`: macro mở → máy gắn đĩa → cận trung 3/4 → qua vai sang người nghe.
