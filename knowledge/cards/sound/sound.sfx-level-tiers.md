---
id: sound.sfx-level-tiers
title: "Ba tầng mức SFX: hit -3,7 dB / whoosh -16 dB / UI -17 dB (so với giọng+nhạc)"
category: sound
lab: SOUND LAB
version: 1
date: 2026-12-11
software: [any-nle]
difficulty: beginner
evidence_level: L1
rule_type: owner-preference
tags: [sfx, levels, mix, hit, whoosh, ui]
applies_to: [short-form-9x16, saas-promo, talking-head, youtube-16x9]
inputs: [sfx-cue-list, mix-bus-level]
outputs: [sfx-gain-per-cue]
related: [sound.sfx-density-limit, sound.music-under-voice-ducking]
sources:
  - {url: "D:/claude/03_memory/CLAUDE-CODE-viet-motion/gu-sfx-viet.md (2026-11-15)", title: "Owner: mức hit -3,7 dB, UI -17 dB, whoosh -16 dB; đuôi sub ≤1,3 s", accessed: 2026-12-11, supports: "3 tầng (owner đo bằng script trên video tự dựng, L1)"}
  - {url: "https://zellahq.com/blog/sound-design-at-cuts-whoosh-impact-riser", title: "Zella", accessed: 2026-12-11, supports: "SFX ≈ -6 dB so với giọng làm mặc định; 'felt more than heard' (BÊN THỨ BA)"}
  - {url: "https://igly.ai/blog/transition-sound-effects-whoosh-pop-riser-timing", title: "Igly", accessed: 2026-12-11, supports: "'A transition sound is punctuation, not a second speaker'"}
---

# sound.sfx-level-tiers

## 1. Tóm tắt 1 câu
Đặt mức SFX theo 3 tầng so với mức giọng+nhạc tại cùng thời điểm: **hit ≈ −3,7 dB** (chỉ cao trào), **whoosh nối ≈ −16 dB**, **UI click/tick/pop ≈ −17 dB**; đuôi sub tối đa 1,3 s.

## 2. when_to_use
- Sau khi đã có danh sách cue lọc mật độ.

## 3. when_not_to_use
- Video không có giọng (nhạc là chính): mốc 0 dB là nhạc; mức tương đối cần nghe lại (chưa có số).
- Tầng "vừa" (tiếng của vật trên hình): owner chưa có số → câu hỏi mở; AI dùng tạm −10 dB và đánh dấu L0.

## 4. parameters
| tên | giá trị | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| hit_level | −3,7 | dB so với giọng+nhạc | — | L1 (owner) | gu-sfx-viet |
| whoosh_level | −16 | dB | — | L1 (owner) | gu-sfx-viet |
| ui_level | −17 | dB | — | L1 (owner) | gu-sfx-viet |
| mid_tier_level | CHƯA CÓ (tạm −10) | dB | — | L0 | câu hỏi mở |
| sub_tail_max | 1,3 | s | — | L1 (owner, lỗi đã gặp) | gu-sfx-viet |
| third_party_default | −6 | dB so với giọng | — | L1 (BÊN THỨ BA) | zella |
| hits_per_video | 1–3 | lần | — | L1 (owner, Recipe 5) | sfx-stacks |

## 5. steps
1. Đo mức giọng+nhạc quanh cue (Momentary LUFS cửa sổ 400 ms).
2. Gán tầng: CTA/drop/từ chốt → hit; chuyển cảnh có chuyển động → whoosh; click/pop/tick → UI.
3. Đặt clip gain SFX sao cho Momentary của riêng SFX = mức giọng+nhạc + offset tầng.
4. Cắt đuôi sub/impact còn ≤ 1,3 s, fade 50–100 ms ở cuối (L0, độ dài fade do lab đề xuất).
5. Đếm hit: > 3 trong một video → hạ cái yếu nhất xuống tầng whoosh hoặc bỏ.

## 6. qc_checks
- Nghe ở 50 % âm lượng: hit vẫn nghe ra; whoosh/UI "cảm" chứ không tách ra rõ.
- Ngay sau hit, chữ đầu của câu kế tiếp vẫn rõ (đuôi ≤ 1,3 s).
- Số hit ≤ 3.

## 7. failure_modes
- Dùng −3,7 dB cho mọi SFX → mọi thứ hét; hit mất nghĩa. Sửa: chỉ hit dùng −3,7.
- Mâu thuẫn số: owner −16/−17 dB vs zella −6 dB so với giọng. Hai cách tính khác mốc (owner: so với giọng+nhạc; zella: so với giọng) và khác gu. AI dùng số owner (owner-preference).
- Đuôi sub dài đè giọng → giọng đục. Sửa: cắt 1,3 s.

## 8. examples
1. CTA cuối reel trùng downbeat → hit 3 lớp tổng −3,7 dB. (owner)
2. Whip pan chuyển phần → whoosh −16 dB. (owner)
3. Click nút trong demo SaaS → −17 dB; chuỗi 4 click giảm dần 1 dB mỗi click (Recipe 3, L0).
4. Impact sau hook có đuôi 2,4 s đè câu "Đây là cách..." → cắt còn 1,3 s, fade 80 ms. (owner lỗi đã gặp)

## 9. observed_vs_inferred
- QUAN SÁT (owner, L1): số −3,7/−16/−17 do owner đo bằng script trên video tự dựng; lab CHƯA đo lại (cần stem).
- SUY ĐOÁN: cách "đặt theo Momentary" ở bước 3 là cách lab chuyển gu thành phép đo; chưa kiểm khớp với cách owner đo.
- CÂU HỎI MỞ: mức tầng "vừa"; mốc tham chiếu khi không có giọng.
