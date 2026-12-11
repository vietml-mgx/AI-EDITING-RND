# Gói Q10 thực hành dài 2 — ghi chép vòng 2 (14/11/2026)

Gói: 5 video quay thực hành dài (Editwithtrix ×3, Noflex Academy ×2). Cách đọc: MODE 'filter' trước, rồi đọc toàn văn các đoạn chapter quan trọng (lấy theo mốc). Ngân sách toàn văn ~300 phút cho cả gói.

## u302hpxNDFs · Editwithtrix — How To Master SaaS Explainer, Full AE Tutorial (1:59:51) · đọc: lọc + toàn văn ~50 phút (0:00–16:40, 50:40–57:00, 1:03–1:13, 1:35–1:38, 1:48–hết)
Chủ đề: dựng trọn explainer cho app ghi chú "Craft" (VO + chữ + UI + avatar + logo), nền trắng tím hồng kiểu Apple.
- Quy trình: storyboard = script dán cạnh ảnh chụp màn hình ref + board Pinterest, làm xong mới mở AE; vẫn thêm ý khi đang làm [0:32–1:11].
- Nền: Solid trắng + 4-Color Gradient (1 màu brand, 3 màu trắng, rồi làm đậm hơn) [1:45–2:19]. Khi sang cảnh: keyframe Color 2/3 + kéo các điểm màu lại gần → nền đổi tông theo cảnh [10:55–12:09].
- "Camera" = chuỗi null: null 1 cầm cụm chữ (scale + position), null 2 làm cha null 1 cho cảnh kế, mỗi cảnh thêm 1 null mới làm cha → zoom chồng nhau; kiểm tâm khung bằng guide; mọi key chạy plugin Flow [3:20–4:17, 55:24–56:30]. Chuyển cảnh: zoom null tới khi khoảng trắng phủ kín khung → nối cảnh sau [56:30].
- Chữ: font Europa; Text Animator thêm Blur [2:45]. Từ nhấn đổi màu brand + "glow" = nhân đôi chữ, lớp dưới Fast Box Blur, opacity 30–35 % [9:51–10:29]. Gradient Ramp trong chữ (hồng → trắng); chữ đen cũng gradient đen → xám "không đen tuyền mới premium" [14:25–15:32]. Gõ chữ: Type plugin, Blinking Cursor màu xanh "như Apple", thickness 4 → 6 %, rounded cap [1:57–1:59].
- Đồ trang trí PNG (folder): Tint về màu brand, Fast Box Blur 7–15 cho chiều sâu, xoay RẤT chậm "gần như không động", chỉ để thấy không phải PNG chết [5:24–8:43] (củng cố S10).
- Icon sau từ: chèn khoảng trắng trong câu, parent icon vào text, scale 0 → 100 + bounce expression / Bouncr, Layer Style Inner Glow hồng [16:33].
- UI card: chữ 14 px, stroke 2 px mờ, drop shadow softness 18 % "cho ra 3D" [25:32–29:35]; chữ phụ opacity theo tầng 72 / 67 / 34 % [42:44–47:58]; Round Corners 15 px [1:35:33]; card con xếp trên → dưới lệch vài frame, mỗi cái bounce [1:37:10] (củng cố S6).
- Con trỏ: position + scale + rotation, đường cong vẽ bằng pen trên motion path, Flow; click = scale nhỏ vài frame rồi dán lại key đầu [50:43–51:53] (củng cố S11). Mũi tên: stroke 22 px opacity 40 %, Round Corners [54:44].
- Vòng avatar (Memoji quay bằng iPhone): Color Key nền trắng, tăng Color Tolerance, giảm Edge Thin ra viền trắng; null xoay cả vòng; mỗi avatar Rotation = pickwhip rotation null × −1 để đầu luôn thẳng [1:03:05–1:08:47].
- Kết: bàn tay (PNG tay nắm → tay mở, đổi trong precomp) mang logo vào, click + bounce (bỏ easy ease trước khi dán bounce), tay ra; CC Light Sweep quét logo; chữ chốt thu scale về giữa [1:47:56–1:56].
- Lỗi tác giả sửa: position trên folder trông xấu → đổi fade opacity [8:43]; xoay nhanh quá → giãn key [7:37]; button precomp hết thời lượng → Freeze Frame [53:10–54:18]; parent nhầm null [1:42:33]; stroke 4 % nên 7–10 % [58:49].
- Plugin: Flow, Bouncr / bounce expression (resource pack Discord), Type plugin, Toggle Hold Keyframe cho cú zoom cắt [53:10].

