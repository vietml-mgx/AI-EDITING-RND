---
id: workflow.corpus-build-and-validate
title: "Biên dịch + kiểm thẻ kỹ thuật thành corpus train agent (build_corpus.py)"
category: workflow
lab: PIPELINE ENGINEER
version: 1
date: 2026-12-11
software: [python-3.12.16, pyyaml-6.0]
difficulty: beginner
evidence_level: L3
rule_type: universal
tags: [corpus, validation, schema, training-data, automation]
applies_to: [any]
inputs: [lab-cards-md, rules-yaml, examples-jsonl]
outputs: [cards-index-json, cards-all-jsonl, rules-all-yaml, examples-all-jsonl, validation-report-md]
related: [workflow.web-data-collection-for-labs]
sources:
  - {url: "file:///C:/Users/V2-M4/RND-EDITING/_shared/CARD_SCHEMA.md", title: "CARD_SCHEMA (Director, bắt buộc từ lượt 2)", accessed: 2026-12-11, supports: "khoá frontmatter, 9 mục, rules.yaml, examples.jsonl"}
  - {url: "https://pyyaml.org/wiki/PyYAMLDocumentation", title: "PyYAML documentation (safe_load)", accessed: 2026-12-11, supports: "đọc YAML an toàn, không thực thi tag"}
  - {url: "local: pipeline-engineer/research/2026-12-11_cycle02-workflow-cards/tools/build-corpus/build_corpus.py", title: "build_corpus.py + test_build_corpus.py (21/21 PASS)", accessed: 2026-12-11, supports: "kết quả chạy trong thẻ"}
---

# Biên dịch + kiểm corpus thẻ

## 1. Tóm tắt 1 câu
Chạy `build_corpus.py` (chỉ đọc folder lab, chỉ ghi `_staging/corpus`) để kiểm mọi thẻ theo CARD_SCHEMA — 16 khoá frontmatter, 9 mục đúng thứ tự, evidence_level đúng một giá trị L0–L4, id không trùng, nguồn có url + accessed — và hợp nhất rules/examples; thẻ có ≥ 1 ERROR bị đánh `valid: false` và KHÔNG được dùng để train.

## 2. when_to_use
- Cuối mỗi lượt R&D (sau khi lab nộp) và trước khi Director tổng hợp/publish.
- Khi lab muốn tự kiểm bài trước khi nộp (`--dry-run`, `--glob <tên folder>`).

## 3. when_not_to_use
- Kiểm nội dung đúng/sai, mức bằng chứng có xứng không → việc của Director/QC người.
- Folder không theo CARD_SCHEMA (lượt 1) → sẽ báo toàn lỗi, vô ích.

## 4. parameters
| tên | giá trị | đơn vị | mức | nguồn |
|---|---|---|---|---|
| khoá bắt buộc | id, title, category, lab, version, date, software, difficulty, evidence_level, rule_type, tags, applies_to, inputs, outputs, related, sources | — | L3 | CARD_SCHEMA |
| category hợp lệ | typography, motion, cut, story, sound, workflow, trend | — | L3 | CARD_SCHEMA |
| ERROR (thẻ invalid) | YAML lỗi, thiếu khoá, enum sai, thiếu mục, sai thứ tự mục, id trùng, nguồn thiếu url/accessed, rule/example trỏ card không tồn tại | — | L3 | build_corpus.py |
| WARN | từ mơ hồ (mượt/đẹp/smooth/clean…), related không tìm thấy, thiếu supports, examples ngoài 2–5, example thiếu hypothetical | — | L3 | build_corpus.py |
| test | 21/21 PASS (fixture tự tạo trong thư mục tạm) | — | L3 | test_build_corpus.py |
| thời gian | 0,53 s cho 57 thẻ + 162 luật + 158 ví dụ | s | L3 | đo 03:48 |

## 5. steps
1. `$env:PYTHONIOENCODING='utf-8'; $py='D:\EDITOR-THOIDAIMOI\04_CAI-DAT\tools\python\cpython-3.12.16-windows-x86_64-none\python.exe'`.
2. `& $py tools\build-corpus\test_build_corpus.py` → phải 21/21 PASS.
3. `& $py tools\build-corpus\build_corpus.py` (mặc định quét `2026-12-11_cycle02-*`).
4. Đọc `_staging\corpus\validation-report.md`: bảng theo lab, mã lỗi nhiều nhất, chi tiết theo file.
5. Gửi lỗi về lab qua Director (PIPELINE không sửa file lab).
6. Dùng `cards.all.jsonl` (chỉ dòng valid=true) + `rules.all.yaml` + `examples.all.jsonl` làm dữ liệu train/RAG.

## 6. qc_checks
- Test 21/21 PASS.
- SHA256 mọi file trong folder lab trước = sau khi chạy (đã kiểm lần chạy cuối).
- Tổng thẻ trong report = số file cards/*.md.

## 7. failure_modes
| lỗi | dấu hiệu | sửa |
|---|---|---|
| Ngoặc kép lồng trong flow mapping YAML `supports: "nói "Hi" rồi"` | E-YAML, cả thẻ invalid | dùng nháy đơn ngoài hoặc « » bên trong |
| rules.yaml là mapping nhiều nhóm (easing_table: …) | E-RULES-TYPE | làm phẳng thành list; mỗi mục có id/value/unit/rule_type/evidence_level/source/card |
| Tóm tắt viết dưới tiêu đề H1, không có "## 1." | E-MISSING-SECTION summary | thêm "## 1. Tóm tắt 1 câu" |
| Chạy bằng python không có PyYAML | exit 2 | dùng python portable trong header |

## 8. examples
1. Lần chạy 03:48: 57 thẻ, 53 hợp lệ; CUT 2 thẻ lỗi YAML do ngoặc kép lồng → báo CUT sửa (L3).
2. MOTION rules.yaml là mapping (easing_table) → E-RULES-TYPE; builder vẫn đọc tạm 118 mục để kiểm key → báo MOTION làm phẳng (L3).
3. RADAR thẻ không có "## 1. Tóm tắt" → E-MISSING-SECTION (L3).

## 9. observed_vs_inferred
- QUAN SÁT (L3): mọi lỗi trong ví dụ là từ lần chạy thật; số liệu cuối ở validation-report.md trong _staging/corpus.
- SUY ĐOÁN: các WARN từ mơ hồ nhiều cái là trích dẫn nguồn (hợp lệ) — cần người xem.
