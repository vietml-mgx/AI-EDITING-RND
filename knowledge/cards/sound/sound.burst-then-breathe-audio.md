---
id: sound.burst-then-breathe-audio
title: "Nhịp 'nổ rồi thở' — phần âm thanh: 1 cử chỉ tiếng cho cả chùm cắt, rồi để nhạc thở theo bar"
category: sound
lab: SOUND LAB
version: 1
date: 2026-12-11
software: [any-nle]
difficulty: intermediate
evidence_level: L1
rule_type: creator-specific
tags: [burst, pacing, hook, music-sync, whoosh, flash, short-form, trend]
applies_to: [short-form-9x16, brand-bts, fashion-film, talking-head]
inputs: [locked-cut, burst-frames, music-bpm, voice-gaps]
outputs: [sfx-cues, music-edit-points]
related: [sound.music-first-bpm-grid, sound.sfx-density-limit, sound.silence-before-hit, sound.jl-cut-audio-lead, cut.hook-burst-then-hold]
sources:
  - {url: "local: radar/research/watchlist.md (SIGNAL 'nổ rồi thở', score 64)", title: "RADAR watchlist", accessed: 2026-12-11, supports: "chùm cắt 2-6 frame + chớp trắng/âm bản/whip, rồi giữ 2-3 s; 3 creator độc lập; CUT sở hữu, SOUND lo SFX"}
  - {url: "D:/claude/05_kho-ref/085_qmike-proper-londoner-bts-phim-cat-theo-nhip/DNA.md", title: "Owner DNA 085 (@qmike, IG DdtZOy4IYW8)", accessed: 2026-12-11, supports: "6 macro cut trong 2,2 s (6-18 f/cut) rồi giữ ~2,0-2,3 s/shot; ~114 BPM ƯỚC LƯỢNG, owner KHÔNG nghe tiếng"}
  - {url: "D:/claude/05_kho-ref/_BAO-CAO-hoc-reel-IG-2026-11-12.md §126", title: "Owner báo cáo học reel IG", accessed: 2026-12-11, supports: "086: 12 cut trong 2,3 s rồi title khổng lồ"}
  - {url: "local: cut-lab/research/2026-12-11_cycle01-visual-storytelling/README.md (handoff SOUND)", title: "CUT LAB lượt 1", accessed: 2026-12-11, supports: "DW4RO3nDZOB: burst 3,72-5,12 s nằm trọn trong khoảng lặng lời 3,52-4,80 s"}
  - {url: "https://zellahq.com/blog/how-many-sound-effects-is-too-many-in-a-video/", title: "Zella", accessed: 2026-12-11, supports: "chuỗi âm ngắn đều đặn bị nghe thành pattern/nền"}
---

# sound.burst-then-breathe-audio

## 1. Tóm tắt 1 câu
Chùm cắt rất ngắn (2–18 frame/cut) nhận **một** cử chỉ âm thanh liên tục (riser/whoosh-roll/nhạc khoá beat) **không SFX theo từng cut**, kết thúc bằng **1 hit/flash tại frame shot "thở"**; trong đoạn thở (2–3 s ≈ 1 bar) chỉ còn nhạc + giọng, không SFX.

## 2. when_to_use
- Hook hoặc chuyển phần có chùm ≥ 4 cut trong ≤ 2,5 s rồi một shot giữ ≥ 2 s.
- Burst nằm trong khoảng ngừng của lời (như DW4RO3nDZOB).

## 3. when_not_to_use
- Burst trùng câu nói (tiếng cut đè giọng) → dời burst vào khoảng lặng lời (việc của CUT) hoặc bỏ SFX hoàn toàn.
- Video không có nhạc khoá beat và không có lời → cân nhắc chỉ dùng tiếng diegetic (vật, máy ảnh) theo từng hành động.

