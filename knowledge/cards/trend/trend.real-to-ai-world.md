---
id: trend.real-to-ai-world
title: "Thật nối AI: giữ người thật, đổi thế giới bằng AI (video-to-video, mỗi câu một bối cảnh, greybox → AI)"
category: trend
lab: PIPELINE ENGINEER
version: 2
date: 2026-12-11
software: [higgsfield, google-gemini-omni, blender, any-nle]
difficulty: advanced
evidence_level: L1
rule_type: genre-convention
tags: [ai-video, video-to-video, hybrid-production, hook, set-per-sentence]
applies_to: [talking-head, ai-spec-ad, short-form-9x16, youtube-16x9]
inputs: [footage-of-real-person, script, ai-generation-budget]
outputs: [shot-list-real-vs-ai, prompt-list]
related: [trend.spatial-text-in-scene, trend.creator-kkasnoreal, trend.creator-taion-aiwork]
signal_score: {total: 75, spread: 24, momentum: 16, quality: 16, practical: 14, reproducibility: 5}
signal_score_previous: {cycle01: 73}
sources:
  - {url: "https://kult-studios.com/en/kasno", title: "Kult Studios case study KASNO", accessed: 2026-12-11, supports: "cùng một khuôn mặt qua đấu trường, sa mạc, thác nước, tàu điện New York; mỗi câu một bối cảnh tạo và chỉnh trên Higgsfield; Gemini Omni viết lại cảnh từ thực tế"}
  - {url: "https://www.instagram.com/reel/Da2e7rDsdWv/", title: "kkasnoreal 2026-07-16, 1.256 like, 864 comment", accessed: 2026-12-11, supports: "caption: không quay lại, không chạm timeline, chỉ mô tả và Google Omni làm"}
  - {url: "https://www.instagram.com/reel/DgXWvacMaLi/", title: "kkasnoreal 2026-11-30 (tài trợ Higgsfield MAGI-2)", accessed: 2026-12-11, supports: "caption: video tốn khoảng 20 USD; frame: cùng người trong nhiều bối cảnh"}
  - {url: "https://www.instagram.com/reel/DgsK2YYxaFB/", title: "taion_aiwork 2026-12-08", accessed: 2026-12-11, supports: "greybox Blender → AI vẽ lại (đọc ở lượt 1)"}
  - {url: "https://www.instagram.com/reel/Dd8TWrgTCV6/", title: "mr.k.videography Genjutsu 2026-09-30 (higgsfieldpartner)", accessed: 2026-12-11, supports: "người thật trên phông xanh + thế giới AI"}
  - {url: "https://www.youtube.com/watch?v=zZ1bgIaoPas", title: "kaye.creatives: How I Made a $1M Red Bull F1 Commercial With AI + Blender (2026-09-26)", accessed: 2026-12-11, supports: "quy trình AI + Blender công khai (chưa xem nội dung)"}
  - {url: "https://johnbucog.com/", title: "John Bucog site: trang Hybrid Production, AI Transitions, Genjutsu Workflow", accessed: 2026-12-11, supports: "chủ đề workflow lai (trang con chưa mở, không ngày)"}
---

# Thật nối AI

## 1. Tóm tắt 1 câu

Giữ người thật làm điểm neo (mặt, giọng, động tác), chỉ thay bối cảnh bằng AI theo nhịp câu nói; mỗi lần đổi bối cảnh phải có lý do nghĩa (câu mới / ý mới), và không bao giờ đổi mặt người.

## 2. when_to_use
- Hook hoặc cảnh không quay được (địa điểm xa, chi phí dựng cảnh cao).
- Có ngân sách credit gen đã được owner duyệt (mức chi do owner quyết; RADAR không có số chính thức).
- Ý của câu gắn với một nơi/không gian cụ thể (ví dụ "đấu trường", "tàu điện").

## 3. when_not_to_use
- Cần độ chính xác sản phẩm thật (UI, bao bì) → AI dễ vẽ sai.
- Khách không chấp nhận nhãn "AI content" (Instagram gắn nhãn này; quan sát trên kkasnoreal, editbymmh, snipzy.ae, ant.lon).
- Chưa có ngân sách / quyền dùng dịch vụ gen.

