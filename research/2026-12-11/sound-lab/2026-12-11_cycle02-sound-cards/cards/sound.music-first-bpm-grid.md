---
id: sound.music-first-bpm-grid
title: "Music-first: chốt BPM trước, quy đổi beat/bar sang frame ở 24/25/30 fps"
category: sound
lab: SOUND LAB
version: 2
date: 2026-12-11
software: [any-nle]
difficulty: beginner
evidence_level: L2
rule_type: universal
tags: [music, bpm, beat-grid, frame-math, cut-on-beat, 24fps, 25fps, 30fps]
applies_to: [short-form-9x16, youtube-16x9, saas-promo, music-video]
inputs: [music-track-bpm, timeline-fps]
outputs: [beat-frame-grid, cut-candidate-frames]
related: [sound.music-lift-on-cut, sound.sfx-stack-riser-hit, sound.burst-then-breathe-audio]
sources:
  - {url: "D:/claude/04_kien-thuc/notes-cong-cu/I_nhac-sfx.md", title: "Owner: bảng BPM/frame 30 fps", accessed: 2026-12-11, supports: "nhạc trước, bảng 30 fps (owner, L1); lab tính lại khớp"}
  - {url: "D:/claude/02_skill/claude-ai/suno-prompting-byviet/SKILL.md", title: "Owner Suno skill", accessed: 2026-12-11, supports: "80/96/128 BPM cho spot 15/30/60 s (tròn theo thời lượng)"}
  - {url: "https://github.com/wilsonwu-ai/apple-demo-video", title: "wilsonwu-ai/apple-demo-video", accessed: 2026-12-11, supports: "'At 128 BPM and 30fps, beat 8 falls on frame 112.5 - there is no frame there. Tempo has to be chosen before the edit' (BÊN THỨ BA độc lập)"}
---

# sound.music-first-bpm-grid

## 1. Tóm tắt 1 câu
Chốt BPM và fps **trước khi cắt**; frame/beat = 60 × fps ÷ BPM; nếu kết quả không nguyên, chỉ cắt ở các beat mà lưới khớp lại (bảng cột cuối), hoặc đổi BPM.

## 2. when_to_use
- Mọi video cắt theo nhạc (montage, hook burst, reveal theo drop).
- Khi chọn nhạc từ thư viện: lọc BPM theo fps của timeline.

## 3. when_not_to_use
- Nhạc rubato / không có beat rõ (piano tự do, ambient) → cắt theo câu nhạc, không theo lưới.
- Talking-head cắt theo câu nói: nhạc chỉ là nền; chỉ căn hit/CTA vào downbeat.

## 4. parameters
Công thức: frame_per_beat = 60·fps/BPM; frame_per_bar(4/4) = 240·fps/BPM. (UNIVERSAL, toán học, L2: owner + wilsonwu-ai + lab tính)

### 24 fps
| BPM | frame/beat | frame/bar | nửa beat | 8 bar | beat nguyên? | lưới khớp lại |
|---|---|---|---|---|---|---|
| 80 | 18 | 72 | 9 | 576 f (24,00 s) | CÓ | mỗi beat |
| 90 | 16 | 64 | 8 | 512 f (21,33 s) | CÓ | mỗi beat |
| 96 | 15 | 60 | 7,5 | 480 f (20,00 s) | CÓ | mỗi beat |
| 100 | 14,4 | 57,6 | 7,2 | 460,8 f (19,20 s) | KHÔNG | 5 beat = 72 f |
| 120 | 12 | 48 | 6 | 384 f (16,00 s) | CÓ | mỗi beat |
| 128 | 11,25 | 45 | 5,625 | 360 f (15,00 s) | KHÔNG | 4 beat = 45 f (mỗi bar) |
| 140 | 10,286 | 41,143 | 5,143 | 329,1 f (13,71 s) | KHÔNG | 7 beat = 72 f |
| 145 | 9,931 | 39,724 | 4,966 | 317,8 f (13,24 s) | KHÔNG | 29 beat = 288 f |
| 150 | 9,6 | 38,4 | 4,8 | 307,2 f (12,80 s) | KHÔNG | 5 beat = 48 f |

### 25 fps
| BPM | frame/beat | frame/bar | nửa beat | 8 bar | beat nguyên? | lưới khớp lại |
|---|---|---|---|---|---|---|
| 80 | 18,75 | 75 | 9,375 | 600 f (24,00 s) | KHÔNG | 4 beat = 75 f (mỗi bar) |
| 90 | 16,667 | 66,667 | 8,333 | 533,3 f (21,33 s) | KHÔNG | 3 beat = 50 f |
| 96 | 15,625 | 62,5 | 7,813 | 500 f (20,00 s) | KHÔNG | 8 beat = 125 f |
| 100 | 15 | 60 | 7,5 | 480 f (19,20 s) | CÓ | mỗi beat |
| 120 | 12,5 | 50 | 6,25 | 400 f (16,00 s) | KHÔNG | 2 beat = 25 f |
| 125 | 12 | 48 | 6 | 384 f (15,36 s) | CÓ | mỗi beat |
| 128 | 11,719 | 46,875 | 5,859 | 375 f (15,00 s) | KHÔNG | 32 beat = 375 f |
| 140 | 10,714 | 42,857 | 5,357 | 342,9 f (13,71 s) | KHÔNG | 7 beat = 75 f |
| 145 | 10,345 | 41,379 | 5,172 | 331,0 f (13,24 s) | KHÔNG | 29 beat = 300 f |
| 150 | 10 | 40 | 5 | 320 f (12,80 s) | CÓ | mỗi beat |