## 4. parameters
| tên | giá trị | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| burst_cut_length | 2–6 (RADAR) / 6–18 (085) | frame | 30 | L1 | RADAR, owner 085 |
| burst_total | 2,2–2,3 | s | — | L1 (085, 086) | owner |
| hold_shot | 2,0–3,0 (≈ 1 bar ở 100–120 BPM) | s | — | L1 | RADAR, 085 |
| sfx_per_burst | 1 cử chỉ + 1 hit cuối | cue | — | L0 (suy từ luật mật độ owner) | lab |
| per-cut sfx | KHÔNG | — | — | L1 (owner 0,5 s rule + zella pattern) | |
| hit_at | frame đầu shot thở (hoặc flash trắng) | frame | — | L0 | lab |
| hold_sfx | 0 | cue | — | L0 | lab |
| voice_gap_fit | burst nằm trọn trong khoảng lặng lời | — | — | L1 (CUT đo 1 reel) | CUT |
| bar @114 BPM (085, ước lượng) | 2,105 | s | — | L0 (BPM chưa nghe) | owner 085 |

## 5. steps
1. Lấy frame đầu/cuối burst và frame đầu shot thở từ CUT.
2. Kiểm burst nằm trong khoảng lặng lời; nếu không → báo CUT (handoff), không đặt SFX đè lời.
3. Chọn cử chỉ: (a) nhạc có fill/roll khoá beat (ưu tiên), hoặc (b) riser/whoosh-roll dài bằng burst, kết thúc tại frame thở.
4. Đặt 1 hit (hoặc flash: camera flash/shutter) tại frame đầu shot thở; mức theo tầng (hit ≤ 3 lần/video).
5. Trong shot thở: xoá mọi SFX; nhạc chạy tiếp; nếu có giọng, J-cut giọng vào trước hình 0,3 s (CUT quan sát).
6. Đặt độ dài shot thở bằng 1 bar nếu cắt theo nhạc (tra bảng BPM).

## 6. qc_checks
- Đếm cue SFX trong burst = 0 (ngoài cử chỉ) + 1 hit.
- Không có cue SFX trong shot thở.
- Hit trên downbeat ±1 f.

## 7. failure_modes
- Mỗi cut trong burst 1 whoosh → 6–12 SFX trong 2 s → "súng máy". Sửa: 1 cử chỉ.
- Thở nhưng vẫn rải tick/pop → mất tương phản. Sửa: 0 SFX.
- Burst đè câu nói → giọng bị cắt nhịp. Sửa: CUT dời burst vào khoảng lặng.

## 8. examples
1. @qmike 085: 6 macro cut 4,83–7,03 s, rồi giữ ~2,1 s/shot → nhạc ~114 BPM (ước lượng): hold ≈ 1 bar (2,105 s). Quyết định: burst theo beat/nửa beat của nhạc, hit tại 7,03 s. (owner L1 + lab suy L0)
2. @photovirus._ 086: 12 cut trong 2,3 s rồi title khổng lồ → 1 whoosh-roll 2,3 s + 1 impact khi title đứng. (giả định từ mô tả owner)
3. @ant.lon DW4RO3nDZOB: burst 3,72–5,12 s nằm trong khoảng lặng lời 3,52–4,80 s; giọng câu kế vào trước mặt ~0,3 s → burst không cần SFX đè lời; J-cut 0,3 s. (CUT đo, L1)

## 9. observed_vs_inferred
- QUAN SÁT: cấu trúc hình (RADAR, owner, CUT) — L1, chưa ai nghe tiếng của 3 reel.
- SUY ĐOÁN (L0): toàn bộ quyết định âm thanh (1 cử chỉ, hit ở shot thở, 0 SFX khi thở). Cần đo audio reel thật (đang chờ chính sách tải của owner).
- 114 BPM của 085 là ước lượng từ khoảng cách cut, owner ghi rõ "không nghe tiếng".
- Envato gợi ý (KHÔNG tải): Camera Flash (WistanSound) https://elements.envato.com/camera-flash-35LBE74 ; Glitch Whoosh (Diplodo) https://elements.envato.com/glitch-whoosh-LYXQ8GF ; Transition Movement Glitch (Intro-Boom) https://elements.envato.com/transition-movement-glitch-5JSM6EY ; Shutter Flash (GameChestAudio) https://elements.envato.com/shutter-flash-YVUEA9F .
