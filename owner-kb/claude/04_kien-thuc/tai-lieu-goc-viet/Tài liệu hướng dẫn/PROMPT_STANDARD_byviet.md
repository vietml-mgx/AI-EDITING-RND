# PROMPT STANDARD V3
## Chuẩn viết prompt video AI cinematic — Seedance 2.5 / Higgsfield — MagentX AI Media

> **Phiên bản V3 — 25/10/2026.** Thay thế MASTER PROMPT STANDARD V2, trở thành chuẩn mặc định cho mọi prompt video AI.
>
> **Dùng song song, không thay thế:** SEEDANCE_2_5_VS_2_0.md · ACTING_SKILL.md · COLOR_ACTING_LENS_CASEBOOK.md · Hieurulecineprompt.md · higgsfield-timed-prompt.md · CINEDANCE_HIGGSFIELD_SKILL.md · ba skill plugin **higgsfield-prompt-engine**, **higgsfield-acting-skill**, **anamorphic-look**.
>
> **Thứ tự ưu tiên khi mâu thuẫn:** (1) yêu cầu mới nhất của Hiếu trong chat → (2) PROMPT STANDARD V3 → (3) các tài liệu project khác.

**Tinh thần của V3:** không thay đổi tư duy cũ (face lock, spatial map, physics, lighting có động cơ, positive constraints...). V3 cộng thêm bốn tầng mới lên trên nền đó:

1. **Tầng kịch** — Dramatic Engine: Goal → Obstacle → Tactic → Reversal → Value Shift.
2. **Tầng diễn** — ACTING TASK theo phương pháp Tigran: nhân vật đầu tư vào chiến thuật, ánh mắt là hành động.
3. **Tầng ống kính** — anamorphic viết bằng bằng chứng thị giác, không bằng tên thiết bị.
4. **Tầng máy** — ngôn ngữ điện ảnh: góc máy và cú máy được chọn theo hoàn cảnh và cảm xúc.

Kiến trúc tầng prompt học từ prompt mẫu neo-noir "Ron / Adam" (Block 1 of 6, 30s, 21:9).

---

# CHƯƠNG 0 — LUẬT NỀN (BẤT BIẾN)

| # | Luật |
|---|---|
| 0.1 | Trao đổi bằng tiếng Việt; mọi prompt viết bằng tiếng Anh. |
| 0.2 | Giao prompt dạng plain text trong chat (code block). Không xuất file trừ khi được yêu cầu. |
| 0.3 | Sửa bất kỳ chi tiết nào, dù nhỏ, cũng gửi lại **toàn bộ** prompt — không bao giờ chỉ gửi phần thay đổi. |
| 0.4 | Sau mỗi prompt (tiếng Việt): tóm tắt diễn biến, danh sách assumption để Hiếu duyệt, đề xuất tăng chất cinematic và realism. Tự phát hiện lỗi realism / physics / film language trong chính prompt của mình và báo ra. |
| 0.5 | Mọi prompt video mở đầu bằng block **OUTPUT — NON-NEGOTIABLE**. |
| 0.6 | Model không có trí nhớ: mọi thứ cần nhất quán phải được mô tả lại đầy đủ trong từng prompt, không rút gọn dần. |
| 0.7 | Viết ở thể khẳng định. Phủ định chỉ dùng như đuôi khóa ngắn sau câu khẳng định ("…; never a full-face helmet"). |
| 0.8 | Mặc định: không slow motion, không nhìn vào ống kính, không phụ đề, không voiceover, không nhạc — trừ khi Hiếu yêu cầu đúng thời điểm. |
| 0.9 | Realism: ánh sáng tự nhiên; khuyết điểm có chủ đích nhưng sạch (chồng quá nhiều texture da/tóc/vải sẽ thành bẩn và nhờn); diễn xuất tự nhiên, không bao giờ lố; vật lý môi trường (gió, bụi...) rất nhẹ. |
| 0.10 | **Grain và chất film viết thẳng vào prompt** (thay đổi từ 25/10/2026 — trước đây để hậu kỳ). Xem 8.4. |
| 0.11 | Không tự thêm ý, cảnh, nhân vật ngoài yêu cầu. Thiếu thông tin quan trọng thì hỏi đúng một câu trước khi viết. |
| 0.12 | Với Seedance: sửa bằng prompt, không dùng ảnh keyframe tĩnh làm first frame. |
| 0.13 | Không tên hãng (máy quay, ống kính, phim) trong prompt — mô tả kết quả quang học. |

---

# CHƯƠNG 1 — KIẾN TRÚC PROMPT V3

## 1.1 Thứ tự tầng

```
1.  OUTPUT — NON-NEGOTIABLE
2.  SCENE CONTEXT
3.  ACTIVE REFERENCES
4.  LOCATION MAP
5.  FIRST FRAME AND SPATIAL BLOCKING
6.  FORMAT MODE
7.  OPTICS
8.  CAMERA
9.  ACTION TIMING
10. ACTING TASK — [NAME]   (mỗi nhân vật trong khung, kể cả người im lặng)
11. PHYSICS
12. LIGHTING
13. AUDIO
14. STYLE
15. QUALITY
16. POSITIVE CONSTRAINTS
```

Tầng tùy chọn, chỉ thêm khi cảnh cần: **SPEED** (cảnh tốc độ), **HANDHELD** (khi phong cách người cầm máy là nội dung), **TEXTURE AND REALISM** (khi model hay ra "nhựa"). Block KEEP CONSISTENT của các bản trước được gộp vào POSITIVE CONSTRAINTS.

## 1.2 Chức năng và luật viết từng tầng

