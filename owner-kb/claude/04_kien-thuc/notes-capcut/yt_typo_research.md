# Research YouTube — typo "xịn", phối màu, layout (Việt gửi 2026-11-09 đêm)
Việt dặn: áp style của Việt (Blur viền + Glow, hoặc gradient), kết hợp keyframe; phối màu có chủ đích; **minimalism**;
font **SFU Futura Regular + bật Bold trong CapCut**; layout phải chỉn chu — **căn: chữ to ở giữa trước, hoặc chọn cả cụm
(chữ to + chữ nhỏ) rồi căn giữa cả cụm**.

## Video 1 — QF7eTKAGDPQ "Make Apple style animations like Creatoroly in CapCut" (BeTheCut, 21 phút)
Ảnh kết quả: `work\yt\QF7eTKAGDPQ\result_0-8s.jpg`. Transcript đọc qua Chrome.
**Kết quả (Apple style):** nền trắng ngà (#F4F4F8) có quầng tím/lavender rất mờ ở góc; chữ NHỎ (~3–4 % chiều cao) đặt giữa,
xung quanh trống; 2 màu chính navy đậm + xanh periwinkle (#5B6BD8-ish) làm gradient trong câu; đỏ chỉ cho chi tiết rất nhỏ
("5m left"). Có lúc đảo nền sang navy đen + quầng xanh. Icon/thẻ bo góc đen (app tile, boarding pass UI).
**Chuyển động:** từng từ hiện so le từ dưới lên kèm blur (Cubic Out), đích cuối giống nhau; câu cuối "Get the tickets now":
các từ xuất hiện rải rác ở các vị trí khác nhau rồi TỤ thành 1 dòng giữa khung, màu từ xanh dịu dần về đen khi đứng yên.
**Cách làm trong CapCut (transcript):**
1. **Hình khối không cần asset:** text mặc định, Win + . → ký tự "■", phóng to phủ khung = nền trơn; compound + mask
   Rectangle bo góc = thẻ bo góc; "●"/"." = chấm sao.
2. **Gradient trong chữ:** chữ màu đậm → nhân bản, đổi màu sáng hơn → compound bản sáng → mask **Split** có **feather**
   → chữ "tối ở 2 mép, sáng ở giữa". (= cách làm GRADIENT bằng mask, không cần effect.)
3. Từng từ lên lần lượt: keyframe Transform cho từng từ, kéo vị trí đầu xuống dưới, dời keyframe đầu so le, keyframe
   cuối trùng nhau; đồ thị (Alt+K): kéo tay nắm đầu ra (chậm đầu) / tay nắm sau vào (nhanh cuối) hoặc chọn **Cubic Out**.
4. Nền đổi trắng → đen: cắt tại điểm chạm (không keyframe màu nền); quầng sáng: nhân bản nền trơn, đổi xanh, compound,
   mask **Circle** feather lớn.
5. Nhóm (máy bay + chữ) compound → keyframe xoay trái rồi 1 frame sau xoay phải (whip).
6. Trong compound: keyframe Opacity (blend) từng chữ về 0 để tan; keyframe **màu chữ** đổi sang off-white.
7. Thẻ bo góc: "■" → compound → mask Rectangle bo góc → keyframe Scale từ 0 + đồ thị bounce; **bỏ khoá tỉ lệ (scale
   width/height riêng)** để thẻ dãn ngang/dọc; keyframe độ bo góc mask.
8. Icon đồng hồ pop: Scale keyframe Cubic Out + anim Fade In / Fade Out có sẵn (nhanh hơn keyframe tay).
9. Chữ nằm "trong hộp": mask Rectangle trên compound chữ để cắt theo khung thẻ.

## Pinterest — "minimal typography layout poster", "typography lockup composition minimal"
Ảnh: `work\pinterest\*.jpg`. Quy tắc rút ra để áp vào cụm chữ chính + phụ của Việt:
1. **Tương phản cỡ cực mạnh:** chữ chính rất to, chữ phụ rất nhỏ (25–35 % chữ chính, nhãn phụ còn 12–15 %). Không có cỡ
   "lưng chừng".
2. **Căn theo trục:** cả cụm hoặc căn TRÁI chung 1 mép ("Less is more.", "GOOD THINGS TAKE TIME"), hoặc căn GIỮA chung
   1 trục ("AROCK®"). Chữ phụ đặt **thẳng mép** chữ chính (mép trái hoặc mép phải), hoặc 2 nhãn nhỏ dàn 2 đầu đúng
   bằng bề rộng chữ chính ("MAEVEN STUDIO").
3. **Dòng sát:** chữ chính nhiều dòng xếp leading âm/rất sát; khoảng cách chữ chính–chữ phụ = 0.2–0.35 cỡ chữ phụ.
4. **Một điểm nhấn duy nhất:** dấu chấm màu ("Just Another Day."), 1 từ trong hộp đảo màu ("un**creative**", "WHAT A
   [ ] PRIVILEGE"), 1 chấm tròn màu, hoặc nét mảnh (elip ôm chữ "THE ONE YOU ARE LOOKING FOR", gạch + mũi tên "IS → YOU",
   đường chú thích kỹ thuật "230px").
5. **Phối chữ:** sans đậm + italic/serif cho 1 từ cảm xúc ("NEEDING *clarity* IN YOUR *business?*"); hoặc cùng font,
   khác màu xám/đen ("WHITE IS NOT / EMPTY").
6. **Khoảng trống là chủ ý** ("White is not empty — it is intentional space"): cụm chữ chiếm ≤ 40 % khung.
7. Màu: nền trung tính + chữ đen/trắng + **1 màu nhấn** (cam, xanh, đỏ, vàng chanh); gradient tối → sáng cho nền.
→ Quy tắc căn của Việt: đặt chữ to giữa khung trước, hoặc chọn cả cụm rồi căn giữa = **tâm khung bao của cả cụm trùng
tâm khung**.

## Short dRj-PSnYaBY — "Gradient Text Tutorial | CapCut" (Sensei Editor, mobile)
Nền đen; ảnh trắng + ảnh đỏ, ảnh đỏ mask **Split** feather lớn → ảnh gradient trắng→đỏ; xuất ảnh đó; chữ trắng
"CREATIVITY IS THE KEY !!" rồi đặt ảnh gradient lên chữ với **blend mode** → chữ trên trắng dưới đỏ.
→ Bản không cần xuất ảnh (Claude dùng): 2 bản chữ (trắng + vàng) mỗi bản 1 compound, bản vàng mask Split ngang feather
lớn → chữ chuyển trắng → vàng theo chiều dọc. Ảnh: `work\yt\dRj-PSnYaBY\sheet.jpg`.

## TikTok @__dviet — "overlapping technique" (Việt gửi: chữ chồng nhau cho dễ đọc)
Ảnh: `work\yt\tiktok_overlap\` (sheet, steps_5.6-19.5). Các bước (phụ đề trong video):
1. Tạo 2 layer chữ chồng lên nhau (vd. "prodby.viet" script vàng + "overlapping text" sans trắng; "over / lapping /
   technique": nhỏ trắng / to trắng đậm / script vàng chồng lên chân chữ to).
2. Chọn layer ở DƯỚI → tạo clip ghép (compound) → tab Video → **mặt nạ hình chữ nhật**.
3. Kéo mask sao cho **cạnh dưới thẳng với chân chữ** muốn làm mờ.
4. Kéo **làm mờ viền (feather) 20–30**.
→ Chữ phía sau tan mềm ngay chỗ giao, chữ phía trước sạch, đọc được cả 2. Cùng họ với "Blur viền" của Việt.
Nhịp video: hook = kết quả trên A-roll (0–3 s) → quay màn hình từng bước kèm phụ đề 1 dòng (3.7–19.5 s) → kết quả trên
nền tối (20–23 s) → A-roll CTA "FOLLOW" + "tips & tricks" (24–28 s).

## Video 2 — UOPMmo10uAY "After Effects like colored negative text effect in CapCut" (1:36)
Chữ "Potential" lấp bằng chính footage nhưng **âm bản có màu**: nhân bản footage → **Mask → Text** (CapCut có mask dạng
chữ, chỉnh Character/Line spacing, Zoom 163 %, Feather 3) → Adjust → **Curves**: đường All đảo ngược (âm bản) rồi chỉnh
riêng kênh Green/… để ngả hồng-tím → thêm Shadow cho có chiều sâu. Đặt chữ ngang ngực (không che mặt).
→ Mask "Text" chưa có trong draft nào của Việt (không có resource_id) → Claude chưa dựng được bằng JSON; Việt dùng
1 lần là Claude học được.

## Video 3 — Q04FF5KZyt4 "How To Create 10 VIRAL Caption Styles Using CapCut" (Patrik Key, 15:34)
Font: chỉnh **Character spacing −1 / −2** (Việt đang −0.05 ~ tương đương). 1 cụm = 2–3 chuyển động, không hơn.
1. **Real estate power word:** nhân bản footage → mask **Text** (gõ từ) → Curves kéo trắng/đen về góc → từ trắng đặc; đổi
   màu bằng Temperature hoặc từng đường R/G/B.
2. **3D captions:** tách caption từng từ thành nhiều layer, mỗi cụm cỡ to/nhỏ xen kẽ, từ nhấn đổi vàng; anim **Zoom In 0.3 s**;
   compound cụm + effect **Player 3** (texture 0, glow ~36, rotation 80–90 → nghiêng 3D) gộp chung compound để effect chỉ
   ăn vào chữ; nhân bản + Remove BG để chữ nằm SAU người.
3. **Gradient text (30 s):** chữ trắng + bản sao xám → mỗi cái 1 compound → compound trắng nằm trên, mask **Split** (xoay,
   feather) = gradient; hoặc mask **Filmstrip** = dải sáng giữa.
4. **Multiple words slide up:** mỗi từ 1 layer, xếp cạnh nhau → **chọn tất cả rồi căn giữa** → anim **Slide Up 0.6 s**, dời
   các layer sát nhau để so le nhanh; muốn to hơn thì scale CẢ NHÓM, không scale từng chữ; đặt dưới cằm.
5. **Apple style (4 keyframe):** Transform tại frame 0 / +4 / +9 / +13: vị trí cao trên → thấp hơn tâm → nhỉnh trên tâm →
   đúng tâm (dao động tắt dần) → làm mượt (Shift+W) hoặc preset curve; kéo tay nắm đầu cho "bắt đầu cực nhanh".
   Compound lại, nhân bản cho từ thứ 2 đặt cạnh, căn giữa cả cụm.
6. **Pop up hiện sạch:** anim Pop Up 0.8 s + keyframe Opacity 0 → 100 sau 1 frame (giấu phần đuôi bật lên).
7. **Highlighter:** shape chữ nhật (viền đỏ nét đứt hoặc nền xanh) → compound → mask **Split** feather 15 xoay dọc,
   keyframe vị trí mask trái → phải (wipe) xong TRƯỚC khi chữ Fade In xong; làm mượt bằng curve.
8. **Shine:** chữ xanh + bản trắng → 2 compound, trắng nằm dưới?/trên tuỳ, mask **Filmstrip** feather ~30 trên bản trắng,
   keyframe dải sáng từ ngoài khung quét qua chữ + effect **Glow**.
9. **Flicker:** Opacity 0/100 xen kẽ từng frame × 6 (kết hợp gradient ở #3).
10. **Premium caption stack:** chữ tím + **Shadow trắng, blur 0, opacity 100, distance ~1, góc tuỳ** = viền sáng mảnh 1 phía;
    nhân bản trắng phủ trên, mask **Circle** feather lớn → gradient "premium".

## Video — Shgr6TkJTDI "Typography Motion Graphics Animation in CapCut" (Matt Loui, 12:47, 994K view) — 2026-11-09 sáng
Ảnh: `work\yt\Shgr6TkJTDI\intro_0.3-5s_0.1s.jpg`. Không có transcript → đọc từ frame.
**Đoạn mẫu 0–4.7 s** "animating text like this can be challenging but it's not!" — nền trắng, chữ đen thường đậm, 1 màu
nhấn XANH LÁ. Đây là kiểu "word cloud lockup" — khớp với lời Việt chê "rời rạc":
- **Nhét chữ nhỏ vào khoảng trống của chữ to:** "can" (nhỏ) nằm gọn trong hốc phía trên chữ "e" ngay cạnh nét đứng của "b"
  ("be"); "like" xanh nhỏ nghiêng ghé ở góc trên-phải của "text"; "can" nhỏ nằm dưới phần "is" của "this". Chữ nhỏ ≈ 25–35 %
  chữ to nhưng luôn CHẠM chữ to (không có khe).
- **Cả cụm là 1 khối:** "can / be / challenging / but": "challenging" (vừa) đặt sát dưới "be" (to), lệch trái; "but" (rất to,
  xanh) sát dưới — khi "but" vào, cả nhóm trên thu nhỏ lại ngồi lên đầu "but".
- **Camera di chuyển theo từ mới:** mỗi từ mới → cả bố cục trượt/thu phóng (0.2 s, có motion blur) để từ mới nằm giữa
  khung; từ cũ bị đẩy ra mép ("it's not!" đặt bên phải chữ "t" cuối của "but" → camera lia phải).
- Từ mới vào bằng scale từ lớn + blur (2–3 frame) → nét. Nhịp ~0.3–0.5 s/từ.
**Áp dụng cho Việt:** chữ phụ trắng không chỉ "ngồi trên" chữ chính mà còn có thể **nhét vào hốc** cạnh nét cao (h, k, l, b, đ, t)
hoặc trên phần chữ thấp (x-height) không có dấu; cả cụm chạm nhau; khi thêm chữ thì scale/lia cả cụm thay vì để chữ rời.

## Video — FBhiUxlE2Sw "How to Master Smooth Text Animations in CapCut" (Zeven 7, 16:11, 320K) — transcript đầy đủ
**Khung tư duy:** text animation = **typography** (font: serif / sans / slab / script / display; độ đậm thin/regular/bold — chọn đúng
font cho đúng tình huống) + **composition** (vị trí, khoảng trống, rule of thirds, safe margin) + **motion** (in / emphasis / out).
1. **3 kiểu cơ bản:** (a) từng từ hiện giữa khung; (b) từng từ hiện CẠNH từ trước, dựng dần cả câu (mỗi từ 1 layer xếp "bậc
   thang", dùng 1 layer mờ làm guide để đặt vị trí); (c) như (b) nhưng **cả câu dịch chuyển để luôn căn giữa** mỗi khi thêm từ.
2. **Bounce up:** Transform keyframe 0 / +3 / +6 frame, frame đầu scale 0, đồ thị nảy.
3. **Bouncy slide up (viral):** từng từ Y −200 → 0 qua keyframe 0 / +10 / +18 frame với đồ thị nảy; opacity 0→100 trong 3 frame
   Cubic Out; rồi compound cả câu: scale 150 %→100 % + X lệch 1000→0 suốt clip, Cubic Out (camera "đáp" mượt).
4. **Glow pops:** bản sao màu của mỗi từ, opacity 100→0 trong 5 frame + effect **Glow 2** → mỗi từ chớp sáng màu rồi về trắng.
5. **Text composition (đúng thứ Việt cần):** chọn 1 **từ chính** (font đậm, to rõ rệt); các từ khác **xếp QUANH từ chính**, không cần
   đúng thứ tự câu; trộn độ đậm (thin / regular), từ cảm xúc dùng script; **"đừng để khoảng trống lớn — giữ bố cục GỌN"**;
   trộn đen / xám đậm / xám → có chiều sâu. Chỉ animate từ chính: slide up 8 frame + opacity 0→100 4 frame, Cubic Out.
6. **SaaS style (mượt, tối giản):** từng từ hiện cạnh nhau + glow pop; các từ đầu biến mất lần lượt (anim out "type 2", cắt lệch
   3 / 5 frame — **anim ra chỉ bắt đầu sau khi anim vào xong**); compound cả câu, keyframe X để LUÔN căn giữa nhóm đang hiện,
   đồ thị Cubic Ease; từ cuối tách đôi, nửa sau đổi màu xanh + bold italic.
7. **Text highlighter (Apple UI):** 2 "tay nắm" (chấm tròn + gạch) hai đầu chữ; nền highlight = text background kiểu 2 màu xanh
   nhạt, bo góc 0; mask Split xoay −90° trượt trái → phải cùng lúc tay nắm phải chạy, Cubic Ease.
**Áp dụng cho Việt:** composition gọn quanh 1 từ chính vàng nghiêng; chữ phụ trắng + xám nhạt (2 sắc độ) để có chiều sâu;
khi cụm dài thì cả cụm dịch để luôn căn giữa (đúng luật căn của Việt); glow pop màu vàng → trắng khi từ xuất hiện.

## IG carousel — editbynilesh "Easing explained in 30 seconds" (/p/DfPgGf8jrIW) — đồ thị keyframe
- Keyframe = 1 điểm thời gian · Easing = tốc độ thay đổi giữa 2 keyframe · Graph = hình vẽ của tốc độ đó (dốc = nhanh, phẳng = chậm).
- **Linear:** đều → trông "robot"; chỉ dùng cho vòng lặp (xoay logo, chữ chạy).
- **Ease In:** chậm → nhanh; dùng cho **RA khỏi khung** (exit).
- **Ease Out:** nhanh → chậm (phổ biến nhất); dùng cho **VÀO khung** (chữ, lower third, pop-up hạ cánh). "Đang tới thì ease out."
- **Ease In-Out:** chậm–nhanh–chậm; dùng cho **di chuyển trên màn hình** A → B (pan, đổi vị trí). Không chắc thì bắt đầu từ đây.
- **Custom bezier nảy:** kéo tay nắm vượt quá đích → `cubic-bezier(0.34, 1.56, 0.64, 1)` (= Back Out: vượt ~10 % rồi về).
→ Builder của Claude: thêm curve `backOut` (0.34, 1.56, 0.64, 1) — tay nắm y > 1 cho nảy trong 1 đoạn keyframe (không cần 3 điểm).
Cũng cùng tác giả: carousel "5 animation techniques": 2.5D (tách lớp ảnh tạo chiều sâu), collage, kinetic type, SaaS, explainer.