## Wu-utPlKHHs · Editwithtrix — SaaS Explainer Full Tutorial Pt 2 (1:31:49) · đọc: lọc + toàn văn ~46 phút (3:50–10:30, 23:30–31:20, 46:40–55:20, 1:05:30–1:06:30, 1:15:25–hết)
Chủ đề: explainer giả lập "ChatGPT 6 × Uber Eats" (chat box, thẻ món, ví, thanh toán, logo), nền trắng + 1 màu xanh.
- Quy trình: có "reference screen" chiếu cảnh sắp làm; tác giả đổi ý giữa chừng: chat box tự chế → làm lại đúng ô chat thật của ChatGPT "cho hấp dẫn hơn" [4:32, 1:16:58]. Âm thanh: Botanica SFX pack (trả phí, v4/v5) [0:18].
- Graph: vào = ease "khởi êm, kết chậm", ra = graph đảo ngược của vào [4:25–6:29]; ra cảnh kéo key cuối sang phải cho hãm dài [1:05:35]; bật motion blur cho cả cụm [1:05:26].
- Type plugin: animate chữ kèm "behind shape" (ô nền tự co giãn theo chữ), Round Corners, màu xám trắng, có con trỏ [6:46–7:52]. Dời anchor point để cụm luôn ở tâm [8:57].
- Skeleton loading: fill xám + CC Light Sweep direction 45°, quét center 5–10 frame; nhân bản Light Sweep 2–3 lần, key lệch nhau để vệt chạy liên tục; từng thẻ hiện cách nhau vài frame; rồi bỏ fill, chế độ Composite; fade cả drop shadow [23:31–26:56].
- Thẻ món trượt: Transform effect trên bản nhân đôi; precomp + mask feather để mép mờ dần [28:01–29:08].
- Nút bấm: anchor đặt ở nút, scale xuống vài frame rồi dán lại key đầu, Bouncr amplitude 35 %; Tint keyframe trắng → xám nhạt → trắng = cảm giác nhấn [30:12–31:16] (củng cố S11).
- Số đếm ví: preset "currency counter" (tác giả nghĩ là preset có sẵn của AE, chưa chắc); hệ số ×10 (gõ 27 → $270); KHÔNG bắt đầu từ $0 mà từ $13; nhãn "+$312" xanh lá trượt lên + mờ đúng lúc click [46:44–49:05].
- Morph sang "thanh toán xong": bỏ gradient nền đúng frame chuyển; icon $ thu nhỏ; ellipse stroke 4 px xanh, Trim Paths end 80–90 % + xoay = vòng loading; Convert to Bezier rồi keyframe path thành dấu tick; stroke width tăng 4–5 px; Bouncr [50:05–54:25] (củng cố S7).
- Match cut chữ: "GPT6" (SF Pro semibold) cắt sang "coming soon" cùng vị trí; dòng phụ DM Sans light opacity 53 % [1:15:53–1:16:58].
- Ô chat thật: pill roundness tối đa, nút gửi tròn đen + mũi tên (Invert), nút "+"; mỗi dòng chữ mới thì ô cao thêm, chữ dời lại tâm, 2 icon trượt xuống "giống ChatGPT khi gõ dài" [1:17:39–1:23:06]. Drop shadow softness 50–60 %, opacity rất thấp "nền trắng thì không cần bóng giả" [1:22:00].
- Vệt sáng khi click nút: stroke linear gradient (màu–trắng–màu) + Fast Box Blur, track matte theo icon, blend Screen, trượt từ trên xuống; đổi hồng → xanh "giữ đúng color theme" [1:27:22–1:29:36].
- Plugin: Type, Bouncr, Flow; free plugin "Essentials" (saqib, link trong mô tả, không mở).

