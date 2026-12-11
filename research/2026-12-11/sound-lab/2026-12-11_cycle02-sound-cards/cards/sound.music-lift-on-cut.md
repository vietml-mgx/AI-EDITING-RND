---
id: sound.music-lift-on-cut
title: "Nhạc nhấc lên đúng cú cắt nhấn (không VO): +~5 dB short-term ở khoảnh khắc cam kết"
category: sound
lab: SOUND LAB
version: 1
date: 2026-12-11
software: [any-nle]
difficulty: intermediate
evidence_level: L1
rule_type: creator-specific
tags: [music, energy, hard-cut, saas, launch-video, no-voiceover]
applies_to: [saas-promo, product-launch, brand-film]
inputs: [music-track-with-sections, locked-cut, key-moment-frame]
outputs: [music-edit-points, volume-automation]
related: [sound.music-first-bpm-grid, sound.silence-before-hit, sound.music-under-voice-ducking]
sources:
  - {url: "https://cutsheet.studio/launch-videos/linear-diffs-launch-video-2026", title: "Cutsheet: Linear Diffs launch video (2026), phân tích shot-by-shot", accessed: 2026-12-11, supports: "nhạc phẳng dưới guided steps, 'jumps' khi hard cut tới macro nút Submit review ở 25,3 s; loudness envelope +5,1 dB ở 25 s; không VO; 11 shot / ~52 s"}
  - {url: "local: motion-lab/research/2026-12-11_cycle01-keyframe-taste/recipes/05_saas-ui-motion-thu-thap.md", title: "MOTION LAB handoff", accessed: 2026-12-11, supports: "chuyển phát hiện +5,1 dB cho SOUND LAB"}
---

# sound.music-lift-on-cut

## 1. Tóm tắt 1 câu
Trong phim sản phẩm không lời, giữ nhạc **phẳng** suốt đoạn giải thích rồi cho nhạc **nhảy lên ~+5 dB (short-term) đúng frame hard cut** vào khoảnh khắc cam kết (nút chính được bấm) — dùng phần nhạc (section change/drop) chứ không chỉ kéo fader.

## 2. when_to_use
- Phim launch/promo SaaS không VO, có một hành động "cam kết" (Submit, Buy, Publish).
- Nhạc có section chuyển (build → drop) gần khoảnh khắc đó.

## 3. when_not_to_use
- Có VO đang nói ở frame đó (luật duck thắng).
- Đã dùng hit lớn trong 2 s quanh đó (chọn 1: hit hoặc lift).

## 4. parameters
| tên | giá trị | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| lift | +5,1 (đo của bên thứ ba trên 1 phim) | dB (loudness envelope) | — | L1 | cutsheet |
| position | đúng frame hard cut vào macro shot | frame | — | L1 | cutsheet |
| pre-lift section | phẳng (không build) trong ~10 s | s | — | L1 (15,0–25,3 s phẳng) | cutsheet |
| method | edit nhạc để downbeat của section mới trùng cut (music-first) | — | — | L0 | lab |
| automation fallback | +4…+6 dB trong 1–2 f nếu không có section | dB | 30 | L0 | lab |

## 5. steps
1. Đánh dấu frame của hành động cam kết (cut vào macro nút).
2. Tìm section change/downbeat mạnh của nhạc; edit nhạc (cắt trên bar) để downbeat đó rơi đúng frame cut.
3. Giữ đoạn trước "phẳng": không riser lớn; nhạc chỉ chạy.
4. Đo Short-term LUFS 3 s trước và 3 s sau cut: chênh mục tiêu +4…+6 LU.
5. Nếu nhạc không có section phù hợp: automation +5 dB trong 1–2 f ở cut, giữ ≥ 2 s.

## 6. qc_checks
- ΔShort-term (sau − trước) = +4…+6 LU.
- Bước nhảy trùng frame cut ±1 f.
- Integrated toàn phim vẫn đạt −14 ± 0,5 (lift không làm vượt TP).

## 7. failure_modes
- Lift bằng fader giữa câu nhạc → nghe như lỗi mix. Sửa: edit theo bar.
- Build to trước lift → mất tương phản (xem sound.silence-before-hit).

## 8. examples
1. Linear Diffs: 15,0–25,3 s guided review nhạc phẳng → 25,3 s hard cut tới macro "Submit review" → nhạc +5,1 dB. (cutsheet, L1)
2. Demo SaaS 30 s không VO, bấm "Publish" ở 18 s → edit nhạc để drop rơi 18 s, đo ΔS = +5 LU. (giả định)

## 9. observed_vs_inferred
- QUAN SÁT (bên thứ ba, 1 phim): +5,1 dB tại 25 s, cut 25,3 s. Lab chưa nghe/đo phim (không tải YouTube/X theo chính sách).
- SUY ĐOÁN: khoảng +4…+6 và cách thực hiện bằng edit nhạc (L0).
