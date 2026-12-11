# Knowledge Index

Corpus cho AI editing agent của Việt. Mỗi thẻ theo [docs/CARD_SCHEMA.md](../docs/CARD_SCHEMA.md). Học theo [docs/LEARNING_MINDSET.md](../docs/LEARNING_MINDSET.md).
Bản gộp máy đọc: [datasets/cards.all.jsonl](../datasets/cards.all.jsonl) · luật: [rules/rules.all.yaml](../rules/rules.all.yaml) · ví dụ: [datasets/examples.all.jsonl](../datasets/examples.all.jsonl).

Evidence: L0 giả thuyết · L1 1 nguồn · L2 ≥2 nguồn khớp · L3 đã dựng/đo thật · L4 đã dùng trong dự án thật của Việt.

## cut (12)

| Thẻ | Loại | Mức | Tiêu đề |
|---|---|---|---|
| [cut.burst-then-breathe](cards/cut/cut.burst-then-breathe.md) | creator-specific | L2 | Nh?p n? r?i th?: xen c?m c?t d�y v?i m?t shot gi? l�u trong to�n video |
| [cut.eye-trace-9x16](cards/cut/cut.eye-trace-9x16.md) | universal | L2 | Eye-trace qua nh�t c?t tr�n khung d?c 9:16 |
| [cut.fast-to-feel-hold-to-understand](cards/cut/cut.fast-to-feel-hold-to-understand.md) | creator-specific | L2 | C?t nhanh d? C?M, gi? l�u d? HI?U |
| [cut.hold-vs-cut](cards/cut/cut.hold-vs-cut.md) | universal | L1 | Khi n�o gi? c?nh thay v� c?t |
| [cut.hook-burst-then-hold](cards/cut/cut.hook-burst-then-hold.md) | creator-specific | L2 | Hook: c?m shot 3-8 frame r?i m?t shot d?u d�i g?p �3 l?n |
| [cut.j-cut-l-cut](cards/cut/cut.j-cut-l-cut.md) | universal | L1 | J-cut / L-cut: ti?ng di tru?c ho?c ? l?i sau h�nh |
| [cut.match-cut](cards/cut/cut.match-cut.md) | universal | L1 | Match cut v� chu?i graphic match: n?i hai shot b?ng m?t di?m neo chung |
| [cut.rough-cut-house-rules](cards/cut/cut.rough-cut-house-rules.md) | owner-preference | L1 | C?t th� talking-head theo lu?t nh�: lead / tail / ngu?ng l?ng / beat |
| [cut.rule-of-six-vertical](cards/cut/cut.rule-of-six-vertical.md) | universal | L2 | Rule of Six (Murch) �p cho reel d?c 9:16 |
| [cut.shot-size-by-sentence-role](cards/cut/cut.shot-size-by-sentence-role.md) | owner-preference | L1 | D?i c? khung theo vai c?a c�u (kh�ng theo th? t? xen k?) |
| [cut.shot-size-escalation](cards/cut/cut.shot-size-escalation.md) | universal | L1 | Leo thang c? c?nh: r?ng \x1a trung \x1a c?n theo cu?ng d?, v� l�i d? th? |
| [cut.static-anchor-text-fast-cuts](cards/cut/cut.static-anchor-text-fast-cuts.md) | universal | L2 | Ch? d?ng y�n khi c?t nhanh: di?m nh�n c? d?nh qua chu?i c?t |

## motion (11)