## S_TswZL-Qbw · Editwithtrix — SaaS Explainer Full Tutorial Ep 2 (2:28:44) · đọc: lọc + toàn văn ~48 phút (0:00–20:00, 41:40–46:40, 49:20–51:00, 1:23:50–1:36:10, 1:40:00–1:43:00, 2:04:40–2:10:20)
Chủ đề: phần MỞ của explainer "ChatGPT × Uber Eats" (Pt 2 ở trên là phần sau): tiền kỳ + hook chữ + vòng tròn + lưới món ăn + đếm version.
- Tiền kỳ 5 bước: chủ đề rõ → liệt kê tính năng (payment gateway, backend UI, tích hợp Uber Eats, UI món mới, voice agent) → script → kho cảm hứng → storyboard [1:11–2:32].
- Script = hook / body (tính năng, cách chạy) / CTA. Hook 3 kiểu: tích cực, tiêu cực (nêu vấn đề trước), thông tin (dùng câu "The future of e-commerce is about to change") [4:18–6:24]. Mindset: explainer phải "mọi lứa tuổi hiểu được", không cần animation quá màu mè [6:24]. Tự viết nháp 50–70 %, ChatGPT chỉ làm 20–30 % (làm mượt, cho biến thể) [7:34]. Học script của Base44, Wix Studio, ElevenLabs [3:27].
- Kho cảm hứng: lưu video vào board (Figma / Freeform), Pinterest board, "đổi feed Insta" toàn designer [7:34–9:44]. Storyboard: giữ cả bản bị loại, đặt frame storyboard cạnh frame thành phẩm; làm cho khách thì vẽ đủ mọi frame để khách hình dung [9:44–11:57].
- Mở AE: đặt VO trước; nền Solid lấy màu từ ảnh ref (không trắng tuyền) [14:04]; DM Sans Medium xám; preset chữ "character" + Flow + chỉnh graph + Animator Blur; tách "the future of" / "e-commerce", Linear Wipe xoay góc + feather để lộ chữ [15:16–16:20].
- Vòng tròn: 5 circle stroke 2 px xám, plugin Essentials "Radial" radius 300 + rotate along circle (có controller radius / xoay / tilt 3D / arc) [17:27–18:30]; phải bật Auto-Orient TRƯỚC khi radial [41:42]; xoay khởi chậm rồi nhanh dần [42:51]; Fast Box Blur 13 (sửa từ 9) chỉ cho lớp phía trên → chiều sâu [43:58–44:42]; match cut bằng zoom scale [44:51]. Reveal 4-Color Gradient xanh tím, blend Screen [46:04].
- Lưới món: grid 3 cột × 6 hàng, mỗi ô 1 shape track matte ảnh/video món; bo góc ảnh bằng Roughen Edges (Edge Type Cut, Sharpness 10, Fractal Influence 0, tăng Border) [1:24:52–1:28:10]. Bỏ bounce preset vì "quá nhiều bounce trông không đẹp" (Kill Expression) [1:31:19]. Stagger bằng Ctrl+Alt kéo, rồi đổi sang thứ tự NGẪU NHIÊN "đẹp hơn", ô giữa đứng yên làm tiêu điểm và vào đầu tiên [1:30:16–1:35:39] (củng cố S6, S9).
- Vệt sáng thẻ: line stroke linear gradient + Fast Box Blur, track matte, trượt xuống, opacity 46 → 0 % [1:31:19–1:33:30].
- Chuyển cảnh: cảnh mới scale lớn → 80 % graph kéo trái "nhanh rồi chậm", cảnh cũ thu nhỏ graph kéo phải [1:34:39–1:35:39] (củng cố S3). Cảnh kế scale 167 → 90–95 % chừa viền trắng [1:40:42]. CC Radial Scale Wipe + Reverse Transition = bong bóng "liquid glass" rồi thay bằng logo ChatGPT [1:40:58–1:42:18].
- Đếm version: text dọc (3.5, 4, 4.5 … 6) trong precomp, position cuộn lên, mask tròn feather; Posterize Time 12 fps cho giật kiểu cơ [2:05:17–2:09:15].
- Lỗi tác giả: mất clip vì quên khoá màn OBS [51:41]; gõ nhầm GPT5 [1:52:50]; máy giật vì render nặng [1:58:41].

