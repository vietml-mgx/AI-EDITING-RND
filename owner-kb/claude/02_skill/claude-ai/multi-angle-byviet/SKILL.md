---
name: multi-angle-byviet
description: "Đạo diễn multi-cam cho video AI Seedance 2.5 và Higgsfield: từ MỘT video tham chiếu — một take liền hoặc một bản dựng có sẵn — viết prompt dựng lại cùng sự kiện qua nhiều góc máy như thể nhiều máy quay ghi hình đồng thời, khớp diễn xuất, thời gian, vị trí, trạng thái đạo cụ và ánh sáng qua mọi cú cắt; chèn thêm nhân vật, con vật, đạo cụ neo theo không gian thật. Kèm thư viện 40 góc máy từ cơ bản đến sáng tạo, script phân tích video, bản đồ trái/phải màn hình, kiểm lỗi prompt. LUÔN dùng khi người dùng nhắc multi-angle, multi-cam, nhiều góc máy, thêm hoặc đổi góc máy, phủ góc, coverage, quay lại cảnh từ góc khác, từ 1 video ra nhiều góc, recreate hoặc reshoot từ video tham chiếu, angle plan, timecoded camera sequence, góc máy sáng tạo hoặc bất khả thi, hoặc dán một prompt nhiều góc máy để phân tích, sửa, review — kể cả khi không nói chữ multi-angle."
metadata:
  author: Viet
  version: "1.0"
  updated: "2026-10-27"
  target_model: "Seedance 2.5 — reference-to-video, video làm tham chiếu diễn xuất"
---

# MULTI-ANGLE by Viet — một sự kiện, nhiều máy quay

Skill này làm việc của một đạo diễn hình multi-cam cho video AI. Nó coi MỘT video tham chiếu là sự thật của sự kiện — ai làm gì, lúc nào, ngồi đâu, đạo cụ ra sao, nắng từ đâu — rồi đặt nhiều máy quay ảo quanh sự kiện ấy và viết một prompt Seedance 2.5 cắt qua các máy như thể chúng ghi hình cùng lúc. Nhiều góc máy, một sự kiện: diễn xuất, bối cảnh, vị trí và trạng thái vật khớp qua mọi cú cắt.

Ba việc skill làm:
1. Viết prompt multi-angle mới từ một video tham chiếu — một take liền hoặc một bản dựng có sẵn — có thể chèn thêm nhân vật, con vật, đạo cụ.
2. Phân tích, review, sửa một prompt multi-angle có sẵn.
3. Lên angle plan: chọn góc máy từ cơ bản đến sáng tạo cho một cảnh, kể cả khi chưa có video.

Trao đổi với người dùng bằng tiếng Việt; prompt luôn bằng tiếng Anh. Khi mâu thuẫn: yêu cầu mới nhất của người dùng → PROMPT_STANDARD_byviet V3 nếu project có → skill này. Những luật V3 cần cho multi-angle đã được chép vào đây, nên skill tự đứng được khi không có file V3. Đường dẫn script trong file này tính từ thư mục của skill.

---

## 1. Năm khóa — tư duy lõi

Model video không biết các shot là cùng một sự kiện. Không khóa thì mỗi cú cắt thành một take mới: hành động chạy lại từ đầu, người đổi chỗ, ly vừa rót lại rỗng. Năm khóa dưới đây là thứ prompt mẫu "vườn tiệc trưa" làm đúng, cộng phần nó còn thiếu.

| Khóa | Luật | Câu khóa cốt lõi |
|---|---|---|
| 1. Thời gian | Giây t của output = giây t của video gốc. Diễn xuất chạy liên tục qua cú cắt; máy mới nhập vào giữa hành động. Không đổi tốc độ, không dừng hình, không fade cuối. | `output time t shows reference time t` · `each new angle joins the performance mid-action` |
| 2. Thế giới | Vị trí thuộc về thế giới, trái/phải thuộc về máy. Ghi cả hai: vị trí thật — mặt đồng hồ, tay phải/trái thật của nhân vật — và vị trí màn hình của riêng shot đó. | `the camera may change screen positions; people and furniture keep their physical positions` |
| 3. Trạng thái | Mỗi đạo cụ có một dòng thời gian trạng thái, đổi một lần, đúng giây. Shot bắt đầu ở giây nào nhận đúng trạng thái giây đó. | `match object states across cuts: [cork, tilt, liquid level, hand contacts and releases]` |
| 4. Danh tính | Mỗi người một biệt danh hình ảnh duy nhất, lặp nguyên văn; đếm chính xác người và vật; đóng tập tham chiếu. | `the curly-haired, mustached main man in the loose fine-striped white shirt` · `exactly five people` · `use these two inputs only` |
| 5. Ánh sáng và chất ảnh | Hướng nắng hoặc đèn chính cố định theo thế giới; chất ảnh thống nhất; hiệu ứng quang học đặc biệt chỉ sống trong shot được giao. | `the sun keeps one world direction in every shot` · `special optics stay in their assigned shots only` |