| Thẻ | Loại | Mức | Tiêu đề |
|---|---|---|---|
| [motion.apple-style-pacing](cards/motion/motion.apple-style-pacing.md) | creator-specific | L1 | Nh?p ki?u Apple cho phim s?n ph?m/SaaS: m?t th? n?i, nh?p hai c?c, 2 easing |
| [motion.auto-zoom-from-click-log](cards/motion/motion.auto-zoom-from-click-log.md) | genre-convention | L1 | Auto-zoom t? log click/cursor (thu?t to�n cho AI agent, kh�ng c?n ngu?i) |
| [motion.cursor-click-choreography](cards/motion/motion.cursor-click-choreography.md) | genre-convention | L1 | Con tr? v� c� click trong demo d?ng l?i (cursor choreography) |
| [motion.easing-library-bezier-ae](cards/motion/motion.easing-library-bezier-ae.md) | universal | L2 | Thu vi?n easing: cubic-bezier \x1d After Effects influence/speed, token Material 3 / Carbon / Fluent / Apple |
| [motion.house-timing-enter-hold-exit](cards/motion/motion.house-timing-enter-hold-exit.md) | owner-preference | L1 | Nh?p nh�: VAO bung - GI? tr�i - RA tang t?c (UI element trong video MG) |
| [motion.linear-style-launch-film](cards/motion/motion.linear-style-launch-film.md) | creator-specific | L2 | Launch film ki?u Linear: UI d?ng l?i tr�n m?t ph?ng nghi�ng, DOF n�ng, camera tr�i ch?m, c?t c?ng |
| [motion.liquid-glass-panel](cards/motion/motion.liquid-glass-panel.md) | genre-convention | L1 | Panel k�nh (frosted / Liquid Glass) cho UI SaaS: d?ng native v� c�ch v�o/ra |
| [motion.overshoot-pop-limit](cards/motion/motion.overshoot-pop-limit.md) | universal | L2 | Overshoot / POP: gi?i h?n theo % quang du?ng (d? xu?t 102,4 % cho pop 70\x1a100) thay v� scale 108 % |
| [motion.screen-recording-smooth-zoom](cards/motion/motion.screen-recording-smooth-zoom.md) | genre-convention | L2 | Smooth zoom tr�n b?n quay m�n h�nh (ki?u Screen Studio), d?ng tay |
| [motion.stagger-build-on](cards/motion/motion.stagger-build-on.md) | universal | L2 | Stagger / build-on: nhi?u ph?n t? UI v�o theo th? t? d?c |
| [motion.zoom-transition-cut-at-velocity-peak](cards/motion/motion.zoom-transition-cut-at-velocity-peak.md) | genre-convention | L2 | Zoom transition: d?n expo-in v�o v?t c?t, bung expo-out sau c?t, c�ng hu?ng (d?c t? template Mixkit) |

## sound (18)

| Thẻ | Loại | Mức | Tiêu đề |
|---|---|---|---|
| [sound.burst-then-breathe-audio](cards/sound/sound.burst-then-breathe-audio.md) | creator-specific | L1 | Nh?p 'n? r?i th?' - ph?n �m thanh: 1 c? ch? ti?ng cho c? ch�m c?t, r?i d? nh?c th? theo bar |
| [sound.jl-cut-audio-lead](cards/sound/sound.jl-cut-audio-lead.md) | universal | L2 | J-cut / L-cut b?ng �m thanh: ti?ng di tru?c ho?c ? l?i sau h�nh |
| [sound.loudness-delivery-targets](cards/sound/sound.loudness-delivery-targets.md) | owner-preference | L2 | M?c loudness khi xu?t theo n?n t?ng (integrated LUFS + true peak) |
| [sound.music-first-bpm-grid](cards/sound/sound.music-first-bpm-grid.md) | universal | L2 | Music-first: ch?t BPM tru?c, quy d?i beat/bar sang frame ? 24/25/30 fps |
| [sound.music-lift-on-cut](cards/sound/sound.music-lift-on-cut.md) | creator-specific | L1 | Nh?c nh?c l�n d�ng c� c?t nh?n (kh�ng VO): +~5 dB short-term ? kho?nh kh?c cam k?t |
| [sound.music-under-voice-ducking](cards/sound/sound.music-under-voice-ducking.md) | owner-preference | L1 | Nh?c du?i gi?ng: duck 8-12 dB, do du?c d? duck th?t |
| [sound.sfx-density-limit](cards/sound/sound.sfx-density-limit.md) | owner-preference | L1 | M?t d? SFX: t?i da 1 SFX n?i b?t m?i 0,5 s, v� tr?n t?ng theo d? d�i video |
| [sound.sfx-level-tiers](cards/sound/sound.sfx-level-tiers.md) | owner-preference | L1 | Ba t?ng m?c SFX: hit -3,7 dB / whoosh -16 dB / UI -17 dB (so v?i gi?ng+nh?c) |
| [sound.sfx-peak-alignment](cards/sound/sound.sfx-peak-alignment.md) | universal | L2 | Can D?NH c?a SFX v�o frame s? ki?n, kh�ng can d?u file |
| [sound.sfx-stack-riser-hit](cards/sound/sound.sfx-stack-riser-hit.md) | genre-convention | L2 | SFX stack: riser v�o hit (cu?i hook, drop, CTA) |
| [sound.sfx-stack-swipe-whip](cards/sound/sound.sfx-stack-swipe-whip.md) | owner-preference | L1 | SFX stack: swipe / whip pan |
| [sound.sfx-stack-text-pop](cards/sound/sound.sfx-stack-text-pop.md) | owner-preference | L1 | SFX stack: ch? pop v�o (1 pop cho c? c?m ch?) |
| [sound.sfx-stack-ui-click](cards/sound/sound.sfx-stack-ui-click.md) | owner-preference | L1 | SFX stack: UI click trong quay m�n h�nh / motion SaaS |
| [sound.sfx-stack-zoom-punch-in](cards/sound/sound.sfx-stack-zoom-punch-in.md) | owner-preference | L1 | SFX stack: zoom punch-in v�o t? quan tr?ng |
| [sound.sfx-visible-cause-only](cards/sound/sound.sfx-visible-cause-only.md) | universal | L2 | SFX ch? d?t khi c� nguy�n nh�n nh�n th?y tr�n h�nh |
| [sound.silence-before-hit](cards/sound/sound.silence-before-hit.md) | genre-convention | L1 | Kho?ng l?ng tru?c c� hit / drop (drop-out) |
| [sound.sound-bridge](cards/sound/sound.sound-bridge.md) | universal | L2 | Sound bridge: d�ng ti?ng (ambience, SFX, nh?c, l?i) n?i hai c?nh |
| [sound.true-peak-limiter-oversampled](cards/sound/sound.true-peak-limiter-oversampled.md) | universal | L3 | Dua b?n mix l�n -14 LUFS m� kh�ng vu?t -1 dBTP: gain + limiter c� oversampling |

