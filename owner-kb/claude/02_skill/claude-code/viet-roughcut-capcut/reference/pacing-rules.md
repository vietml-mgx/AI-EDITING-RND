# Luật cắt thô & nhịp — talking-head 9:16 của Việt

## 1. Khoảng lặng (tự động — analyze_cut.js)
Hiệu chỉnh trên chính bản cắt của Việt (file `VID_20261104_171556_344.mp4`, 35 đoạn voice trong CLAUDE HỌC, 2026-11-08):
- Việt cắt **sát đầu câu** (để ~0.06 s trước tiếng đầu) nhưng **để hơi thở sau tiếng cuối**: ~0.17 s (giữa câu),
  ~0.24 s (cuối câu / cuối một dòng caption).
- Chỉ cắt khoảng lặng dài hơn phần hơi giữ lại + 0.12 s (tức ≥ ~0.35 s); khoảng ngắn hơn để nguyên.
- Khoảng hở giữa các đoạn voice trong bản dựng của Việt: 0.04–0.25 s → thời lượng thở tự nhiên, không "dính" chữ.
- Kết quả đối chiếu: thuật toán giữ đúng 97.8% phần Việt giữ. Ngưỡng tiếng nói tự tính (giữa nền và giọng).

## 2. Biên tập lời (Claude quyết định)
- **Nói lại / hỏng câu:** giữ lần nói SAU (thường là lần chuẩn), bỏ lần trước — kể cả khi lần trước chỉ hỏng nửa câu.
- **Vấp đầu câu** (false start: câu trước là phần đầu của câu sau): bỏ.
- **Từ đệm** đứng riêng: ờ, ừ, à, ừm, ờm, ơ… → bỏ. "thì", "là", "kiểu" giữa câu: giữ nếu bỏ đi làm câu cụt.
- **Lan man, lạc đề, lặp ý:** bỏ nếu Việt cần video ngắn (ghi chú độ dài) — ưu tiên giữ hook, ý chính, CTA.
- Không cắt giữa một từ; điểm cắt luôn rơi vào khoảng lặng (analysis đã đảm bảo khi chỉ dùng ranh giới đoạn/caption).

## 3. Nhịp (beat)
- Đọc lời như một câu chuyện: **Hook** (2–6 s đầu: hứa hẹn/khiêu khích) · **Setup** · **Escalation** (mỗi bước ngoặt một
  ý hình) · **Payoff + CTA** (3–6 s cuối).
- Beat = 1 ý, 1.5–4 s, kết thúc ở chỗ ngắt tự nhiên. **Cứ 2–4 s phải có gì đổi trên màn hình**: punch-in, chữ to
  (viet-typo-capcut), cảnh MG. Người nói không đứng một mình quá ~6 s (trừ hook/CTA cố ý).
- Không lặp cùng một cách thể hiện hai beat liền nhau nếu beat thứ ba có thể khác.

## 3b. Multicam (một máy, quay lại kịch bản ở nhiều góc — học từ "hybrid tutorial-copy", 2026-11-08)
- Clip gốc thường chứa **cả kịch bản quay 2 lần**: góc A (trung, chính diện) rồi góc B (cận, nghiêng). Đọc transcript để
  tìm mọi take của từng câu, rồi chọn take tốt nhất (năng lượng, trọn câu — không nhất thiết lần cuối).
- **Chọn góc theo vai trò câu, không luân phiên máy móc:** B (cận) cho câu ngắn/đập: hook, tên khái niệm, mẹo/cảnh báo,
  bật mí, CTA, tự giới thiệu. A (trung) cho câu giải thích/hướng dẫn dài: các bước làm, lý do, thao tác phần mềm, kết quả,
  lời chào cuối.
- Được **đổi góc giữa câu** khi chuyển từ kể sang nhấn (vd. "background mình cũng làm bằng AI luôn" [A] → "một mẹo nhỏ cho
  bạn…" [B]).
- Đoạn nối sát (~0 s hở) — bản multicam dựng chặt hơn bản talking-head đơn.

## 4. Punch-in (build_roughcut.js)
- Xen kẽ **rộng (100%) / chặt (118%)** ở mỗi điểm cắt → che jump cut. Hook (3 s đầu) và CTA (4 s cuối): chặt.
- Khi chặt, dời khung xuống để mặt vẫn ở ~40% chiều cao (bù `faceShift` 0.2).
- Tham chiếu CLAUDE HỌC: punch-out 1.14 → 1.0 / 1.3 → 1.0 trong 1 s có nảy (Bezier vượt), push chậm 1 → 1.15 trong 3 s,
  shot trung bình 3.6 s, đoạn nhanh 1.2 s/shot, speed ramp nhẹ 0.58–0.99 — **chưa tự động trong v1**.

## 5. Hiệu chỉnh (ghi ngày + lý do mỗi khi Việt sửa/dạy lại)
- 2026-11-08: tail 0.17/0.24 s, lead 0.06 s (từ bản cắt thật của Việt). Punch-in 1.18 (tạm, giữa 1.14 của Việt và 1.30 của
  skill gom).
- 2026-11-08 (hybrid tutorial): dựng độc lập giống ~75–80%; lệch chính ở chọn góc → thêm luật §3b (góc theo vai trò câu).