Ba nguyên lý đi kèm:
- **Lấy sự kiện, không lấy máy.** Video gốc quy định diễn xuất, thời gian, vị trí, đạo cụ, ánh sáng, âm thanh. Nó không quy định vị trí máy, khung hình, ống kính hay cú máy — trừ khi ở Mode B một shot được ghi rõ là giữ cú máy gốc.
- **Máy gốc là một điểm trong thế giới.** Ai nhìn về máy gốc thì vẫn nhìn về điểm đó. Cái nhìn ấy chỉ thành "nhìn ống kính" ở shot đặt trên trục máy gốc; ở mọi shot khác nó là cái nhìn lướt qua cạnh ống kính. Muốn tránh nhìn ống kính, đặt máy lệch trục ấy ≥15°.
- **Góc mới để lộ thứ video gốc không có.** Mặt người nghe, phía sau lưng máy gốc, gầm bàn… phải được khai báo bằng asset hoặc mô tả ngắn, hợp lý, nhất quán. Không khai, model tự bịa, và bịa khác nhau ở mỗi shot.

---

## 2. Chế độ làm việc và giới hạn

**Mode A — Phủ góc từ một take** (dùng nhiều nhất). Video gốc là một cú máy liền; mọi góc mới chưa từng tồn tại. Bắt buộc kiểm phần lộ ra (bước 4) và giao listening task cho người nghe lộ mặt.

**Mode B — Dựng lại một bản dựng có sẵn** (prompt mẫu thuộc loại này). Video gốc đã có cú cắt: giữ nguyên mốc cắt và thứ tự góc; shot nào giữ cú máy gốc thì ghi rõ ngay trong shot, ví dụ `match the reference's restrained drift`. Dùng khi nâng chất lượng, đổi chất ảnh, chèn yếu tố mới.

**Mô-đun chèn yếu tố mới** (cho cả hai mode). Một chủ thể mới từ ảnh asset — con vật, đạo cụ, người phụ — neo vào một vị trí thật, có lịch hiện diện theo hình học (chỉ hiện ở shot thực sự nhìn thấy vị trí đó), che khuất trung thực, đếm số lượng.

**LOOK MODE — chế độ chất ảnh.**
- *Chuẩn project — mặc định.* Giữ hướng nguồn sáng của video gốc theo thế giới, nhưng chọn máy ở phía bóng của từng khuôn mặt, tương phản khoảng 8:1, mảng sáng tối rõ, tech tail film của project.
- *Giữ chất gốc.* Dùng khi người dùng muốn dựng lại trung thành một bản dựng có sẵn. Ghi `preserve the reference's photographic texture, colour, lens character and motion blur`; vẫn ưu tiên phía bóng khi chọn được góc, nhưng không ép 8:1.
- Video gốc có ánh sáng dịu rõ rệt mà người dùng chưa chọn → dùng chuẩn project và nêu thành câu hỏi ở phần giao hàng. Không trộn hai chế độ trong một prompt.

**Giới hạn Seedance 2.5 cần nhớ.**
- Output 4–30 s mỗi lần tạo. Tham chiếu: tối đa 10 video, tổng thời lượng video ≤30 s; tối đa 30 ảnh; tổng tối đa 50.
- Dùng chế độ reference — task Unlocked, tự chọn tỉ lệ và thời lượng — với video làm tham chiếu diễn xuất. Không dùng chế độ edit cho multi-angle: edit giữ nguyên bố cục và cú máy của video nguồn.
- Video gốc dài hơn 30 s → chia block ≤30 s, mỗi block một prompt. Đặt ranh giới block trùng một cú cắt đã lên kế hoạch để chỗ nối giữa hai lần tạo thành một cú cắt tự nhiên. Dán nguyên văn khối WORLD MAP, danh tính và LIGHT AND LOOK sang mọi block.
- Ngân sách tham chiếu ưu tiên: nhân vật chính > đạo cụ chủ chốt > bối cảnh > phong cách.
- Seedance 2.5 dành riêng ( ) cho nhạc, < > cho hiệu ứng âm thanh, { } cho thoại, 【 】 cho phụ đề → không dùng các ký tự này trong câu mô tả. Phủ định chỉ chắc có hiệu lực với phụ đề và âm thanh → mọi luật khác viết khẳng định; phủ định chỉ là đuôi khóa ngắn.
- Model bám chữ: không ghi thì không có, ghi mơ hồ thì ra mơ hồ.