## story (2)

| Thẻ | Loại | Mức | Tiêu đề |
|---|---|---|---|
| [story.first-3s-information-control](cards/story/story.first-3s-information-control.md) | universal | L1 | 3 gi�y d?u: ch?n suspense, surprise ho?c open loop - v� h?n gi? tr? |
| [story.pre-cut-question-set](cards/story/story.pre-cut-question-set.md) | universal | L0 | B? 4 c�u h?i tru?c m?i nh�t c?t: Bi?t - C?m - Ch? - D?i |

## trend (16)

| Thẻ | Loại | Mức | Tiêu đề |
|---|---|---|---|
| [trend.apple-clean-liquid-glass-ui](cards/trend/trend.apple-clean-liquid-glass-ui.md) | genre-convention | L1 | UI / SaaS animation ki?u Apple-clean v� liquid glass |
| [trend.burst-then-breathe](cards/trend/trend.burst-then-breathe.md) | genre-convention | L1 | Nh?p n? r?i th?: ch�m c?t 1-6 frame + ch?p tr?ng / �m b?n / whip, r?i gi? 2-3 s |
| [trend.creator-ant-lon](cards/trend/trend.creator-ant-lon.md) | creator-specific | L2 | H? so creator: @ant.lon (Antonio Loncarevic) |
| [trend.creator-arsacre5](cards/trend/trend.creator-arsacre5.md) | creator-specific | L2 | H? so creator: @arsacre5 (Ali (Arsacre)) |
| [trend.creator-editbymmh](cards/trend/trend.creator-editbymmh.md) | creator-specific | L2 | H? so creator: @editbymmh (Metro Media House Edits) |
| [trend.creator-editlobby](cards/trend/trend.creator-editlobby.md) | creator-specific | L2 | H? so creator: @editlobby (Edit Lobby) |
| [trend.creator-emax-films](cards/trend/trend.creator-emax-films.md) | creator-specific | L2 | H? so creator: @emax.films (Maxim Eremenko (Emax Films)) |
| [trend.creator-kkasnoreal](cards/trend/trend.creator-kkasnoreal.md) | creator-specific | L2 | H? so creator: @kkasnoreal (kasno (Kult Studios)) |
| [trend.creator-mr-k-videography](cards/trend/trend.creator-mr-k-videography.md) | creator-specific | L1 | H? so creator: @mr.k.videography (Micah Klinger) |
| [trend.creator-refinedmotion](cards/trend/trend.creator-refinedmotion.md) | creator-specific | L2 | H? so creator: @refinedmotion_ (Philipp Kies (Refined Motion)) |
| [trend.creator-snipzy-ae](cards/trend/trend.creator-snipzy-ae.md) | creator-specific | L1 | H? so creator: @snipzy.ae (Snipzy - Social Content Studio) |
| [trend.creator-taion-aiwork](cards/trend/trend.creator-taion-aiwork.md) | creator-specific | L1 | H? so creator: @taion_aiwork (TaiOn (To�n) - AI Worker) |
| [trend.graphic-match-cut-chain](cards/trend/trend.graphic-match-cut-chain.md) | genre-convention | L1 | Chu?i match cut theo h�nh (graphic match, v?t kho� v? tr� v� c?, rotating match cut) |
| [trend.mixed-sans-serif-italic-line](cards/trend/trend.mixed-sans-serif-italic-line.md) | genre-convention | L1 | M?t d�ng ch? tr?n sans v� serif nghi�ng (t? nh?n d?i sang serif italic) |
| [trend.real-to-ai-world](cards/trend/trend.real-to-ai-world.md) | genre-convention | L1 | Th?t n?i AI: gi? ngu?i th?t, d?i th? gi?i b?ng AI (video-to-video, m?i c�u m?t b?i c?nh, greybox \x1a AI) |
| [trend.spatial-text-in-scene](cards/trend/trend.spatial-text-in-scene.md) | genre-convention | L2 | Ch? g?n v�o kh�ng gian: ch? sau ngu?i, ch? cong quanh d?u, ch? n?m tr�n m?t ph?ng trong c?nh |

