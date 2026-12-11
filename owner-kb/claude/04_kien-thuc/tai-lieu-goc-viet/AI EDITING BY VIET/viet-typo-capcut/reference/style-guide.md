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
- **Tỉ lệ cỡ chính/phụ ≈ 1.6–2.0** (mặc định 2.0: scale 3.3 / 1.65 ≈ 178 / 89 px trên 1080×1920).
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
