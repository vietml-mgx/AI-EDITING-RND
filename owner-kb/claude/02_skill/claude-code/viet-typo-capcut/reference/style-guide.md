# Style typography của Việt (MagentX) — 9:16 / ads Facebook

Nguồn: phân tích project "CLAUDE HỌC" (Timeline 01 = video thật 61 s, Timeline 02 + thư viện = 7 preset) và các câu trả lời
của Việt (2026-11-08). Bản đầy đủ: `G:\Duc Viet\CLAUDE CODE\notes\CLAUDE HỌC.md`.

## 1. Hệ chữ
- **Font duy nhất: SFU Futura** (Regular + bold), **viết thường toàn bộ**, letter-spacing −0.05, không stroke/shadow/nền.
- **2 màu:** trắng `#FFFFFF` (chữ phụ) và vàng `#F4C70F` (chữ chính / ý nổi bật).
- **Vàng cho cả 4 loại:** từ cảm xúc; ý chính của câu; từ khoá sản phẩm/CTA; câu hỏi / bước ngoặt. Còn lại trắng.
- Chiều sâu bằng hiệu ứng: **Blur viền** (blur 0.08, mask Circle kéo oval, invert, feather 0.31, xoay 5–8°, ôm dòng chữ)
  + **Glow 2** (luminance 0.5, size 0.06–0.09) cho chữ muốn "nổi và đẹp hẳn" (gần như luôn đi với vàng + POUND).

## 2. Chọn chữ (chunking) từ kịch bản/SRT
- Đưa **gần như toàn bộ lời** lên màn hình, giữ nguyên chữ của lời nói (không tóm tắt, không thêm chữ).
- Mỗi **cụm 4–5 chữ (từ)**, gồm **1 chữ chính** (1–3 từ, ý nổi bật nhất của nhịp nói đó) + **1–2 chữ phụ** (từ nối /
  phần dẫn: "mình đang", "vậy là", "người ta nói", "nhưng").
- Chữ chính là chỗ người xem cần "đập" vào mắt: danh từ/động từ mang ý, từ cảm xúc, con số, tên sản phẩm, CTA.
- Câu dài → tách thành nhiều cụm nối tiếp; câu hỏi giữ "?" ở chữ chính.
- Hook 3 s đầu: chữ chính phải là ý gây tò mò/đau; CTA cuối: chữ chính là hành động/sản phẩm.

## 3. Bố cục 9:16 (Việt chốt 2026-11-08)
- **Chữ chính căn giữa khung hình.**
- **Chữ phụ ở 1 trong 6 vị trí:** 4 góc quanh chữ chính (trên-trái, trên-phải, dưới-trái, dưới-phải) hoặc **thẳng tâm**
  trên / dưới. **Random** cho đỡ trùng nhịp (không lặp vị trí của cụm liền trước).
- **Overlap nhẹ nhưng vẫn đọc được:** hàng trên chồng ~0.2 em chữ phụ (chân chữ phụ đan vào vùng dấu chữ chính);
  hàng dưới chỉ chạm (dấu nặng ệ ạ ộ… của chữ chính sẽ đâm vào chữ phụ). Không để nét chữ đè làm khó đọc.
- Chữ phụ bám mép chữ chính (lệch ≤ 0.4 em chữ to), tạo khối so le — không căn giữa máy móc trừ vị trí "thẳng tâm".
- **Tỉ lệ cỡ chính/phụ ≈ 1.5–1.7** (Việt 2026-11-09: chữ phụ trước đây quá bé → mặc định chữ phụ ≈ 60 % chữ chính:
  178 / 107 px trên 1080×1920, `EM_SEC 0.099`, `MIN_RATIO 1.5`).
- **Toàn bộ chữ thường** (Việt 2026-11-09: "chữ thường cho mềm mại") — build_typo tự hạ chữ thường (`LOWERCASE`);
  plan đặt `"lowercase": false` nếu Việt muốn in hoa cho video nào đó.