## 2C6LdssDoGQ · Noflex Academy — Animate Like Base44 (1:18:00) · đọc: toàn văn (78 phút, transcript thưa: 385 dòng)
Chủ đề: buổi live class (tiếng Bangla, transcript là bản YouTube TỰ DỊCH sang tiếng Anh, câu vụn, lẫn tiếng học viên) dựng lại ad chữ "Build apps that scale" của Base44 + phân tích transition depth map. Chỉ ghi điều chắc nghĩa.
- Edit ở 24 fps ("60 fps để làm gì") [8:29].
- Đổi chữ: keyframe Source Text đúng ĐỈNH speed graph (đỉnh dựng đứng, kéo handle vào góc) → đổi chữ lúc nhanh nhất nên mắt không thấy; ra = graph đảo ngược [10:37–11:47, 15:38] (củng cố S1–S2, áp vào source text). "Build" đứng giữa, "Apps" vào thì đẩy; link scale để chữ kia tự lùi [5:57, 37:58–39:25].
- Nhiều phần tử nhỏ: chọn theo nhóm, mỗi nhóm bay một hướng rồi offset cho "trông ngẫu nhiên"; làm từng cái đẹp hơn nhưng chậm; dồn vào null thì đều quá, mất ngẫu nhiên [19:20–24:24].
- Adjustment layer + Posterize Time 12 fps (15 fps thì nhanh hơn) = chất giật đặc trưng Base44 [29:14–30:28].
- Màu: Fill effect đổi màu đúng điểm cắt, 2 lần đổi mỗi nhịp (cam → tím nhạt → đen); nền off-white, chữ màu đậm hơn [30:28–40:48].
- Transition Base44: depth map → Colorama (output cycle phải là gradient MƯỢT, không mép gắt; chọn màu cạnh nhau trên vòng màu, chọn màu đối diện là xấu; animate Phase Shift) → Gradient Wipe softness 75 %, quét trên → dưới (mượt hơn giảm opacity) [46:54–49:06, 1:04:44]. Trong 1 hộp: Gradient Ramp đen → trắng + Colorama; thay bằng Linear Wipe 90°/270° + feather cũng được [52:35–56:02]. Gaussian Blur đẹp hơn Fast Blur nhưng nặng; precomp riêng để render nhẹ [53:36].
- "1 tiếng cho 3 giây animation" [44:32]; nhiều thứ chạy trong thời gian ngắn thì dùng Grid Builder [50:20].
- Mindset: Base44 có ngôn ngữ thiết kế riêng; copy y nguyên thì không tạo khác biệt, phải trộn thêm style khác [58:17–58:38]. Đừng dùng preset Colorama, tự làm; tìm "soft color palette" trên Pinterest rồi hút màu [58:38–1:00]. Ngôn ngữ thiết kế phải nhất quán để mọi thứ trông CÓ CHỦ Ý, không phải thấy hiệu ứng nào gắn hiệu ứng đó; không phải brand nào cũng hợp style Base44 [1:05:28–1:06:36]. Mạnh design yếu animation thì recreate có ích; rõ animation rồi thì recreate hoài không lớn gu [1:01:01–1:02:08].
- Lộ trình học: Ben Marriott (Motion Foundations) → phím tắt → 2 bài speed graph → làm tay vài project → rồi mới dùng Flow; ~6 tháng [1:08:11–1:14:00].
- Plugin: Flow, Grid Builder.

