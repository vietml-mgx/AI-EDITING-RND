---
title: "Lượt 2 — Công cụ biên dịch dữ liệu train + thẻ workflow"
lab: PIPELINE ENGINEER
date: 2026-12-11
category: workflow
software: [python-3.12.16 + PyYAML, node-24, powershell-5.1, ffmpeg-8.1-topaz, ffmpeg-n7.1-remotion, openai-whisper-20250625 (CPU)]
technique: corpus builder/validator, shot-length measurement, local whisper word timestamps, transcript→rough-cut, VI font check, 9:16 safe-box check, auto-zoom & easing designs, agent-skill proposal
difficulty: intermediate
application: [mọi lab, AI editing agent của owner]
status: submitted
evidence_level: L3
---

> Vòng R&D 02, lượt 2. Người viết: PIPELINE ENGINEER. Người đọc: Director + AI agent của owner + team editor.
> §0: không dùng After Effects (kf.jsx chỉ là thiết kế, REPLICATE: NOT PERFORMED (owner: no AE)). Không mở browser (không cần). Không cài phần mềm, không sửa file của lab khác (đã kiểm SHA256 142 file lab trước/sau = trùng).
> Pipeline: DISCOVER ✔ · COLLECT ✔ · ANALYZE ✔ · REPLICATE ✔ (chạy thật mọi công cụ trừ kf.jsx & auto-zoom) · DOCUMENT ✔ · REPORT ✔.

## 1. Research objective
A. Corpus builder: kiểm mọi thẻ cycle02 của 6 lab theo CARD_SCHEMA và xuất corpus train vào `_staging/corpus`.
B. Công cụ đo nhịp (shot length) bằng ffmpeg scdet, kiểm độ chính xác với cut đã biết.
C. Chạy Whisper local 1 lần, đo thời gian CPU, xuất SRT mốc từng từ.
D. Thẻ workflow theo CARD_SCHEMA (thu thập, loudness, nhịp, transcript→rough-cut, font Việt, safe box 9:16, auto-zoom, easing→kf.jsx).
E. Đề xuất đóng gói agent skill (2 skill mẫu).

## 2. Sources
`sources.md`: 14 nguồn web (12 mở được, 2 bị chặn: MS OpenType cmap lỗi TLS, EBU R128 PDF) + 9 nguồn nội bộ chỉ đọc. Ngày truy cập 2026-12-11. File thử hợp lệ: harvard.MP3 + bbb_1080p_30fps.mp4 (repo diffusionstudio/core MPL-2.0; BBB CC-BY 3.0), video thử tự tạo bằng ffmpeg lavfi.

## 3. Technical explanation (QUAN SÁT vs SUY ĐOÁN)

