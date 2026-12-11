---
id: workflow.easing-token-to-ae-keyframes
title: "Easing token (cubic-bezier) → KeyframeEase After Effects bằng kf.jsx (THIẾT KẾ, chưa chạy)"
category: workflow
lab: PIPELINE ENGINEER
version: 1
date: 2026-12-11
software: [after-effects-2025+, extendscript]
difficulty: advanced
evidence_level: L1
rule_type: universal
tags: [easing, keyframes, after-effects, scripting, design-tokens]
applies_to: [saas-promo, short-form-9x16, youtube-16x9]
inputs: [easing-token-id, selected-keyframes]
outputs: [keyframe-ease, readback-log]
related: [motion.easing-library-bezier-ae, motion.house-timing-enter-hold-exit]
sources:
  - {url: "local: motion-lab/research/2026-12-11_cycle02-motion-cards/rules.yaml", title: "MOTION LAB easing_table + công thức bezier → influence/speed", accessed: 2026-12-11, supports: "token và công thức; influence L2, speed L1"}
  - {url: "https://ae-scripting.docsforadobe.dev/property/property/", title: "AE Scripting Guide — Property.setTemporalEaseAtKey, keyInTemporalEase, keyOutTemporalEase", accessed: 2026-12-11, supports: "API đặt ease theo key"}
  - {url: "https://ae-scripting.docsforadobe.dev/other/keyframeease/", title: "AE Scripting Guide — KeyframeEase(speed, influence)", accessed: 2026-12-11, supports: "influence 0,1–100; speed theo đơn vị thuộc tính / giây"}
---

# Easing token → keyframe AE (thiết kế)

## 1. Tóm tắt 1 câu
Với cặp key (t1,v1)→(t2,v2) và token bezier [x1,y1,x2,y2]: avg = |v2−v1|/(t2−t1); key đầu Outgoing = KeyframeEase(speed = (y1/x1)·avg, influence = x1·100); key sau Incoming = KeyframeEase(speed = ((1−y2)/(1−x2))·avg, influence = (1−x2)·100), kẹp influence vào [0,1; 100] — script `tools/kf-jsx/kf.jsx` làm việc này, CHƯA CHẠY (owner cấm AE).

## 2. when_to_use
- Agent/editor cần áp đúng một đường cong chuẩn nhà (token MOTION) lên nhiều thuộc tính một lần, có số đọc lại để QC.

## 3. when_not_to_use
- Lúc này: owner chưa cho mở AE → chỉ dùng như đặc tả.
- Cần overshoot/lò xo (y > 1) → bezier 2 key không biểu diễn được trong AE; dùng thêm key hoặc expression.
- Thuộc tính spatial cần đường cong không gian (spatial tangent) — script chỉ đổi temporal ease.

## 4. parameters
| tên | giá trị | đơn vị | mức | nguồn |
|---|---|---|---|---|
| out.influence | x1 × 100 | % | L2 (khớp bảng Carbon) | MOTION rules |
| out.speed | (y1/x1) × avg | đơn vị/s | L1 (chưa readback AE) | MOTION rules |
| in.influence | (1 − x2) × 100 | % | L2 | MOTION rules |
| in.speed | ((1 − y2)/(1 − x2)) × avg | đơn vị/s | L1 | MOTION rules |
| ví dụ enter.emphasized [0,05, 0,7, 0,1, 1] | out (14·avg, 5 %); in (0, 90 %) | — | L1 | tính tay = khớp MOTION ae_out/ae_in |
| influence hợp lệ | 0,1–100 | % | L2 | AE Scripting Guide |
| số phần tử KeyframeEase | 1 cho spatial (Position); = số chiều cho Scale/Color | — | L2 | AE Scripting Guide |

## 5. steps
1. Mở comp, chọn ≥ 2 key trên mỗi thuộc tính cần áp.
2. File › Scripts › Run Script File › kf.jsx; nhập id token (ví dụ motion.easing.enter.emphasized).
3. Script tính avg, đặt Out của key trước và In của key sau trong 1 undo group, giữ nguyên In của key đầu và Out của key cuối.
4. Đọc bảng alert (readback speed/influence) và so với bảng tính tay.
5. Ghi RUN-LOG.md + render frame để so với đường cong tham chiếu (LAB_STANDARD §10).

## 6. qc_checks
- Readback influence = tính tay ± 0,1 %.
- Readback speed = tính tay ± 1 %.
- Graph Editor (speed graph): đỉnh tốc độ ở khoảng x1 của token; so 5 frame mẫu với CSS cubic-bezier cùng token (sai lệch ≤ 1 % giá trị).

## 7. failure_modes
| lỗi | dấu hiệu | sửa |
|---|---|---|
| x1 = 0 (token [0,0,0,1]) | chia 0 | script kẹp influence 0,1 và speed 0 |
| Position separated dimensions | ease áp sai | chọn X/Y Position riêng |
| Lưu project trong cùng script | object reference mất hiệu lực | đọc giá trị trước khi save (LAB_STANDARD) |
| avg dùng khoảng cách Euclid cho Scale | Scale các trục khác nhau | tính avg theo từng chiều (cải tiến cần làm) |

## 8. examples
1. Opacity 0→100 trong 0,5 s, token enter.emphasized → avg 200 %/s; Out key1 = (2800 %/s, 5 %), In key2 = (0, 90 %) (tính tay, L1).
2. Position (spatial) 0→300 px trong 0,4 s, token move.apple_standard [0,4, 0, 0,6, 1] → avg 750 px/s; Out = (0, 40 %), In = (0, 40 %) (tính tay, L1).
3. Token có y1 > 1 (overshoot) → không áp; thêm key overshoot theo motion.overshoot-pop-limit (giả định).

## 9. observed_vs_inferred
- REPLICATE: NOT PERFORMED (owner: no AE). Không có readback thật.
- Công thức và token: từ MOTION LAB (influence L2, speed L1). API: đọc AE Scripting Guide (L2 tài liệu).
- Ví dụ 1–2 là tính tay theo công thức.
