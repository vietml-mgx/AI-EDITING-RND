---
id: typography.curved-text-3d-track
title: "Chữ cong 3D bám người (3D camera track + text on path) — quy trình ref 119"
category: typography
lab: TYPE LAB
version: 1
date: 2026-12-11
software: [premiere-pro, after-effects-2025+]
difficulty: advanced
evidence_level: L1
rule_type: creator-specific
tags: [curve-text, text-on-path, 3d-camera-tracker, single-word-captions, kkasnoreal, barsolmedia, orbit-ring]
applies_to: [short-form-9x16, talking-head, youtube-16x9]
inputs: [footage, transcript]
outputs: [tracked-curved-text-comp]
related: [typography.space-anchored-text, typography.caption-single-word]
sources:
  - {url: "https://www.facebook.com/reel/1878645450244665", title: "Bhavya — 3D Curved text effect tutorial (owner ref 119, xem 2026-11-15)", accessed: 2026-12-11, supports: "7 bước Premiere → AE"}
  - {url: "https://helpx.adobe.com/after-effects/desktop/animating-text/text-animation/animating-text.html", title: "Adobe — text on a path (Path Options)", accessed: 2026-12-11, supports: "mask làm path; Perpendicular To Path; Reverse Path"}
  - {url: "https://aejuice.com/blog/how-to-make-text-spin-around-an-object-in-after-effects", title: "AEJuice — text spin around object (CC Cylinder, comp 4250×1080) 2025-06-21", accessed: 2026-12-11, supports: "vòng chữ quay quanh người"}
  - {url: "file:///D:/claude/05_kho-ref/071_barsolmedia-vong-chu-quay-quanh-nguoi-ban-do-cham/DNA.md", title: "Owner ref 071 — vòng chữ quay quanh người", accessed: 2026-12-11, supports: "bán kính ~45 % W, quay ~180° trong 1,5 s"}
  - {url: "file:///D:/claude/05_kho-ref/069_ig-camera-chu-cong-3d-ai-footage/DNA.md", title: "Owner ref 069 kkasnoreal", accessed: 2026-12-11, supports: "chữ vòng cung trên đầu như hào quang"}
---

# Chữ cong 3D bám người

## 1. Tóm tắt 1 câu
Premiere tạo **phụ đề 1 từ** → thay bằng **comp After Effects** → mỗi từ 1 text layer 3D **parent vào solid của 3D Camera Tracker** → từ cần cong dùng **mask làm Path** (Perpendicular To Path = On) → vào bằng key Position + Scale.

## 2. when_to_use
- Talking-head có máy di chuyển nhẹ, muốn chữ vòng cung trên đầu / quanh người (refs 069, 070, 082).

## 3. when_not_to_use
- Không có AE; máy khoá cứng (dùng chữ cong 2D, không cần track); câu dài cần đọc trọn.

## 4. parameters
| tên | giá trị | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| Premiere caption layout | Single Word | — | — | L1 | ref 119 + Adobe helpx Single Word |
| chuyển sang AE | chuột phải caption + clip → Replace With After Effects Composition | — | — | L1 | ref 119 |
| 3D Camera Tracker | Shot Type Fixed Angle of View; Show Track Points 3D Solved; ≈150 track points | — | — | L1 (đọc UI) | ref 119 |
| liên kết | text 3D → Parent = Track Solid 1 | — | — | L1 | ref 119 |
| Path Options | Path = Mask 1; Reverse Path Off; **Perpendicular To Path On**; Force Alignment Off; First/Last Margin 0 | — | — | L1 (ref 119) + L1 (Adobe định nghĩa) | ref 119; helpx |
| bán kính vòm trên đầu | ≈ 18 % W (ref 070) | % W | — | L1 | ref 070 |
| vòng chữ quay quanh người | bán kính ≈ 45 % W, quay ≈ 180° trong 1,5 s (= 38 f @25, 45 f @30) | % W, s | 25 & 30 | L1 | ref 071 |
| vòng quay CC Cylinder | comp chữ rộng 4250×1080 → CC Cylinder → precomp | px | — | L1 | AEJuice |
| ký tự hiện theo cung | 0,5 s cho 2 từ ≈ 12 ký tự (≈ 1 f @25 / ký tự) | s | 25 | L1 | ref 070 |

## 5. steps
1. Premiere: Text → Transcribe → Create captions → Layout = Single Word.
2. Chọn caption track + clip → Replace With After Effects Composition.
3. AE: tách caption thành text layer từng từ (ref 119 "Uncomp"), giữ thời điểm.
4. Footage → 3D Camera Tracker (Fixed Angle of View) → chọn cụm điểm trên tường sau người → Create Solid and Camera.
5. Bật 3D cho mọi text layer → Parent vào Track Solid 1; xếp từ quanh người: từ to gần máy, nhỏ xa.
6. Từ cần cong: Pen vẽ mask cung trong view Active Camera → Text → Path Options → Path = Mask 1, Perpendicular To Path = On.
7. Key Position + Scale cho từng từ khi vào; ra theo cắt cảnh.
8. Nếu chữ đi sau đầu: thêm matte người (Roto Brush) lên trên.
9. REPLICATE: NOT PERFORMED (owner: no AE).

## 6. qc_checks
- Mỗi text layer in = onset từ (±1 frame).
- Chữ không trôi so với tường > 2 px.
- Ký tự trên cung không lộn ngược ở phía trước người (Reverse Path đúng).
- Chữ không đè mắt.

## 7. failure_modes
- Track points trên người thay vì nền → chữ đi theo người lắc lư → chọn điểm trên nền tĩnh.
- Font không có tiếng Việt → vỡ dấu khi đổi sang AE (kiểm font trước).
- Cung quá gắt → ký tự chồng nhau → tăng bán kính hoặc giảm tracking.

## 8. examples
1. Ref 069 "for the camera you use" vòng cung trên đầu @1,49–2,62 s. Lý do: cụm 5 từ quanh đầu như hào quang (L1).
2. Ref 071 vòng chữ hula quay quanh người 13,7–15,3 s, nửa sau lật ngược. Lý do: nhấn "làm việc quốc tế" (L1).
3. Câu Việt dài 15 từ → không cong cả câu; chỉ cong 2–3 từ khoá. Lý do: khó đọc trên cung (L0; hypothetical).

## 9. observed_vs_inferred
- Quan sát: UI từng bước trong reel tutorial (owner đọc phụ đề cháy trên hình, đoạn 31–38 s và 44–49 s không lời).
- Suy đoán: kkasnoreal (069) dùng cùng quy trình — ref 119 tự nhận là cách làm hiệu ứng "all over the internet", không phải của kkasnoreal (L0).