## zrnIQqWUnIE · Noflex Academy — Animate Like ElevenLabs (4:07:55) · đọc: toàn văn phần có transcript (transcript thưa 374 dòng, CỤT ở 2:00:53)
Chủ đề: dựng lại ad "Music Marketplace" của ElevenLabs từ brand guideline + ảnh chụp UI web. Lời nói tiếng Bangla; transcript là phụ đề tiếng Anh ngắn kiểu ghi chú từng bước (có thể do tác giả viết); tên chapter YouTube tự sinh, lệch nội dung. Nửa sau video (2:01–4:08) không có chữ.
- Chữ mờ 2 mép: shape tròn + Fast Box Blur 115 làm track matte cho chữ [1:32–2:00]. TextExploder tách từng từ; position key cách 1 s, khởi ngoài khung, Flow, kéo key đầu sang phải cho ngắn lại [2:13–2:43].
- Dựng UI từ screenshot: hạ opacity ảnh chụp để căn, nudge bằng phím mũi tên [4:31–5:46]; comp to hơn khung một chút để UI không vỡ nét [7:10, 1:41:30]; mỗi ảnh có shape lớn hơn ảnh một chút + Fast Box Blur làm track matte = mép mềm [12:34]; unlink Scale khỏi parent; animate bằng null; Flow + Motion Blur [14:03–16:12].
- Thanh prompt dựng lại bằng shape: roundness khớp ảnh, Fill effect màu UI, icon đặt theo ảnh ref, font ElevenLabs; chữ Regular / Medium, giảm tracking [20:18–30:54]. Fill không dán được khi chọn nhiều layer → copy từng cái [27:03]. Dấu "+" vẽ bằng pen + plugin Path Capper [34:47]. Mục tiêu "giống UI 90 %, trông như copy-paste từ UI"; chữ trên Bold, dưới Medium [1:11:24–1:12:41].
- 3D: "chưa đẹp đâu, có camera 3D mới đẹp" [38:27]; Z position bay từ sau camera + X rotation nhẹ, cùng 1 curve Flow cho cả 2 → "butter smooth"; prompt box bật 3D đặt phía trước, parent vào precomp UI [39:37–42:26] (củng cố S15).
- Quầng màu sau UI: shape + Fast Box Blur lớn, xoay, parent vào UI, nhân đôi đặt lùi lên trên; circle + blur (Wave Warp tuỳ chọn), blur 143; precomp + Mirror; Gaussian Blur trên adjustment layer [43:44–58:19]. Blob: ellipse bẹt + Turbulent Displace (animate) + Gradient Ramp + Fast Box Blur + Hue/Saturation đẩy màu [1:30:34–1:36:56] (củng cố công thức blob).
- Icon: lấy SVG từ web ElevenLabs bằng extension SVG Export; nút play = Star shape 3 điểm + Simple Choker cho tròn góc; icon màu = 4-Color Gradient + Hue/Saturation [1:12:51–1:18:52]; Layer Style Stroke sáng, mảnh [1:21:09].
- Animate bên trong: hạ opacity trước, offset bằng Motion Tools; chữ đi trước, icon "×" lùi sau; icon gradient dùng wiggle; typewriter "vào nhanh rồi fade chậm" (preset Typewriter có sẵn) [1:25:31–1:30:34] (củng cố S6, S10).
- Thẻ ảnh: mask rounded rectangle, precomp từng cái, Crop precomp (Motion Tools), chia đều bằng Group Align; chuyển cảnh = vòng tròn trắng blur nở ra; Transform effect để dời vị trí mà không phá key [1:41:30–1:57:47]. Nền "trắng quá" → off-white [1:57:47].
- Plugin: TextExploder, Flow, Motion Tools, Path Capper, SVG Export (Chrome).

## TỔNG KẾT GÓI