## typography (12)

| Thẻ | Loại | Mức | Tiêu đề |
|---|---|---|---|
| [typography.caption-chunking-mode](cards/typography/typography.caption-chunking-mode.md) | universal | L1 | Ch?n ch? d? caption: 1 t? / c?m 2-5 t? / c�u 5-12 t? + ch?n t? kho� |
| [typography.caption-single-word](cards/typography/typography.caption-single-word.md) | creator-specific | L2 | Ph? d? 1 t? (single-word caption) ? ng?c, d?i theo �m ti?t |
| [typography.color-pop-active-word](cards/typography/typography.color-pop-active-word.md) | creator-specific | L2 | Color-pop khi t? v�o + m�u t? dang n�i (active word) |
| [typography.curved-text-3d-track](cards/typography/typography.curved-text-3d-track.md) | creator-specific | L1 | Ch? cong 3D b�m ngu?i (3D camera track + text on path) - quy tr�nh ref 119 |
| [typography.house-type-system](cards/typography/typography.house-type-system.md) | owner-preference | L1 | H? ch? nh� (house type system) cho talking-head 9:16 c?a owner |
| [typography.kinetic-captions-mixed-font](cards/typography/typography.kinetic-captions-mixed-font.md) | creator-specific | L1 | Kinetic captions mixed-font ki?u ohneis / Versely / vargHQ |
| [typography.random-flicker-reveal](cards/typography/typography.random-flicker-reveal.md) | universal | L2 | Random Flicker Reveal: ky t? hi?n ng?u nhi�n v� nh?p nh�y |
| [typography.safe-zone-9x16](cards/typography/typography.safe-zone-9x16.md) | universal | L2 | V�ng an to�n ch? 9:16 (Meta Reels/Stories, TikTok, YouTube Shorts) |
| [typography.serif-italic-accent](cards/typography/typography.serif-italic-accent.md) | genre-convention | L2 | Serif nghi�ng l�m di?m nh?n trong c�u sans (mixed-font emphasis) |
| [typography.space-anchored-text](cards/typography/typography.space-anchored-text.md) | genre-convention | L2 | Ch? g?n v�o kh�ng gian (world-locked text): ch?n tracker theo c?nh |
| [typography.text-behind-subject](cards/typography/typography.text-behind-subject.md) | genre-convention | L2 | Ch? sau ch? th? (text behind subject) - Premiere Object Mask / CapCut / AE Roto Brush |
| [typography.vietnamese-font-selection](cards/typography/typography.vietnamese-font-selection.md) | universal | L3 | Ch?n font c� ti?ng Vi?t + c�ch ki?m kh�ng c?n c�i font |

## workflow (10)