| Tầng | Chức năng với model | Luật viết |
|---|---|---|
| OUTPUT — NON-NEGOTIABLE | Luật kỹ thuật model đọc trước tiên | Thời lượng, tỉ lệ, mốc shot, fps/shutter, quy tắc tốc độ, quy tắc nhìn ống kính, vùng an toàn crop, cấm phụ đề/nhạc |
| SCENE CONTEXT | La bàn cảm xúc và câu chuyện | 2–5 câu: chuyện gì xảy ra, cung bậc theo chặng (ví dụ nerves → simmer → boil → break), khoảnh khắc reversal, tone |
| ACTIVE REFERENCES | Khóa danh tính và vai trò từng ảnh | Mỗi tag: điều khiển cái gì; cái gì **không** kế thừa; đạo cụ ở tay nào; giọng lấy từ đâu |
| LOCATION MAP | Hình học không gian | Trục máy, vật mốc, ai ở đâu, hướng di chuyển — đo được, theo góc nhìn camera |
| FIRST FRAME AND SPATIAL BLOCKING | Khung hình đầu tiên | Đã ở giữa sự việc; đếm chính xác số người theo thể khẳng định |
| FORMAT MODE | Một take hay nhiều shot | Kiểu cắt, số shot, mỗi segment tự nêu khung mở đầu |
| OPTICS | Tính cách ống kính | FOV theo độ cho từng loại shot, điểm nét, khẩu, bằng chứng anamorphic |
| CAMERA | Triết lý máy theo cảm xúc | Cú máy có động cơ; máy đứng yên khi cơ thể nhân vật là sự kiện |
| ACTION TIMING | Timeline từng shot | Mỗi shot tự đủ: thời gian — tag — máy — ai ở đâu — BACKGROUND — hành động — thoại — kiểu cắt |
| ACTING TASK | Bộ máy diễn xuất | Theo Tigran: scene direction, motive, goal, obstacle, tactic, moment to moment |
| PHYSICS | Trọng lượng và quán tính | Mọi vật chuyển động có nhân quả |
| LIGHTING | Nguồn sáng có động cơ | Một nguồn chính, hướng, phía máy so với nguồn, tỉ lệ tương phản |
| AUDIO | Âm thanh từng shot | Diegetic; thoại chính xác; giọng trực tiếp hay qua thiết bị |
| STYLE | Chất phim | Film stock theo cân bằng và tốc độ, bằng chứng anamorphic, grain |
| QUALITY | Độ ổn định | Mặt/tay đọc được ở khoảnh khắc giữ; motion blur tự nhiên; giải phẫu nhất quán |
| POSITIVE CONSTRAINTS | Nhắc lại luật dễ vỡ | 8–14 dòng khẳng định |

## 1.3 Vì sao thứ tự này hoạt động

- Model đọc **hình học trước hành động**: references → map → first frame → optics → camera rồi mới đến timing.
- Mỗi shot **tự đủ**, không dựa vào "như trên".
- **Phong cách đặt sau các khóa kiểm soát** để không đè lên danh tính, không gian và ánh sáng.
- **Luật dễ vỡ được lặp ở cuối**, model đọc lại lần chót trước khi tạo.

---

# CHƯƠNG 2 — TẦNG KỊCH: DRAMATIC ENGINE
*(Nguồn: skill higgsfield-prompt-engine. Định nghĩa riêng của hệ thống này, không phải định nghĩa sách giáo khoa — áp dụng đúng như viết.)*

## 2.1 Năm yếu tố

| Yếu tố | Định nghĩa vận hành | Kiểm tra |
|---|---|---|
| **Goal** | Một mục tiêu duy nhất, không đổi: sửa điều đã được thiết lập (từ quá khứ xa hay một phút trước) và đi nhanh nhất tới kết quả giải quyết nó. Nhân vật có thể sai về chiến thuật, không bao giờ sai về mục tiêu. | Cắt cảnh đi mà chuỗi tới mục tiêu vẫn đứng → cảnh rớt |
| **Obstacle** | Hoàn cảnh mạnh **đe dọa** một chặng hoặc cả mục tiêu — đe dọa, không chỉ làm tốn công. Có quy mô cục bộ (một chặng) hoặc toàn cục (cả mục tiêu). | Gọi tên được cái gì bị đặt vào rủi ro và ở quy mô nào |
| **Tactic** | Nước đi bị chướng ngại ép phải chọn, là phỏng đoán hợp lý trên thông tin chưa đầy đủ. | Mỗi thất bại phải trả về thông tin làm thay đổi nước đi tiếp theo |
| **Reversal** | Cú lật ngược kỳ vọng: hành động của tôi quay lại chống tôi; hoặc thứ tôi tưởng trung lập hóa ra đang tác động lên tôi. | Ít nhất một reversal mỗi sequence |
| **Value Shift** | Thay đổi trong **đánh giá của khán giả** về nhân vật, do reversal gây ra. | Phải gọi tên được nhận định trước → sau. Reversal không có value shift là vô dụng |

## 2.2 Cách engine đi vào prompt

Engine được kiểm tra trước khi viết, rồi hiện ra trong prompt ở ba chỗ:

1. **SCENE CONTEXT** — cung bậc theo chặng và khoảnh khắc lật.
2. **ACTION TIMING** — reversal đặt ở một mốc giây chính xác.
3. **ACTING TASK** — obstacle và tactic của từng nhân vật.

Value shift là phép thử của đạo diễn, không cần viết thành lời trong prompt; chỉ một câu tone ngắn ở SCENE CONTEXT là đủ (ví dụ: *"A fair race with no villain: the one who reads the road gets ahead."*).

## 2.3 Lỗi cần săn

- Reversal làm lật cốt truyện nhưng không đổi nhận định của khán giả → **inert**, sửa trước tiên.
- Cảnh mồ côi (không phải mắt xích nhân quả).
- Chiến thuật thất bại mà không trả về thông tin (quay bánh xe tại chỗ).
- Chướng ngại giả (không có gì thật sự bị đe dọa) → cảnh chùng.

## 2.4 Ví dụ — sequence đua xe ven sông

- **Goal** (hai cô gái): thắng cuộc đua tay đôi.
- **Obstacle**: khúc cua trái và một đối thủ ngang tài.
- **Tactic**: vặn kịch ga, giữ line.
- **Reversal**: một người thứ ba đọc đường tốt hơn, vượt bằng line trong trong một tích tắc.
- **Value Shift**: "hai cô gái làm chủ con đường" → "họ chỉ đang chơi trong sân của người khác"; với Việt: "một cái bóng phía sau" → "kẻ thắng ngạo mạn".

---

# CHƯƠNG 3 — TẦNG DIỄN: ACTING TASK
*(Nguồn: skill higgsfield-acting-skill, phương pháp Tigran — định nghĩa có thẩm quyền, áp dụng đúng như viết.)*

## 3.1 Nguyên tắc lõi