---

## 3. Quy trình 7 bước

### Bước 1 — Nhận đơn
Xác định mode, thời lượng và tỉ lệ output, số shot mong muốn nếu có, yếu tố cần chèn, tag của từng tham chiếu, LOOK MODE. Thiếu thông tin quan trọng → hỏi đúng một câu rồi làm; phần còn lại tự suy luận và liệt kê thành giả định ở phần giao hàng.

Tag: dùng đúng tên người dùng đặt. Ảnh hoặc video chỉ được đánh số → `@image1`, `@video1` theo thứ tự. Không bao giờ xuất `<<<video_1>>>` hay `<<<image_1>>>`; gặp placeholder đó trong prompt người dùng dán vào → đổi về tag và gửi bảng đối chiếu.

### Bước 2 — Đọc video gốc thành BEAT MAP
Có file video:
```bash
python3 scripts/analyze_reference.py /mnt/user-data/uploads/VIDEO.mp4 --out /home/claude/ref_analysis
```
Rồi `view` từng `contact_sheet_XX.jpg` và đọc `analysis.md`: cú cắt có sẵn (0 cú cắt = Mode A), đỉnh chuyển động, đoạn có tiếng, gợi ý chia block. Cần soi kỹ một đoạn → chạy lại với `--fps 6`, hoặc `view` khung lẻ trong `frames/`.

Không có file, chỉ có mô tả → hỏi mốc thời gian của các hành động chính.

Điền BEAT MAP: `t | ai làm gì | trạng thái đạo cụ | ánh mắt nhìn ai, nhìn đâu | thoại`. Mỗi lần đạo cụ đổi trạng thái, mỗi lượt thoại, mỗi cái chạm, mỗi lần ánh mắt đổi hướng là một dòng. Đây là đồng hồ của cả prompt.

### Bước 3 — Dựng WORLD MAP
- Một vật neo cố định — bàn, quầy, cột, xe — và hướng "đỉnh" của bản đồ nhìn từ trên xuống: 12 giờ chỉ về vật mốc nào.
- Vị trí từng người theo mặt đồng hồ quanh vật neo, phía trống là 6 giờ; hướng nhìn; tay nào cầm gì.
- Vị trí máy gốc: giờ, khoảng cách, độ cao.
- Hướng nắng hoặc đèn chính theo giờ và độ cao, suy từ bóng đổ và vùng sáng trên mặt trong contact sheet.
- Trục hành động chính: cặp nhân vật tương tác nhiều nhất.
- Danh sách thứ video gốc không cho thấy mà góc mới sẽ lộ ra.

### Bước 4 — Lên ANGLE PLAN
Với từng beat: sự kiện là gì → ai đang nắm thế → khán giả đứng đâu → chọn cỡ, độ cao, góc, ống, chuyển động trong `references/angle-library.md`; bản đồ nhịp → góc ở mục 7 của file đó. Áp quy tắc ghép nhịp ở mục 4 bên dưới.

Kiểm hình học: ghi plan thành JSON theo mẫu `assets/plan-example.json` rồi chạy
```bash
python3 scripts/screen_map.py /home/claude/plan.json
```
Script cho từng shot: ai trái, giữa, phải và % vị trí ngang; ai gần, xa; tay phải thật hiện ở phía nào màn hình; góc mặt, cắm cờ khi dưới 20°; máy ở phía sáng hay phía bóng; bóng đổ về đâu; cái nhìn về máy gốc có thành nhìn ống kính không; chỗ vượt trục 180°; nguy cơ nhảy cắt. Chỉnh vị trí máy trong plan đến khi đạt bố cục mong muốn rồi mới viết. Máy gắn vật, máy trong vật: `"mode": "special"`; overhead: `"mode": "overhead"` với `frame_top`; shot dùng để reset trục: `"neutral": true`. Script tính theo tâm cơ thể — vai hay tay ở gần máy có thể lọt mép khung dù tâm người nằm ngoài.

Kiểm phần lộ ra: với mỗi shot, liệt kê thứ mới lộ ra — mặt người nghe, tường phía ngược, gầm bàn — và cấp nguồn cho nó: panel lưng hoặc chân dung của character sheet, ảnh bối cảnh góc ngược, hoặc một câu mô tả ngắn. Người nghe lộ mặt mà video gốc không cho thấy rõ → giao listening task ngắn theo higgsfield-acting-skill.

