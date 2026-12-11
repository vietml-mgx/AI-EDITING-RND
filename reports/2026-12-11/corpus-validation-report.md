# Validation report — corpus thẻ kỹ thuật

Sinh lúc 2026-12-11T04:08:51+07:00 bởi `build_corpus.py`. Gốc `C:/Users/V2-M4/RND-EDITING`, mẫu `2026-12-11_cycle02-*`.
Schema: `_shared/CARD_SCHEMA.md`. ERROR = vi phạm schema (thẻ chưa hợp lệ để train); WARN = nên sửa; INFO = trạng thái.

**Tổng:** 81 thẻ, 81 hợp lệ (0 ERROR); 360 luật; 206 ví dụ; 0 ERROR; 11 WARN.

Phân bố evidence_level (thẻ): L0=1, L1=36, L2=35, L3=9, L4=0

## Theo bài nộp

| Lab | Bài nộp | status | thẻ | hợp lệ | luật | ví dụ | ERROR | WARN |
|---|---|---|---|---|---|---|---|---|
| cut-lab | 2026-12-11_cycle02-story-cards | submitted | 14 | 14 | 49 | 35 | 0 | 0 |
| motion-lab | 2026-12-11_cycle02-motion-cards | submitted | 11 | 11 | 118 | 42 | 0 | 2 |
| pipeline-engineer | 2026-12-11_cycle02-workflow-cards | submitted | 10 | 10 | 40 | 22 | 0 | 1 |
| radar | 2026-12-11_cycle02-trend-cards | submitted | 16 | 16 | 40 | 26 | 0 | 0 |
| sound-lab | 2026-12-11_cycle02-sound-cards | submitted | 18 | 18 | 56 | 45 | 0 | 5 |
| type-lab | 2026-12-11_cycle02-type-cards | submitted | 12 | 12 | 57 | 36 | 0 | 3 |

## Mã lỗi gặp nhiều nhất

| mã | mức | số lần |
|---|---|---|
| W-VAGUE-WORDS | WARN | 9 |
| W-RELATED-UNKNOWN | WARN | 2 |

## cut-lab — 2026-12-11_cycle02-story-cards

Không có lỗi/cảnh báo.

## motion-lab — 2026-12-11_cycle02-motion-cards

### `2026-12-11_cycle02-motion-cards/cards/motion.auto-zoom-from-click-log.md`
- **WARN** `W-VAGUE-WORDS` — Từ mơ hồ (thay bằng số/điều kiện nếu không phải trích dẫn): smooth, snappy

### `2026-12-11_cycle02-motion-cards/cards/motion.house-timing-enter-hold-exit.md`
- **WARN** `W-VAGUE-WORDS` — Từ mơ hồ (thay bằng số/điều kiện nếu không phải trích dẫn): smooth


## pipeline-engineer — 2026-12-11_cycle02-workflow-cards

### `2026-12-11_cycle02-workflow-cards/cards/workflow.corpus-build-and-validate.md`
- **WARN** `W-VAGUE-WORDS` — Từ mơ hồ (thay bằng số/điều kiện nếu không phải trích dẫn): clean, mượt, smooth, đẹp


## radar — 2026-12-11_cycle02-trend-cards

Không có lỗi/cảnh báo.

## sound-lab — 2026-12-11_cycle02-sound-cards

### `2026-12-11_cycle02-sound-cards/cards/sound.jl-cut-audio-lead.md`
- **WARN** `W-VAGUE-WORDS` — Từ mơ hồ (thay bằng số/điều kiện nếu không phải trích dẫn): mượt
- **WARN** `W-RELATED-UNKNOWN` — related `cut.j-cut` không có trong corpus lần chạy này

### `2026-12-11_cycle02-sound-cards/cards/sound.loudness-delivery-targets.md`
- **WARN** `W-VAGUE-WORDS` — Từ mơ hồ (thay bằng số/điều kiện nếu không phải trích dẫn): clean

### `2026-12-11_cycle02-sound-cards/cards/sound.sfx-stack-text-pop.md`
- **WARN** `W-VAGUE-WORDS` — Từ mơ hồ (thay bằng số/điều kiện nếu không phải trích dẫn): clean
- **WARN** `W-RELATED-UNKNOWN` — related `type.static-anchor-text` không có trong corpus lần chạy này


## type-lab — 2026-12-11_cycle02-type-cards

### `2026-12-11_cycle02-type-cards/cards/typography.color-pop-active-word.md`
- **WARN** `W-VAGUE-WORDS` — Từ mơ hồ (thay bằng số/điều kiện nếu không phải trích dẫn): mượt

### `2026-12-11_cycle02-type-cards/cards/typography.kinetic-captions-mixed-font.md`
- **WARN** `W-VAGUE-WORDS` — Từ mơ hồ (thay bằng số/điều kiện nếu không phải trích dẫn): đẹp

### `2026-12-11_cycle02-type-cards/cards/typography.text-behind-subject.md`
- **WARN** `W-VAGUE-WORDS` — Từ mơ hồ (thay bằng số/điều kiện nếu không phải trích dẫn): smooth

