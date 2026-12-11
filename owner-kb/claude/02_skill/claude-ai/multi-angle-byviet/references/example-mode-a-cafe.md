# Ví dụ Mode A — "Quầy cà phê" · 10 s · 4 shot

Ví dụ minh họa chạy trọn quy trình 7 bước theo chuẩn project. Video gốc giả định: một take tĩnh 10 giây quay từ đầu quầy, thấy cả hai người ở góc nghiêng — cô barista rót sữa, đẩy ly sang, anh khách nếm và nói một chữ. Mọi góc trong prompt là góc mới, chưa từng có trong video gốc.

## Bước 2 — BEAT MAP

| t (s) | Ai làm gì | Đạo cụ | Ánh mắt / thoại |
|---|---|---|---|
| 0.000 | barista đang rót sữa, ca ở tay trái | ly đã có espresso | cô nhìn mặt ly |
| 2.200 | cô nhấc ca khỏi ly | hình lá latte art hoàn chỉnh | cô nhìn hình lá |
| 2.400 | tay phải cô đẩy ly và đĩa qua quầy | ly trượt trên đĩa | cô nhìn ly; anh nhìn ly đang tới |
| 2.600 | cô đặt ca xuống cạnh máy | ca rời tay trái | — |
| 3.900 | đĩa dừng ở mép quầy | — | — |
| 4.200 | anh nhấc ly bằng tay phải | ly trong tay phải anh | anh nhìn ly |
| 5.600 | anh nhấp ngụm đầu | hình lá bắt đầu vỡ | mắt anh hướng vào trong |
| 7.400 | anh hạ ly | — | — |
| 7.900 | anh nói "Perfect." | — | anh ngước nhìn cô |
| 8.400 | ly về lại đĩa | ly trên đĩa | cô cười nhẹ, không ngước lên |
| 8.600–10.000 | cô lau quầy theo vòng tròn | khăn ở tay phải | cô nhìn mặt quầy |

## Bước 3 — WORLD MAP

- Vật neo: quầy gỗ sồi sáng, dài 2.4 m, chạy từ 9 giờ sang 3 giờ; 12 giờ chỉ về máy espresso ở tường sau.
- Barista ở 12 giờ, sau quầy, nhìn về 6 giờ. Khách ở 6 giờ, trước quầy, nhìn về 12 giờ.
- Máy gốc: 3 giờ, cách tâm quầy 2.5 m, tầm mắt đứng — video gốc chỉ thấy hai người nghiêng.
- Nắng sáng vào từ cửa kính ở 9 giờ, thấp, ấm.
- Trục hành động: barista ↔ khách, chạy 12–6.
- Video gốc không cho thấy: mặt 3/4 trước của cả hai — lấy từ character sheet `@image1`, `@image2`; tường sau có máy espresso và hàng lọ thủy tinh; nội thất quán sau lưng khách.

## Bước 4 — ANGLE PLAN

| Shot | Giây | Beat | Góc | Tầng | Vì sao |
|---|---|---|---|---|---|
| 01 | 0.000–2.400 | rót, hình lá hiện ra | macro ngang mặt quầy, từ phía khách nhìn vào | T1.8 + T4.5 | hook giác quan, mở giữa hành động; nền là tạp dề và máy espresso |
| 02 | 2.400–4.000 | đẩy ly qua quầy | máy gắn vành đĩa | T4.1 | chuỗi năng lượng: ly đi từ cô sang anh; góc sáng tạo duy nhất, có đạo cụ dẫn đường |
| 03 | 4.000–7.400 | nhấc, ngửi, nhấp | cận trung 3/4 trước, phía bóng của anh | T1.3 | lần đầu thấy rõ mặt anh; máy sau quầy ở 1:30 |
| 04 | 7.400–10.000 | "Perfect." và nụ cười | qua vai anh sang cô, 3/4 trước phía bóng của cô | T1.6 + T1.7 | chữ chốt rơi lên người nghe; máy 3 và 4 cùng phía 3 giờ của trục |

`screen_map.py` với `assets/plan-cafe.json`: shot 3 — khách ở trái 27%, 3/4 trước 30°, máy ở phía bóng; shot 4 — barista ở phải 76%, 3/4 trước 24°, máy ở phía bóng; hai shot cùng một phía của trục barista–khách; 0 cảnh báo. Script tính theo tâm cơ thể: vai phải của khách ở shot 4 gần máy hơn tâm người nên vẫn vào mép trái khung dù tâm người nằm ngoài.

## Bước 5 — Prompt