### Bước 5 — Viết prompt theo template ở mục 5
Mỗi shot tự đủ, không "như trên". Thứ tự câu trong một shot: chuyển cảnh → vị trí máy trong thế giới (giờ, khoảng cách, độ cao, góc, FOV) → chuyển động máy (đầu → cuối, có độ người) → bố cục trên màn hình, gọi tag của người xuất hiện → BACKGROUND → trạng thái đạo cụ đầu shot → hành động bám video gốc trong cửa sổ thời gian của shot → điểm nét → câu canh giữ.

### Bước 6 — Tự kiểm
Lưu prompt ra file và chạy
```bash
python3 scripts/check_multiangle.py /home/claude/prompt.txt
```
Sửa hết LỖI; xử lý từng CẢNH BÁO hoặc ghi lý do giữ lại, ví dụ một góc chính diện chủ ý. Rồi đi hết checklist mục 7 và đọc lại từng chữ: logic, vật lý, ngôn ngữ điện ảnh.

### Bước 7 — Giao hàng theo mục 9

---

## 4. Chọn và ghép góc máy

Thư viện 40 góc chia 4 tầng nằm ở `references/angle-library.md` — đọc khi lên angle plan.
- **Tầng 1 — Cơ bản:** master, trung cảnh đơn 3/4, cận trung, cận sạch, two-shot, qua vai, phản ứng, insert, cutaway, nhóm.
- **Tầng 2 — Trung cấp:** góc thấp, góc cao, profile, sau lưng 3/4, dirty single qua tiền cảnh, ba lớp + chuyển nét, tele quan sát, rộng sát không lên mặt, góc ngược đối trục, ngang mặt bàn, theo ngang.
- **Tầng 3 — Nâng cao:** overhead 85–90°, overhead nghiêng 45–55°, sát đất hoặc ngang tầm con vật, dutch, khung trong khung, phản chiếu, gầm bàn, ngược sáng, quan sát lén hoặc máy giấu trong cảnh, cẩu lên hoặc flycam rút lui.
- **Tầng 4 — Sáng tạo, máy bất khả thi:** máy gắn vật, máy trong vật, góc nhìn của vật, máy gắn người, macro đổi tỉ lệ, xuyên vật, overhead xoay, FPV xuyên không gian, cú máy bất khả thi liền mạch.

Quy tắc ghép nhịp:
1. **Mỗi cú máy có động cơ.** Máy đứng đây vì cái gì trong cảnh — trả lời được thì mới chọn.
2. **Cắt trên nhịp của diễn xuất:** đỉnh hành động, lượt thoại — cắt sang người nghe đúng chữ chốt —, cái chạm, lúc đạo cụ đổi trạng thái. analyze_reference.py đã đánh dấu sẵn ứng viên.
3. **Độ dài shot.** Clip 30 s: 8–13 shot, mỗi shot 1.5–3.5 s — prompt mẫu có 13 shot, trung bình 2.3 s. Shot nhiều thông tin như overhead hay ba lớp ≥2.5 s; shot sáng tạo ≥1.5 s; không shot nào dưới khoảng 1.2 s vì model dễ nuốt. Clip 15 s: 5–7 shot; clip 10 s: 3–5 shot.
4. **Đổi đủ khác.** Hai shot liền nhau lệch ≥30° và đổi ít nhất một bậc cỡ cảnh; xen kẽ rộng và chặt; đổi cả độ cao máy chứ không chỉ đổi ống.
5. **Định vị sớm, nhắc lại định kỳ.** Có một shot định vị — overhead hoặc master — trong 2–3 shot đầu; nhắc lại sau 4–6 shot chặt.
6. **Trục 180°.** Chỉ vượt trục sau một shot trung tính — overhead, shot đặt trên trục — hoặc bằng một cú máy đi qua trục. Prompt mẫu: overhead nghiêng ở shot 6 rồi mới sang góc ngược ở shot 7. Bàn nhiều người: trục đổi theo cặp đang tương tác.
7. **Tầng 4 tiết chế và có đạo cụ dẫn đường.** 1–3 góc mỗi 30 s, gom quanh sự kiện đạo cụ chính, theo chuỗi nguồn → đường đi → đích. Prompt mẫu: máy gắn chai rồi máy trong ly, đúng lúc rót.
8. **Yếu tố chèn hiện theo hình học.** Chỉ hiện ở shot thực sự nhìn thấy chỗ của nó. Prompt mẫu: con chó cạnh ghế được thấy từ overhead, overhead nghiêng và sát cỏ; ở tầm mắt, khăn bàn và ghế che nó.
9. **Mở và kết soi nhau.** Prompt mẫu: lùi máy ở shot mở, đẩy máy ở shot kết.
10. **Shot khó đặt ở nửa đầu khi có lựa chọn.** Clip AI hay trôi về cuối; nửa sau ưu tiên coverage ổn định và nhắc lại khóa danh tính.
11. **Không dùng kỹ thuật phá khóa thời gian** — bullet time, slow motion, speed ramp, timelapse, freeze, tua ngược — trừ khi người dùng yêu cầu; chúng làm lệch t = t và lệch tiếng gốc.

