---
id: typography.caption-single-word
title: "Phụ đề 1 từ (single-word caption) ở ngực, đổi theo âm tiết"
category: typography
lab: TYPE LAB
version: 2
date: 2026-12-11
software: [premiere-pro, capcut, after-effects-2025+, remotion]
difficulty: beginner
evidence_level: L2
rule_type: creator-specific
tags: [caption, single-word, word-by-word, timing, 9x16, antlon]
applies_to: [short-form-9x16, talking-head]
inputs: [transcript-word-timestamps, footage, face-position]
outputs: [caption-layers, caption-timing-list]
related: [typography.house-type-system, typography.color-pop-active-word, typography.caption-chunking-mode, typography.safe-zone-9x16]
sources:
  - {url: "https://www.instagram.com/ant.lon/", title: "@ant.lon reels R01, R02, R09, R10, R11 (R&D 001 frames)", accessed: 2026-12-11, supports: "1 từ / lần, vị trí ngực, nhịp đổi 0,1–0,3 s"}
  - {url: "file:///C:/Users/V2-M4/RND-EDITING/cut-lab/research/2026-12-11_cycle01-visual-storytelling/03-breakdown-DRueeCuDI01.md", title: "CUT LAB: luồng IG @ant.lon = 25 fps (requestVideoFrameCallback, 70 frame)", accessed: 2026-12-11, supports: "đổi frame theo 25 fps"}
  - {url: "https://helpx.adobe.com/premiere/desktop/add-text-images/insert-captions/create-single-word-captions.html", title: "Adobe — Create single word captions (helpx cập nhật 2026-08-18)", accessed: 2026-12-11, supports: "Premiere có sẵn phụ đề 1 từ"}
  - {url: "https://raw.githubusercontent.com/vargHQ/skills/main/caption-styles/references/_shared-caption-craft.md", title: "vargHQ shared caption craft", accessed: 2026-12-11, supports: "cỡ single-word 5,7–7,8 % H; single word chỉ cho hook; gộp từ < 8 frame @30; sync 1–2 frame sớm"}
  - {url: "file:///D:/claude/05_kho-ref/119_bhavya-curve-text-3d-track-ae/DNA.md", title: "Bhavya tutorial: Premiere Transcribe → Single Word", accessed: 2026-12-11, supports: "quy trình Premiere Single Word"}
---

# Phụ đề 1 từ (single-word caption)

## 1. Tóm tắt 1 câu
Hiện **một từ một lần** ở **ngực (y 55–62 % H)**, đổi đúng lúc âm tiết bắt đầu (sớm 1–2 frame), mỗi từ đứng **0,10–0,30 s**; từ nhấn to 2,5–3× và có trạng thái vào ngắn (không phải hard cut thuần).

## 2. when_to_use
- Talking-head 9:16 lời dày (≥ 2,5 từ/s) theo style @ant.lon / style nhà owner.
- Hook 0–3 s, punchline, clip ≤ 20 s theo beat (vargHQ: đây là vùng an toàn của single-word).

## 3. when_not_to_use
- Video > 60 s cần người xem hiểu trọn câu, phỏng vấn, khoá học → dùng group 2–5 từ hoặc phrase 5–12 từ (vargHQ; nghiên cứu eye-tracking: chế độ từng từ làm người xem nhìn chữ ~90 % thời gian).
- Số, tên riêng, giá, bước hướng dẫn → không tách 1 từ (vargHQ, L1).
- Mặt người nằm ở y 55–62 % H → dời khối chữ xuống dưới cằm.
- Nền sáng không thể làm tối → caption trắng mất tương phản.

## 4. parameters
| tên | giá trị | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| số từ / lần | 1 | từ | — | L2 | R&D 001 (5 reel) |
| thời gian đứng / từ | 0,10–0,30 s = **3–8 f @25** = 3–9 f @30 | s / frame | 25 & 30 | L2 (đính chính fps) | R&D 001 + CUT LAB 25 fps |
| vị trí tâm khối | y 55–62 % H (1056–1190 px trên 1920) | % H | — | L2 | owner + R&D 001; CUT LAB đo neo 50–56 % (DW4RO3nDZOB) |
| cỡ bậc nhỏ (từ thường) | ≈ 2 % H (≈ 38 px) | % H | — | L1 (K-2) | owner + R&D 001 xem lại |
| cỡ bậc to (từ đơn nổi bật) | ≈ 6–8 % H | % H | — | L2 (R&D 001 xem lại + vargHQ 5,7–7,8 %) | idem |
| từ nhấn | 2,5–3 × bậc nhỏ | lần | — | L2 | owner + R&D 001 |
| trạng thái vào | 1 trạng thái ngắn (mờ hoặc màu) ≤ 0,07–0,20 s = 2–5 f @25 = 2–6 f @30 | s | 25 & 30 | L1 (K-1) | R&D 001 xem lại 3 strip |
| đổi từ so với âm | sớm 1–2 frame (33–67 ms @30; 40–80 ms @25) | frame | 25 & 30 | L1 (vargHQ trích ITU-R BT.1359) | vargHQ |
| từ quá ngắn | < 8 f @30 (0,27 s) → gộp vào từ sau (khuyến nghị vargHQ; @ant.lon thì không gộp) | s | 30 | L1 | vargHQ |
| khoảng lặng ngắt trang | ≥ 250 ms (owner, Remotion) / ≈ 400 ms (Remotion createTikTokStyleCaptions) | ms | — | L1 | owner KC; vargHQ |