- **Safe zone ads Facebook:** mọi chữ nằm trong vùng 3:4 giữa khung = 1080×1440 (y 240–1680; |y| ≤ 720 từ tâm),
  tính cả khung bao chữ. **Không đè mặt nhân vật chính** (nếu chữ chính giữa khung đè mặt → dời `anchor` theo chiều dọc
  và báo Việt).
- Nguồn gốc (video 4:3 của Việt): cụm 3–6 mảnh, khối khít, lệch một bên, đổi bên theo đoạn — trên 9:16 Việt đổi sang
  luật "chữ chính giữa + 6 vị trí" ở trên.

## 4. Chuyển động — POUND (lò xo 1 vượt 1 dội)
- Keyframe vị trí: xuất phát **−200 trên UI CapCut** (= 0.1042 trong draft, ~100 px trong compound 1920) → đích 0.
  Trục Y từ dưới lên (POUND UP) mặc định; bỏ dấu "−" để đi ngược hướng. **Không bao giờ sửa keyframe trong preset** —
  muốn nhanh hơn thì **tăng speed compound** (×1.3–2.0; chữ chính dùng ×1.7).
- Đường nảy RANDOM POUND UP (30 fps): f0 −100 · f3 +10 · **f10 +62 (vượt)** · f20 0 · **f23 −21 (dội)** · f30 0.
- Animation có sẵn lo ký tự (Random Rise 800 ms), keyframe lo cả khối.
- Các preset khác (chưa có template trong skill v1):
  - **DISSOLVE POUND DOWN**: gương của POUND UP (từ trên rơi xuống), Dissolve Down 700 ms — **chỉ để đổi nhịp**.
  - **SLIDE POUND RIGHT** (chuẩn = bản "từ giờ"): trục X từ trái, Gradual Reveal 700 ms; −200 @0 [R(76ms,+0.2)] →
    −4 @417ms [L(−250ms,+0.1) R(53ms,−0.06)] → 0 @792ms; vượt +120 @f5, dội −54 @f15.
  - **CURVE SLIDE RIGHT**: X, Set to the Right 800 ms, đi chậm mượt, vượt +62 @f14, dội nhẹ.
  - **WBW RISE**: không nảy, ease-out dài 800 ms, Step By Step — cho câu dài.
  - **COLOR CHANGE**: chuyển động như POUND UP, Fade In 200 ms + TextColor.

## 5. Màu chuyển (COLOR CHANGE) — ngẫu nhiên ~1/3 số chữ
- Hướng theo **màu cuối** của vai trò: chữ chính (cuối vàng) đổi **trắng → vàng**; chữ phụ (cuối trắng) đổi
  **vàng → trắng**. Thời lượng **ngẫu nhiên 0.4–1.0 s** — cho đỡ trùng nhịp.

## 6. Nhịp vào/ra
- Trong cụm: chữ phụ vào trước, chữ chính vào **0.2–0.6 s** sau (đúng lúc từ khoá được nói).
- **Chuyển cụm:** thời lượng cụm trước hơi chồng sang cụm sau, Fade Out; **cụm trước vừa bắt đầu fade thì cụm sau xuất
  hiện luôn** → ra vào mượt. Fade Out chuẩn 417 ms (template); video 24 fps cũ dùng 292 ms (7 frame), chữ to 417–500 ms.
- Ra theo nội dung (chưa hỗ trợ trong v1): Dust Off / Chalk Wipe cho ý "tan biến, xoá bỏ, mất đi".
- Không SFX cho từng chữ (Việt tự thêm). SFX chỉ ở điểm cắt (đỉnh SFX trước cắt ~1 frame).

