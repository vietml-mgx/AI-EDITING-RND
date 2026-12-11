---
id: motion.house-timing-enter-hold-exit
title: "Nhịp nhà: VÀO bung – GIỮ trôi – RA tăng tốc (UI element trong video MG)"
category: motion
lab: MOTION LAB
version: 1
date: 2026-12-11
software: [after-effects-2025+, premiere-pro, davinci-resolve, capcut]
difficulty: intermediate
evidence_level: L1
rule_type: owner-preference
tags: [timing, easing, enter, exit, drift, motion-blur, 30fps, saas-promo]
applies_to: [saas-promo, short-form-9x16, youtube-16x9, mg-insert]
inputs: [ui-layer-or-card, target-position, scene-duration, fps]
outputs: [keyframes-position-scale-opacity, easing-settings]
related: [motion.easing-library-bezier-ae, motion.overshoot-pop-limit, motion.stagger-build-on, motion.zoom-transition-cut-at-velocity-peak]
sources:
  - {url: "D:/claude/03_memory/CLAUDE-CODE-viet-motion/keyframe-gu-viet.md", title: "Gu keyframe của owner (13/11/2026)", accessed: 2026-12-11, supports: "vào 2–4 fr có nhoè, ra 3–5 fr tăng tốc, key giữa không tốc độ 0"}
  - {url: "D:/claude/05_kho-ref/_KIEN-THUC-gu-viet-chieu-sau-mem.md", title: "Gu chiều sâu mềm §3.1–3.3", accessed: 2026-12-11, supports: "drift 10–30 px/s"}
  - {url: "D:/EDITOR-THOIDAIMOI/02_KIEN-THUC/HIEU4_uiux-motion-digest.md", title: "HIEU4 digest (08/12/2026)", accessed: 2026-12-11, supports: "trung vị vào 12 fr, ra 10–14 fr"}
  - {url: "https://github.com/material-components/material-web/blob/main/tokens/versions/latest/sass/_md-sys-motion.scss", title: "Material 3 motion tokens", accessed: 2026-12-11, supports: "medium4 = 400 ms = 12 fr; emphasized decelerate"}
  - {url: "https://www.nngroup.com/articles/animation-duration/", title: "NN/g Animation duration (2020-02-09)", accessed: 2026-12-11, supports: "ra ngắn hơn vào: vào 300 ms / ra 200–250 ms"}
  - {url: "https://carbondesignsystem.com/elements/motion/overview/", title: "IBM Carbon Motion", accessed: 2026-12-11, supports: "exit tăng tốc (0.2,0,1,0.9); thời lượng theo quãng"}
---

# Nhịp nhà: VÀO bung – GIỮ trôi – RA tăng tốc

## 1. Tóm tắt 1 câu
Phần tử UI **vào** với tốc độ đỉnh ở frame đầu (≥ 70 % quãng trong 2–4 frame, cả cú 10–12 frame @30), **giữ** mà vẫn trôi 10–30 px/giây (vật nét ≥ 30 px/giây), **ra** bằng tăng tốc 3–5 frame (UI nhỏ) đến 7–10 frame (cú vào 12 fr) với tốc độ đỉnh ở frame cắt.

## 2. when_to_use
- Card, panel, icon, khối UI xuất hiện trong video MG/SaaS ở 24–60 fps.
- Đoạn nhịp nhanh (mục tiêu ≥ 1,8 cú chuyển động/giây) hoặc phần tử đầu tiên vào đúng frame từ khoá được nói.
- Phần tử cần đứng đọc 1–4 s rồi nhường chỗ cho cảnh sau.

## 3. when_not_to_use
- Chữ cần đọc ngay, phụ đề → TYPE LAB (HIEU4: "chữ không bao giờ bị blur").
- Camera / zoom màn hình → dùng S-curve đối xứng (thẻ motion.screen-recording-smooth-zoom).
- Lớp neo (logo, phụ đề) phải đứng yên tuyệt đối 0 px/giây.
- Nội dung chậm, sang (luxury, quote): vào 15–20 fr, không bung.
- Ref owner gửi có nhịp khác → **DNA của ref thắng** luật mặc định (luật xưởng).

