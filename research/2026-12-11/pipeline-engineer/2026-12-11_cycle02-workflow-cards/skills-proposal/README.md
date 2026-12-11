# Đề xuất đóng gói AGENT SKILL cho repo AI-EDITING-RND (chỉ đề xuất — không đụng repo)

Người viết: PIPELINE ENGINEER, 2026-12-11. Trạng thái: PROPOSAL (Director duyệt → owner duyệt → Director tạo trong repo).

## 1. Vì sao
Thẻ (cards/*.md) là **kiến thức**; skill là **cách dùng kiến thức để làm một việc**. Agent của owner cần một điểm vào ngắn (SKILL.md) nói: khi nào gọi, đầu vào, các bước, script nào chạy, luật nào áp, kiểm QC gì — và chỉ mở thẻ/luật chi tiết khi cần (progressive disclosure).

## 2. Định dạng: theo đúng skill owner đang dùng
Owner đã có skill dạng Claude Code / Agent Skills trong `D:\claude\02_skill\claude-code\` (ví dụ `viet-roughcut-capcut`: frontmatter `name`, `description`, `argument-hint`; thư mục `reference/` và `scripts/`). Đề xuất giữ nguyên quy ước đó để owner dùng lại ngay:

```
agent-skills/
  README.md                      # danh mục skill + phiên bản + mức bằng chứng thấp nhất của luật dùng trong skill
  <skill-name>/
    SKILL.md                     # ≤ 150 dòng: frontmatter + khi dùng/không dùng + đầu vào + bước + QC + lỗi
    rules.yaml                   # TRÍCH từ corpus (rules.all.yaml) chỉ các id skill dùng — sinh tự động, không sửa tay
    reference/                   # bản sao chỉ-đọc các thẻ liên quan (cards/*.md) hoặc link tương đối tới cards/
    scripts/                     # script đã có test (từ research/.../tools/), kèm header chuẩn
    tests/                       # fixture nhỏ (không media có bản quyền) + lệnh chạy test
    CHANGELOG.md
```

Frontmatter SKILL.md (bắt buộc):
```yaml
name: rough-cut-from-transcript          # = tên thư mục, chữ thường-gạch nối
description: "<1–3 câu: làm gì + khi nào gọi; agent dùng câu này để quyết định có mở skill không>"
argument-hint: "<đầu vào khi gọi>"
version: 1
cards: [cut.rough-cut-house-rules, workflow.transcript-to-rough-cut]   # nguồn kiến thức
min_evidence: L1                          # mức thấp nhất trong các luật skill áp dụng → agent biết độ tin
owner_preference_rules: [workflow.roughcut.lead_s, ...]              # luật gu nhà (có thể đổi theo khách)
```

## 3. Quy tắc xây skill từ thẻ
1. Chỉ dùng thẻ `valid: true` trong `_staging/corpus/cards-index.json` (build_corpus.py).
2. rules.yaml của skill sinh từ rules.all.yaml theo danh sách id → luật đổi ở lab thì chạy lại là skill cập nhật.
3. Mỗi bước trong SKILL.md trỏ tới id luật, không chép số (tránh lệch số giữa thẻ và skill). Ngoại lệ: tóm tắt 1 dòng ở đầu.
4. Luật L0/L1 phải được đánh dấu trong SKILL.md ("chưa kiểm") để agent hỏi lại người khi rủi ro cao.
5. Không đưa media/preset/font thương mại vào skill (LAB_STANDARD). Test chỉ dùng file tự tạo hoặc giấy phép mở (ghi license).
6. Skill trùng việc với skill owner đã có (viet-roughcut-capcut, viet-typo-capcut) → skill repo là **lõi không phụ thuộc NLE**; skill CapCut của owner gọi lõi này hoặc giữ nguyên — Director hỏi owner.

## 4. Danh sách skill đề xuất (ưu tiên)
| skill | thẻ nguồn | script có sẵn | mức thấp nhất |
|---|---|---|---|
| rough-cut-from-transcript | cut.rough-cut-house-rules, cut.hold-vs-cut, workflow.whisper-local-transcript, workflow.transcript-to-rough-cut | whisper_words.py, rough_cut_from_words.py | L1 |
| caption-style-house | typography.house-type-system, typography.caption-single-word, typography.color-pop-active-word, typography.safe-zone-9x16, typography.vietnamese-font-selection, workflow.vietnamese-font-check, workflow.safe-box-9x16-check | vi-font-check.js, safe_box_check.py | L1 |
| delivery-qc | workflow.loudness-measurement, sound.loudness-delivery-targets, workflow.safe-box-9x16-check | Measure-Loudness.ps1, safe_box_check.py | L1 |
| reference-pacing-analysis | workflow.shot-length-measurement, cut.burst-then-breathe, cut.hook-burst-then-hold | shot_lengths.py | L2 |
| corpus-validate (cho lab) | workflow.corpus-build-and-validate | build_corpus.py | L3 |

Bản nháp 2 skill mẫu: `rough-cut-from-transcript/SKILL.md`, `caption-style-house/SKILL.md` (cùng thư mục này).