Acting task là khi nhân vật **đầu tư vào chiến thuật của mình để đạt mục tiêu**.

- Không phải mô tả hành vi bề ngoài ("eyes flick", "brows lift", "he looks sad") — đó là diễn kết quả và sinh ra mặt chết.
- Chiến thuật có thể sống hoàn toàn trong ánh mắt: người tranh luận bằng niềm tin liên tục kiểm tra cả hai mắt của bạn diễn, tìm một tia tin tưởng, ghi nhận bạn diễn đang quan tâm hay đang trôi đi — và điều chỉnh theo điều mình thấy.
- **Ánh mắt chính là hành động.** Sự sống = trí óc đang làm việc với nhiệm vụ, từng khoảnh khắc.
- Không chữa mắt chết bằng mẹo ánh sáng (catchlight). Chữa bằng cách giao nhiệm vụ cho đôi mắt.

## 3.2 Thang làm việc (đúng thứ tự)

| Bước | Nội dung |
|---|---|
| 0 | Đọc **toàn bộ** thoại của cảnh trước khi giao task — không bao giờ dựng task từ một câu. |
| 1 | **Scene direction** — một hướng chung mà mọi nhân vật cùng chơi, thường không nói ra (ví dụ: "chia tay không đau, giữ tích cực"). Không phải chức năng kịch của phim. |
| 1a | **Kết cảnh đặt tên cho sự kiện.** Đọc ngược cảnh từ câu/beat cuối; để ý câu cuối mang hai nghĩa. |
| 1b | **Mọi nhân vật nằm trong cùng một sự kiện**, kể cả người im lặng hay bất tỉnh. Có ai đứng ngoài → đặt tên sự kiện sai. |
| 1c | **Hành động vật lý là kênh truyền.** Hoạt động bề mặt (xếp vali, đi buồng) giữ nguyên; mỗi nhân vật theo đuổi sự kiện qua một hành vi vật lý riêng mà máy đọc được. |
| 2 | **Motive** — cùng hướng, khác nhiên liệu. Hoàn cảnh cho trước giới hạn động cơ. |
| 3 | **Goal** cá nhân — sinh từ motive, đời thường, chơi được, không trùng lời với scene direction. |
| 4 | **Obstacle** — thứ ép vào hướng chung; một vết nứt là cả cảnh sụp. Khán giả cảm được áp lực chính vì không ai diễn nó. |
| 5 | **Tactic** — điều nhân vật đang **làm với bạn diễn**, ánh mắt viết thành hành động có mục đích; beat gắn vào đúng chữ thoại; đánh dấu chỗ "hết nhiên liệu" nếu câu thoại vỡ. |

## 3.3 Format block trong prompt

```
ACTING TASK — [NAME] (fully invested in the tactic; the work happens in the eyes)
SCENE DIRECTION (shared, unspoken): [one line]
MOTIVE: [why he/she pushes in that direction]
GOAL: [the personal fight]
OBSTACLE: [what presses against the line; what one crack costs]
TACTIC: [what he/she does to the partner, with the eye-work as action]
MOMENT TO MOMENT:
— "[dialogue words]" — [verb at the partner + what the eyes check]
— [beat] — [verb + eye-work]
— [where the line breaks, if it breaks]
(Safety: gaze always engaged in the task — never a frozen, glassy, unfocused stare; natural blink cadence.)
```

## 3.4 Luật

- Động từ hướng vào bạn diễn; không dùng tính từ cảm xúc làm chỉ dẫn ("sadly", "nervously").
- Không choreography khuôn mặt ("brows lift", "mouth trembles"). Ngoại hình chỉ xuất hiện trong dòng safety.
- Không ai diễn cảm xúc; mọi người chơi hướng chung. Khán giả nhận cảm xúc qua áp lực.
- Người im lặng / người nghe cũng có task thật ("quyết định xem hắn có nói thật không", "chờ cú chốt", "giữ không khí").
- Nhân vật giấu mặt (như Adam): task chuyển qua sự tĩnh, đôi tay và một chuyển động dứt khoát.

## 3.5 Ảnh biểu cảm tham chiếu (@X_FACE)

- Ảnh tham chiếu là **điểm đến** của biểu cảm; ACTING TASK là **bộ máy** đưa nhân vật tới đó.
- Khai trong ACTIVE REFERENCES: *"expression reference only — same person as @X; take only the expression from it."*
- Cường độ: *"exactly as strong as in the expression reference and no stronger."*
- Đặt biểu cảm ở mốc giây cụ thể trong ACTION TIMING, có lý do kích hoạt ngay trước đó.

## 3.6 Cặp tương phản (+/−)

Mỗi nhân vật mang một dấu cộng và một dấu trừ, đảo ngược so với bạn diễn; gọi tên **trục cốt lõi** mà khán giả đọc. Cả hai vẫn chơi chung một hướng; tương phản rò ra qua chiến thuật và ánh mắt. Nét "bên ngoài" thường là sẹo phủ lên điều ngược lại ("vô tâm" = đã mất hy vọng, không phải không quan tâm).

## 3.7 Quan hệ với ACTING_SKILL.md

- **Vẫn dùng:** master profile cho nhân vật lặp lại (cơ thể như tiểu sử, tật có trigger, "However, when X…"), voice prompt cố định dán nguyên văn, states not transitions, ensemble phản ứng theo sóng.
- **Thay thế:** block diễn từng cảnh viết theo ACTING TASK; phần "eye life" thay bằng eye-work như nhiệm vụ + một dòng safety.
- **Khi mâu thuẫn:** phương pháp Tigran thắng.

## 3.8 Bài học thực chiến

- Viết "eyes go wide, brows jump, mouth drops open, shoulders jerk back" → model diễn lố như hoạt hình. Thay bằng task + ảnh biểu cảm tham chiếu.
- Từ năng lượng ("wild", "cocky", "violently alive") đặt cạnh mặt → mặt bị đẩy sát ống và over-act. Năng lượng đến từ máy và chuyển động, không từ mặt.

---

# CHƯƠNG 4 — TẦNG ỐNG KÍNH: OPTICS VÀ ANAMORPHIC
*(Nguồn: skill anamorphic-look + CINEDANCE.)*

## 4.1 Nguyên tắc