## 4. parameters
| Tên | Giá trị / khoảng | Đơn vị | fps | Mức | Nguồn |
|---|---|---|---|---|---|
| enter.total | 10–12 (vật nhỏ/quãng ngắn 6–9; cả màn 15–18) | frame | 30 | L2 cho 12 fr (M3/Carbon/Fluent 400 ms + HIEU4); L1 cho chia theo quãng | M3 medium4, Carbon slow-01, HIEU4 |
| enter.fraction_by_frame | ≥ 70 % quãng ở frame 2–4 | % quãng | 30 | L1 (gu) / L2 (hình đường cong) | keyframe-gu-viet; recipes/04 cycle01 |
| enter.easing | cubic-bezier(0.16,1,0.3,1) hoặc AE RA 18 % / VÀO 85 % | — | — | L2 | bảng easing (rules.yaml) |
| enter.scale_from | 94 (92–96) → 100 | % | — | L2 | Emil STANDARDS 0.9–0.97; keyframe-easing |
| enter.scale_delay | 1–2 | frame | 30 | L1 | keyframe-easing |
| enter.opacity | 0→100 trong 2 (tối đa 6) | frame | 30 | L1 | POP-IN gốc 2 fr; HIEU4 6 fr |
| enter.blur | 6–22 → 0 px trong 4–7 frame, hoặc motion blur 180° | px / độ | 30 | L1 | HIEU4 |
| hold.drift_fullframe | 10–30 | px/giây (khung rộng 1080) | — | L1 | gu chiều sâu §3 |
| hold.drift_sharp_min | ≥ 30 (≥ 1 px/frame @30) | px/giây | 30 | L1 | luật driftOk |
| hold.read_min | ≥ 1 s; chữ 0,25 s/từ, tối thiểu 0,6 s/cụm | giây | — | L1 | qc.md |
| exit.duration | 3–5 (UI nhỏ) · 0,6–0,7 × enter.total (thường 7–10) | frame | 30 | L1 (3–5) / L2 (tỉ lệ ra < vào: NN/g + HIEU4) | NN/g, HIEU4 |
| exit.easing | AE RA 70 % / VÀO 10 %, tốc độ key cuối = 2 × trung bình; hoặc cubic-bezier(0.7,0,0.9,0.8) | — | — | L1 | kf.jsx 'ra' |
| exit.start_speed | = tốc độ drift (không về 0) | px/giây | — | L1 | luật 'key giữa không tốc độ 0' |
| stagger_between_layers | ≥ 2 (2–4) | frame | 30 | L1 | luật xưởng |

## 5. steps
1. Xác định fps của comp (đọc metadata; nếu ref 25 fps thì đổi số frame = giây × fps, không dùng nguyên số @30).
2. Đặt key Position: f0 = đích + 140 px theo hướng vào; f(enter.total) = đích.
3. Easing đoạn vào: chọn 1 dòng "enter" trong bảng easing của rules.yaml. Nếu y1 > 0 (bung expo) thì nhập **Speed RA = (y1/x1) × tốc độ trung bình**, không để 0.
4. Scale 94 → 100 %, bắt đầu trễ 1 frame, kết thúc cùng frame với Position.
5. Opacity 0 → 100 trong 2 frame đầu.
6. Bật Motion Blur layer + comp, shutter 180°.
7. Giữ: thêm key Position sau thời gian giữ (≥ 1 s), lệch theo hướng ra sao cho tốc độ = 20 px/giây (khung) hoặc ≥ 30 px/giây (vật nét). Influence 33,33 %, speed = tốc độ drift ở cả hai phía key.
8. Ra: key cuối sau exit.duration, quãng ≈ 0,4 × bề ngang khung, **cùng hướng drift**. Key bắt đầu ra: Outgoing speed = tốc độ drift, influence 70 %. Key cuối: Incoming influence 10 %, speed = 2 × trung bình.
9. Opacity 100 → 0 ở 2 frame cuối; cắt sang cảnh sau đúng frame phần tử biến mất.
10. Ghi comment layer: "enter=bung, hold=drift Xpx/s, exit=accel".