Mặc định của tác giả, áp dụng trừ khi người dùng muốn khác hoặc chủ ý:
- Không góc chính diện vào nhân vật: lệch ≥20°; 3/4 trước 20–35° là lựa chọn "gần chính diện" an toàn. Không đối xứng quá mức: lệch tâm, lệch trục.
- Máy đặt phía bóng của mặt so với nguồn sáng chính, tương phản cao khoảng 8:1, mảng sáng tối rõ — theo LOOK MODE. Hướng nắng cố định theo thế giới nên phía bóng tính được cho từng shot bằng screen_map.py.
- Không ai nhìn vào ống kính.
- Có khuyết điểm chủ đích; chuyển động máy và hành động không bao giờ đều — có tăng tốc, khựng, thở.
- Ống kính theo FOV chéo: mặt không bao giờ lên ~84°; chân dung ~29°, trung cảnh ~47°, nhóm ~63°.

---

## 5. Template prompt

Kiến trúc lấy từ prompt mẫu — tham chiếu → hợp đồng tổng → liên tục → chuỗi shot có mốc → hoàn thiện, trùng cấu trúc bốn phần chính thức của Seedance 2.5 — rồi gộp các tầng bắt buộc của V3. Phần [ ] phải được điền hoặc xóa. Không dùng ( ) < > { } 【 】 trong câu mô tả.