| Thẻ | Loại | Mức | Tiêu đề |
|---|---|---|---|
| [workflow.auto-zoom-click-log-pipeline](cards/workflow/workflow.auto-zoom-click-log-pipeline.md) | genre-convention | L1 | Pipeline auto-zoom t? log click: d?nh d?ng log \x1a do?n zoom JSON \x1a keyframe (THI?T K?) |
| [workflow.corpus-build-and-validate](cards/workflow/workflow.corpus-build-and-validate.md) | universal | L3 | Bi�n d?ch + ki?m th? k? thu?t th�nh corpus train agent (build_corpus.py) |
| [workflow.easing-token-to-ae-keyframes](cards/workflow/workflow.easing-token-to-ae-keyframes.md) | universal | L1 | Easing token (cubic-bezier) \x1a KeyframeEase After Effects b?ng kf.jsx (THI?T K?, chua ch?y) |
| [workflow.loudness-measurement](cards/workflow/workflow.loudness-measurement.md) | universal | L3 | Do loudness b?n xu?t (Integrated LUFS, True Peak, LRA, Short-term max) b?ng script |
| [workflow.safe-box-9x16-check](cards/workflow/workflow.safe-box-9x16-check.md) | universal | L2 | Ki?m t? d?ng bbox ch? trong v�ng an to�n 9:16 (ads / organic) |
| [workflow.shot-length-measurement](cards/workflow/workflow.shot-length-measurement.md) | universal | L3 | Do nh?p c?t (shot length / ASL) b?ng ffmpeg scdet |
| [workflow.transcript-to-rough-cut](cards/workflow/workflow.transcript-to-rough-cut.md) | owner-preference | L3 | Transcript c� m?c t? \x1a cut-list c?t th� theo lu?t nh� (lead 0,06 / tail 0,17-0,24 / l?ng � 0,35 s) |
| [workflow.vietnamese-font-check](cards/workflow/workflow.vietnamese-font-check.md) | universal | L3 | Ki?m font c� d? ch? ti?ng Vi?t (cmap) + ?nh m?u, kh�ng c�i font |
| [workflow.web-data-collection-for-labs](cards/workflow/workflow.web-data-collection-for-labs.md) | universal | L3 | Thu th?p d? li?u web cho lab: search song song \x1a fetch \x1a transcript \x1a ki?m ch�o \x1a log ngu?n |
| [workflow.whisper-local-transcript](cards/workflow/workflow.whisper-local-transcript.md) | universal | L3 | Transcript c� m?c t?ng t? b?ng Whisper local (CPU) - an to�n v?i model d�ng chung |

## typography — học từ project: 10 preset Olaf Motion (L3, dựng lại trùng 100 % pixel)

Skill đi kèm: [agent-skills/text-preset-study-and-rebuild](../agent-skills/text-preset-study-and-rebuild/SKILL.md) · expression đầy đủ: [references](../research/2026-12-11/director/2026-12-11_cycle02-director-olaf-rebuild/references/)

| Thẻ | Loại | Mức |
|---|---|---|
| [typography.olaf-text-preset-system](cards/typography/typography.olaf-text-preset-system.md) | universal | L3 |
| [typography.olaf-apple-slide](cards/typography/typography.olaf-apple-slide.md) | creator-specific | L3 |
| [typography.olaf-pop-squash](cards/typography/typography.olaf-pop-squash.md) | creator-specific | L3 |
| [typography.olaf-focus-in](cards/typography/typography.olaf-focus-in.md) | creator-specific | L3 |
| [typography.olaf-shimmer-sweep](cards/typography/typography.olaf-shimmer-sweep.md) | creator-specific | L3 |
| [typography.olaf-gravity-drop](cards/typography/typography.olaf-gravity-drop.md) | creator-specific | L3 |
| [typography.olaf-3d-flip](cards/typography/typography.olaf-3d-flip.md) | creator-specific | L3 |
| [typography.olaf-keyword-highlight](cards/typography/typography.olaf-keyword-highlight.md) | creator-specific | L3 |
| [typography.olaf-wave-loop](cards/typography/typography.olaf-wave-loop.md) | creator-specific | L3 |
| [typography.olaf-gradient-flow](cards/typography/typography.olaf-gradient-flow.md) | creator-specific | L3 |
| [typography.olaf-stretch-slide](cards/typography/typography.olaf-stretch-slide.md) | creator-specific | L3 |

## Nghiên cứu quan sát (trước khi có chuẩn thẻ)

| Ngày | Bài | Mức | Ghi chú |
|---|---|---|---|
| 2026-12-11 | [Creator typography @ant.lon (R&D 001)](typography/2026-12-11_antlon-creator-typography/README.md) | L0–L2 | Có đính chính: 25 fps, Bebas Neue thiếu dấu tiếng Việt |
