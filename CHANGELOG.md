# Changelog

## 2026-12-12 - Intro "Editor Thời Đại Mới": dựng lại 4 cảnh trong AE, chấm chéo 4 vòng

- Director sửa Scene 3, 4, 5, END trong After Effects của Việt (Surehand HTTP); MOTION / TYPE / CUT LAB chấm chéo trên khung hình: 7–7,5 → 8–8,5 → 9 / 9 / 8,9 → CUT 9,0.
- Thêm `labs/director/2026-12-11_intro-editor-thoi-dai-moi/`: README (quy trình + 18 luật máy đọc được), REVIEW-LOG, 4 script ExtendScript.
- Không đưa lên: .aep, asset Envato, khung hình có mặt Việt. Chưa xem bản render chuyển động.

## 2026-12-11 14:40 — Phiên dựng lại 01: 10 preset chữ Olaf (Việt duyệt)

- Director dựng lại 10 preset Olaf Motion từ project trống trong After Effects của Việt (Surehand HTTP), chữ "Việt Mỏi Lưng", font SFUFuturaVML-Regular: 10/10 trùng 100 % pixel ở 12 thời điểm.
- Thêm 11 thẻ L3 (typography.olaf-*), 95 luật, 20 ví dụ; reference expression đầy đủ cho từng preset.
- Thêm skill agent `text-preset-study-and-rebuild` (SKILL.md + script dump / spec / rebuild / gọi MCP HTTP + 10 file .ffx gốc — quà Olaf tặng Việt để dạy).
- Corpus: 92 thẻ, 455 luật, 226 ví dụ, 0 lỗi.

## 2026-12-11 — Corpus cho AI editing agent (Việt duyệt 12:38)

- Đổi mục đích repo: dữ liệu để AI học edit (train editing agent của Việt). Repo private.
- Thêm luật gốc **tư duy học**: học từ mindset + project, không học qua hình ảnh (docs/LEARNING_MINDSET.md, rules/rules.core.yaml, CARD_SCHEMA v2).
- Thêm 81 thẻ kỹ thuật (knowledge/cards), 360 luật (rules/), 206 ví dụ + bản gộp JSONL (datasets/) — kiểm tự động 81/81 hợp lệ.
- Thêm taste/ (gu riêng của Việt), evals/ (kế hoạch), tools/ (đã chạy thử), agent-skills/ (2 bản nháp).
- Thêm owner-kb/ (1.913 file, đã lọc phần riêng tư, tài sản license, bí mật) và repos/ (32 submodule).
- Thêm research/2026-12-11 (bài gốc 2 lượt của 6 lab, bỏ ảnh/bản sao web/file tạm) và reports/2026-12-11 (báo cáo tổng hợp + QC 2 lượt).
- R&D 001: thêm đính chính (25 fps, Bebas Neue/Jost thiếu dấu tiếng Việt, safe zone 288 px).
- Sửa tên owner: Việt.

## 2026-12-11 — R&D 001 published (TYPE LAB)

- Duyệt và xuất bản `knowledge/typography/2026-12-11_antlon-creator-typography/`: phân tích 12 reel @ant.lon và 5 creator tương đồng, thư viện layout/typography/animation, 2 recipe, danh sách 20 template Envato (chỉ có link).
- Trạng thái: approved (observational), evidence L0–L2, chưa có L3.
- Không public: frame grab, ảnh cover Envato, script scraping.

## 2026-12-11 — Download Vault

- Thêm quy định bắt buộc: mọi file tải về lưu tại Download Vault `D:\r&d OpenClaw\EDITING LAB`, chia theo lab / nhiệm vụ / loại file, có `_MANIFEST.md`.
- Cập nhật LAB_STANDARD §2, §5, §5b, §6 cho cả 6 lab + Director.
- Thêm `docs/DOWNLOAD_VAULT.md`.

## 2026-12-11 — Lab initialization

- Khởi tạo repo AI-EDITING-RND (public, open source).
- Thêm định nghĩa 7 agent: THE DIRECTOR, TYPE LAB, MOTION LAB, CUT LAB (visual storytelling lead), SOUND LAB (mới), RADAR, PIPELINE ENGINEER.
- Thêm chuẩn lab chung: quy trình 7 bước, evidence levels L0–L4, submission format.
- Thêm khung knowledge base (6 category) và index.
- Thêm vault mã hoá (age) cho memory cá nhân, error log, feedback log của owner + script lock/unlock.