### Đính chính ghi vào thẻ (theo QC lượt 1)
- **K-1:** R&D 001 ghi "không thấy animation vào/ra — hard cut". **Sai một phần.** Xem lại dense strip R01/R09/R10: từ nhỏ có **1 trạng thái vào ngắn** (mờ hoặc có màu, ≤ 1 mẫu strip = 2–5 f @25), không thấy dịch chuyển vị trí. Câu đúng: "vào gần như cắt, có 1 trạng thái chuyển ngắn". Mức L1.
- **K-2:** R&D 001 ghi cap height ≈ 3–4 % H. Xem lại: có **2 bậc** — bậc nhỏ ≈ 2 % H (khớp owner), bậc từ đơn to ≈ 6–8 % H. R&D 001 đã gộp 2 bậc (suy đoán L0). Mức L1 (đo bằng mắt trên ô 200×356 px).
- **fps:** R&D 001 ghi "3–9 frame/từ (@30fps)" nhưng số gốc đo bằng giây trên luồng 25 fps → đổi đúng là 3–8 f @25.

## 5. steps
1. Lấy word timestamps (Premiere: Text → Transcribe → Create captions → Captioning Preferences → Layout = **Single Word**; CapCut: Auto captions; Remotion/Whisper: word-level).
2. Sửa chính tả transcript, giữ nguyên lời, viết thường.
3. Với mỗi từ: in = onset − 1 frame (nếu onset − 1 < out của từ trước thì in = out từ trước); out = in của từ kế.
4. Gắn nhãn bậc: từ thường → bậc nhỏ ≈ 2 % H (style nhà) hoặc ≥ 3,5 % H (khi ưu tiên đọc được, TL-5 MỞ); từ nhấn → 2,5–3×; từ đơn nổi bật → 6–8 % H.
5. Đặt tâm khối ở y 55–62 % H; nếu bbox mặt giao vùng này → hạ xuống ngay dưới cằm.
6. Thêm trạng thái vào 2–5 f @25 (opacity 0→100 hoặc color-pop), không trượt vị trí với bậc nhỏ.
7. Xuất; chạy qc_checks.

## 6. qc_checks
- 100 % từ có in ≤ onset âm và in ≥ onset − 3 frame.
- Không từ nào đứng < 3 f @25 (0,12 s) trừ khi lời thật sự nhanh hơn; báo số từ < 3 f.
- Tâm khối ∈ [0,55; 0,62] × H; bbox ∩ bbox mặt = 0.
- Không từ nào là số / tên riêng bị cắt giữa (ví dụ "40" và "triệu" có thể tách; "Nguyễn Văn" không tách nếu áp luật vargHQ).
- Chữ nằm trong vùng an toàn nền tảng (typography.safe-zone-9x16).

## 7. failure_modes
- Đổi từ trễ âm thanh > 45 ms → người xem thấy lệch → dời in sớm 1–2 frame.
- Dùng số frame @30 trên timeline 25 fps → nhịp chậm 20 % → luôn quy đổi theo giây.
- Bậc nhỏ 2 % H khó đọc trên điện thoại (BBC: line height 3,9–4,5 % H) → hỏi owner (TL-5); không tự đổi trong video của owner.
- Caption che mặt khi người cúi đầu → kiểm bbox mỗi từ, không chỉ frame đầu.

## 8. examples
1. Lời "here's an easy way" (R09 @0,00–0,47 s) → 4 từ, mỗi từ ≈ 0,1 s (≈ 3 f @25); "Here's" oversized + color-pop. Lý do: hook, lời nhanh (R&D 001, L2).
2. Video phỏng vấn 3 phút cho khoá học → **không** dùng 1 từ; dùng phrase 5–12 từ. Lý do: vargHQ + eye-tracking (L1).
3. Số "40 triệu" trong câu → hiện "40 triệu" cùng lúc, không tách. Lý do: vargHQ "never show numbers one word at a time" (L1; owner chưa có luật riêng — hypothetical).

## 9. observed_vs_inferred
- Quan sát (L2): 1 từ/lần, vị trí ngực, nhịp 0,1–0,3 s (5 reel @ant.lon; CUT LAB đo neo 50–56 % ở reel khác).
- Quan sát (L1): trạng thái vào ngắn; 2 bậc cỡ (mắt, ô nén).
- Suy đoán (L0): creator dựng trên timeline 25 fps (CUT LAB suy từ số nguyên 8-3-3-4-5 trên luồng 25 fps).
- REPLICATE: NOT PERFORMED (owner: no AE).