```text
OUTPUT — NON-NEGOTIABLE
- 10.000 seconds, 16:9, four shots joined by three clean hard cuts at exactly 2.400, 4.000 and 7.400 seconds.
- One continuous performance seen by four cameras at once: output time t shows reference time t of @video1 for the entire clip. Each new angle joins the performance mid-action; nothing restarts at a cut.
- Real-time speed everywhere: every pour, slide, sip, pause and the single spoken word keep their original pace. The final shot ends at 10.000 seconds mid-performance, with a hard end and no freeze.
- Positions belong to the world: the barista, the customer, the counter, the cup and the pitcher keep their physical places in every shot; only the camera changes.
- Exactly two people exist in the whole video.
- Both look at each other or at the cup, past the side of the lens.
- Photoreal cinema footage. No music, no subtitles, no on-screen text.

REFERENCE INPUTS
@video1 — performance master, one continuous static take. It defines both people's actions and their timing, the dialogue and voices, the cup, saucer, pitcher and counter and their states, the café and the window light. Its camera position, framing and lens are not inherited: every shot below has its own camera.
@image1 — character reference for the customer. Controls face, hair, skin and wardrobe. The reference's camera angle, framing and studio background are not inherited. 100% matches the reference.
@image2 — character reference for the barista. Controls face, hair, skin and wardrobe. The reference's camera angle, framing and studio background are not inherited. 100% matches the reference.
Use these three inputs only.

MASTER DIRECTION
A quiet morning ritual at a small café counter: she pours, slides the cup over, he tastes it, and one word lands. The moment turns at 7.900 seconds, when his "Perfect." meets a small smile she does not mean to show. Tone: warm, unhurried, observed rather than performed. Recreate the event as if four camera setups captured it simultaneously, cut together live.

WORLD MAP AND CONTINUITY
Anchor: a pale oak counter, 2.4 m long, running from 9 o'clock to 3 o'clock. Overhead map: 12 o'clock points to the espresso machine on the back wall.
Places, fixed for the whole clip: 12 o'clock behind the counter — the barista, standing, facing 6 o'clock; 6 o'clock in front of the counter — the customer, standing, facing 12 o'clock. The street window is at 9 o'clock.
Reference camera: 3 o'clock, 2.5 m from the counter's centre, standing eye height.
Identity, verbatim in every shot: the barista — woman in her late twenties, black hair in a low knot, olive linen apron over a white T-shirt, thin silver ring on her right hand; the customer — man in his thirties, short dark hair, light stubble, charcoal wool overcoat over a grey crewneck.
Object states, continuous across cuts: the white ceramic cup holds espresso at 0.000 s and carries a leaf of latte art by 2.200 s; on its saucer it slides across the counter from 2.400 to 3.900 s; it is in his right hand from 4.200 s and back on the saucer by 8.400 s. The steel milk pitcher stays in her left hand until 2.600 s, then rests on the counter by the machine.
Unseen in the reference, kept plausible and consistent: both faces in front three-quarter, taken from @image1 and @image2; the back wall with the espresso machine and a row of glass jars; the dim café interior behind the customer.

LIGHT AND LOOK
The morning sun keeps one world direction in every shot: from 9 o'clock through the street window, low and warm, around 4300K, hard edges softened by the glass. Clearly defined blocks of light and shadow at about 8:1; each face is filmed from its shadow side as stated per shot. The espresso machine's small warm indicator light is the only practical. Skin: natural texture with pores, true tone, unretouched.

TIMECODED CAMERA SEQUENCE
01 | 0.000–2.400 seconds | Tabletop macro on the pour, hook
THE VERY FIRST FRAME OF THE CLIP IS THIS: the steel pitcher already tilted over the white cup, a thin stream of milk entering the espresso. Camera: on the counter top on the customer's side, 0.45 m from the cup, lens at cup height, looking toward the back wall, about 18° diagonal field of view, locked off, the frame settling a beat after the pour begins. Frame: the cup at screen centre, the barista @image2's left hand and the pitcher entering from screen-right, her olive apron soft at the right third behind; window light falls from screen-left. BACKGROUND: the espresso machine's chrome and its warm indicator light melted into blur. Follow @video1 from 0.000 to 2.400 s: the milk thickens, the leaf pattern forms, she lifts the pitcher away at 2.200 s. Focus: the surface of the coffee.
02 | 2.400–4.000 seconds | Saucer-mounted ride across the counter
Hard cut to a camera apparently fixed to the rim of the saucer, low, looking along the cup toward the customer @image1, about 63° diagonal field of view with rectilinear lines. The camera moves rigidly with the saucer as her right hand slides it across the counter: the oak grain streams past underneath, the window light rakes across the cup from screen-right. Frame: the cup's curved side fills the lower-left of frame; the customer's coat and hands grow larger straight ahead as the saucer arrives. BACKGROUND: the dim café interior behind him, out of focus. Follow @video1 from 2.400 to 4.000 s: the slide starts quick, slows, and stops at the counter edge at 3.900 s. Full rectangular image with straight lines kept straight; this entire movement is one shot.
03 | 4.000–7.400 seconds | Front three-quarter on the customer, shadow side
Hard cut to a medium close-up of the customer @image1. Camera: behind the counter at 1:30, 1.7 m from him, at his eye height, about 29° diagonal field of view, front three-quarter from his right side, his window-lit left cheek turned away from camera. Nearly stationary, with a small breathing float. Frame: his face on the left third, looking toward screen-right where she stands out of frame; the cup rising into frame from below; window light from screen-right. BACKGROUND: the dim café interior behind him, tables and a coat rack melted into soft shapes. State at the start of the shot: the cup on its saucer at the counter edge, latte art intact. Follow @video1 from 4.000 to 7.400 s: he lifts the cup at 4.200 s, breathes in the aroma, sips from 5.600 s, holds the taste. Focus: his near eye.
04 | 7.400–10.000 seconds | Back three-quarter past his shoulder onto the barista
Hard cut to the reverse. Camera: in front of the counter at 5 o'clock, 2.0 m from her, at her eye height, about 35° diagonal field of view, panned slightly left so the right shoulder of the customer @image1 enters at screen-left as a dark soft edge filling about 20% of frame. Nearly stationary. Frame: the barista @image2 at the right third in front three-quarter, her shadow side toward camera; the window light from screen-left edges her right cheek and the knot of her hair. BACKGROUND: the espresso machine and the row of glass jars on the back wall, soft. Follow @video1 from 7.400 to 10.000 s: he lowers the cup to the saucer by 8.400 s; at 7.900 s he says "Perfect."; a small smile escapes her without her looking up, then she wipes the counter in slow circles with a cloth in her right hand. Focus: her eyes.

ACTING TASK — BARISTA — fully invested in the tactic; the work happens in the eyes
SCENE DIRECTION, shared and unspoken: keep the morning ordinary.
MOTIVE: she cares about this cup more than she lets on.
GOAL: hear his verdict without seeming to wait for it.
TACTIC: she keeps her eyes on the counter and reads him only at the edge of her vision; on "Perfect." the smile gets out before she can put it away, and she returns to the cloth.
Safety: gaze always engaged in the task, never a frozen or glassy stare; natural blink cadence.

ACTING TASK — CUSTOMER — fully invested in the tactic; the work happens in the eyes
SCENE DIRECTION, shared and unspoken: keep the morning ordinary.
MOTIVE: he respects the craft and refuses to flatter it.
GOAL: give her an honest verdict.
TACTIC: he tastes properly, eyes turned inward while he decides, then lifts them to her for the single word.
Safety: gaze always engaged in the task, never a frozen or glassy stare; natural blink cadence.

AUDIO
The voices and room sound of @video1, word for word at their original times: the milk's soft hiss, the saucer's scrape across the oak, his quiet inhale, the single word "Perfect." at 7.900 s, the cloth on wood. No added words, no music, no narration, no subtitles.

FINISH
Shot on real 35mm film, daylight-balanced 250-speed colour negative film, fine and even grain; clean spherical lens character, gentle highlight bloom; natural true-to-life colour; realistic environment physics — a faint curl of steam off the cup. Physics: the cup's weight in his hand, the milk's real viscosity, the saucer's friction on oak. The saucer-mounted motion stays in shot 2 only. Readable faces and hands at held moments; natural motion blur; consistent anatomy. No cloned or duplicated elements. No text, no watermark, no logo.

POSITIVE CONSTRAINTS
- Exactly four shots and three hard cuts, at 2.400, 4.000 and 7.400 s; each shot is one continuous camera.
- Output time t shows reference time t; every pour, slide, sip and the word happen once, at their original moments.
- The barista stays behind the counter at 12 o'clock and the customer in front at 6 o'clock; shots 3 and 4 both work from the 3 o'clock side of the line between them.
- The pitcher is in her left hand until 2.600 s; the cup is in his right hand from 4.200 to 8.400 s.
- The latte art leaf stays intact until his first sip at 5.600 s.
- The window light comes from 9 o'clock in every shot.
- Faces exactly as @image1 and @image2; zero drift.
- Both look at each other or at the cup, past the side of the lens.
```