### 30 fps
| BPM | frame/beat | frame/bar | nửa beat | 8 bar | beat nguyên? | lưới khớp lại |
|---|---|---|---|---|---|---|
| 80 | 22,5 | 90 | 11,25 | 720 f (24,00 s) | KHÔNG | 2 beat = 45 f |
| 90 | 20 | 80 | 10 | 640 f (21,33 s) | CÓ | mỗi beat |
| 96 | 18,75 | 75 | 9,375 | 600 f (20,00 s) | KHÔNG | 4 beat = 75 f (mỗi bar) |
| 100 | 18 | 72 | 9 | 576 f (19,20 s) | CÓ | mỗi beat |
| 120 | 15 | 60 | 7,5 | 480 f (16,00 s) | CÓ | mỗi beat |
| 125 | 14,4 | 57,6 | 7,2 | 460,8 f (15,36 s) | KHÔNG | 5 beat = 72 f |
| 128 | 14,063 | 56,25 | 7,031 | 450 f (15,00 s) | KHÔNG | 16 beat = 225 f |
| 140 | 12,857 | 51,429 | 6,429 | 411,4 f (13,71 s) | KHÔNG | 7 beat = 90 f |
| 145 | 12,414 | 49,655 | 6,207 | 397,2 f (13,24 s) | KHÔNG | 29 beat = 360 f |
| 150 | 12 | 48 | 6 | 384 f (12,80 s) | CÓ | mỗi beat |

BPM "sạch" (beat nguyên): 24 fps → 80, 90, 96, 120 (và 144, 160); 25 fps → 100, 125, 150; 30 fps → 90, 100, 120, 150 (và 180).

## 5. steps
1. Đọc fps timeline (KHÔNG giả định 30; CUT LAB đo @ant.lon là 25 fps).
2. Lấy BPM chính xác từ trang item nhạc (Envato chỉ lọc theo khoảng; mở trang item để lấy số).
3. Tra bảng; nếu "beat nguyên? = KHÔNG", hoặc đổi bài/BPM sang hàng CÓ, hoặc chỉ cắt ở bội số của cột "lưới khớp lại".
4. Đặt marker downbeat đầu tiên (frame của transient kick đầu bar 1).
5. Sinh lưới: marker_n = first_downbeat + round(n × frame_per_beat) cho mọi n; ghi sai số làm tròn (≤ 0,5 f).
6. Cắt hình trên marker; hit/CTA chỉ đặt trên downbeat (beat 1 của bar).
7. Khi cần độ dài nhạc khớp spot 15/30/60 s: chọn BPM cho số bar nguyên (Suno skill: 80/96/128) — đây là mục tiêu KHÁC với beat nguyên; ưu tiên beat nguyên nếu cắt hình theo từng beat.

## 6. qc_checks
- Mọi cut-on-beat nằm trong ±0,5 frame của beat lý thuyết (do làm tròn) — nếu cần chính xác hơn, chỉ dùng điểm lưới khớp lại.
- Hit/CTA rơi trên beat 1 của bar.
- Tổng sai số trôi sau 8 bar = 0 nếu dùng round(n × fpb) từ downbeat gốc (không cộng dồn số đã làm tròn).

## 7. failure_modes
- Cộng dồn frame/beat đã làm tròn (14 f thay 14,0625 @128/30) → sau 16 beat trôi 1 frame, sau 64 beat trôi 4 frame. Sửa: luôn tính từ downbeat gốc.
- Dùng bảng 30 fps cho timeline 25 fps → mọi số frame sai 17 %. Sửa: bước 1.
- Cắt nửa beat ở 120 BPM @30 (7,5 f) → nửa số cut lệch 0,5 f. Sửa: chọn 90/100/150 hoặc cắt theo beat.

## 8. examples
1. Owner dùng "Trap 145" ở bản 10_11, timeline 30 fps → 12,414 f/beat, lưới khớp lại sau 29 beat → chỉ cắt theo round(n × 12,414); cân nhắc 150 BPM (12 f) cho bài sau. (owner L1 + toán L2)
2. Timeline 25 fps (kiểu @ant.lon), muốn hook burst cắt mỗi nửa beat → chọn 100 BPM (7,5 f/nửa beat → KHÔNG) hoặc 125 BPM (6 f) hoặc 150 BPM (5 f). Quyết định: 125 hoặc 150. (toán)
3. Spot 15 s @30 fps cần đúng 8 bar → 128 BPM (450 f = 15,00 s) dù beat không nguyên; cut chỉ ở mỗi 4 bar (225 f). (Suno skill + toán)
4. Phim 24 fps kiểu điện ảnh, nhạc 96 BPM → 15 f/beat, 60 f/bar: sạch. (toán)

## 9. observed_vs_inferred
- QUAN SÁT: công thức và bảng là toán học (lab tính bằng script, kiểm lại bảng 30 fps của owner: khớp).
- QUAN SÁT (bên thứ ba độc lập): wilsonwu-ai ghi đúng hiện tượng 128 BPM @30 fps (beat 8 ở frame 112,5).
- SUY ĐOÁN: "±0,5 frame" là không nghe thấy — chưa thử nghe; với hit có transient sắc có thể nghe được ở 25 fps (20 ms) — chưa kiểm.