Model không nghe theo tên ống kính — nó nghe theo **bằng chứng thị giác** của ống kính. Mỗi block ống kính viết bằng bằng chứng đó. Video dùng FOV theo độ, không dùng millimet.

## 4.2 Chọn tiêu cự theo việc

| Việc | Tiêu cự | FOV chéo | Lý do |
|---|---|---|---|
| Location / establishing / địa lý | 24mm | ~84° | Phòng đọc được, chiều sâu chồng lớp |
| Location có vật chính hoặc lớp chiều sâu | 35mm | ~63° | Blur còn dùng được, mép ít giãn |
| Nội thất chật, ngõ hẹp, trong xe | 40mm | ~57° | Khi 24mm đụng tường |
| Trung cảnh / diễn xuất | 50mm | ~47° | Mặt vẫn đọc được |
| Chân dung / insert | 85mm | ~29° | Không bao giờ 24mm lên mặt |
| Cận cảm xúc, cô lập | — | ~18° | Nén nền, nét mỏng ở mắt |
| Quan sát từ xa | — | ~8° | Nền thành mảng màu, bắt buộc tiền cảnh che |
| Địa lý quy mô lớn | — | ~107° | Tiền cảnh phình, đường thẳng vẫn thẳng |

**Luật mặt:** mặt không bao giờ lên 24mm (~84°). Chân dung 85mm, toàn thân 50mm, nhóm 35mm. Với góc rộng trong cảnh hành động, ống không đến gần mặt hơn khoảng 3m.

## 4.3 Neo "strong blur" vào vật lý

Blur trên ống rộng chỉ tồn tại khi máy **gần** vật tiền cảnh và khẩu **mở hết**. Luôn viết đủ bốn ý:

1. **Điểm nét** — một vật có tên: *"Focus locked on the edge of the first column."*
2. **Khoảng cách** — *"camera 1–3 m from the focus point"*, độ cao máy (gối / eo / ngực).
3. **Khẩu** — *"wide open"*.
4. **Lớp nào tan** — gọi tên lớp tiền cảnh và hậu cảnh.

Không có điểm nét có tên → model giữ mọi thứ nét.

## 4.4 Bokeh và flare là vật thể

```
anamorphic bokeh with elongated vertical oval highlights on [the wet floor / the lamp bulbs / the window glow] and a long horizontal [blue / warm-orange] streak flare off [the brightest light source in frame]
```

- Oval **dọc**, không tròn.
- Flare **ngang**, gọi tên nguồn phát. Màu flare khớp màu nguồn: đèn tungsten hoặc lửa → *warm-orange streak*.
- Không có nguồn sáng mạnh trong khung → không có flare. Cho khung một điểm sáng (đèn, dải chân trời, phản chiếu ướt) để flare có lý do tồn tại.

## 4.5 Film stock theo ánh sáng

| Cảnh | Cách viết |
|---|---|
| Đêm, nội thất, chạng vạng, tungsten | `tungsten-balanced 500-speed colour negative film grain` |
| Ban ngày, trời âm u, nắng, pastel | `daylight-balanced 250-speed colour negative film, fine grain` |

## 4.6 Neo máy và tỉ lệ khung

- Góc rộng anamorphic vỡ nếu không có vị trí máy cứng: *"Three-quarter angle, camera set to one side looking diagonally into the depth, lens at [knee / waist / chest] height."* Một máy, một bên, một độ cao.
- Tỉ lệ mặc định của anamorphic là 2.39:1 (21:9) cho block phim. Với bản giao dọc 9:16 cho mạng xã hội, vẫn giữ toàn bộ bằng chứng anamorphic và đặt tỉ lệ theo bản giao. Seedance 2.5 hỗ trợ tỉ lệ linh hoạt trong khoảng [0.4, 2.5].

## 4.7 Khóa ống kính

- Ống kính cố định trong một shot. Chỉ đổi ống ở shot mới.
- Nội dung phải khớp FOV: chân dung + địa lý rộng + macro trong cùng một beat sẽ làm ống trôi → tách shot.
- Tele: viết tối thiểu 4 dấu hiệu (nền nén phẳng, chỉ chủ thể nét, bokeh kem, máy ở xa về vật lý...). Góc rộng: tối thiểu 3 dấu hiệu (tiền cảnh phình, đường thẳng thẳng, bối cảnh thấy tới mép khung...).

## 4.8 Lỗi → sửa

| Triệu chứng | Sửa |
|---|---|
| Mọi thứ nét | Gọi tên điểm nét, máy cách 1–3m, "wide open" |
| Bokeh tròn | "elongated **vertical** oval highlights" + vật mà nó nằm trên |
| Không có flare | Thêm một nguồn sáng trong khung, gọi tên vệt flare |
| Méo fisheye | Thêm "rectilinear", lùi về 35mm |
| Mặt bị giãn | Đã dùng 24mm lên người → đổi 85/50 |
| Trông như render 3D | Giữ nguyên tech tail: real 35mm film + grain + dòng vật lý |
| Flare xanh trên đèn ấm | Đổi sang warm-orange |
| Logo hoặc thương hiệu xuất hiện | Đã gọi tên sản phẩm ở đâu đó → thay bằng mô tả |

---

# CHƯƠNG 5 — TẦNG MÁY: NGÔN NGỮ ĐIỆN ẢNH

## 5.1 Nguyên tắc

Chuyển động máy là phần mở rộng của ý đồ đạo diễn và luôn có động cơ: hoặc từ một yếu tố vật lý trong cảnh (máy đi theo máu bắn, theo xe vượt, theo vật bay), hoặc từ trạng thái cảm xúc của nhân vật. Máy không bao giờ khoe kỹ thuật.

## 5.2 Quy trình chọn máy

1. **Sự kiện của cảnh là gì?** (đặt tên từ cách cảnh kết thúc)
2. **Ai đang có quyền lực** ở khoảnh khắc này?
3. **Khán giả đứng ở đâu** — trong đầu nhân vật, bên cạnh, hay quan sát từ xa?
4. Rồi mới chọn: cỡ cảnh → góc máy → cú máy → ống kính.
5. Mỗi cú máy phải trả lời được: *"di chuyển vì cái gì trong cảnh?"*

## 5.3 Góc máy → ý nghĩa