### 3.A Corpus builder — `tools/build-corpus/` (thẻ workflow.corpus-build-and-validate)
QUAN SÁT (L3): test 21/21 PASS. Lần chạy cuối (sau khi các lab nộp): **81 thẻ, 63 hợp lệ, 360 luật, 206 ví dụ, 60 ERROR, 57 WARN**; evidence thẻ L0=1, L1=34, L2=35, L3=9. Đầu ra: `C:\Users\V2-M4\RND-EDITING\_staging\corpus\` cards-index.json, cards.all.jsonl, rules.all.yaml, examples.all.jsonl, validation-report.md, validation.json.

| Lab | thẻ | hợp lệ | luật | ví dụ | ERROR | lỗi chính |
|---|---|---|---|---|---|---|
| TYPE | 12 | 12 | 57 | 36 | 0 | — |
| SOUND | 18 | 18 | 56 | 45 | 0 | (WARN nguồn `local:` hợp lệ) |
| CUT | 14 | 12 | 49 | 35 | 2 | cut.j-cut-l-cut, cut.match-cut: YAML lỗi do ngoặc kép lồng trong `supports: "…"Hi there"…"` |
| MOTION | 11 | 11 | 118 | 42 | 41 | rules.yaml là mapping (easing_table…) không phải list; mục easing thiếu value/unit/rule_type/evidence_level/card (40); README frontmatter lỗi YAML |
| RADAR | 16 | 0 | 40 | 26 | 17 | cả 16 thẻ thiếu "## 1. Tóm tắt 1 câu"; 1 thẻ when_not_to_use rỗng |
| PIPELINE | 10 | 10 | 40 | 22 | 0 | — |

### 3.B Đo nhịp — `tools/shot-lengths/shot_lengths.py` (thẻ workflow.shot-length-measurement)
QUAN SÁT (L3): video thử 12,32 s @25, 9 cut đã biết (gồm cut khó: đỏ→gradient, xám 0x20→0x2a, game-of-life chuyển động mạnh). Ngưỡng 10 (mặc định): P 1,00 / R 0,78; **ngưỡng 5: P 1,00 / R 0,89**; ngưỡng 2–3: P 0,90 / R 1,00; MAE 0 frame. Cut xám→xám điểm 3,5 nằm dưới nhiễu chuyển động 5,0 → không ngưỡng nào tách hết. 0,44 s/lần.
QUAN SÁT (L2): BBB 20 s 1080p H.264 qua **proxy ProRes bằng ffmpeg Remotion** (Topaz không giải mã H.264) → 6 cut, contact sheet 7 ô đều khác nhau; recall chưa kiểm (không có cut thật). 3,9 s.

### 3.C Whisper — `tools/whisper-test/whisper_words.py` (thẻ workflow.whisper-local-transcript)
QUAN SÁT (L3): harvard.MP3 23,48 s EN, large-v3-turbo, CPU i5-12400F 12 luồng: nạp 5,9 s + **transcribe 23,5 s (RTF 1,00)**; 43 từ, 6 câu, khớp Harvard list 1 trừ 1 từ; SRT 1 từ/cue + SRT câu + JSON.
**SỰ CỐ AN TOÀN (L3):** lần thử đầu bằng CLI `--model large-v3-turbo --model_dir <models của owner>` → whisper báo checksum lệch và "re-downloading"; mã nguồn mở file model ở chế độ ghi → có thể **ghi đè model 1,6 GB của owner**. Tiến trình bị dừng trước khi ghi; đã kiểm file model không đổi (1 617 941 637 byte, sửa lần cuối 2026-11-13 14:19:44). Script cũ đã rút lại; công cụ mới nạp model bằng đường dẫn file (không kiểm checksum, không tải).

### 3.D Transcript → rough cut — `tools/rough-cut/` (thẻ workflow.transcript-to-rough-cut)
QUAN SÁT (L3): áp luật CUT (lead 0,06, tail 0,17/0,24, lặng ≥ 0,35; natural 0,7/0,3/1,2) lên harvard.words.json → tight 6 đoạn bỏ 28,5 %; natural 5 đoạn bỏ 26,9 %; kiểm tay in/out đúng luật; xuất CSV + EDL CMX3600. Luật vẫn L1 (owner-preference).

### 3.E Font tiếng Việt — `tools/vi-font-check/` (gói 2 script TYPE)
QUAN SÁT (L3): đọc cmap file local, không mạng/không cài: 15/15 font khớp kết quả TYPE LAB; .ttc báo lỗi rõ. **Phát hiện:** ảnh mẫu GDI+ vẽ được cả glyph mà Jost không có (fallback font) → ảnh mẫu không dùng để kết luận đủ dấu.

### 3.F Safe box 9:16 — `tools/safe-box/safe_box_check.py`: self-test 7/7 (số hộp từ thẻ TYPE, L1–L2).
### 3.G Thiết kế (L0–L1, chưa chạy): auto-zoom từ log click (schema log JSONL + output JSON, thuật toán theo thẻ MOTION); kf.jsx easing token → KeyframeEase (công thức MOTION; ví dụ tính tay khớp bảng ae_out/ae_in của MOTION).
### 3.H Skill: `skills-proposal/` — cấu trúc `agent-skills/<skill>/SKILL.md + rules.yaml + reference/ + scripts/ + tests/`, theo đúng định dạng skill owner đang dùng (viet-roughcut-capcut); 2 bản nháp: rough-cut-from-transcript, caption-style-house.

## 4. Evidence
- `notes/benchmarks.csv` (bảng test chuẩn §4: input, steps, expected, actual, time, pass/fail).
- Vault `D:\r&d OpenClaw\EDITING LAB\06_PIPELINE\2026-12-11_cycle02-workflow-cards\` (có _MANIFEST.md): video thử + truth + shots/scores/summary, contact sheet 2 video, vi-font-check.json, ảnh mẫu font, transcript harvard (SRT từ/câu, JSON, run.json), cut-list tight/natural + EDL.
- Corpus + validation-report.md: `C:\Users\V2-M4\RND-EDITING\_staging\corpus\`.

## 5. Reproduction instructions
Xem `tools/README.md` (lệnh nhanh + môi trường + security review). Thứ tự cho agent: (1) test_build_corpus.py → 21/21; (2) build_corpus.py; (3) shot_lengths.py --make-test rồi đo với --truth --sweep; (4) whisper_words.py; (5) rough_cut_from_words.py; (6) vi-font-check.js; (7) safe_box_check.py --self-test.

## 6. Software & plugin requirements
Có sẵn, không cài gì: Python 3.12.16 portable (PyYAML), venv-vision (whisper 20250625, torch 2.15.0+cpu), Node v24, PowerShell 5.1, ffmpeg 8.1 Topaz (scdet, select, tile), ffmpeg n7.1 Remotion (decoder H.264, prores_ks). Đề xuất cài của lượt 1 vẫn giữ (ffmpeg full: decoder H.264 + drawtext → bỏ được bước proxy).

## 7. Practical applications
- Director: chạy build_corpus.py cuối mỗi lượt; chỉ dùng thẻ valid=true để train; gửi validation-report.md cho lab.
- CUT/RADAR: đo ASL/median reel tham chiếu (codec H.264 → --proxy-ffmpeg).
- Agent: transcript → cut-list EDL tự động; QC font Việt + safe box + loudness trước xuất.
- Thẻ: **10 thẻ workflow** (tất cả hợp lệ), 40 luật, 22 ví dụ.

## 8. Limitations & unresolved questions
- NOT RUN: kf.jsx (owner cấm AE); adapter auto-zoom (chưa có bản quay + log hợp lệ); nhập EDL vào Premiere/Resolve; Whisper tiếng Việt/PhoWhisper; shot-lengths trên reel IG/TikTok thật (chưa có file hợp lệ trong Vault); loudness trên mp4 thật.
- Recall của scdet trên video thật chưa đo (cần danh sách cut thật của 1 reel).
- Builder chỉ kiểm cấu trúc, không kiểm mức bằng chứng có xứng không; heuristic "từ mơ hồ" báo cả trích dẫn.
- Whisper: 1 lần chạy, 1 file EN; RTF có thể khác khi máy bận.
- Vì sao file model whisper của owner lệch checksum: chưa rõ (không đụng file).

## 9. Handoffs
| Cho ai | Việc |
|---|---|
| THE DIRECTOR | (1) Chạy lại `build_corpus.py` khi các lab sửa xong (0,5 s). (2) Báo owner sự cố whisper CLI có thể ghi đè `models\whisper\large-v3-turbo.pt` — đề nghị mọi lab/skill chỉ nạp model bằng đường dẫn; owner kiểm vì sao checksum lệch. (3) Xem đề xuất skills-proposal/ và hỏi owner: skill repo là lõi không phụ thuộc NLE, giữ song song skill CapCut hiện có? |
| CUT LAB | Sửa YAML 2 thẻ cut.j-cut-l-cut, cut.match-cut (ngoặc kép lồng trong supports → dùng nháy đơn bên ngoài). Có công cụ shot_lengths.py (+ proxy cho H.264). |
| MOTION LAB | Làm phẳng rules.yaml thành list luật nguyên tử (mỗi mục id/value/unit/rule_type/evidence_level/source/card; bảng easing có thể để file riêng easing-table.yaml); sửa frontmatter README; đặt status. Đã có kf.jsx bản thiết kế dùng công thức của MOTION để review. |
| RADAR | Thêm "## 1. Tóm tắt 1 câu" cho 16 thẻ; điền when_not_to_use thẻ bị rỗng. |
| TYPE LAB | Đã gói 2 script thành vi-font-check (local, không mạng) — kết quả khớp 15/15; lưu ý ảnh mẫu GDI+ dùng fallback nên không chứng minh đủ dấu. |
| SOUND LAB | Measure-Loudness.ps1 vẫn cần 1 mp4 thật để chạy T8. |
