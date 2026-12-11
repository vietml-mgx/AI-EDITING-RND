# Research style edit Instagram — MG / typography / keyframe graph (đêm 2026-11-08)

Cách làm: Chrome (Claude in Chrome) mở reel → dừng video ở từng mốc trong trang, vẽ lưới frame lên canvas, chụp màn hình
(lưu ở `work\ig\<mã reel>\*.jpg`). Không tải được file mp4 (link CDN có token bị chặn trả về) → đo bằng frame 1/30 s.
Đo pixel trong trang (bbox màu đỏ/trắng) chỉ dùng được khi nền tương phản; còn lại đọc bằng mắt từng frame.

---

## Reel 1 — Dd67jkHsJII (@justdodani, 31.9 s, 16:9 1920×1080) — "you can now animate text like this"
Ảnh: `work\ig\Dd67jkHsJII\` (sheet_1s, f_0.4-2.2_0.1s, f_4.1-6.35, f_6.9-11.4, f_11.5-15.7, f_29.55-31.8, crop_13.97-14.37_1f)

**Font/màu:** sans rất đậm, bo tròn, toàn chữ thường (kiểu Gilroy/Satoshi Black), không viền, không bóng. Chỉ 2 màu:
trắng + đỏ (#D00000-ish). Đỏ = từ khoá (exist, designer, plugin, build). Dấu chấm chữ "i" đôi khi thay bằng chấm đỏ tròn
(accent riêng, "pop" vào sau chữ ~6 frame).

**Bố cục:** chữ luôn ở khoảng trống cạnh mặt / trên đầu / ngang ngực — KHÔNG che mặt. Cụm 2–4 dòng chồng sát nhau,
cỡ chữ chênh mạnh trong cùng cụm (nhỏ "you can" / TO ĐỎ "build" / nhỏ "your own" ≈ tỉ lệ 1 : 2.5 : 1).
Chữ uốn cung ôm đầu (text on curve / arc: "this plugin", "here's how", "comment"), có chữ xoay 90° dọc mép khung
("built it", "not an") làm điểm nhấn phụ. Chữ nằm SAU người (tách nền — tay/đầu che chữ: "animate", "plugin").

**Chữ chạy theo đường (0.4–2.2 s):** câu đặt trên đường sin; từng từ hiện lần lượt ~0.1–0.2 s/từ, đúng nhịp lời; mỗi từ
vào bằng fade + blur ~2–3 frame (chữ mờ xám → nét). Cỡ từ thay đổi dọc đường (you can nhỏ → animate rất to → text like
nhỏ → this vừa). Cả khung (video + chữ) đẩy chậm liên tục (camera drift) nên chữ như dính vào cảnh.

**Vào chữ (đo frame 1/30 s, "you can → build → your own", 13.97–14.37 s):**
- "build" (đỏ, to): xuất hiện mờ ở vị trí cao hơn ~13 % chiều cao khung, trượt XUỐNG vào chỗ trong 4 frame (0.13 s),
  motion blur dọc rất mạnh ở frame 2–3, frame 4 đã nét. → Ease Out rất gắt (Expo/Cubic Out), không nảy.
- "you can" (dòng trên) bị "đẩy" lên ~3 % khi "build" vào rồi trôi về (tương tác giữa các dòng).
- "your own": hiện mờ SAU "build" (lớp dưới) rồi trượt xuống ra khỏi "build" vào ô dưới trong 4–5 frame, motion blur dọc.
  → kiểu "cascade / unstack": dòng mới chui ra từ sau dòng trước.
- Chấm đỏ chữ i pop vào sau đó 1 frame.
**Ra chữ / chuyển cụm — "Z-push" (6.9–10.8 s):** cụm cũ không biến mất tại chỗ mà PHÓNG TO dần + trôi ra mép khung như camera
bay xuyên qua chữ (described it → i used → ai motion designer → higgsfield). Giai đoạn đứng: scale tăng chậm gần tuyến tính
(~+15 %/0.3 s); khi cụm mới vào: scale tăng tốc ×2–3 và văng ra ngoài khung trong ~0.3 s (Ease In). Cụm mới xuất hiện
nhỏ ở giữa "chiều sâu". Cảm giác 3D mà chỉ cần Scale + Position.
**"exist" (5.0–5.3 s):** chữ đỏ có vệt blur ngang 1–2 frame (rung ngang / glitch nhẹ) làm nhấn.
**CTA cuối (29.5–31.8 s):** "plugin" (đỏ, có ngoặc kép) vào từ scale lớn → nhỏ với blur 3 frame; "i'll send you" và
"the full guide" vào từ dưới lên kèm blur; "comment" uốn cung trên đầu. Cụm đặt ngang ngực.

**Dịch sang CapCut:**
1. Slide + motion blur: Position Y keyframe 2 điểm, 4 frame, đồ thị Cubic/Expo Out + effect "Motion blur"/"Directional
   blur" (hoặc anim "Blur Fade-In") chỉ phủ 3–4 frame đầu.
2. Cascade: dòng dưới đặt track dưới dòng trên, bắt đầu cùng tâm với dòng trên, PosY trượt xuống ~1 line-height.
3. Z-push: Scale keyframe 3 điểm — 100 % → 115 % (Linear, cả thời gian đứng) → 260 % (Ease In, 0.3 s cuối) + Position
   văng về hướng mép gần nhất + Alpha 100→0 ở 2 frame cuối.
4. Text on curve: CapCut có "Curve/Arc" trong Text → Shape (uốn cong chữ); chữ dọc: Rotation 90°.
5. Chữ sau người: CapCut "Remove background" (Cutout) trên bản copy footage đặt trên track chữ.

**B-roll / A-roll / half B-roll (reel 1):**
| giây | loại | cách làm |
|---|---|---|
| 0–4 | A-roll profile (đèn đỏ tròn sau đầu) + chữ chạy theo đường | lớp X-quang não chồng lên đầu (0.9 s) = overlay MG trên A-roll |
| 4–6.9 | A-roll trong phòng tối | chữ uốn cung quanh đầu |
| 6.9–11 | A-roll RỘNG (ngồi xa trong phòng) | chữ Z-push xuyên khung — góc rộng chừa nhiều chỗ cho chữ |
| 11–13 | A-roll trung | chữ sau tay (tách nền) |
| 13.3–15.6 | A-roll profile nền đỏ | khối chữ cạnh mặt |
| 15.7–21 | **B-roll quay màn hình** (chat UI plugin) | full khung, giữ chữ UI gốc |
| 22–29 | **half: màn hình chia đôi** | trái = canvas demo (đầu đỏ + đường cong chữ chạy), phải = panel After Effects; chữ chạy lại đúng hiệu ứng mở đầu → khép vòng |
| 29.5–31.9 | A-roll CTA | comment "plugin" |
→ B-roll = quay màn hình sản phẩm ~13 s (40 %), A-roll 4 góc khác nhau; hook mở đầu chính là kết quả demo.

---

## Reel 2 — Dd9PrsVOAb5 (Joel Van Beek, 25.2 s, 9:16 1080×1920) — "just hit 50K subscribers… thank you for watching"
Ảnh: `work\ig\Dd9PrsVOAb5\` (f_0.6-4.6, f_4.7-10.1, f_10.2-16.45, f_17-25.1, crop_19.2-19.97_1f_years)

**Font/màu:** lại trắng + đỏ (#C8102E-ish). Chữ thường tròn đậm (giống reel 1) cho lời; số và từ "đinh" dùng font khác:
số đỏ đậm nghiêng ("50K", "2.9M", "146/195"), thẻ đỏ dùng font condensed vuông ("LOOK LIKE" có mắt vẽ trong chữ O,
"WATCHING" đỏ condensed). Mỗi màn chỉ 1 từ đỏ/1 số đỏ.
**Nhịp:** cảnh đổi ~1–2 s; chữ vào 2–4 từ/giây; có "thẻ màu" (card đỏ trơn full khung, 1–1.3 s) chen giữa footage như
nhịp ngắt (LOOK LIKE, that's 14 years). Chuyển vào thẻ đỏ bằng vòng tròn đỏ wipe từ góc (circle reveal, ~0.2 s).
**Chiều sâu (Z-push + DOF):** chữ tiền cảnh ("just", "hit", "total views", "talking") phóng to dần, BLUR mạnh như mất nét
và trôi ra mép dưới — trong khi số to ở hậu cảnh vẫn nét. Camera có dịch chuyển 3D (orbit) và chữ bám theo cảnh
(motion tracking).
**Chữ trong đầu người (3.4–4.0 s):** "does that" lấp trong silhouette đầu (mask theo người), "actually" đỏ uốn cong ôm
theo profile mặt, fade vào 0.2 s.
**Typewriter từng ký tự:** "146/195" gõ trái→phải ~0.25 s; "talking" các ký tự hiện lệch nhau (thứ tự gần ngẫu nhiên)
trong ~0.4 s; "the entire" từng ký tự fade.
**Counter số:** "123,000 hrs" đếm lên trong ~1 s, đo được: 12 % → 40 % → 92 % → 99.6 % tại 0.2/0.45/0.7/0.95 thời
lượng → khớp **Cubic In-Out** (chậm–nhanh–chậm), không phải Ease Out.
**"years" (đo 1/30 s, 19.2–19.97 s):** vào từ góc dưới-phải, xoay ~-35°, quét theo cung sang TRÁI, VƯỢT quá vị trí cuối
(f8–f13 nằm sát mép trái, xoay -15…-20°), rồi quay về phải và đứng ở ~-5° tại f16 (≈0.37 s sau khi xuất hiện), tổng
~0.5 s. → **Back Out / overshoot rõ ràng** trên Position X + Rotation (khác luật "không nảy" của file MD — Joel có dùng).
**Morph:** nét số "14" (vẽ bằng thanh thẳng) biến thành khung chữ nhật ôm chữ "nonstop" (thanh của số = viền hộp).
**Callout UI:** khung vuông góc bo có tay nắm (giống bounding box tracker) quanh đầu + nhãn "Joel" có đường nối.
**Chuyển cảnh glitch:** vệt sáng ngang nhiều màu (RGB streak) + crossfade 2–3 frame (14.7 s).

**Dịch sang CapCut:**
1. Thẻ màu: Solid đỏ (Canvas/Background color hoặc ảnh PNG đỏ) 1–1.3 s, chữ trắng; vào bằng mask Circle keyframe
   Size 0→2.5 từ góc (Cubic In) hoặc transition "Circle"/"Wipe".
2. DOF tiền cảnh: chữ to + effect "Blur" keyframe Blur 0→cao khi scale lên (effects_adjust_blur keyframe được — đã thấy
   trong draft của Việt).
3. Counter: CapCut không có counter gốc → làm chuỗi text 6–10 segment đổi số (thời lượng theo Cubic In-Out), hoặc dùng
   anim "Typewriter"/"Step By Step".
4. Overshoot: PosX + Rotation keyframe 3 điểm (vào → vượt 8–12 % → về), đồ thị Rebound Out / Back Out.

**B-roll / A-roll / half B-roll (reel 2):**
| giây | loại | cách làm |
|---|---|---|
| 0–2.7 | A-roll rộng (studio xám) + MG | số "50K" đỏ to sau đầu, khung tracker + nhãn "Joel" bám đầu, chữ tiền cảnh blur |
| 2.8–4.0 | A-roll profile + chữ trong silhouette đầu | |
| 4.0–5.3 | MG thuần – thẻ đỏ LOOK LIKE | vào bằng circle wipe đỏ |
| 5.5–10.5 | **B-roll** (over-shoulder anh ấy làm ở bàn máy, camera orbit) | chữ/số bám cảnh (tracking), chữ tiền cảnh DOF |
| 10.7–14.5 | **B-roll** (quả địa cầu macro, các nước sáng dần) | số "146/195" gõ dần, đất nước sáng theo = minh hoạ số liệu |
| 14.7–18.2 | A-roll chính diện ở bàn | chuyển vào bằng glitch RGB; counter giờ xem |
| 18.5–20.9 | MG thuần – thẻ đỏ "that's 14 years nonstop" | |
| 21.2–21.8 | **half: A-roll → silhouette phẳng** | người thành mảng đỏ trơn trên nền giấy kẻ ô, chữ xám dọc theo profile |
| 22.1–25.2 | A-roll chính diện + chữ cung trên đầu | CTA |
→ B-roll ~9 s (36 %) luôn có chữ/số tracking lên; thẻ màu đỏ là "B-roll MG" thay cho stock.

---

## Reel 3 — DcW33C-zyaN (Barsolmedia, 32.3 s, 9:16) — "a sold out event with no recap is wasted marketing"
Ảnh: `work\ig\DcW33C-zyaN\` (sheet_1.1s, f_0.2-6.2, f_6.3-12.3, f_13-18.8, f_19-27.7)

**Font/màu:** đỏ + đen + trắng. Từ "đinh" dùng font display đỏ kiểu grunge/condensed cao ("WIN", "WRONG", "RECAP",
"MARKETING", "DEAL", "EXTRA") có texture xước; lời thường = sans nhỏ trắng/đen; vài từ script ("The win").
"Label box": mỗi từ nằm trong hộp nhỏ đỏ/đen xoay lệch (The / RECAP / is / not / a / BONUS) xếp chéo xuống — pop từng hộp
theo lời (~0.25 s/từ), từ chốt ("BONUS") hộp to nhất.
**Chữ echo:** từ vào kèm 2–3 bản sao mờ xám lệch phía sau (trail/echo), bản sao tắt sau ~0.2 s ("convinces VENUES",
"to give you", "DEAL").
**Đường cong đỏ:** 1 nét cong chữ S màu đỏ có glow chạy xuyên khung sau người (14.4–17.4 s) — nối các màn chữ, đi theo
chuyển động camera.
**Chuyển cảnh:** whip pan blur ngang (15.8), whip dọc (17.6), flash trắng bo tròn (14.0), người biến thành silhouette
trắng phát sáng (9.5, 22.0, 23.5) rồi cắt sang cảnh mới, LED dot-matrix "SPONSORS" trên mặt cầu (13.2).

**B-roll / A-roll / half B-roll (theo yêu cầu Việt):**
| giây | loại | cách làm |
|---|---|---|
| 0–1.2 | A-roll rộng (ghế, studio đỏ) | không chữ, hook bằng hình |
| 1.2–2.8 | **half** | poster đỏ "WIN" bung ra SAU người: khung trắng nhỏ từ tay → phóng to thành chữ nhật trắng (0.4 s) → fill đỏ wipe từ trên xuống (0.2 s) → chữ grunge + chữ nhỏ; người được tách nền đặt trên poster |
| 3.0–3.6 | A-roll góc B (rộng, chéo) | không chữ |
| 3.8–5.6 | A-roll cận (uống nước) | không chữ — "thở" 2 s |
| 5.8–6.3 | **half** | người tách nền đặt trên nền MG halftone đen, chữ "WRONG" đỏ khổng lồ sau người, icon môi trắng pop |
| 6.5–9.5 | **half (collage)** | người đứng (nền be) + thẻ ẢNH SỰ KIỆN pop lần lượt quanh/sau người (mỗi thẻ: khung trắng bo góc 1–2 frame rồi hiện ảnh, có drop shadow), chữ "The win / what the ROOM / AFTER" xen giữa các thẻ |
| 9.5–9.7 | transition | người hoá silhouette trắng → cắt |
| 9.7–12.1 | **B-roll đóng khung** | nền tối, 1 thẻ bo góc giữa khung chạy slideshow ảnh sự kiện (đổi ảnh 0.4–0.6 s, B&W + 1 màu xanh), chữ "RECAP" đỏ LED phía trên, chữ nhỏ quay vào bên phải; thẻ nghiêng 3D nhẹ cuối đoạn |
| 13.0–13.8 | MG thuần | "SPONSORS" LED trên mặt cầu |
| 14.2–17.4 | A-roll (nền trắng, 2 góc) + chữ lớn + đường cong đỏ | |
| 17.8–19.6 | A-roll cận nền đỏ + label box | |
| 19.9–21.7 | A-roll rộng + chữ đỏ khổng lồ SAU người ("BILLIONS"?) | |
| 22.0–23.5 | **half** | silhouette trắng glow → người trên nền tối, chữ "MARKETING" đỏ grunge sau người |
| 23.8–27.7 | A-roll rộng nhiều góc + chữ nhỏ uốn cung | |
| 28–32 | outro | fade đen, logo |
→ Gần như KHÔNG dùng B-roll full khung: B-roll (ảnh sự kiện) luôn nằm TRONG MG (thẻ/collage) hoặc sau người tách nền.
Cắt cảnh ~1–1.5 s; cứ 2–3 màn có chữ lại có 1 màn A-roll trống chữ.
**Card pop (đo 1/30 s, 6.8–7.4 s, crop_6.8-7.4_1f_cardpop):** thẻ KHÔNG scale/trượt — xuất hiện ngay đủ cỡ dưới dạng
khung trắng bo góc có bóng đổ trong 1–2 frame, rồi ảnh thay vào (flash trắng → ảnh). Thẻ mới cứ 2–4 frame (0.07–0.13 s),
thẻ sau nằm dưới/trên thẻ trước tuỳ vị trí, lệch góc 0–5°. Nhịp "staccato" khớp beat nhạc. → CapCut: 1 segment PNG trắng
bo góc 2 frame + segment ảnh (mask Rectangle roundCorner, shadow), hoặc ảnh có keyframe Exposure/Brightness cao → 0 trong
2 frame.

---

## Reel 4 — Dcdsbn4tmqs (Sangram Singh Rathore, 35.3 s, 9:16) — tutorial AE "Fish Eye text effect"
Ảnh: `work\ig\Dcdsbn4tmqs\` (sheet_1.2s, f_0-3.5_0.1s_fisheye)
Không phải talking head: 0–3 s kết quả, 3–32 s quay màn hình AE, 32–35 s kết quả lặp lại. Không có B-roll.
**Hiệu ứng:** 4 cụm chữ đặt trên 1 mặt phẳng lưới (This Text | is | Fish | Eye Effect), "camera" nhảy giữa các cụm
(phải → xuống → phải → về đầu), mỗi lần nhảy ~0.2 s có motion blur, đứng ~0.3–0.5 s; cả mặt phẳng bị bẻ cầu (fisheye)
nên chữ ở giữa phồng to, chữ ở mép cong và co lại → cảm giác chữ lăn trên quả cầu. Chữ trắng + 1 từ cyan ("is"),
nền gradient đỏ tía chuyển động mờ. Vòng lặp ~1.8 s.
**Công thức AE (đọc từ màn hình tutorial):** mỗi từ = 1 text layer, parent vào 1 Null; Null có keyframe Position mỗi
~10 frame (0f, 10f, 20f, 1:00, 1:15… — giữ rồi bật); pre-comp; trên pre-comp: **Warp → Warp Style FishEye, Bend 100** +
**Optics Compensation FOV ≈ 120**; pre-comp scale 124 %; nền là 2 clip loop (violet/red).
**Dịch sang CapCut:** gom chữ vào 1 compound (lưới chữ to hơn khung), keyframe Position compound giữ–bật mỗi 10–15 frame
(đồ thị Ease In-Out gắt), ngoài compound: effect "Fisheye"/"Bulge" (Lens) + "Motion blur"; nền: video gradient chậm.
Có thể làm preset "FISHEYE SNAP".

---

## Reel 5 — DfWECTXAjVt (Zache Seno, 44.8 s, 9:16) — "here is my introduction" — GẦN STYLE VIỆT NHẤT
Ảnh: `work\ig\DfWECTXAjVt\` (sheet_1.52s, f_0-4.8, f_5-12.25, f_12.5-21.2, f_21.4-34.6, f_34.8-44.7, crop_0.53-1.2_1f_letstry)

**Font/màu:** VÀNG (#FFD400-ish) + TRẮNG, vàng có GLOW vàng (y như Glow 2 của Việt). 3 họ chữ: sans đậm thường
(lời: "Lets", "this", "billion-dollar"), sans condensed IN HOA vàng (từ khoá: IDEAS, DEPTH, A YEAR, LEARNING, CAMERA,
FRAME, PAGE, DIFFERENT, STAY TUNED), serif trắng nhỏ (từ nối: "then", "for", "over", "I ran out of", "how to", "is", "now").
→ cặp "serif nhỏ trắng + condensed to vàng" = kiểu editorial; khác POUND của Việt ở chỗ thêm serif.
**Bố cục:** khối chữ xếp chồng bên phải mặt (hook) hoặc **kẹp mặt**: tiêu đề trên (SO THIS PAGE) + dòng dưới (is
DIFFERENT now) — mặt ở giữa trống. Đoạn CTA cuối: 1 từ/lần ở giữa ngực (caption từng từ, từ khoá vàng).
**Vào chữ (đo 1/30 s, 0.53–1.2 s, "Lets try this again"):**
- mỗi từ 3–4 frame, có motion blur theo hướng vào; hướng đổi luân phiên: "Lets" từ trái (cùng whip pan của footage),
  "try" (vàng) từ DƯỚI lên + blur dọc, glow bật khi tới chỗ, "this" từ trái, "again" (vàng) hiện TỪNG KÝ TỰ trái→phải
  4 frame. Không nảy, dừng gắt (Expo Out).
- từ cách nhau 0.1–0.17 s = đúng tốc độ nói.
- cả khối co nhẹ (~85 %) khi thêm dòng → "stack shrink to fit".
**Đổi trạng thái từ:** "NOT" (đỏ) → "BUT" (trắng) cùng chỗ; "BECAUSE" từ đặc → chỉ còn viền (outline) để "gạch" ý;
"IDEAS" → "DEPTH" thay tại chỗ cùng style (word swap).
**Chuyển cảnh:** light leak cam/vàng (film burn) 2–4 frame giữa các jump cut (0.16, 1.28, 2.24, 33.4, 41.5 s); whip pan;
khung trắng wipe xuống (24.9 s); A-roll thu nhỏ vào khung giữa nền đen (1.44 s) kèm khung vàng ngắm mắt (scanner box).

**B-roll / A-roll / half B-roll:**
| giây | loại | cách làm |
|---|---|---|
| 0–4.1 | A-roll + chữ hook | jump cut + light leak, khối chữ phải mặt |
| 4.1–6.1 | **half – mockup điện thoại** | nền xám nhạt, iPhone rơi từ trên xuống (blur) rồi đứng, trong màn hình là video intro cũ; chữ "HERE IS MY INTRODUCTION" vàng đè lên máy; điện thoại phóng to chậm ~15 %/2 s |
| 6.25–10.0 | **half – bản đồ + thẻ** | nền bản đồ thế giới giấy cũ; camera lia theo 1 đường đỏ, dừng ở từng THẺ video bo góc (B-roll anh ấy đang làm việc) có nhãn pill trắng (Camera Angles / VFX / Transitions / Lighting / and more…); ~0.75 s/thẻ, thẻ nghiêng ±5°, bóng đổ, vào/ra bằng motion blur của cú lia |
| 10.25 | transition | thẻ phóng to thành A-roll |
| 10.5–11.3 | **half – thẻ nổi trước A-roll** | tablet/thẻ 3D bóng kính trồi từ dưới lên trước mặt, trong là B-roll + chữ "STAY TUNED" |
| 11.5–13.4 | B-roll full | ghế trống ở hành lang (người "biến mất") + then / DISAPPEARED / for … over / A YEAR |
| 13.7–16.7 | A-roll + chữ kẹp mặt | NOT/BUT BECAUSE … I ran out of IDEAS/DEPTH |
| 17.0–19.4 | **half – UI máy tính** | nền xám, icon folder xanh "Trips", con trỏ bấm, ảnh bay ra khỏi folder; chữ từng từ ghi trên folder ("so / I / lived / it / instead"); ảnh bay vào camera (Z-push) → chuyển cảnh |
| 19.7–20.6 | **half – bản đồ + ảnh** | ảnh thành phố có nhãn (Dubai, Vietnam) trượt chéo vào trên bản đồ "EUROPE" |
| 20.9–24.5 | A-roll + chữ khối phải | |
| 24.9–29.8 | **half – carousel thẻ dọc** | nền bản đồ; 1 thẻ video dọc giữa khung, tiêu đề trên ("it was LEARNING") + dưới ("how to LIGHT a face"), sub 1 từ trong thẻ; thẻ kế trượt ngang vào, tiêu đề đổi theo (CAMERA) |
| 30.2–33.3 | **half – khung polaroid → filmstrip** | thẻ viền trắng dày ("how to make a FRAME") tách thành 3 khung nhỏ nằm ngang (triptych) |
| 33.7–41.5 | A-roll + chữ kẹp mặt / từng từ | CTA "Comment INTRO" |
| 42–44.8 | B-roll full | anh ấy chỉnh đèn, gõ máy + LEARN EVERYTHING / STAY TUNED |
→ Tỉ lệ ≈ A-roll 55 % · half B-roll 35 % · B-roll full 10 %. B-roll gần như luôn nằm TRONG khung MG (thẻ bo góc,
mockup, polaroid, folder) trên một nền chủ đề xuyên suốt (bản đồ giấy cũ = hành trình) → thống nhất thế giới hình.
Mỗi đoạn half B-roll 2–5 s, chuyển vào/ra bằng chính chuyển động của thẻ (phóng to thành A-roll / bay vào camera).

---

## Reel 6 — DfeEZ6CxNP4 (SHANE, 40.3 s, 4:3 1920×1440) — "3 mistakes most video editors make" (Việt gửi thêm)
Ảnh: `work\ig\DfeEZ6CxNP4\` (sheet_1.37s, f_0.3-9, f_9.2-17.9, f_18.2-39.5)

**Định dạng:** VOICE-OVER + B-ROLL dàn dựng (chính anh ấy đóng trong cảnh: quay top-down bàn làm việc, nằm sàn,
nằm cỏ, gõ phím, ngồi trong phòng gạch) + ảnh collage/AI B&W. A-roll nói thẳng camera chỉ 2 lần: selfie 13.7–14.3 s
và CTA 37–40 s. ≈ B-roll 85 % · A-roll 10 % · MG thuần 5 %.
**Màu chữ:** XANH MINT nhạt (#BDF5C9-ish, có glow nhẹ) + ĐỎ (#D3151B); CTA đổi sang CYAN neon. Font: sans/serif
mảnh-vừa thường cho lời, đỏ condensed to cho từ khoá; "motion graphics" kiểu thư tống tiền (mỗi chữ cái 1 font cắt dán).
**Chữ là VẬT THỂ 3D TRONG CẢNH:** chữ nằm trên mặt phẳng phối cảnh và bám cảnh (tracking): "sound is what makes your
audience feel" nằm phẳng trên bãi cỏ quanh người nằm; "every canvas" nằm trên mặt bàn; "tone / mood / emotion" bay
ngang theo mặt trụ cong qua khung; "most video editors make" lao về camera, từ gần nhất mất nét (DOF).
Chữ vòng tròn quanh mặt ("is the day you start failing", "and most of you do the third one").
**Ẩn dụ giao diện dựng phim (UI metaphor):** B-roll nằm trong khung chọn layer (viền nét đứt xanh + 4 tay nắm);
công tắc iOS "Log ◯ Grade" bật → ảnh từ log xám chuyển sang màu đã grade (before/after); timeline NLE glitch.
**Chuyển cảnh:** zoom xuyên màn hình (camera đẩy vào monitor trong cảnh → nội dung monitor thành cảnh sau);
khung chọn UI thu nhỏ cả cảnh; giấy cháy lộ mặt; xé giấy; âm bản/invert flash (36.4 s); montage ảnh B&W 0.3 s/ảnh.
**Hook:** 0–3 s: top-down bàn phím → tờ giấy note số "3" → zoom vào màn hình → chữ 3D lao về camera — 4 lớp trong 3 s.

**B-roll / half B-roll (rút gọn):**
| giây | loại | cách làm |
|---|---|---|
| 0–2.7 | B-roll top-down + zoom xuyên monitor | chữ mint/đỏ 3D |
| 3.0–3.6 | **MG grid** 3×3 cận mắt (tông đỏ) + chữ vòng tròn + bóng tay giơ 3 ngón | |
| 3.9–5.1 | **half – collage**: đầu cắt dán trên nền giấy, dải miệng trượt, sao đỏ nổ, "SINGLE DAY" đỏ to sau đầu | |
| 5.4–8.7 | B-roll top-down nằm sàn / ngồi ghế + nhà mô hình | chữ cắt dán 3D |
| 9.2–13.4 | **half – UI**: B-roll trong khung chọn layer + công tắc Log/Grade + chữ bay 3D | |
| 13.7–14.3 | A-roll selfie | "use it right" |
| 14.6–17.6 | montage ảnh B&W/AI 0.3 s/ảnh | xé giấy, invert |
| 18–36 | B-roll dàn dựng nhiều góc + chữ 3D bám cảnh | thẻ đen "IT FALLS FLAT" đỏ phát sáng bẻ cong |
| 37–40 | A-roll CTA | "EDIT" cyan neon khối 3D SAU người, sub nhỏ |
→ Áp dụng cho Việt: kiểu này hợp video "VO + B-roll" (không phải talking head); với talking head thì lấy riêng các
chiêu: UI metaphor (khung chọn layer, công tắc before/after), chữ nằm phối cảnh trên mặt bàn/sàn, chữ sau người ở CTA.

---

## Reel 7 — DfcO171Pp7O (Joshua Esca, 19.4 s, 9:16) — breakdown "shibuya reel" (Việt gửi thêm)
Ảnh: `work\ig\DfcO171Pp7O\` (sheet_0.66s, effect_stacks)
**Định dạng breakdown:** 3 tầng dọc — trên: danh sách effect AE; giữa: "EFFECTS" (bản hoàn chỉnh); dưới: "RAW" (gốc).
Đổi shot mỗi ~0.66 s. Bản thân reel gốc là B-roll điện ảnh đêm Tokyo, không A-roll; chữ duy nhất: "東京渋谷" đỏ glitch +
bảng "NOW ARRIVING" đỏ (chữ kiểu biển báo nhà ga).
**Công thức màu đọc được (AE):**
- Object Matte (tách người AI) + Curves + Lumetri — tách người để chỉnh riêng / đặt chữ sau người.
- BCC Motion Blur + S_PixelSort (Sapphire) + "omino diffusion" (khuếch tán sáng) + Curves ×3 — vệt pixel-sort & glow.
- Hue/Saturation + Curves + **Tint (đen→đen, trắng→xanh mint)** + CC Vignette → ảnh ĐƠN SẮC teal (monochrome tint).
- **Tint (trắng→hồng/đỏ)** + Noise + Curves + SpeedX (speed ramp) → cảnh đơn sắc đỏ ở cuối.
- Ảnh chân dung + Texture "Grunge" + matte selfie (poster dán tường).
**Dịch sang CapCut:** đơn sắc = Adjust Saturation −100 rồi HSL/Color wheel đẩy highlight sang mint/đỏ (hoặc filter đơn
sắc); "Noise"/"Noise 2" (có trong catalog); glow khuếch tán = effect "Glow 2"/filter mềm; speed ramp = Speed → Curve.
Ít liên quan typography; dùng làm tham khảo LOOK màu cho B-roll đêm.

---

## Reel 8 — DemrsGpO2dS (Joshua Walker × invideo, 62.9 s, 4:3 1440×1080) — "CREATE TOGETHER" (Việt gửi thêm)
Ảnh: `work\ig\DemrsGpO2dS\` (sheet_2.13s, f_1-13_0.4s)
**Định dạng:** phim thương hiệu VO, nhiều creator, B-roll điện ảnh ~90 %; A-roll nói camera ngắn (8 s, 27 s, 48 s).
**Typography TỐI GIẢN điện ảnh (khác hẳn reel 1–5):** chữ NHỎ (cao ~3–4 % khung), in hoa sans, mỗi từ đặt ở 1 VỊ TRÍ CỐ
ĐỊNH cách xa nhau trải hết chiều ngang ("NO   ONE      AROUND   YOU" đỏ — lặp 2 hàng trên + dưới đối xứng;
"AS   A   HYBRID   CREATOR" trắng sát mép dưới). Từ hiện lần lượt theo lời, KHÔNG chuyển động (cut-on), cả hàng tắt
cùng lúc (dim 0.2 s). Màu: đỏ / trắng / vàng kem. Tiêu đề lớn hiếm, góc trên-trái ("A BUNCH OF IDEAS", "PIGEONS HELP US"),
gõ từng từ. Chữ viết tay trắng phát sáng vẽ dần ("Distance") trên ảnh; chữ phấn trên B&W.
**MG kiểu giao diện cộng tác:** collage mặt B&W + con trỏ màu kiểu Figma (hồng/tím/xanh) chỉ vào từng người; chấm tròn
màu có icon nổi trên đầu từng người (tag người chơi); cửa sổ app invideo nổi trên nền tối kèm con trỏ chuột; icon 3D
(con ma, chim bồ câu).
**B-roll:** split-screen 2 khung (tay chỉnh máy | người quay) 9–11 s; màn hình laptop có cuộc gọi video; UI app.
→ Chiêu dùng được cho Việt: "spread words" (từ cố định trải ngang, nhỏ, đỏ/trắng) cho đoạn cảm xúc / chậm;
"cursor tag" bám người (con trỏ + tên) cho video giới thiệu team; split-screen 2 khung cho B-roll thao tác.

---

## Reel 9 — DfRb3yDzOAx (Fxskillz, 28.8 s, 9:16) — "3 CapCut Text Animations Every Short-Form Editor Should Know"
Ảnh: `work\ig\DfRb3yDzOAx\` (sheet_0.98s, crop_21-23.9_0.1s_manifest)
Chữ VÀNG có GLOW vàng (đúng tông Việt) + sub trắng nhỏ, nền lưới tím. 3 animation IN có sẵn của CapCut họ khuyên:
1. **Bounce Left** — đã có trong catalog của Việt (1500 ms).
2. **Random Rise** — đã có (800 ms): ký tự hiện ngẫu nhiên, mỗi ký tự trồi lên + fade.
3. **Manifest** — CHƯA có trong draft nào của Việt (không có resource_id): ký tự hiện lần lượt trái→phải, mỗi ký tự fade +
   trồi nhẹ + blur, khoảng cách chữ co từ rộng → bình thường; cả chữ ~0.4–0.5 s. → Việt cần kéo "Manifest" vào 1 chữ
   bất kỳ 1 lần (để CapCut tải về) thì Claude mới gắn được bằng JSON.
Nhịp video: tiêu đề 3 s → mỗi animation: tên (chữ vàng) + quay màn hình bảng animation CapCut (con trỏ khoanh tròn) → demo
lặp 2–3 lần. CTA "which one did you like THE MOST / let me know in the COMMENTS".

---

## Reel 10 — DfbDvB3J9zw (Kareema Yertargyn, 79.4 s, 4:3) — "the safest AI tools are lying to you" — TALKING HEAD + MG FLAT
Ảnh: `work\ig\DfbDvB3J9zw\` (sheet_2.69s, f_1.6-8.6, f_23.6-30.6)
**Bảng màu thương hiệu cố định:** giấy trắng ngà (#EEEDEA) · đỏ gạch/rust (#C8462E) · đen · trắng. Mọi MG, nhãn, chữ chỉ
dùng 4 màu này → cả video như 1 bộ nhận diện.
**Chữ:** sans tròn đậm chữ thường; từ khoá ĐỎ to ("safest AI", "break the law", "experiment", "no humans") hoặc TRẮNG IN
HOA to ("LYING", "EXPLAIN"); từ nối nhỏ; "label box": từ trắng trên nền đỏ ("let me") / trắng trên đen ("normative",
"the exact"). Phụ đề A-roll thường rất nhỏ, góc trên-trái / dưới-trái, không che người.
**MG explainer flat** (≈40 % thời lượng): icon logo AI trong vòng tròn có hoa văn xoay, đàn cừu icon, ngã tư nhìn từ trên
với xe icon chạy, dải chữ X đỏ với robot icon, đầu robot mặt giận quanh 1 robot trắng; icon pop có scale overshoot nhẹ,
asterisk đỏ xoay khi lớn dần; số đếm đỏ ("10").

**B-roll / A-roll / half B-roll:**
| giây | loại | cách làm |
|---|---|---|
| 0–1.6 | A-roll | |
| 1.6–2.8 | **half – A-roll thu nhỏ trong khung + tiêu đề + chồng ảnh** | A-roll ~80 % lệch trái-dưới trên nền giấy; tiêu đề "the safest AI tool" hiện từng từ phía trên; ảnh B&W chân dung (nền đỏ xen trắng, xoay ±5°) chồng dần bên phải |
| 2.8 | transition | khung A-roll phóng to lại full, ảnh bay ra phải |
| 3.2–4.4 | A-roll + sub nhỏ góc | |
| 4.6–5.4 | **half – ảnh pop quanh người** | ảnh chân dung nhỏ chồng cột trái + "LYING / TO YOU?" trắng to phải; ảnh co về 1 điểm rồi biến mất |
| 6.0–6.6 | A-roll + label "let me" (đỏ) + "EXPLAIN" | |
| 6.8–23 | MG flat thuần (giấy) xen A-roll ngắn | chuyển bằng texture giấy phủ |
| 23.6–25.2 | **half – vật thể MG bị ném khỏi khung** | thẻ đỏ-trắng bên phải lộn vòng bay ra với motion blur khi nói "break the law" |
| 26.6–28.2 | **half – A-roll "sticker tràn khung"** | A-roll cắt thành ô chữ nhật trên nền giấy, chân người TRÀN RA ngoài ô (cutout out-of-bounds); "experiment" đỏ to đè ngang ô; ô bay ra góc trên-phải (blur) |
| 28.4–29.6 | transition "thẻ lớn dần" | ô đen nhỏ có icon giữa nền giấy phóng to ~1 s (Ease Out) thành cảnh MG full |
| 37–78 | xen kẽ A-roll ↔ MG flat ~2–3 s/đoạn | CTA cuối: A-roll trong khung nhỏ dưới chữ "comment TOWN" |
→ Đây là mẫu "talking head + explainer" chuẩn: A-roll ~50 %, MG flat ~40 %, half ~10 %. Half B-roll luôn = A-roll thu
nhỏ/tách nền đặt TRÊN nền thương hiệu (giấy) + chữ/ảnh quanh. Hợp với MG nền MAGENTX của Việt (thay giấy bằng nền
MAGENTX_BACK).

---

## Reel 11 — DfcnXbpOozx (David Garcia, 40.3 s, 9:16 1440×2560) — "Creativity isn't talent, it's a skill"
Ảnh: `work\ig\DfcnXbpOozx\` (sheet_1.37s, f_5.6-9.6_0.16s_tunnel, f_14.8-18.8_0.16s)
**Typography thử nghiệm mạnh:** màu chủ đạo XANH CHANH NEON (#C8F000) + trắng, xen đỏ và xanh dương; mỗi từ khoá 1 font
khác (italic viết tay "CREATIVITY", condensed cao "EITHER", grunge "EVEN NOW", sans tròn đậm cho lời).
**Cầu thang chữ:** từng từ hiện 0.16 s/từ, xếp ZIGZAG trái–phải đi xuống hết khung (and / that / changed / the / way / I /
looked / at / CREATIVITY), từ khoá to + màu chanh; mỗi từ vào bằng blur pop (mờ xám → nét màu trong 1 frame).
**Iris → chữ vòng hầm (6.2–8.5 s):** khung A-roll bo góc dần → co thành HÌNH TRÒN ~50 % giữa nền đen (mask Circle size
keyframe, ~0.3 s) → vòng chữ trắng "VIDEO AND THINK" chạy quanh hình tròn → nhiều VÒNG CHỮ ĐỎ đồng tâm phóng to dần ra
ngoài như bay xuyên đường hầm (mỗi vòng scale lớn dần theo hàm mũ + xoay) → chữ đỏ/xám mới xếp quanh mép hình tròn
("how do even they come up with").
**Thẻ toàn khung:** thẻ chanh "EITHER" chữ đen condensed cao; thẻ giấy xanh dương vẩy sơn "THEY SPENT LEARNING";
trang vẽ doodle "Maybe I'm not creative enough"; mảng đỏ hình tròn + silhouette.
**Chuyển cảnh:** khung bị SKEW thành hình bình hành rồi trượt ra trái (17.8 s); dải giấy xé chéo "CREATIVITY ISN'T
talent" (27.4 s); thẻ trắng nhỏ trên nền vải xanh phóng to (35.6 s).
**B-roll:** chính anh ấy dàn dựng trong phòng (ghế sofa đèn tím/xanh, cầm máy quay, ghi chép) — A-roll và B-roll lẫn nhau;
half = A-roll trong hình tròn trên nền đen + vòng chữ; A-roll bị skew làm transition.
→ Dịch sang CapCut: iris = mask Circle trên A-roll (keyframe CommonMaskSizeWidth/Height + roundCorner); vòng chữ =
Text → Curve 100 % (bẻ thành vòng) + Scale keyframe tăng tốc + Rotation; cầu thang chữ = mỗi từ 1 text, PosX luân phiên.

---

## Reel 12 — DfctUVOScRW (Ananya Gupta, 28.9 s, 16:9) — "free editing resources" — talking head + MG sáng
Ảnh: `work\ig\DfctUVOScRW\` (sheet_0.98s, f_0.5-4.3_and_12.6-17.2_0.2s)
**Chữ:** cặp "sans nhỏ trắng + từ khoá to" — từ khoá đổi font theo ý: serif italic trắng ("Questions", "readymade",
"sharing", "editor"), sans đậm XANH LÁ NEON phát sáng ("something"), đỏ ("animations"), "[ANY EMOJI]" trong ngoặc vuông.
Từ nhỏ đặt lệch phía trên-trái từ to (kiểu ghi chú), không che mặt.
**Chuyển cảnh A-roll ↔ MG:** (1) A-roll MẤT NÉT dần 0.2 s rồi cắt sang MG (1.5 s, 3.9 s); (2) **invert flash** — 1–2 frame
âm bản (2.9 s cảnh MG đỏ âm bản, 3.1 s A-roll âm bản) rồi về bình thường (17.0 s, 24.5 s); (3) màn hình NLE có webcam
góc dưới-trái (PiP).
**MG nền "trời–cỏ" sáng:** bầu trời mây, rương kho báu 3D trồi lên giữa mây, "Resources" trắng to gõ dần có blur;
**thẻ kính mờ (glassmorphism)**: thẻ bo góc trong suốt khúc xạ cỏ, xoay 3D vào từ trái (0.4 s) rồi đứng, danh sách chữ
gõ từng dòng bên trong ("Pre-made Overlays / Sound Effects / …"), trượt ra trái có blur; thẻ xanh dương trơn
"WhatsApp [card] Channel"; thẻ lưới xanh lá "things".
**B-roll / half:** A-roll ~55 % · MG nền trời/cỏ/thẻ màu ~30 % · quay màn hình NLE + PiP ~15 %.
→ (xem thêm đợt 4 ở cuối file) Dùng được: invert flash 2 frame (CapCut: effect "Invert"/"Negative" 2 frame), defocus-cut (A-roll Blur 0→max 6 frame
rồi cắt), thẻ kính mờ (CapCut: ảnh nền + bản sao blur mạnh + mask Rectangle bo góc + viền trắng mờ).

---

# ĐỢT 4 — flow edit + nội dung truyền tải (Việt dặn: "để ý cả flow trong edit và hiểu nội dung truyền tải")
(Claude không nghe được tiếng → nội dung đọc từ chữ trên hình + caption bài đăng.) Ảnh: `work\ig\<mã>\sheet.jpg`.

## Reel 13 — DeMQdiPDrIT (Daniel Dalen, 10 s, 16:9) — "if I can do it then why can't you"
**Nội dung:** độc thoại vượt khó: "I've been working harder than ever / don't have time to sit and relax / I've been putting
countless hours / still not near where I want to be at / this year I'm gonna prove them wrong".
**Flow:** 0–6.8 s montage B-roll chính anh ấy làm việc (bàn đêm, đèn đỏ, cửa sổ), cắt 0.34–1 s/shot theo TỪNG TỪ →
6.8 s nghỉ 1 nhịp (cảnh thư giãn "relax") → 7.1–8.2 s cảnh khác hẳn (kho hàng, đồng đội) = bước ngoặt → 8.5–9.5 s bàn
làm việc từ trên xuống → logo.
**Typo:** MỖI LÚC 1 TỪ TO giữa-trái (trắng, gradient trắng→xám từ trên xuống, blur in), các từ trước thu nhỏ xếp phía
trên ("don't / have / **time**") → đọc được cả câu mà chỉ 1 từ nổi. Câu kết "this year I'm gonna prove them wrong" lại để
RẤT NHỎ 1 dòng — tương phản: đoạn vật lộn thì chữ to dồn dập, quyết tâm thì bình thản.

## Reel 14 — DfcJpHGK_AB (Fxskillz, 26.9 s, 9:16) — "3 secret CapCut effects"
**Nội dung:** 3 effect làm edit "trông pro": **Glow 2** (Việt đang dùng), **Chrome Blur**, **Rebound Swing** (anim).
**Flow:** hook 0–5 s (tiêu đề "3 SECRET CAPCUT" + lời hứa "will make your edits look more…", "trust me", "nobody gonna
tell you") → lặp 3 lần: thẻ tên effect (chữ cyan) → BEFORE → AFTER (giữ AFTER lâu gấp đôi) → câu chốt "SIMPLE BUT,
INCREDIBLY POWERFUL" → CTA "Which effect is your favorite? in the comments".
**Typo/màu:** nền tối có quầng xanh mờ, chữ nhỏ trắng ở giữa, 1 màu nhấn cyan cho tên effect; tối giản.

## Reel 15 — Dc_15laBw7z (Wilson Trieu, 15.4 s, 16:9) — "nyc vlog 1"
**Nội dung:** chuyến đi New York từ lúc đến (tàu điện) tới lúc về (máy bay đêm).
**Flow:** đến (subway, biển ga) 0–1 s → **tiêu đề "NEW YORK CITY" đỏ condensed góc trên-trái** 1.5 s → montage phố/đồ ăn/
hoàng hôn 0.5 s/shot, khớp chuyển động giữa các shot → địa danh có nhãn nhỏ italic ("THE VESSEL") → chi tiết (dây chuyền,
giày) → về (máy bay, jetBlue).
**Hệ đồ hoạ:** 1 màu ĐỎ duy nhất làm "thương hiệu": thanh đỏ quét ngang làm transition (3.6 s, 14 s), khung viền đỏ dày ôm
ảnh (picture-in-picture 6.2 s, 10.4 s), tiêu đề đỏ. Gần như không có chữ khác.

## Reel 16 — Dc6EmQ8yYsx (Harsh Upadhyay, 50 s, 4:3) — "Reverix Retreat 2.0 — Goa"
**Nội dung:** recap team building: "Work brought us together. The moments made us a team."
**Flow:** máy bay (đến) → biển, team → hoạt động (go-kart, ATV, zipline) → ảnh nhóm → **tiêu đề ở CUỐI** "REVERIX TEAM
RETREAT 2.0" (kem condensed + glitch RGB) trên nền đen. Chuyển cảnh light leak trắng (29–31 s).
**Typo:** chữ là LỜI BÀI HÁT (Metro Boomin "Am I Dreaming"…), đỏ condensed to hoặc trắng, đặt trong cảnh, có chữ nằm sau
người ("CODE RED"). Khung HUD cố định 4 góc (logo, nhãn nhỏ) suốt video = nhận diện.

## Reel 17 — DfWeaWBhuRZ (Frenciel Bill, 67 s, 9:16) — tutorial "line animation in CapCut"
**Nội dung/kỹ thuật:** dải line trắng dày uốn chữ S quấn quanh người (vòng ra sau đầu, trước ngực): vẽ đường cong trên nền
đen → tô trắng → xuất trên nền xanh lá → chroma key → keyframe vẽ dần (đồ thị) → nhân bản người + Remove BG để line chui
ra sau đầu.
**Flow:** kết quả trên chính anh ấy 0–3 s (hook) → quay màn hình từng bước 4–60 s → kết quả to 63–67 s.

## Reel 18 — DfDmx0UIOvL (Kareema Yertargyn, 44 s, 9:16) — "Day 4 of making commercials until a brand pays me"
**Nội dung:** làm quảng cáo giả (spec ad) cho Oakley × Meta bằng AI (Higgsfield): kết quả → quy trình → CTA "comment META".
**Flow:** 0–3 s **kết quả trước** (cảnh quảng cáo trượt tuyết) → 4.5–13.5 s A-roll + B-roll quảng cáo (bảng số liệu,
"sports / easily / dollars") → 15–27 s quy trình (lưới ảnh tham chiếu, kính, 8 cinematic shots, workflow UI) → 28–36 s
A-roll + chữ to vàng/trắng ("SOLO", "campaign / full brand", logo Nike "biggest brands", "WORLD") → 37–41 s prompt + step
by step → 42–44 s CTA "Comment … send".
**Typo:** từng từ khoá to (trắng / vàng glow "SOLO"), chữ nhỏ trắng là phụ đề; nhiều half B-roll trên nền trắng (lưới
ảnh, thẻ cảnh) giống reel 10 cùng tác giả.

---

## TỔNG KẾT FLOW (18 reel) — áp vào cách Việt dựng
1. **Hook = kết quả / câu gây tò mò trong 0–3 s** (reel 1, 4, 9, 17, 18: cho xem thành phẩm trước; reel 2, 3, 5: câu
   mạnh + chữ to ngay frame đầu). Không mở đầu bằng logo/tiêu đề dài.
2. **Thân = lặp 1 khuôn** (tutorial: tên → before → after; listicle: số thứ tự; vlog: theo thời gian đi → về).
   Mỗi "ý" 2–5 s; xen 1 màn "thở" không chữ sau 2–3 màn có chữ.
3. **Nhịp cắt bám lời:** talking head 1–2 s/shot; montage cảm xúc cắt theo TỪNG TỪ (0.3–0.5 s); B-roll minh hoạ đúng lúc
   nói tới vật đó.
4. **Typo phục vụ ý:** 1 từ khoá to/màu mỗi màn; câu kết luận có thể nhỏ lại (tương phản cảm xúc — reel 13).
5. **CTA cuối 2–4 s:** "comment <từ khoá>" chữ to + A-roll; tiêu đề thương hiệu có thể để CUỐI (reel 16).
6. **Hệ đồ hoạ nhất quán:** 1 màu nhấn + 1 dạng chuyển cảnh lặp lại (thanh đỏ, light leak, thẻ giấy) suốt video.