| Góc | Ý nghĩa | Dùng khi |
|---|---|---|
| Ngang tầm mắt | Trung lập; để diễn xuất và ánh sáng mang cảm xúc | Đối thoại, quan sát chân thật |
| Góc thấp | Quyền lực, áp đảo, anh hùng hoặc đe dọa | Nhân vật nắm thế trận, khoảnh khắc trỗi dậy |
| Góc cao | Nhỏ bé, bất lực, bị đè xuống | Nhân vật mất thế, bị phán xét |
| Cặp thấp / cao | Chênh lệch quyền lực giữa hai người | Đối đầu, thẩm vấn, sếp – nhân viên |
| Dutch angle | Mất thăng bằng, căng thẳng, rối loạn tâm lý | Khi bất ổn là nội dung; kết hợp được với góc thấp/cao |
| Over the shoulder | Đối đầu, đối thoại có áp lực | Hai người cãi nhau, đàm phán |
| Bird's-eye / top-down | Số phận, bản đồ, khoảng cách cảm xúc | Mở cảnh, sắp đặt vị trí |
| Sát mặt đất (worm's-eye) | Tốc độ, quy mô, vật thể "đè" lên khán giả | Xe lao qua, bước chân, va chạm |

## 5.4 Cú máy → ý nghĩa

| Cú máy | Ý nghĩa | Dùng khi |
|---|---|---|
| Push in chậm | Tăng thân mật hoặc căng thẳng; kéo khán giả vào đầu nhân vật | Nhận ra, quyết định, bí mật lộ ra |
| Pull out | Tách khỏi nhân vật, bỏ họ lại; hoặc hé lộ không gian | Kết cảnh, cô lập, nhận ra hoàn cảnh thật |
| Máy tĩnh (locked-off) | Sự kiện đè lên người xem; cơ thể nhân vật tạo chuyển động | Cơn bùng nổ (Ron chồm người), khoảnh khắc cần trọng lượng |
| Handheld | Khẩn cấp, hỗn loạn, chân thật kiểu tài liệu | Rượt đuổi, ẩu đả, chỉ khi có nguyên nhân vật lý (người quay trên xe, bị gió hất) |
| Pan chậm | Chờ đợi, hé lộ dần quy mô | Mở không gian |
| Whip pan | Năng lượng, chuyển nhân vật hoặc chuyển cảnh | Cắt giấu trong chuyển động |
| Crash zoom | Sốc, nhấn mạnh tức thì | Phản ứng, chi tiết đột ngột |
| Tracking cạnh nhân vật | Đồng hành, nhịp di chuyển | Đi bộ, đua xe song song |
| Crane / pull-back rộng | Cô đơn, quy mô, số phận | Kết sequence |
| Dolly zoom | Nhận thức sụp đổ, chóng mặt tâm lý | Khoảnh khắc nhận ra kinh hoàng |
| Orbit | Nhân vật là tâm của thế giới; chuyển trạng thái | Biến đổi, nhận diện |

## 5.5 Cỡ cảnh → chức năng

- **Toàn**: địa lý và tương quan vị trí.
- **Trung**: hành vi và quan hệ giữa người với người.
- **Cận**: ý nghĩ; càng chặt càng ít chuyển động, chỉ còn mắt và suy nghĩ.

Tính cách ống bổ sung: góc rộng sát người = nhập cuộc; tele từ xa = quan sát, cô lập.

## 5.6 Mẫu đã kiểm chứng trong thực chiến

- Máy tĩnh cho cơn bùng nổ để chuyển động cơ thể dẫn shot (prompt Ron/Adam).
- Handheld luôn có người cầm máy cụ thể: ngồi sau xe máy, ngồi xổm trên vỉa hè bị gió hất, vật lộn với ống tele.
- Whip pan và crash zoom dùng để giấu cú cắt; shot sau mở ra ngay bên trong chuyển động đó.
- Cắt trên âm thanh ("cut on the clack") hoặc trên hành động.
- Không đặt nhân vật chính giữa khung khi cảnh cần độ thật quan sát — luôn lệch một bên hoặc nghiêng Dutch (áp dụng khi Hiếu yêu cầu).

## 5.7 Coverage nhiều shot

- Đổi **vị trí và góc máy** giữa các shot, không chỉ đổi ống kính.
- Giữ trục 180°; nói rõ máy làm việc từ phía nào ("the camera works from the riders' right-hand side").
- **Hướng chuyển động qua cú cắt phải khớp:** hướng ra khỏi khung của shot N = hướng drift mở đầu của shot N+1.
- Sequence phải đọc như một câu chuyện trọn vẹn: hành động cụ thể, cut on action.
- **Mask transition:** mô tả chính vật che như cái wipe — che kín toàn khung, cú cắt nằm trong khoảnh khắc che, cùng vật đó tiếp tục cùng tốc độ và hướng để mở shot sau.

---

# CHƯƠNG 6 — TẦNG KHÔNG GIAN VÀ THAM CHIẾU

## 6.1 Đặt tên tag

- Dùng đúng tên tag Hiếu đặt (`@AYNI`, `@VIET_FACE`, `@char_ron_video_v1`...).
- Nếu Hiếu đánh số ảnh (ảnh 1, ảnh 2) mà không đặt tên → `@image1`, `@image2`... theo đúng thứ tự.
- Không bao giờ xuất `<<<image_N>>>`. Khi Hiếu dán prompt chứa placeholder, đổi về tên tag và gửi kèm bảng đối chiếu.
- Không bịa tag mới; không để tag cũ không dùng trong shot.

## 6.2 ACTIVE REFERENCES — công thức mỗi tag

```
@TAG — [LOẠI: character / video element / location / prop / expression reference]. Controls: [face, hair, wardrobe, voice / layout, materials, practicals / shape, scale]. [Prop in LEFT/RIGHT hand]. The reference's camera angle and framing are not inherited. 100% matches the reference.
```

- **Nhân vật:** khóa mặt theo từng bộ phận bằng tag (face, eyes, nose, lips, face shape, skin, hair of @X); trang phục theo từng lớp + khóa màu. Ảnh chân dung của character sheet là nguồn sự thật; giữ góc mặt của ảnh tham chiếu, không ép chính diện. Khóa mặt quan trọng nhất ở cận cảnh.
- **Video element:** nêu rõ giọng lấy từ reference (âm sắc, âm vực, độ khàn, hơi thở) và giữ nguyên kể cả khi hét.
- **Phụ kiện hay bị trôi** (mũ bảo hiểm, kính...): tách thành block riêng, mô tả từng chi tiết, kèm câu khẳng định điều phải thấy ("his whole face stays uncovered").
- **Location / ENV:** chỉ là tham chiếu địa lý, chất liệu, ánh sáng — không bao giờ là still frame hay background plate. Nếu model vẫn dán ảnh → gỡ ảnh, tả bối cảnh bằng chữ.
- Bỏ qua phông studio của character sheet và nền trắng của ảnh xe hay đạo cụ.

## 6.3 LOCATION MAP

- Hình học của từng địa điểm: vật mốc, vị trí, hướng di chuyển, trục máy.
- Luôn quy chiếu theo góc nhìn camera (screen-left / screen-right), không theo góc nhìn nhân vật.
- Đo được: *"within 1 meter"*, *"one hand on the hood"*, *"three metres beyond the booth"*. Cấm từ mơ hồ: near, around, beside, somewhere.
- Một vật neo cố định (cột đèn giao thông, đèn bàn) và vị trí của nó so với mọi thứ khác và so với máy.
- Ghế ngồi quanh bàn: quy ước mặt đồng hồ (phía trống = 6 giờ).

## 6.4 FIRST FRAME AND SPATIAL BLOCKING

- Viết rõ: *"THE VERY FIRST FRAME OF THE CLIP IS THIS: …"* — đã ở giữa sự việc, nhân vật có mặt ngay từ khung đầu.
- Đếm chính xác theo thể khẳng định: *"Exactly one person is present in each location."*
- Mỗi shot có dòng `BACKGROUND:` — sau lưng từng người là gì từ góc máy này.
- Người ngoài khung: nói rõ *"X is out of frame."*

## 6.5 Higgsfield Genjutsu và character sheet

- Genjutsu: mặc định **Object Swap**; dùng **Motion Transfer** khi phải dựng lại toàn cảnh. Viết đúng cho chế độ Hiếu gọi tên. Đặt các selector UI (era, genre, lighting, physics) trước khi viết prompt.
- Character sheet: dùng skill character-sheet-prompt. Panel chân dung giữ đúng góc mặt của ảnh tham chiếu, khóa mặt thật chặt.

---

# CHƯƠNG 7 — THỜI GIAN VÀ SEEDANCE 2.5

## 7.1 Timeline

- Mốc thời gian liên tục (`end_i == start_{i+1}`), mốc cuối = thời lượng khai báo, không có khoảng hở.
- Mỗi shot tự đủ theo thứ tự: **thời gian — tag địa điểm — máy (vị trí, ống, cú máy) — ai ở đâu — BACKGROUND — hành động theo mốc giây — thoại — kiểu cắt**.
- Mỗi beat gói trong khoảng ba câu. Quá ít nội dung → model tự ứng tác; quá nhiều → sinh cắt thừa hoặc bỏ sót.
- Không dùng timestamp để điều khiển hành động tần suất cao.

## 7.2 Trạng thái, không phải quá trình

Mô tả nhân vật đã ở trong trạng thái ("mid-throw, arm extended"; "already swinging his leg over"). Hành động phức tạp bắt đầu khi đã đang diễn ra; phần tiếp cận tách thành shot riêng.

## 7.3 Tốc độ và slow motion

- Tốc độ = km/h + bằng chứng nhìn thấy được (áo ép phẳng, tóc quất, nền kéo vệt, bánh xe nhòe). Không bao giờ chỉ viết "fast".
- Slow motion: khoanh đúng mốc giây và viết *"Everything else runs at real time. No other slow motion, no other speed ramps."*

## 7.4 Thoại

- Câu thoại cố định, đúng chữ, mỗi câu nói đúng một lần; danh sách thoại trong AUDIO khớp mốc thời gian với ACTION TIMING.
- Giọng lấy từ reference; phân biệt giọng trực tiếp và giọng qua thiết bị (điện thoại, bộ đàm) theo từng shot.
- Người không có thoại hoàn toàn im lặng; môi đứng yên khi không nói.
- Câu bị cắt ngang: viết dấu gạch ("This piece of sh—") và hành động cắt ngang ngay trên chữ đó.

## 7.5 Năng lực riêng của Seedance 2.5
*(Chi tiết: SEEDANCE_2_5_VS_2_0.md)*

- Tối đa 30 giây; tối đa 50 asset (30 ảnh, 10 video, 10 audio).
- Task **Locked** (edit, first/last frame, extend): tỉ lệ khung khóa theo input. Task **Unlocked** (reference, storyboard, keyframe): tự chọn tỉ lệ và thời lượng.
- Negative control chỉ hiệu lực cho **phụ đề** và **âm thanh**.
- Edit cần trigger: edit video / add / remove / modify / replace / change to. Extend cần: extend forward / backward / continue from. Định dạng MOV giữ liên tục màu và âm tốt nhất.

---

# CHƯƠNG 8 — PHYSICS · LIGHTING · AUDIO · STYLE · QUALITY · POSITIVE CONSTRAINTS

## 8.1 Physics

Trọng lực, khối lượng, quán tính, ma sát, tiếp xúc, chuyển trọng tâm, độ trễ của vải và tóc, chất lỏng có độ nhớt, khói và bụi theo hướng gió. Mọi chuyển động có nhân quả. Vật lý môi trường viết rất nhẹ.

## 8.2 Lighting

- Một nguồn sáng chính có động cơ; nêu hướng, phía máy so với nguồn, phía mặt nào trong bóng, tỉ lệ tương phản.
- Quy tắc nguồn sáng chứa trong chính nó: *"Every light source stays a soft, round, contained glow within its own source."*
- Mặt không bao giờ sáng đều, không phẳng, không thành silhouette (trừ khi chủ ý như Adam).
- Flare anamorphic phải khớp màu và vị trí với nguồn sáng thật trong cảnh.

## 8.3 Audio

- Chỉ âm thanh diegetic; ambience theo từng địa điểm, đổi đúng khung cắt.
- Mặc định không nhạc, không voiceover, không phụ đề.
- Âm thanh người tối thiểu; một tiếng hớp hơi cũng có thể kéo theo biểu cảm lố.
- Liệt kê âm thanh phòng và âm thanh hành động cụ thể (dây điện thoại căng, gạt tàn xoay, bánh xe ném nước).

## 8.4 Style — grain và chất film viết trong prompt

Tech tail cho video (điều chỉnh ba phần trong ngoặc):

```
Shot on real 35mm film, [tungsten-balanced 500-speed / daylight-balanced 250-speed] colour negative film grain, fine and even; [anamorphic lens character with oval bokeh and subtle horizontal flare / clean spherical lens character], gentle highlight bloom; natural true-to-life color; realistic environment physics — [dust / haze / rain / drifting smoke / puddle ripples]; gritty documentary film realism, indistinguishable from real footage, absolutely no CGI or render look. No cloned or duplicated elements. No text, no watermark, no logo.
```

- Grain mịn và đều, không chồng thêm khuyết điểm texture khác để tránh bẩn.
- Mưa chỉ đọc được khi **ngược sáng** dưới đèn và rơi thành vệt thấy rõ.
- Bảng màu theo dự án (ví dụ: tiết chế, trung tính); không trộn từ grade mâu thuẫn (ví dụ "soft haze" đi cùng "8:1 contrast").

## 8.5 Quality

Mặt và tay đọc được ở các khoảnh khắc giữ; motion blur tự nhiên ở chuyển động nhanh; liên tục thời gian ổn định; giải phẫu nhất quán.

## 8.6 Positive Constraints

8–14 dòng khẳng định nhắc lại những thứ model hay phá: số lượng nhân vật mỗi địa điểm, tay nào cầm gì, hướng di chuyển, khung đầu, kiểu cắt, ai không bao giờ lộ mặt, mặt không nhìn ống kính, thời điểm slow motion. Với ràng buộc tối quan trọng, lặp ở ba tầng: inline trong shot → OUTPUT/REFERENCES → POSITIVE CONSTRAINTS.

---

# CHƯƠNG 9 — BẢNG LỖI → CÁCH SỬA (RÚT TỪ SẢN XUẤT THẬT)

| Lỗi | Nguyên nhân gốc | Cách sửa |
|---|---|---|
| ENV bị dán làm nền | Ảnh bối cảnh được dùng như plate | "never a still frame, never a background plate; camera angle not inherited"; nếu vẫn lỗi → gỡ ảnh, tả bằng chữ |
| Shot copy góc máy của ảnh ENV | Không nói rõ vị trí máy khác ảnh | "This is not the view of @ENV: the camera is not in the road and not at eye height" + tả vị trí máy đo được |
| Mặt trôi giữa các shot | Quá nhiều reference, face lock chung chung | Khóa từng bộ phận bằng tag; dùng panel chân dung; khóa mặt mạnh nhất ở cận |
| Mặt méo, nhựa | Góc rộng gí sát mặt; từ năng lượng đẩy máy lại gần | Từ 35mm trở lên, cận 85mm, ống cách mặt ≥3m; da matte có lỗ chân lông |
| Diễn lố | Viết choreography mặt | ACTING TASK + ảnh biểu cảm tham chiếu, cường độ "no stronger" |
| Hướng di chuyển đảo / ngược chiều | Hai yêu cầu mâu thuẫn (máy phía sau nhưng đòi thấy mặt) | Đặt máy hợp logic với điều cần thấy; câu khóa "one direction of travel for everyone" |
| Sai hướng màn hình qua cú cắt | Vị trí máy đặt sai phía đường | Map: mặt trời → phía máy → hướng chuyển động; khóa cả ba |
| Tốc độ trông chậm | Tele + chủ thể lao về máy | Góc rộng thấp hoặc tracking ngang; km/h + bằng chứng |
| Speed ramp trôi | Yêu cầu ghép phức tạp | Khoanh mốc giây; "no other slow motion" |
| Tiền cảnh quá to | Không nêu tỉ lệ | "% of frame" + "heavily out of focus" + góc khung |
| Cử chỉ tay không mong muốn | Từ như "salute" | "both hands on the grips; no hand gestures" |
| Vượt sai làn / chen giữa | Không nêu phía vượt | Nêu phía vượt + "never between them, never on the right" |
| Model tự bịa mũ / phụ kiện | Mô tả thiếu, liên tưởng theo loại xe | Block phụ kiện riêng + điều phải thấy + đuôi khóa ngắn |
| Máy không xuống thấp như yêu cầu | Mô tả độ cao mơ hồ | Độ cao bằng cm, bề mặt máy nằm, hướng nhìn, góc |
| Nhân vật chạy lên vỉa hè | Máy đặt trên vỉa hè kéo nhân vật theo | "both wheels on the asphalt the whole time — never onto the sidewalk" |
| Nhân vật nhìn ống kính | Không cấm rõ | "past the side of the lens, never into it" |
| Cử chỉ bị làm mềm (ngón giữa → ngón trỏ) | Bộ lọc nội dung | Mô tả hình dạng bàn tay; dự phòng ghép hậu kỳ hoặc đổi cử chỉ |
| Bố cục bị phá khi đổi phong cách | Thêm style làm loãng cấu trúc shot | Giữ nguyên khung shot đã duyệt; style thêm thành block riêng |
| Trông như render / nhựa | Từ grade mâu thuẫn, thiếu tech tail | Bỏ từ mâu thuẫn; giữ tech tail real 35mm film + grain + vật lý |

---

# CHƯƠNG 10 — CHECKLIST TRƯỚC KHI GỬI

**Kịch**
- [ ] Gọi tên được Goal, Obstacle (và quy mô), Tactic, Reversal, Value Shift của sequence
- [ ] Reversal đặt ở một mốc giây cụ thể; có ít nhất một reversal

**Diễn**
- [ ] Mỗi nhân vật trong khung có ACTING TASK (kể cả người im lặng)
- [ ] Scene direction chung; motive khác nhau; tactic là động từ hướng vào bạn diễn; eye-work là hành động
- [ ] Không choreography mặt, không tính từ cảm xúc; có dòng safety chống mắt đơ
- [ ] Ảnh biểu cảm tham chiếu khai đúng vai trò, cường độ "no stronger"
- [ ] Không ai nhìn ống kính ngoài thời điểm Hiếu chỉ định

**Không gian và tham chiếu**
- [ ] Mỗi tag nêu điều khiển gì / không kế thừa gì / tay nào cầm gì
- [ ] ENV không phải plate; góc máy ảnh tham chiếu không kế thừa
- [ ] Location map đo được; trục máy rõ; vật neo có vị trí
- [ ] First frame viết rõ, đã ở giữa sự việc, đếm chính xác số người
- [ ] Mỗi shot có BACKGROUND

**Máy và ống kính**
- [ ] Cỡ cảnh / góc / cú máy chọn theo sự kiện và quyền lực; mỗi cú máy có động cơ
- [ ] Vị trí máy thay đổi giữa các shot; hướng chuyển động khớp qua cú cắt
- [ ] FOV theo độ; mặt không lên 24mm; ống khóa trong shot
- [ ] Nếu anamorphic: điểm nét, khoảng cách, wide open, lớp tan, oval dọc trên vật có tên, flare ngang từ nguồn có tên, màu flare khớp nguồn
- [ ] Không tên hãng máy, ống, phim

**Thời gian**
- [ ] Mốc liên tục; mốc cuối = thời lượng; mỗi beat khoảng ba câu
- [ ] Tốc độ có km/h + bằng chứng; slow motion khoanh mốc
- [ ] Thoại đúng chữ, mỗi câu một lần, khớp giữa ACTION TIMING và AUDIO

**Vật lý · ánh sáng · âm thanh · style**
- [ ] Một nguồn sáng có động cơ; tỉ lệ tương phản; mặt không phẳng
- [ ] Vật lý môi trường nhẹ; texture sạch
- [ ] Audio diegetic; ambience đổi đúng khung cắt; không nhạc / phụ đề / VO
- [ ] Tech tail film stock + grain có mặt; không từ grade mâu thuẫn

**Giao hàng**
- [ ] OUTPUT — NON-NEGOTIABLE ở đầu; POSITIVE CONSTRAINTS ở cuối
- [ ] Gửi toàn bộ prompt, không gửi phần thay đổi
- [ ] Sau prompt: tóm tắt, assumption, đề xuất, lỗi tự phát hiện (tiếng Việt)

---

# CHƯƠNG 11 — TEMPLATE PROMPT V3

```
OUTPUT — NON-NEGOTIABLE
- [N] seconds, [aspect], [shot count] shots: SHOT 1 [t0–t1]s, SHOT 2 [t1–t2]s, ... Cuts: [type, on action / on sound].
- [fps], [shutter], natural motion blur.
- Real-world speed everywhere. [Slow motion only from X to Ys, captured at Z fps; no other speed ramps.]
- Screen direction: [rule].
- Nobody looks into the camera [except: who, when].
- Faces, hair, outfits and props exactly as their references, zero drift.
- [Location ref] is the location and light reference only — never a still frame, never a background plate.
- Photoreal cinema footage. No music, no dialogue [unless scripted], no subtitles, no on-screen text.

SCENE CONTEXT
[2–5 sentences: what happens, the emotional stages, the reversal moment, the tone line.]

ACTIVE REFERENCES
@TAG — [TYPE]. Controls: [...]. [Prop in LEFT/RIGHT hand.] [Voice: ...] The reference's camera angle and framing are not inherited. 100% matches the reference.
@TAG_FACE — expression reference only; same person as @TAG; take only the expression from it.
@LOCATION — controls layout, materials and practical lighting: [...]. The reference's camera angle and framing are not inherited.
Ignore the studio backdrops of every character sheet and reference.

LOCATION MAP
[Per location: geometry, landmarks, positions, direction of travel, camera axis — "the camera works from [side] throughout".]

FIRST FRAME AND SPATIAL BLOCKING
THE VERY FIRST FRAME OF THE CLIP IS THIS: [...]. [Who is already mid-action.] Exactly [N] people are present in [location].

FORMAT MODE
[Single continuous take / controlled multi-shot sequence, N seconds, cut types.]

OPTICS
[Shot type]: [X]° diagonal field of view, [lens character]. Focus locked on [named object], camera [distance] from it, wide open; [foreground] melts into creamy out-of-focus, [background] dissolves into soft blur. [Anamorphic: elongated vertical oval highlights on [surface] and a long horizontal [colour] streak flare off [source].] Lens fixed within each shot.

CAMERA
[Movement philosophy per shot, each move motivated by an element or an emotion: locked-off / slow push-in / handheld from [rig] / whip pan following [X].]

ACTION TIMING
[t0–t1]s — SHOT 1 — @LOCATION. [Camera position, height, angle, lens, move.] [Who is where.] BACKGROUND: [...]. [Action beats with timecodes.] [CHARACTER: "line".] [Cut type.]
[t1–t2]s — SHOT 2 — ...

ACTING TASK — [NAME] (fully invested in the tactic; the work happens in the eyes)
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
[Weight, inertia, contact, cloth and hair delay, liquids, particles — environmental physics kept light.]

LIGHTING
[Primary motivated source, direction, camera side, which side of the face falls into shadow, contrast ratio, contained light sources, practicals.]

AUDIO
[Per shot: direct / through a device; ambience per location changing on the cut frame; specific room and action sounds.] [Lines, each spoken exactly once: time — NAME "...".] No music, no narration, no subtitles.

STYLE
Shot on real 35mm film, [stock] colour negative film grain, fine and even; [lens character], gentle highlight bloom; natural true-to-life color; realistic environment physics — [...]; gritty documentary film realism, indistinguishable from real footage, absolutely no CGI or render look. No cloned or duplicated elements. No text, no watermark, no logo.

QUALITY
Readable faces and hands at held moments. Natural motion blur on fast movements. Stable temporal continuity and consistent anatomy.

POSITIVE CONSTRAINTS
- [8–14 positive lines restating the fragile rules.]
```

---

*PROMPT STANDARD V3 — MagentX AI Cinematic Prompt Studio — 25/10/2026.*
*Tích hợp: higgsfield-prompt-engine · higgsfield-acting-skill · anamorphic-look · kiến trúc prompt mẫu Ron/Adam · nghiên cứu ngôn ngữ điện ảnh · bài học thực chiến các sequence TRAM, TRAM2, GIRL, race AYNI/TRAM/VIET, Genjutsu HIEU.*