```text
OUTPUT — NON-NEGOTIABLE
- [DUR] seconds, [ASPECT], [N] shots joined by [N−1] clean hard cuts at exactly [t1], [t2], … seconds.
- One continuous performance seen by [N] cameras at once: output time t shows reference time t of @[VID] for the entire clip. Each new angle joins the performance mid-action; nothing restarts at a cut.
- Real-time speed everywhere: every action, gesture, pause and line keeps its original pace. The final shot ends at [DUR] seconds mid-performance, with a hard end and no freeze.
- Positions belong to the world: people, furniture, props [and the inserted element] keep their physical places in every shot; only the camera changes.
- Exactly [N] people [and N animals] exist in the whole video.
- [Gaze rule: everyone looks at each other or at the action, past the side of the lens.]
- Photoreal cinema footage. No music, no subtitles, no on-screen text.

REFERENCE INPUTS
@[VID] — performance master. It defines identity, wardrobe, seating, every action and its timing, dialogue and voices, props and their states, the location and the [light]. Its camera position, framing, lens and camera movement are not inherited: every shot below has its own camera. [Mode B: Its cut times are kept; a shot keeps the reference camera move only where that shot says so.]
@[IMG] — [character / location / prop / animal] reference. Controls: [face, hair, skin, wardrobe / layout, materials / shape, markings]. The reference's camera angle, framing and background are not inherited. 100% matches the reference.
Use these [K] inputs only.

MASTER DIRECTION
[2–4 sentences: the event, its emotional stages, the turning moment and its exact time, one tone line.] Recreate the event as if [N] camera setups captured it simultaneously, cut together live.

WORLD MAP AND CONTINUITY
Anchor: [object, shape, size]. Overhead map: 12 o'clock points to [landmark].
Places, fixed for the whole clip: 12 o'clock — [epithet A], facing [direction]; [clock] — [epithet B], facing [direction]; … The open side is 6 o'clock.
Reference camera: [clock], [distance] m, [height] — a look toward it lands on that physical point.
Identity, verbatim in every shot: [epithet A — age, face, hair, wardrobe layers with colours, accessory, which hand holds what]; …
Object states, continuous across cuts: [prop — state until t, change at t, state after]; …
Unseen in the reference, kept plausible and consistent: [reverse wall / listeners' faces / under the table — asset or short description].

INSERTED ELEMENT
@[IMG] defines exactly one [subject]: [identity marks]. It belongs [world anchor — e.g. on the grass beside A's physical right chair leg, toward B]; in the overhead views this reads as screen-[side] of [A]. It keeps its scale, posture and action and never relocates to hold a screen position. Visible in shots [list] with honest partial occlusion by [chairs, tablecloth, legs]; hidden or out of frame in all other shots. [At t s: who touches it, how.] Exactly one [subject] in the whole video.

LIGHT AND LOOK
The [sun / key light] keeps one world direction in every shot: from [clock], [elevation], [quality, colour temperature]. Clearly defined blocks of light and shadow at about 8:1; each face is filmed from its shadow side as stated per shot. [Practicals.] Skin: natural texture with pores, true tone, unretouched.

TIMECODED CAMERA SEQUENCE
01 | [0.000–t1] seconds | [Setup], [purpose]
THE VERY FIRST FRAME OF THE CLIP IS THIS: [frame, already mid-action]. Camera: [world position — clock, distance, height], [angle], about [FOV]° diagonal field of view, [movement start → end, with a human imperfection]. Frame: [who is screen-left / centre / right, foreground / middle / background, with their tags]. BACKGROUND: [what stands behind them from this angle]. Follow @[VID] from [t0] to [t1] s: [key beats with times]. Focus: [named point]. [Guard line.]

02 | [t1–t2] seconds | [Setup], [purpose]
Hard cut to [setup]. Camera: … Frame: … BACKGROUND: … State at the start of the shot: [prop states]. Follow @[VID] from [t1] to [t2] s: … Focus: … [Inserted element visible at … / hidden by ….]

…

[ACTING TASK — NAME — only for people or moments the reference does not show clearly]

AUDIO
The voices and ambience of @[VID], word for word at their original times: [key sounds]. No added words, no music, no narration, no subtitles.

FINISH
[LOOK MODE project: Shot on real 35mm film, [stock] colour negative film grain, fine and even; [lens character], gentle highlight bloom; natural true-to-life colour; realistic environment physics — […]; gritty documentary film realism, indistinguishable from real footage, absolutely no CGI or render look. — LOOK MODE reference: Preserve the reference's photographic texture, colour, lens character and motion blur.] Physics: [weight in hands, liquid viscosity, cloth and hair delay, contact]. Special optics stay in their assigned shots only: [shot X: …]. Readable faces and hands at held moments; natural motion blur; consistent anatomy. No cloned or duplicated elements. No text, no watermark, no logo.

POSITIVE CONSTRAINTS
- Exactly [N] shots and [N−1] hard cuts at the listed times; each shot is one continuous camera.
- Output time t shows reference time t; every action happens once, at its original moment.
- [Places restated by clock; which side of the action line the cameras work from.]
- [Who holds what in which hand, and when it changes.]
- [Prop state milestones.]
- [Inserted element: where it lives, where it shows.]
- [Faces exactly as their references; zero drift.]
- [Gaze rule.]
- [Final shot ends mid-move on its framing, at its reference speed.]
```

Khối của template ứng với tầng V3:

| Khối multi-angle | Tầng V3 |
|---|---|
| OUTPUT — NON-NEGOTIABLE | 1 OUTPUT |
| REFERENCE INPUTS | 3 ACTIVE REFERENCES |
| MASTER DIRECTION | 2 SCENE CONTEXT + 6 FORMAT MODE |
| WORLD MAP AND CONTINUITY | 4 LOCATION MAP |
| INSERTED ELEMENT | mở rộng của 3 và 4 |
| LIGHT AND LOOK | 12 LIGHTING |
| TIMECODED CAMERA SEQUENCE | 5 FIRST FRAME + 7 OPTICS + 8 CAMERA + 9 ACTION TIMING |
| ACTING TASK | 10 — chỉ khi cần |
| AUDIO | 13 AUDIO |
| FINISH | 11 PHYSICS + 14 STYLE + 15 QUALITY |
| POSITIVE CONSTRAINTS | 16 POSITIVE CONSTRAINTS |

**ACTING TASK trong multi-angle.** Không viết ACTING TASK cho người đã diễn rõ trong video gốc: video gốc chính là diễn xuất, task mới sẽ kéo model diễn khác đi. Chỉ viết cho người hoặc khoảnh khắc video gốc không cho thấy rõ — người nghe lộ mặt ở Mode A, nhân vật chèn mới — theo format của higgsfield-acting-skill, bỏ ngoặc đơn: `ACTING TASK — NAME — fully invested in the tactic; the work happens in the eyes`.

**Tiêu đề shot** = thiết lập + mục đích, như `Bottle-mounted extreme low angle` hay `Woman in blue, reaction`. Mốc thời gian dùng cùng một độ chính xác cho cả prompt; ba chữ số thập phân khi khớp bản dựng có sẵn.

---

