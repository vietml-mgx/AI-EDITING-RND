---
name: caption-style-house
description: "Dựng phụ đề/chữ theo hệ chữ nhà cho video 9:16 (font, cỡ theo % chiều cao, vị trí, 1 từ/cue, color-pop) và tự kiểm font tiếng Việt + vùng an toàn trước khi xuất. Dùng khi cần caption cho reel/short; không dùng cho phụ đề phim 16:9 dài (dùng chuẩn BBC/Netflix)."
argument-hint: "<words.srt hoặc words.json> [--platform organic|ads-union] [--fps 25]"
version: 1
cards: [typography.house-type-system, typography.caption-single-word, typography.caption-chunking-mode, typography.color-pop-active-word, typography.safe-zone-9x16, typography.vietnamese-font-selection, workflow.vietnamese-font-check, workflow.safe-box-9x16-check]
min_evidence: L1
owner_preference_rules: [typography.house.font_count, typography.house.font_info, typography.house.font_emotion, typography.house.case, typography.house.small_text_pct_h, typography.house.big_text_pct_h]
status: DRAFT (proposal, not in repo)
---

# caption-style-house (DRAFT)

## Khi dùng / không dùng
- Dùng: reel/short 9:16 có lời, cần caption theo style nhà.
- Không dùng: phim 16:9 dài, phụ đề dịch (chuẩn khác); khách có brand font riêng (thay rule font, giữ các bước QC).

## Đầu vào
- Transcript mốc từ (words.json / words.srt từ workflow.whisper-local-transcript).
- Nền tảng đích + có chạy ads không.

## Bước
1. Chọn chế độ: 1 từ/cue (typography.caption-single-word) hoặc cụm (typography.caption-chunking-mode) theo thẻ TYPE.
2. Font: lấy từ typography.house.* ; nếu thay font → `scripts/vi-font-check.js <font>` phải PASS 0/178 (rule workflow.vifont.pass_missing_chars) + xem ảnh mẫu.
3. Cỡ/vị trí/case/màu: theo typography.house.* (số trong rules.yaml, không chép tay).
4. Xuất layout.json (bbox lớn nhất mỗi layer) → `scripts/safe_box_check.py layout.json` với platform đích; FAIL → dời theo px báo.
5. Render thử 3 frame (đầu, giữa, CTA) để người xem.

## Luật áp dụng
typography.house.* (L1 owner), typography.caption.* (L1–L2), workflow.safebox.* (L1–L2), workflow.vifont.* (L3).
⚠ Luật frame của TYPE: số gốc là giây — quy đổi theo fps dự án (QC lượt 1 của Director).

## QC
- 100 % layer chữ cần đọc PASS safe box cho platform đích.
- Font PASS 0/178; không tofu.
- Không cue nào < 2 f @25 (style nhà) — kiểm trên words.srt.

## Lỗi hay gặp
Font thiếu dấu (Jost, Bebas Neue…); lockup trên cùng nằm trong vùng ads bị che; tin ảnh mẫu GDI+ (fallback che lỗi).

## Test
vi-font-check: 15 font TYPE LAB (khớp 15/15); safe_box_check --self-test 7/7.