## 6. qc_checks
- Frame enter_start+2: phần tử đã đi ≥ 70 % quãng (đọc Position bằng script/Graph Editor; Premiere: đọc giá trị key + nội suy).
- Speed graph đoạn vào: đỉnh ở frame đầu, không có "bướu" giữa đoạn (dấu hiệu quên nhập Speed khi dùng bung expo).
- Không key nào giữa đường đi có tốc độ 0 (trừ điểm nghỉ thật).
- Trong lúc giữ: |Δposition| mỗi frame > 0 và ≥ 1 px với vật nét.
- Đoạn ra: quãng đi mỗi frame tăng dần, frame cuối lớn nhất.
- Không có 2 layer bắt đầu cùng frame (trừ cha–con cố ý).
- Tổng ngân sách: số frame vào không vượt 18 @30 cho bất kỳ UI element nào.

## 7. failure_modes
- Để F9 (33/33) → ở frame 4 mới 35 % quãng, trông "ì rồi mới chạy" → đổi sang dòng enter của bảng easing.
- Opacity kéo 6–10 frame → che mất vệt nhoè, thành fade thường → rút còn 2 frame.
- Key giữa (đầu đoạn ra) tốc độ 0 → khựng 1 frame → đặt speed = drift.
- Drift dưới 1 px/frame trên viền sắc → "đứng rồi nhảy pixel" → tăng lên ≥ 30 px/giây hoặc chỉ drift lớp đã nhoè ≥ 4 px.
- Mọi phần tử cùng một công thức blur + trượt (≥ 3–4 phần tử giống hệt) → dấu hiệu "AI slop" → đổi hướng/khoảng/độ trễ.
- Dùng số frame @30 cho comp 25 fps → nhanh/chậm sai 20 %.

## 8. examples
1. Card tính năng xuất hiện khi VO nói "tự động hoá" (30 fps) → vào 10 fr bung expo + scale 94→100 + opacity 2 fr, giữ 45 fr drift 20 px/s, ra 5 fr tăng tốc vào vết cắt → vì đoạn này nhịp nhanh và card nhỏ (giả định, hypothetical).
2. Dashboard toàn màn hình vào ở cảnh mở → vào 15–18 fr (quãng lớn), không scale từ 94 mà từ 98, không blur → Carbon/NN/g: quãng lớn cần lâu hơn (giả định).
3. Logo góc màn hình là lớp neo → không drift (0 px/s) dù mọi lớp khác trôi → tránh làm mất điểm neo mắt (giả định).
4. Template Mixkit 131 (đọc .prproj): nửa vào bắt đầu tốc độ 3,4 × trung bình, influence 16 % → đúng kiểu "bung" ở frame đầu (quan sát, notes/template-structure-report.md §2).

## 9. observed_vs_inferred
- QUAN SÁT: con số gu 2–4 fr / 3–5 fr / 10–30 px/s nằm trong ghi chú owner (L1); token 400 ms = 12 fr ở M3/Carbon/Fluent (L2); Mixkit 131 bung ở frame đầu (đọc file).
- SUY ĐOÁN: "2–4 fr là phần 70 %, 12 fr là cả cú" (giả thuyết I4, L1); chia thời lượng theo quãng 6–9 / 10–12 / 15–18 fr là đề xuất của lab. Chưa dựng thử (REPLICATE: NOT PERFORMED (owner: no AE)); owner chưa duyệt bảng nhịp nhà v0.