## Bước 6 — Kết quả kiểm

`check_multiangle.py`: 0 lỗi, 0 cảnh báo · 4 shot · trung bình 2.50 s.

## Bước 7 — Ghi chú giao hàng mẫu

**Bảng cắt:** như bảng angle plan ở bước 4.

**Giả định → câu hỏi:**
- Trong video gốc, cô cầm ca bằng tay trái và đẩy đĩa bằng tay phải — đúng không?
- Nắng vào từ cửa kính ở đầu quầy phía đối diện máy gốc — đúng hướng chưa?
- Giữ chất film ấm khoảng 4300K theo chuẩn project, hay giữ chất ảnh của video gốc?

**Đề xuất:** thêm làn hơi mảnh bốc khỏi ly ở shot 3 để nắng có vật để bắt; nếu cần thêm nhịp, chèn cutaway 1.5 s cái khăn trước khi cô lau.

**Rủi ro:** máy gắn đĩa ở shot 2 dễ ra viền tròn hoặc làm méo ly — dự phòng bằng insert ngang mặt quầy theo dõi đĩa trượt. Hình latte art có thể biến dạng ở shot 3 — đã khóa `intact until 5.600 s`.

**Mẹo hậu kỳ:** đặt nguyên tiếng gốc của video tham chiếu dưới bản mới. Chữ "Perfect." rơi vào shot qua vai, miệng anh không lộ, nên không lộ lỗi khớp môi.
