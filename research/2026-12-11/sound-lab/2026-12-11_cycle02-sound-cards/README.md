---
title: "Bộ thẻ âm thanh cho AI editing agent (lượt 2)"
lab: SOUND LAB
date: 2026-12-11
category: sound
software: [ffmpeg-8.1-topaz, Measure-Loudness.ps1 (PIPELINE), Envato MCP (chỉ tìm), web_search, web_fetch]
technique: house sound standard as cards, loudness delivery, true-peak limiting, ducking, SFX stacks, J/L, sound bridge, silence, burst-then-breathe
difficulty: beginner-intermediate
application: [short-form-9x16, talking-head, saas-promo, youtube-16x9]
status: submitted
evidence_level: L1 (chung) · L3 cho 2 PHƯƠNG PHÁP đo (limiter, duck) · L2 cho 7 luật
---

> Bài nộp vòng R&D 02, người viết SOUND LAB, người giao THE DIRECTOR. Đầu ra theo CARD_SCHEMA. REPLICATE: NOT PERFORMED (owner: no AE) cho mọi SFX stack; phần đo âm thanh đã chạy thật bằng ffmpeg.

## 1. Research objective
A. Chuyển lượt 1 thành thẻ cho AI. B. Sửa QC: đo short-term/momentary, thử limiter lên −14 LUFS/−1 dBTP, thử duck và ghi dB giảm thật. C. Đào sâu bằng web_search (SFX short-form, handoff MOTION, nổ-rồi-thở) + Envato. D. ≥ 30 ví dụ.
Pipeline: DISCOVER, COLLECT, ANALYZE, DOCUMENT, REPORT xong; REPLICATE chỉ cho phép đo (ffmpeg), SFX stack NOT PERFORMED (owner: no AE).

## 2. Sources
27 URL web + 6 nguồn owner + 4 nguồn lab khác; 8 URL không vào được (có ghi lý do). Chi tiết: `sources.md`. Phân loại CHÍNH THỨC / BÊN THỨ BA / OWNER / LAB ở từng dòng.

## 3. Technical explanation — 18 thẻ (cards/)
| thẻ | mức | rule_type | một dòng |
|---|---|---|---|
| sound.loudness-delivery-targets | L2 | owner-preference | −14 LUFS ±0,5, TP ≤ −1 dBTP; YouTube/IG/TikTok KHÔNG công bố số; câu hỏi mở −10,5 vs −13,9 |
| sound.true-peak-limiter-oversampled | **L3** | universal | gain + alimiter 4× oversample, ceiling −1,5 dBFS, level=0 |
| sound.music-under-voice-ducking | L1 (đo L3) | owner-preference | nhạc dưới giọng 8–12 dB; độ duck sidechain phụ thuộc mức giọng |
| sound.sfx-visible-cause-only | L2 | universal | SFX chỉ khi có sự kiện thấy được |
| sound.sfx-density-limit | L1 | owner-preference | ≤1 SFX nổi bật/0,5 s; ≤ duration/5 cut sound |
| sound.sfx-level-tiers | L1 | owner-preference | hit −3,7 / whoosh −16 / UI −17 dB; đuôi ≤ 1,3 s |
| sound.sfx-peak-alignment | L2 | universal | căn đỉnh, không căn đầu file; bảng peak theo loại |
| sound.music-first-bpm-grid | L2 | universal | bảng 24/25/30 fps, BPM sạch, lưới khớp lại |
| sound.sfx-stack-text-pop / -swipe-whip / -ui-click / -zoom-punch-in | L1 | owner-preference | 4 stack (layer L0, mức owner L1) |
| sound.sfx-stack-riser-hit | L2 | genre-convention | riser kết thúc đúng sự kiện; hit 3 lớp −3,7 dB |
| sound.jl-cut-audio-lead | L2 | universal | 1–10 f làm mượt; 0,5–2 s hội thoại |
| sound.sound-bridge | L2 | universal | lời/SFX/nhạc/ambience vượt điểm cắt |
| sound.silence-before-hit | L1 | genre-convention | 2–4 f (nhanh) hoặc 1 beat–1 bar im lặng trước hit |
| sound.burst-then-breathe-audio | L1 (quyết định âm L0) | creator-specific | 1 cử chỉ tiếng cho chùm cắt, 0 SFX khi thở |
| sound.music-lift-on-cut | L1 | creator-specific | Linear Diffs: nhạc +5,1 dB đúng hard cut 25,3 s |
Kèm: `rules.yaml` 56 luật nguyên tử · `examples.jsonl` 45 ví dụ (có visual_event, level_db, offset_frames, fps, hypothetical) · `assets-manifest.md` · `notes/measure-log.md` · `notes/envato-search-raw.json` · `tools/limiter-test.ps1`, `tools/duck-test.ps1`.