## 6. Từ khóa lõi

Bank đầy đủ, chia 12 nhóm, ở `references/sample-analysis.md` mục 5. Mười bốn cụm dùng nhiều nhất:

- `as if [N] camera setups captured the same event simultaneously`
- `output time t shows reference time t` · `each new angle joins the performance mid-action`
- `preserve the original speed, dialogue, gestures, pauses, interactions and action order`
- `the camera may change screen positions; people and furniture keep their physical positions`
- `physical right … reads as screen-left in the overhead views`
- `never relocates to hold a screen position`
- `match object states across cuts: …` · `State at the start of the shot: …`
- `visible in shots [list] with honest partial occlusion; hidden or out of frame in all other shots`
- `approximately 85–90° bird's-eye view looking almost vertically down` · `looking down at approximately 45–55°`
- `apparently fixed to [object] … moves rigidly with it — the world rolls and tilts`
- `full rectangular image with straight lines kept straight` · `this entire movement is one shot`
- `remain inside this same [glass] for the whole shot` · `special optics stay in their assigned shots only`
- `nearly stationary` · `mostly fixed` · `restrained drift` · `gently floating`
- `continue only through reference time [t]; end mid-move on [framing], at its reference speed`

---

## 7. Checklist trước khi giao

**Thời gian**
- [ ] Mốc liên tục, shot đầu bắt đầu ở 0, mốc cuối = thời lượng; số cú cắt = số shot − 1; một độ chính xác thập phân.
- [ ] Có câu `output time t shows reference time t` và `joins the performance mid-action`; mỗi shot có `Follow @VID from t0 to t1`.
- [ ] Shot cuối bị cắt cụt giữa một cú máy → có câu chặn tăng tốc và mô tả khung kết.
- [ ] Không có kỹ thuật phá khóa thời gian.

**Thế giới và trạng thái**
- [ ] WORLD MAP có vật neo, hướng đỉnh bản đồ, chỗ theo mặt đồng hồ, máy gốc, hướng nắng.
- [ ] Mọi trái/phải trong shot đã kiểm bằng screen_map.py; mỗi shot có BACKGROUND.
- [ ] Có dòng thời gian trạng thái cho từng đạo cụ đổi trạng thái; shot bắt đầu sau một thay đổi có câu `State at the start of the shot`.
- [ ] Thứ video gốc không cho thấy đã được khai báo.

**Danh tính và yếu tố chèn**
- [ ] Biệt danh hình ảnh duy nhất, lặp nguyên văn; tag được gọi trong shot nơi nhân vật xuất hiện; đếm chính xác; `Use these K inputs only`.
- [ ] Yếu tố chèn: neo vật lý + bản dịch ra màn hình cho một góc có tên, lịch hiện diện theo hình học, che khuất trung thực, `exactly one`.

**Góc máy và nhịp**
- [ ] Mỗi góc có động cơ; hai shot liền nhau lệch ≥30° hoặc đổi cỡ; định vị sớm; vượt trục qua shot trung tính.
- [ ] Tầng 4 tối đa 3 góc mỗi 30 s, có đạo cụ dẫn đường, có câu cơ chế gắn máy và câu khoanh vùng.
- [ ] Không shot nào dưới khoảng 1.2 s; FOV theo độ cho từng shot; mặt không lên ~84°.
- [ ] Không chính diện, không đối xứng, không nhìn ống kính — trừ chỗ chủ ý, có ghi lý do.

**Ánh sáng và chất ảnh**
- [ ] Hướng nguồn sáng theo thế giới; phía bóng cho từng mặt ở LOOK MODE chuẩn project, hoặc câu giữ chất gốc; không trộn hai chế độ.
- [ ] Hiệu ứng đặc biệt được khoanh vùng trong FINISH.

**Định dạng**
- [ ] Mở bằng OUTPUT — NON-NEGOTIABLE; có THE VERY FIRST FRAME; kết bằng POSITIVE CONSTRAINTS.
- [ ] Viết khẳng định; phủ định chỉ là đuôi ngắn cho nhạc, phụ đề, chữ, logo.
- [ ] Không placeholder `<<<…>>>`, không tên hãng, không ( ) < > { } 【 】.
- [ ] check_multiangle.py: 0 lỗi.

---

## 8. Lỗi → sửa

