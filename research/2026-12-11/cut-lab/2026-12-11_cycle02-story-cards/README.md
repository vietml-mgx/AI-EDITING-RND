---
title: "Bộ thẻ visual storytelling + nhịp cắt cho AI editing agent (lượt 2)"
lab: CUT LAB
date: 2026-12-11
category: cut
software: [any-nle; công thức cho Premiere / Resolve / CapCut, chưa kiểm phiên bản; After Effects KHÔNG dùng]
technique: 14 thẻ theo CARD_SCHEMA + rules.yaml + examples.jsonl + QC creator khác
difficulty: beginner–advanced (ghi trong từng thẻ)
application: [short-form 9:16, talking-head, testimonial, tutorial, saas-promo]
status: submitted
evidence_level: "L2 (đo frame 2 reel @ant.lon, nguyên văn Murch/Hitchcock, abstract Smith & Henderson) · L1 (luật owner, hướng dẫn nền tảng, kkasnoreal đo bằng máy chưa soát mắt) · L0 (quy tắc đề xuất của CUT LAB)"
---

# CUT LAB — Lượt 2 (vòng R&D 02): thẻ cho AI editing agent

> Lần chạy trước bị dừng giữa chừng (lỗi nhà cung cấp mô hình). Lần này dùng lại dữ liệu thô trong notes/ (websearch_r2_batch1.json, webfetch_r2_research.json, scan_kkasnoreal_DacoIn1s4Hj_raw.json). Không tìm lại từ đầu, không mở browser.
> **REPLICATE: NOT PERFORMED (owner: no AE).**

## 1. Nội dung
| File | Nội dung |
|---|---|
| cards/ (14 thẻ) | cut.rough-cut-house-rules · cut.hook-burst-then-hold · cut.burst-then-breathe · cut.fast-to-feel-hold-to-understand · cut.static-anchor-text-fast-cuts · cut.shot-size-by-sentence-role · story.pre-cut-question-set · cut.rule-of-six-vertical · story.first-3s-information-control · cut.shot-size-escalation · cut.eye-trace-9x16 · cut.hold-vs-cut · cut.j-cut-l-cut · cut.match-cut |
| rules.yaml | 49 luật nguyên tử (value, unit, rule_type, evidence_level, source, card) |
| examples.jsonl | 35 quyết định cắt situation → decision → reason, tất cả từ nguồn thật (0 giả định) |
| sources.md | 3 reel + 11 nguồn framework/nghiên cứu + 8 nguồn nghề/nền tảng + kho owner |
| notes/kkasnoreal_DacoIn1s4Hj_analysis.md · notes/pacing_kkasnoreal_DacoIn1s4Hj.csv | QC: đo creator khác + kiểm 25 fps |

## 2. Phân loại rule_type (cho agent)
- **universal:** static-anchor-text, pre-cut-question-set, rule-of-six-vertical, first-3s-information-control, shot-size-escalation, eye-trace-9x16, hold-vs-cut, j-cut-l-cut, match-cut (nguyên lý; các con số bên trong có thể là L0).
- **owner-preference:** rough-cut-house-rules, shot-size-by-sentence-role.
- **creator-specific (@ant.lon):** hook-burst-then-hold, burst-then-breathe, fast-to-feel-hold-to-understand (số đo); nguyên lý "cảm/hiểu" là giả thuyết L0.

## 3. QC lượt 1 đã sửa gì
1. **README đúng khung** (frontmatter + mục) thay vì trang mục lục; nội dung chuyển thành thẻ theo CARD_SCHEMA.
2. **Thêm creator khác:** @kkasnoreal DacoIn1s4Hj — 20 shot (tập chặt), ASL 2.47 s, trung vị 2.10 s, min 3 f (0.13 s), max 151 f (6.29 s); **burst mở KHÔNG lặp lại** (shot mở 6.29 s), mẫu đỉnh–thung lũng lặp lại yếu (max/min ~50×). L1 (máy dò, chưa soát mắt).
3. **Kiểm 25 fps:** Instagram phục vụ kkasnoreal ở 23.998 fps → không ép mọi reel về 25 → ủng hộ giả thuyết @ant.lon dựng 25/50 fps (L1). TYPE LAB nên quy đổi theo giây ×25.
4. Burst-then-hold hạ từ "khái quát" xuống **creator-specific** (có phản ví dụ).

## 4. Năm phát hiện mới
1. Hook burst-then-hold **không phải chuẩn short-form**: creator khác mở bằng 1 shot 6.29 s (L1).
2. Instagram giữ fps nguồn (24 vs 25) → số frame đo trên luồng IG dùng được làm số frame timeline gốc khi ra số nguyên (L1).
3. Smith & Henderson 2008: mối cắt trùng **khởi đầu chuyển động** → tỉ lệ không bị phát hiện tăng từ ~1/4 lên ~1/3 → luật match-on-action cho agent (L2 abstract).
4. "Graphic match" ≠ "match cut": thuật ngữ do Bordwell & Thompson đặt; agent phải ghi rõ loại match (L1).
5. Center framing của Mad Max (2700 shot / 120 phút ≈ ASL 2.67 s): cùng nguyên lý chữ neo ở reel — cắt nhanh được khi điểm nhìn cố định (L1).

## 5. Không làm được
- @editbymmh, @taion_aiwork: không đo (hết thời gian).
- kkasnoreal: chưa soát mắt mối cắt; không có contact sheet (frames/ trống).
- Không trích audio → J/L-cut vẫn L1 (mốc lời Whisper ±0.2 s).
- Chuỗi graphic match: chưa có reel short-form đo ở mức frame; ví dụ là phim kinh điển (L1) + 1 khung scale-up của @ant.lon.
- Không preset nào (không liên quan).

## 6. Handoff (qua THE DIRECTOR)
- **TYPE LAB:** @ant.lon ≈ 25 fps (L1) → quy đổi timing chữ theo giây; card cut.static-anchor-text-fast-cuts có luật lệch frame đổi chữ khỏi frame cắt (≥ 1 f).
- **PIPELINE:** script dò mối cắt (MAD ≥ 20 và ≥ 2.5× trung vị ±4 frame, gộp chớp) → công cụ tạo pacing CSV + kiểm qc_checks của cut.burst-then-breathe; cần thêm bước xuất contact sheet để soát mắt.
- **RADAR:** cần link reel có chuỗi graphic match / match cut thật để CUT LAB đo frame.
- **SOUND LAB:** đo audio dưới burst DW4RO3nDZOB 3.72–5.12 s để nâng J-cut lên L2.
- **Owner:** (1) mảnh A-roll kẹp giữa 2 B-roll 0.6 hay 0.8 s? (2) cho phép trích audio reel công khai?
