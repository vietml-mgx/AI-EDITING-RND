# Gói Q9 thực hành dài 1 — ghi chép vòng 2 (14/11/2026)

Gói 4 video quay thực hành dài (2–2,6 giờ). Cách đọc: MODE 'filter' toàn video + toàn văn các ĐOẠN chọn lọc.

## KiQd34xKwj4 · Shyamxmov — Here's My Editing Style Part 1 (2:02:59) · đọc: lọc + toàn văn 0:00–25:30
Ngôn ngữ: **tiếng Hindi** (ASR Devanagari, trộn từ tiếng Anh) — transcript thưa (855 đoạn / 2 giờ, nhiều quãng im). Chỉ ghi điều chắc nghĩa. Không có chapter. Chủ đề: dựng lại 1 reel talking-head kiểu "editor reel" (chữ sau người + số $ + icon) trong AE, từng frame.
- Quy trình: tách sẵn toàn bộ frame của reel mẫu (~35 frame mốc) rồi dựng lại lần lượt từng frame tĩnh trước ("frame xong rồi mới animate") [0:29, 8:45].
- Chữ sau người: duplicate footage, Alt+[ cắt đúng đoạn, Roto Brush lớp trên, chữ kẹp giữa [0:51–1:47].
- Font Clash Display, size 50 cho dòng phụ; dòng lớn 150 [3:14–3:46]. Icon emoji lấy ở Emojipedia (ảnh PNG) [4:26].
- Drop Shadow cho icon: Distance 70, Softness 200, Opacity 20–30 %, xoay nghiêng nhẹ [5:10].
- Số tiền: tách "$" và "4000" thành layer riêng, size 200 / 300 [6:11–6:38].
- Animate chữ: script tách chữ ra từng layer rồi áp preset riêng "Professional Bounce" lên từng từ [8:45–9:49, 12:12].
- Reveal "pixel": Linear Wipe (preset tự lưu) Wipe Angle −90 (trên xuống), Feather 200–350, Completion 100 → 0, ease ở graph [10:05–11:00].
- Stagger giữa các từ: 5 frame [11:00–12:12].
- Reveal 2 màu: duplicate lớp wipe, lớp dưới Fill xanh dương, lệch 1–3 frame → màu chạy trước, trắng theo sau [23:32].
- Shake: adjustment layer + S_Shake (Sapphire, trả phí), Amplitude 0 → 1 → 0 trong ~10–20 frame, đầu ease-out / cuối ease-in [13:19]; đặt shake trên cùng ~11 frame [24:34].
- Chữ vào xen kẽ trái/phải bằng Position; null zoom Scale 110–130 khớp khung [15:47, 18:03–22:24].
- Thứ tự: animate xong hết rồi **mới parent vào null** ở cuối — tác giả nhấn mạnh 2 lần [21:17].
- Luật khoảng keyframe (nghe không chắc): "đoạn out 20–30, đoạn in tối thiểu 40–50 cho mượt" [19:07].
- Lọc phần sau: precomp 420×420 [32:10], 4 icon bounce scale, khoảng 20 frame [42:39–43:17], chuyển 3D trục Z để zoom out [41:49, 1:51:17], màu xanh #2F68DF (nghe không chắc) [1:11:38], solid nền scale 150 để không lộ viền đen [2:01:24].
- Lỗi tác giả sửa: quên thêm bounce ở đầu → xoá làm lại [17:30–18:03]; wipe đặt nhầm chiều → đổi 90 thành −90 [10:24].
- Plugin / preset: Sapphire S_Shake (trả phí); preset tự lưu "Professional Bounce", "_wipe pixel"; script tách chữ (tên không rõ); assets trong Drive mô tả (không mở).

## zCX8fKqE9GQ · Adobe Sumit — Gemini UI SaaS Animation Breakdown, real-time (2:18:58) · đọc: không transcript
Chủ đề: quay màn hình 2,5 giờ dựng lại animation UI kiểu Gemini trong AE, **không có lời** (mô tả ghi rõ "no voice-over").
- Thử lấy transcript 2 lần: không có nút "Show transcript", segs 0. Không có chapter.
- Mô tả chỉ nói: xem để quan sát "mọi bước, quyết định animation, chỉnh timing, quy trình thiết kế" của một SaaS explainer; project file bán qua Patreon. Không có thông số nào → không ghi kỹ thuật (không đoán).
- Muốn học video này phải xem hình (trích frame) — ngoài phạm vi đọc transcript.

## YlWjUcDC5P0 · MotionbyAkash — Paisa Agent SaaS-style Logo Animation, process (2:36:08) · đọc: toàn văn (transcript thưa)
Chủ đề: quay màn hình làm logo animation SaaS cho khách thật (wordmark "Paisa Agent"), tiếng Anh, **gần như không lời**: 315 đoạn nhưng ngoài intro 0:06–0:36 và outro 2:35:40 toàn là ASR bắt nhạc nền ("Hey… Heat…").
- Quy trình duy nhất được nói: tách lớp + **đặt tên từng layer** ngay trong Illustrator trước, rồi mới import vào AE để animate [0:28–0:36].
- Mô tả: dựng logo "từ đầu, animate từng phần một, rồi ghép lại thành bản cuối sạch"; tác giả nói có "những lỗi đã gặp và cách sửa" nhưng chỉ thể hiện bằng hình, không bằng lời [0:20].
- Không có thông số AE nào trong transcript → không ghi thêm. Muốn học phải trích frame.

## _pvHr5913Ns · Manas — I Recreated a Viral IG Edit (2:15:18) · đọc: lọc + toàn văn cả video
Chủ đề: dựng lại trọn 1 reel quảng cáo app kiểu Cal AI (faceless, chữ + icon + UI + camera 3D) từ comp trống tới finish, tiếng Anh, có chapter.
- Thứ tự làm: BG solid + Fill → chữ → icon → camera → UI → **glow/effect để cuối cùng** ("focus main animation first") [0:47, 7:45, 1:27:38] → motion blur mọi layer kể cả trong precomp [2:06:45].
- Gradient màu chạy trên chữ: ellipse Radial Gradient trắng → opacity 0, blend Hard Light, track matte vào chữ, 3 bản xanh/vàng/đỏ trượt bằng Position [4:24–7:45].
- Copy nguyên Text Animator 1 (Ctrl+C) dán sang layer chữ khác tại playhead [8:51].
- Chữ "C" hero: Scale 0 → 241, graph "rất nhanh ở đầu"; bay theo motion path cong (handle pen), Rotation 95, graph chậm đầu rồi tăng tốc; đúng lúc nó lướt qua, Fill nền đen → trắng [9:12–11:04].
- Icon tròn (làm sẵn trong Photoshop) scale 70–80, 3D layer, nảy bằng Smart Bounce (plugin, elastic), chỉnh độ nảy bằng khoảng cách keyframe [12:07–14:32]; copy hoạt cảnh qua effect Transform [15:48].
- Null tạm: parent để dời vị trí → unlink → xoá null [16:56–19:20]. Camera 1-node + null "camctl"; camera 2 thêm null chồng chuyển động cho mượt [21:51, 1:05:29].
- Chữ mọc từ đường kẻ: stroke 5 px + Trim Paths, mask Inverted keyframe Mask Path [21:51–25:11]. Ease Copy (plugin) chép speed graph sang layer khác [26:37]. Adjustment Invert 100 → 0 lật màu [27:46].
- Chuyển cảnh: hình tròn scale phủ kín khung; phủ xong đặt solid trắng bên dưới để không phá layer cũ [38:17–40:17].
- Scanner: rounded rect stroke + thanh đỏ Gaussian Blur nhẹ, track matte trong khung, Position lên/xuống + loopOut(), Deep Glow tăng Input Threshold [41:20–44:56].
- Khung "snapshot": 4 góc = Trim Paths + Flip Horizontal, precomp, scale thu rồi bật lại; đặt marker ở frame chụp; burger sáng lên = Deep Glow + mask feather + Exposure keyframe + Tint vàng [55:40–1:01:45].
- Card UI: rounded rect + Layer Style Inner Shadow (Normal, xám, Opacity 100) [1:08:50]; icon trong comp con + loopOut, precomp + Posterize Time 16 [1:17:27–1:26:22]. Counter 1324 → 1342 (dải lớn chạy quá nhanh) [1:35:02].
- Vòng tròn chốt: Scale 66 → 85 → 75 → 80 (vượt rồi settle); Deep Glow 2 Screen → Add, Exposure keyframe; adjustment rung (Wave Warp + "wiggle position" 7) + Deep Glow Exposure 0 → 1 → 0 [1:52:17–1:59:30]. Logo: Glow "on top" [2:04:03].
- Glow tổng: adjustment Deep Glow Exposure 0.07, Radius 250–300, **chỉ bật ở vài khoảnh khắc** (cắt đoạn + fade opacity) vì phủ glow cả video làm bợt các thứ khác [2:07:50–2:09:04]. Vật bị ném: Auto-Orient along path [2:11:27].
- Lỗi tác giả sửa: wiggle(1,30) trên camera → bỏ [1:33:54]; wiggle khi box ra → đổi sang Rotation keyframe [1:29:05]; icon bánh mì nhiều keyframe "không đẹp như nghĩ" → rút còn 2–3 key [1:20:02]; track matte không chạy với layer 3D → dùng mask [1:06:45]; bounce mất sau khi dán → áp lại [16:56].
- Plugin: Smart Bounce, Ease Copy, Deep Glow 2, 1 extension "text number counter" (tên nghe không chắc); icon từ Flaticon / Freepik.

## TỔNG KẾT GÓI
Thực tế gói: chỉ 1/4 video có lời đủ dùng (_pvHr5913Ns); KiQd34xKwj4 tiếng Hindi, thưa; zCX8fKqE9GQ không lời; YlWjUcDC5P0 chỉ nhạc. Hai video sau muốn học phải trích frame.

Điều MỚI so với S1–S15:
1. Dựng lại reel mẫu: tách sẵn frame mốc (~35), dựng tĩnh từng frame trước rồi mới animate (KiQd [0:29, 8:45]).
2. Thứ tự hoàn thiện: animation chính trước → glow / effect → motion blur mọi layer + trong precomp (_pvH [7:45, 2:06:45]).
3. Parent vào null ở BƯỚC CUỐI, sau khi animate xong (KiQd [21:17]); null tạm để dời vị trí rồi xoá (_pvH [16:56]).
4. Gradient màu chạy trên chữ = ellipse radial gradient → Hard Light → track matte vào chữ, 3 màu trượt (_pvH [4:24–7:45]).
5. Reveal 2 lớp: duplicate lớp wipe, lớp dưới tô màu, lệch 1–3 frame → màu chạy trước (KiQd [23:32]). Linear Wipe −90, Feather 200–350.
6. Lật nền đúng lúc hero lướt qua: Fill đen → trắng hoặc adjustment Invert 100 → 0 (_pvH [11:04, 27:46, 1:31:27]).
7. Chữ mọc từ đường kẻ: Trim Paths stroke 5 px + mask Inverted (_pvH [21:51–25:11]).
8. Scanner UI: thanh đỏ Gaussian Blur + track matte + loopOut() + Deep Glow threshold (_pvH [41:20–44:56]).
9. Khung snapshot 4 góc bằng Trim Paths + Flip Horizontal + scale bật; marker canh frame (_pvH [55:40]).
10. Card UI có chiều sâu = Layer Style Inner Shadow (Normal, xám, Opacity 100) (_pvH [1:08:50]).
11. Posterize Time 16 trên precomp icon cho chuyển động giật kiểu stop-motion (_pvH [1:26:22]).
12. Counter dải nhỏ (1324 → 1342) vì dải lớn chạy quá nhanh không đọc được (_pvH [1:35:02]).
13. Glow tổng (Deep Glow Exposure 0.07, Radius 250–300) chỉ bật theo khoảnh khắc, không phủ cả video (_pvH [2:07:50]) — củng cố S13 bằng số.
14. Rung = adjustment: S_Shake Amplitude 0 → 1 → 0 trong 10–20 frame (KiQd [13:19]) hoặc Wave Warp + wiggle position 7 + Deep Glow Exposure 0 → 1 → 0 (_pvH [1:57–1:59]).
15. Bóng icon: Drop Shadow Distance 70, Softness 200, Opacity 20–30 (KiQd [5:10]); vật bị ném: Auto-Orient along path (_pvH [2:11:27]).

Lặp lại nhiều nhất: "easy ease rồi tự kéo speed graph" (Manas nói ~20 lần, KiQd cũng vậy) — củng cố S2; track matte để nhốt nội dung trong khung (S7); bounce bằng plugin / preset (Smart Bounce, "Professional Bounce") cho icon và chữ (S5); null + camera làm sau (S8, S15); Deep Glow. Bài học ngược: wiggle trang trí trên camera / box đều bị tác giả bỏ vì đánh nhau với chuyển động chính → S10 chỉ áp cho nền, không cho hero.

<!-- CUOI-FILE -->
