# AI-EDITING-RND

> **Mục đích duy nhất:** dữ liệu để **AI học edit** — Việt dùng repo này để train editing agent của mình.
> Repo **private**. Nội dung do đội 7 agent R&D (OpenClaw) tạo, THE DIRECTOR duyệt, Việt duyệt trước khi push.

## Tư duy học (đọc trước tiên)

**Luôn học từ MINDSET và PROJECT, không học qua hình ảnh.** Với mỗi ref: xem khung hình 1 lượt → học project thật (After Effects / Premiere / template, preset) → dựng lại từ project trống 1 lượt → ghi nhớ thành thẻ kèm mindset → áp dụng vào dự án thật của Việt.
Chi tiết: [docs/LEARNING_MINDSET.md](docs/LEARNING_MINDSET.md).

## Bài học mẫu (làm theo cái này trước)

**10 preset chữ Olaf Motion → "Việt Mỏi Lưng"** — ví dụ đầy đủ của tư duy học: xem ref → đọc ngược project → dựng lại từ project trống → so khớp pixel (10/10 trùng) → ghi thẻ. Bắt đầu từ [agent-skills/text-preset-study-and-rebuild/SKILL.md](agent-skills/text-preset-study-and-rebuild/SKILL.md).

## Agent dùng repo này thế nào

| Thư mục | Dùng để |
|---|---|
| [`agent-skills/`](agent-skills/) | Skill agent nạp thẳng (SKILL.md + scripts). Có: **text-preset-study-and-rebuild** (đã chạy thật, kèm script + 10 preset Olaf), bản nháp rough-cut-from-transcript, caption-style-house |
| [`knowledge/cards/`](knowledge/INDEX.md) | **92 thẻ kỹ thuật** (cut, story, typography, motion, sound, trend, workflow) — mỗi thẻ 1 kỹ thuật, frontmatter chuẩn, khi nào dùng / không dùng, thông số có đơn vị, các bước, cách tự kiểm |
| [`rules/`](rules/) | **455 luật nguyên tử** (YAML) + luật gốc về cách học — dùng cho planner / validator |
| [`datasets/`](datasets/) | `cards.all.jsonl` (mỗi thẻ 1 dòng, cho RAG/train), `examples.all.jsonl` (**226 ví dụ** tình huống → quyết định → lý do), `cards-index.json` |
| [`taste/`](taste/README.md) | Gu riêng của Việt (thẻ loại owner-preference) — tách khỏi nguyên tắc chung |
| [`evals/`](evals/README.md) | Bài kiểm agent (đang xây) |
| [`tools/`](tools/) | Công cụ đã chạy thử: build_corpus (kiểm + biên dịch corpus), shot_lengths (đo nhịp cắt), whisper_words, rough_cut, vi-font-check, safe-box |
| [`owner-kb/`](owner-kb/) | Kho kiến thức gốc của Việt (D:\claude + D:\EDITOR-THOIDAIMOI), đã lọc phần riêng tư và tài sản có license |
| [`repos/`](repos/README.md) | 32 repo bên thứ ba dạng **git submodule** (chỉ con trỏ, giữ license gốc) |
| [`research/`](research/) | Bài nghiên cứu gốc của từng lab (để truy nguồn) |
| [`reports/`](reports/) | Báo cáo tổng hợp + QC từng vòng |
| [`docs/`](docs/) | LAB_STANDARD, CARD_SCHEMA, LEARNING_MINDSET, OWNER_KNOWLEDGE_MAP |
| [`labs/`](labs/) | Định nghĩa 7 agent (AGENTS.md, SOUL.md) |
| `vault/` | 🔒 Memory / error log / feedback log của Việt — **mã hoá age**, chỉ Việt giải mã được |

Lấy cả repo kèm submodule: `git clone --recurse-submodules --shallow-submodules <url>` (nặng, ≈ 1,5 GB) hoặc chỉ lấy repo cần: `git submodule update --init --depth 1 repos/<tên>`.

## Mức bằng chứng

L0 giả thuyết · L1 một nguồn · L2 ≥ 2 nguồn độc lập khớp · L3 đã dựng lại / đo thật · L4 đã dùng trong dự án thật của Việt và được chấp nhận. Agent **không** được coi L0–L1 là chân lý.

## Đội lab

THE DIRECTOR · TYPE LAB · MOTION LAB · CUT LAB (visual storytelling) · SOUND LAB · RADAR · PIPELINE ENGINEER — quy trình 7 bước DISCOVER → COLLECT → ANALYZE → REPLICATE → DOCUMENT → REPORT → PUBLISH ([docs/LAB_STANDARD.md](docs/LAB_STANDARD.md)).

## Không có trong repo

Template / preset / font / SFX có license (Envato, Mixkit…), ảnh cắt từ reel của creator khác, video/audio, memory và hội thoại riêng của Việt (chỉ ở dạng mã hoá trong vault), danh sách file trên máy.

## License

Tài liệu: CC BY 4.0 (LICENSE-DOCS) · code tự viết: MIT (LICENSE) · repo bên thứ ba: theo license riêng của từng repo · vault: riêng tư.