| Lỗi | Nguyên nhân | Sửa |
|---|---|---|
| Hành động lặp lại sau cú cắt | Model coi mỗi shot là một take mới | Công thức t = t + `joins the performance mid-action` + `Follow @VID from t0 to t1` trong từng shot |
| Người đổi chỗ khi đổi góc | Chỉ mô tả vị trí màn hình | WORLD MAP theo mặt đồng hồ + neo kép thế giới/màn hình + BACKGROUND từng shot |
| Yếu tố chèn chạy theo khung | Giữ cố định một phía màn hình | `belongs [world anchor]`, `never relocates to hold a screen position`, lịch hiện diện theo hình học |
| Yếu tố chèn bị ép vào mọi shot | Không cho phép vắng mặt | `hidden or out of frame in all other shots` |
| Ly vừa rót lại rỗng, tay đã buông vẫn cầm | Thiếu khóa trạng thái | Dòng thời gian trạng thái + `State at the start of the shot` |
| Góc mới chép bố cục video gốc | Model kế thừa máy gốc | `camera position, framing, lens and camera movement are not inherited` + vị trí máy đo được |
| Phía sau lưng máy gốc bị bịa khác nhau | Video gốc chưa từng quay phía đó | Mô tả phía ngược hoặc dùng asset bối cảnh góc ngược |
| Mặt nhìn thẳng ống kính ở góc mới | Shot nằm trên trục máy gốc | Lệch máy ≥15° khỏi trục đó; `past the side of the lens` |
| Máy gắn vật ra viền tròn hoặc fisheye | Model hiểu thành ống nhòm hay mắt cá | `full rectangular image`, `straight lines kept straight`, FOV khoảng 63° |
| Méo quang học lan sang shot khác | Không khoanh vùng | Câu khoanh vùng trong shot và nhắc lại ở FINISH |
| Cú máy shot cuối bị tăng tốc | Model cố hoàn tất cú máy gốc | `continue only through reference time [t]; end mid-move on [framing]` |
| Overhead ra góc cao 60° | Mô tả mơ hồ | Độ nghiêng + `looking almost vertically down` + hướng đỉnh khung |
| Dutch bị làm thẳng | Thiếu bằng chứng thị giác | Số độ + đường chéo của mép bàn hay đường chân trời |
| Shot quá ngắn bị nuốt | Dưới khoảng 1.2 s | Gộp shot hoặc kéo dài từ 1.5 s |
| Model tự thêm cú cắt | Thiếu hợp đồng số shot | `Exactly [N] shots and [N−1] hard cuts at …; each shot is one continuous camera` |
| Diễn xuất bị đổi | Viết ACTING TASK đè lên người đã diễn trong video gốc | Bỏ task cho người đó; chỉ viết cho phần video gốc không thấy |

---

## 9. Giao hàng

1. Toàn bộ prompt trong một code block. Sửa dù chỉ một chữ vẫn gửi lại toàn bộ.
2. Sau prompt, bằng tiếng Việt, ngắn gọn:
   - **Bảng cắt:** shot · giây · góc · tầng · vì sao chọn.
   - **Giả định → câu hỏi:** mọi điều suy luận từ video mà chưa chắc — hướng nắng, tay cầm, vị trí máy gốc, LOOK MODE.
   - **Đề xuất** tăng chất cinematic và realism.
   - **Rủi ro tự phát hiện:** góc dễ hỏng nhất và phương án dự phòng.
   - **Bảng đối chiếu tag** nếu đã đổi placeholder.
   - **Mẹo hậu kỳ:** vì t = t, có thể đặt nguyên track tiếng gốc dưới video mới để khớp môi và soát lệch nhịp; giữ đúng thời lượng.
3. Không xuất file trừ khi được yêu cầu.

---

## 10. Tài nguyên trong skill

| File | Khi nào đọc hoặc chạy |
|---|---|
| `references/angle-library.md` | Bước 4: thang đo, 40 góc, bản đồ nhịp → góc, chuỗi sáng tạo, công thức pha trộn |
| `references/sample-analysis.md` | Cần bank từ khóa đầy đủ; review prompt người khác; muốn hiểu vì sao prompt mẫu chạy được |
| `references/example-garden-lunch.md` | Prompt mẫu gốc Mode B, 13 shot — để học, không dán nguyên văn |
| `references/example-mode-a-cafe.md` | Ví dụ Mode A trọn quy trình theo chuẩn project: beat map, world map, angle plan, prompt, ghi chú giao hàng |
| `scripts/analyze_reference.py` | Bước 2: đọc video gốc |
| `scripts/screen_map.py` | Bước 4: kiểm trái/phải, phía bóng, góc mặt, trục, nhảy cắt |
| `scripts/check_multiangle.py` | Bước 6: kiểm lỗi prompt |
| `assets/plan-example.json`, `assets/plan-cafe.json` | Mẫu plan cho screen_map.py |