## 7. Hiệu chỉnh (cập nhật khi Việt góp ý — ghi ngày)
- 2026-11-08: bản đầu. Cỡ px ước lượng (`PX_PER_UNIT 6.4`). Chờ Việt gửi ảnh CapCut để chốt.
- 2026-11-09 (Việt): **"chữ chưa kịp xuất hiện đã fade out, người xem chưa kịp đọc"** → mỗi cụm phải: vào XONG
  (POUND ~0.6 s) + đứng yên đọc ≥ 0.9 s + rồi mới Fade Out 0.42 s ⇒ cụm tồn tại ≥ 1.9 s tính từ chữ CUỐI của cụm
  (`MIN_HOLD 1.92`, `LAST_HOLD 2.2`). Lời nói dày (cụm sau đến sớm hơn) → **gộp cụm / bớt chữ phụ**, KHÔNG rút thời gian
  đọc. build_typo cảnh báo khi 2 cụm chồng nhau quá Fade Out.
- 2026-11-09 (Việt): font **SFU Futura Regular + bật Bold trong CapCut** (đúng template, không dùng file font bold).
  Layout chỉn chu: chữ to giữa khung trước, hoặc coi cả cụm (to + nhỏ) là 1 khối rồi căn giữa khối; chữ nhỏ khoá mép
  chữ to. Style hướng **minimalism**: trắng + 1 nhấn vàng, blur viền + glow nhẹ hoặc gradient (xem `notes\yt_typo_research.md`,
  mẫu `TEXT PRESETS 3` trong project 1108 (2)).
- 2026-11-09 (Việt chê preset "layout rời rạc, không đẹp" → chuẩn đo từ HAO_AI_CAP_2 + CLAUDE HỌC): cụm = **1 khối khít**:
  chữ phụ trắng ĐỨNG ~55–60 % ngồi SÁT trên chữ chính (chân chạm/đan dấu chữ chính, không khe), thụt ~0.1 em từ mép trái
  chữ chính; chữ chính vàng **nghiêng** đậm (`MAIN_ITALIC`); cụm gọn cạnh đầu, cỡ vừa (chữ chính em ≈ 9 % chiều cao khung
  ngang). Học thêm (Matt Loui, Zeven 7): chữ nhỏ có thể **nhét vào hốc** cạnh nét cao của chữ to; **không để khoảng trống
  lớn**; trộn 2 sắc độ chữ phụ (trắng / xám nhạt) cho có chiều sâu; cụm dài thì **dịch cả cụm để luôn căn giữa**. Mẫu:
  project 1108 (2) → timeline "TEXT PRESETS 5b (chuẩn Việt, đã sửa nghiêng)".
- 2026-11-09 (Việt, video 1108 (1) nói nhanh 4.4 từ/s): **chỉ đưa ý chính** (~1 cụm / 2.5 s) thay vì gần hết lời, để mỗi cụm
  giữ đủ 1.9 s; cụm sau vào ≥ 1.5 s sau mốc vào cuối của cụm trước. "Đừng để kích cỡ cụm chữ quá mất cân bằng" → plan
  `"balance": {"width": 0.62, "emMin": 0.115, "emMax": 0.14, "secRatio": 0.6}` (chữ chính ~124–151 px, phụ = 60 %).
  Mặt người giữa khung → khối chữ cố định dưới cằm `anchor [0, 400]` (kiểm check_faces trên proxy dựng bằng ffmpeg).
  Giữ hoa tên riêng qua `"keepCase"`. Preset nhiều chữ (POUND COMBO, UP RIGHT POUND) chỉ thay được chữ đầu → dùng preset 1 chữ.
- 2026-11-09 (Việt, BẮT BUỘC từ nay — TikTok @__dviet 7669054598971133204): MỌI chữ chồng nhau làm theo thủ thuật: lớp SAU bọc
  compound → mặt nạ Chữ nhật, cạnh đặt đúng chân chữ của lớp trước → làm mờ viền 20–30. Code mẫu: `work\tram_hybrid\build_p2b.js`.
- 2026-11-09 (Việt): chữ chồng nhau cho dễ đọc = kỹ thuật overlap: compound chữ phía SAU + mask chữ nhật, cạnh dưới
  ngang chân chữ, feather 20–30 (mẫu CLAUDE 33 OVERLAP FADE).