### 10–15 điều MỚI so với S1–S15
1. **Camera 2D bằng chuỗi null lồng**: mỗi cảnh thêm 1 null mới làm cha null cũ (position + scale), Flow; chuyển cảnh = zoom null tới khi khoảng nền trống phủ kín khung rồi nối cảnh sau (u302hpxNDFs [3:20, 56:30]).
2. **Đổi chữ đúng đỉnh speed graph**: keyframe Source Text tại điểm nhanh nhất (graph dựng đứng) → mắt không thấy cú đổi (2C6LdssDoGQ [11:47]).
3. **Posterize Time 12 fps** (15 fps nhanh hơn) trên adjustment layer = chất giật kiểu Base44; cũng dùng cho cuộn số version (2C6LdssDoGQ [30:15], S_TswZL-Qbw [2:08:36]). Edit 24 fps.
4. **Skeleton loading**: fill xám + CC Light Sweep 45°, quét 5–10 frame, nhân 2–3 bản lệch key cho vệt chạy liên tục, thẻ hiện cách nhau vài frame (Wu-utPlKHHs [23:31–26:56]).
5. **Nút nhấn thật**: scale xuống rồi dán lại key đầu + Bouncr amplitude 35 % + Tint trắng → xám nhạt → trắng (Wu-utPlKHHs [30:12]).
6. **Số đếm**: hệ số ×10, KHÔNG khởi từ 0 (bắt đầu $13), nhãn "+$312" xanh lá trượt lên + mờ đúng frame click (Wu-utPlKHHs [47:50–49:05]).
7. **Loading → dấu tick**: ellipse stroke 4 px, Trim Paths end 80–90 % + xoay, Convert to Bezier rồi keyframe path thành tick, stroke 4–5 px, bounce (Wu-utPlKHHs [51:09–54:25]).
8. **Ô chat lớn theo dòng**: mỗi dòng chữ mới thì shape cao thêm, chữ dời tâm, icon trượt xuống (Wu-utPlKHHs [1:20:58–1:23:06]).
9. **Vệt sáng khi click / trên thẻ**: stroke linear gradient + Fast Box Blur + track matte + Screen, trượt dọc; opacity 46 → 0 % (Wu-utPlKHHs [1:27:22], S_TswZL-Qbw [1:31:19–1:33:30]).
10. **Lưới reveal ngẫu nhiên có tiêu điểm**: 3×6 ô track matte, thứ tự ngẫu nhiên "đẹp hơn tuần tự", ô giữa đứng yên và vào đầu; bỏ bounce vì "nhiều bounce quá xấu"; bo góc ảnh bằng Roughen Edges (Cut, Sharpness 10, Fractal Influence 0) (S_TswZL-Qbw [1:28:10–1:35:39]).
11. **Chiều sâu bằng blur theo tầng**: Fast Box Blur 13 cho lớp phía trên (S_TswZL-Qbw [43:58]); 7–15 cho đồ trang trí, xoay rất chậm (u302hpxNDFs [6:28–8:43]).
12. **Mép mềm bằng matte mờ**: shape tròn Fast Box Blur 115 làm matte cho chữ; shape lớn hơn ảnh + blur làm matte cho screenshot (zrnIQqWUnIE [1:32, 12:34]); precomp + mask feather cho thẻ (Wu-utPlKHHs [29:08]).
13. **Transition depth map kiểu Base44**: Colorama (màu cạnh nhau trên vòng màu, cycle mượt, animate Phase Shift) + Gradient Wipe softness 75 % (2C6LdssDoGQ [46:54–49:06, 1:04:44]).
14. **Vòng avatar xoay, đầu luôn thẳng**: Rotation mỗi avatar = rotation null × −1 (u302hpxNDFs [1:08:39]).
15. **Tiền kỳ + script**: chủ đề → danh sách tính năng → script hook / body / CTA (hook tích cực / tiêu cực / thông tin) → kho cảm hứng → storyboard (giữ cả bản bị loại); tự viết 50–70 %, AI 20–30 %; "mọi lứa tuổi phải hiểu" (S_TswZL-Qbw [1:11–11:57]).
Phụ: chữ đen pha gradient đen → xám "mới premium", chữ phụ opacity 72 / 67 / 34 %, drop shadow softness 18 % (u302hpxNDFs); nền trắng thì drop shadow softness 50–60 % opacity rất thấp (Wu-utPlKHHs [1:22]); camera 3D: Z từ sau camera + X rotation nhẹ cùng 1 curve (zrnIQqWUnIE [39:37]).

### Lặp lại nhiều nhất trong gói
- Flow trên gần như MỌI cụm keyframe; tác giả Editwithtrix luôn nói "làm graph y như tôi" mà KHÔNG đọc số influence → graph chỉ học được bằng mắt, transcript không cho số.
- Click = scale xuống vài frame + dán lại key đầu + Bouncr / bounce expression (u302, Wu-ut, S_Ts).
- Null cha cho zoom / trượt chuyển cảnh; trim layer ngay sau key cuối.
- Fast Box Blur dùng cho mọi việc: chiều sâu, glow chữ (bản nhân đôi opacity 30–35 %), mép mềm, blob, vệt sáng.
- Nền trắng / off-white + 1 màu brand (4-Color Gradient), tách màu theo cảnh; chữ phụ hạ opacity.
- Type plugin / Typewriter cho chữ gõ; dựng lại UI từ screenshot với mục tiêu giống ~90 %.
- Mindset: ngôn ngữ thiết kế nhất quán để mọi hiệu ứng trông có chủ ý; copy y nguyên một brand (Base44) không tạo khác biệt, phải trộn style (2C6LdssDoGQ); "không cần animation màu mè, phải dễ hiểu" (S_TswZL-Qbw).

<!-- CUOI-FILE -->
