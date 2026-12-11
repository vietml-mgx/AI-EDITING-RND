# CARD SCHEMA — thẻ kỹ thuật cho AI editing agent (bắt buộc từ lượt 2)

Mục đích: owner dùng repo để TRAIN AI EDITING AGENT. Mỗi kỹ thuật = 1 file .md, AI phải áp dụng được mà không cần người.

## Tên file
`cards/<category>.<slug>.md` — category ∈ typography | motion | cut | story | sound | workflow | trend. slug: chữ thường, gạch nối.

## Frontmatter (YAML, đủ các khoá)
```yaml
id: cut.hook-burst-then-hold          # duy nhất toàn repo
title: "Hook: chuỗi shot rất ngắn rồi một shot giữ"
category: cut
lab: CUT LAB
version: 1
date: 2026-12-11
software: [any-nle]                    # hoặc [after-effects-2025+, premiere-pro, capcut, davinci-resolve]
difficulty: beginner|intermediate|advanced
evidence_level: L0|L1|L2|L3|L4         # mức của KẾT LUẬN CHÍNH
rule_type: universal|owner-preference|genre-convention|creator-specific
tags: [hook, pacing, short-form, 9x16]
applies_to: [short-form-9x16, youtube-16x9, saas-promo, talking-head, ...]
inputs: [footage, transcript, music]   # AI cần gì để dùng
outputs: [cut-list]                    # AI tạo ra gì
related: [cut.j-cut, type.static-anchor-text]
sources:
  - {url: "https://...", title: "...", accessed: 2026-12-11, supports: "câu nào"}
```

## Thân bài (đúng thứ tự các mục)
1. **Tóm tắt 1 câu** (quy tắc chuyển giao).
2. **when_to_use** — điều kiện cụ thể, đo được.
3. **when_not_to_use** — điều kiện cụ thể.
4. **parameters** — bảng: tên | giá trị / khoảng | đơn vị | fps nếu là frame | mức bằng chứng | nguồn.
5. **steps** — đánh số, mỗi bước một hành động, không mơ hồ.
6. **qc_checks** — cách AI tự kiểm kết quả (đo được: frame, dB, % chiều cao…).
7. **failure_modes** — lỗi hay gặp → cách sửa.
8. **examples** — 2–5 ví dụ: tình huống → quyết định → lý do (ví dụ thật có nguồn + timecode, hoặc ghi "giả định").
9. **observed_vs_inferred** — cái gì đã thấy, cái gì là suy đoán.

## File đi kèm trong folder bài nộp
- `rules.yaml` — luật nguyên tử, ví dụ:
```yaml
- id: cut.silence.min_cut_s
  value: 0.35
  unit: s
  rule_type: owner-preference
  evidence_level: L1
  source: "D:/claude/BO-NAO.md §A4"
  card: cut.rough-cut-rules
```
- `examples.jsonl` — mỗi dòng một JSON: {"id","card","situation","decision","reason","evidence_level"}. CHỈ từ kiến thức đã có nguồn; ví dụ giả định ghi "hypothetical": true.

Không có văn hoa: thay "mượt/đẹp/gọn" bằng số và điều kiện.

## CARD_SCHEMA v2 (2026-12-11, theo tư duy học của Việt)

Thêm 2 khoá frontmatter (bắt buộc cho thẻ mới; thẻ cũ bổ sung ở vòng sau):
```yaml
learning: {stage: 1-5, ref: [...], project_source: [...], rebuild: "...", mindset: "..."}
param_sources: {param: project|rebuild|doc|frames}
```
Đọc `_shared/LEARNING_MINDSET.md`. Thông số chỉ đo từ hình (frames) tối đa L1. Thẻ đạt L3 khi learning.stage ≥ 3 (đã dựng lại từ project trống).