## 4. parameters
| tên | giá trị / khoảng | đơn vị | fps | mức | nguồn |
|---|---|---|---|---|---|
| nhịp đổi bối cảnh | 1 bối cảnh / 1 câu | – | – | L2 (studio tự công bố) | kult-studios.com/en/kasno |
| định dạng xuất | 16:9, 9:16, 4:3 | – | – | L2 | kult-studios.com/en/kasno |
| chi phí 1 video ví dụ | ≈ 20 | USD | – | L0 (lời creator trong bài tài trợ) | kkasnoreal DgXWvacMaLi |
| giá MAGI-2 | 30 s 1080p có âm thanh 2,40 USD | – | – | L0 (đối tác của hãng nói) | kkasnoreal DgX5DtEs0uB (lượt 1) |

## 5. steps
1. Quay người thật một lần: nền trơn hoặc phông xanh, ánh sáng đều, máy đứng yên.
2. Đánh dấu câu: mỗi câu mới = một ứng viên đổi bối cảnh. Chọn tối đa 1 bối cảnh / câu.
3. Viết prompt bối cảnh gắn với nghĩa của câu.
4. Gen bối cảnh bằng công cụ video-to-video hoặc tách người (matte) rồi ghép vào nền gen.
5. Kiểm mặt người giữa các bối cảnh: cùng đặc điểm (kính, tóc, áo) – nếu lệch, bỏ cảnh đó.
6. Ghép chữ (nếu có) theo card trend.spatial-text-in-scene.
7. Ghi chi phí credit thật vào sổ dự án.

## 6. qc_checks
- Mặt người giống nhau ở mọi bối cảnh (so 2 frame mỗi cảnh: kính, tóc, áo, nốt ruồi).
- Không có tay/ngón tay biến dạng trong bất kỳ frame nào có tay.
- Mỗi lần đổi bối cảnh trùng ranh giới câu (±3 frame).
- Ghi chú "AI" trong mô tả nếu nền tảng yêu cầu.

## 7. failure_modes
- Mặt bị đổi giữa các cảnh → giữ cảnh thật, chỉ gen nền; dùng matte người thật.
- Bối cảnh không liên quan nghĩa câu → người xem thấy là khoe công cụ; bỏ.
- Tốn credit vì gen nhiều lần → làm greybox/khung cú máy trước (quy trình taion_aiwork), gen 1 lần.

## 8. examples
1. kkasnoreal DgXWvacMaLi (2026-11-30, 26 s, 4:3): cùng người, phông thương hiệu Higgsfield → quán bar đọc báo; chữ trắng/đỏ theo câu. Quyết định: đổi bối cảnh khi đổi ý (giá → kết quả). Lý do: mỗi bối cảnh mang một ý.
2. kkasnoreal Da2e7rDsdWv (2026-07-16): caption nói các cảnh không quay lại, do Google Omni viết lại. Quyết định của creator: dùng cảnh thật làm gốc. Lý do: giữ chuyển động thật của người.
3. taion_aiwork DgsK2YYxaFB (2026-12-08): dựng cảnh Blender bằng code → nhân vật xám chốt cú máy → AI vẽ lại. Lý do: chốt cú máy rẻ trước khi gen đắt.
4. Giả định: video giới thiệu dịch vụ của owner 45 s, 6 câu → chỉ câu 1 (hook) và câu 6 (chốt) đổi bối cảnh AI; 4 câu giữa giữ cảnh thật.

## 9. observed_vs_inferred
- Đã thấy: frame kkasnoreal 2 reel có người trong nhiều bối cảnh; frame mr.k phông xanh.
- Đã đọc: case study chính thức của Kult Studios.
- Chưa kiểm: giá công cụ (lời đối tác, L0); quy trình chính xác của Kult Studios.
- Lab phụ trách: phần quy trình → PIPELINE; mảng tạo video bằng AI vẫn chưa có lab chính (Director quyết).