## 4. Evidence (đo thật, ffmpeg 8.1 Topaz)
- magentx-mv.wav: I −16,4 (ebur128) / −16,29 (loudnorm), TP −0,6, LRA 5,2, **S max −13,9, M max −10,6** (lượt 1 thiếu).
- Limiter: gain thuần +2,4 dB → TP +0,3 (trượt); alimiter −1 dBFS không oversample → TP −0,7 (trượt); 4× → −0,98 (sát); **4× + ceiling −1,5 → I −14,1 / TP −1,48 / LRA 5,1 (đạt)**; alimiter mặc định (level=1) → I −13,1 / TP +0,3 (trượt).
- Duck (nhạc sine −23 dBFS RMS): thr −26 dB r 8 → **−12,3 dB**; cùng setting giọng nhỏ 6 dB → **−7,0 dB**; thr −20 r 4 → −6,0; thr −34 r 20 → −20,9; giọng pink noise → chỉ −3,3. Attack 100 ms đạt 90 % sau 50–80 ms; release 400 ms hồi trong 1 dB sau 190–520 ms.
- File gốc không đổi: SHA-256 magentx-mv.wav vẫn 628F6DC3…34E440 sau thử nghiệm.
- File kết quả: D:\r&d OpenClaw\EDITING LAB\04_SOUND-LAB\2026-12-11_cycle02-sound-cards\03_audio (11 file, có _MANIFEST.md + SHA-256).

## 5. Reproduction instructions
1. `powershell -NoProfile -ExecutionPolicy Bypass -File <PIPELINE>\tools\Measure-Loudness.ps1 -SelfTest` → SelfTestPass True.
2. `powershell -NoProfile -ExecutionPolicy Bypass -File tools\limiter-test.ps1` (tham số -Src, -OutDir) → JSON 6 dòng như bảng mục 4.
3. `powershell -NoProfile -ExecutionPolicy Bypass -File tools\duck-test.ps1` → JSON 6 case + mức giọng.
Kết quả đúng: số khớp bảng ±0,1 dB (cùng ffmpeg build).

## 6. Software & plugin requirements
ffmpeg 8.1 (Topaz, có ebur128/alimiter/sidechaincompress, không decode H.264) · Windows PowerShell 5.1 (máy chặn script → cần `-ExecutionPolicy Bypass` theo tiến trình) · Premiere/Resolve chỉ đọc tài liệu, không mở · Không After Effects.

## 7. Practical applications
AI agent dùng thẻ theo thứ tự: visible-cause → density → peak-alignment → stack → level-tiers → ducking → loudness-delivery → limiter (nếu TP vượt). Music-first trước khi cắt. J/L + bridge cho chỗ nối. silence/burst/music-lift cho cao trào.

### Sửa theo QC lượt 1
| QC lượt 1 nói | đã làm lượt 2 | còn lại |
|---|---|---|
| 5 SFX stack là L0 | thành 5 thẻ; luật căn đỉnh/riser lên L2 nhờ igly + zella + bouncecolor; layer vẫn L0 | chưa dựng/nghe (no AE, chưa có SFX đã cấp phép) |
| Chưa đo reel thật | đo S max/M max; thử limiter + duck thật (L3 phương pháp) | vẫn chưa có reel thật của owner |
| Mâu thuẫn −10,5 vs −13,9 chưa giải | ghi thành CÂU HỎI MỞ trong thẻ loudness + rule `sound.delivery.open_question_master_conflict`; thêm phát hiện style-guide owner ghi −1,5 dBTP | chờ owner |
| Dùng ffmpeg Topaz (ebur128/alimiter/sidechaincompress) | đã dùng cả 3 | — |
| Chưa ở dạng thẻ AI | 18 thẻ + 56 luật + 45 ví dụ | — |

## 8. Limitations & unresolved questions
- Chưa đo reel thật nào; chưa nghe thử stack nào; duck mới đo trên tín hiệu tổng hợp (không phải giọng thật).
- ITU-R BT.1359 / EBU R37 chưa đọc (timeout, PDF) → chưa có ngưỡng lệch tiếng-hình chuẩn quốc tế.
- License Envato chưa đọc lại (403). TikTok: số chính thức vẫn không xác minh. Bài "135 video" đã bị gỡ (410/404) → loại.
- Không tải preset nào (không tìm thấy preset âm thanh miễn phí phù hợp trong thời gian; ưu tiên đo).
- Câu hỏi owner: (1) −14 LUFS áp cho reel nhạc-là-chính (10_11 = −10,5)? (2) trần đỉnh nhà −1,0 hay −1,5 dBTP? (3) nhạc dưới giọng 8–12 hay 10–14 dB? (4) mức tầng "vừa"? (5) cho phép tải audio reel công khai để đo?

## 9. Handoffs
| cho | việc |
|---|---|
| PIPELINE | (a) máy chặn .ps1: ghi rõ `-ExecutionPolicy Bypass` trong README tools; (b) công cụ "peak offset" cho thư viện SFX (cửa sổ 10–20 ms, xuất CSV) — lab đã có cách bằng astats; (c) đo duck trên stem thật (giọng/nhạc) khi có |
| MOTION | trả lời Q1 (transient ở first-visible, dung sai ±1 f) và Q2 (swish ≤ 0,3 s, peak ≤ 0,13 s cho cú ra 4 f) trong thẻ sfx-peak-alignment; Q3–Q5 cần nghe thử khi có MP4 |
| CUT | burst phải nằm trong khoảng lặng lời; J-cut 0,3 s; kiểm fps trước khi dùng bảng BPM (25 vs 30) |
| TYPE | 1 pop cho mỗi cụm chữ, peak tại first-visible |
| RADAR | tìm nghiên cứu đo loudness Reels/TikTok có phương pháp + dữ liệu còn sống (thay bài shortformkit đã gỡ) |
| DIRECTOR | 5 câu hỏi owner ở mục 8; chính sách tải audio reel để đo |
