---
name: viet-typo-capcut
description: Dựng typography theo style của Việt (MagentX) thẳng vào project CapCut 9:16 / ads Facebook khi project đã có footage + auto caption — lấy timing từ auto caption, "kéo thả" preset của Việt (My Preset hoặc mẫu chuẩn POUND), chữ chính vàng giữa khung + chữ phụ trắng ở 6 vị trí, overlap nhẹ, đổi màu ngẫu nhiên, chuyển cụm mượt. Dùng khi Việt gõ /viet-typo-capcut <project>, "DỰNG TYPO: <project>", hoặc nhờ lên chữ / dựng typo / chữ nảy POUND trong CapCut.
argument-hint: "<tên hoặc đường dẫn project CapCut> [ghi chú: preset, timeline, đoạn cần dựng]"
---

# Dựng typo CapCut — style Việt (v2, chốt 2026-11-08)

**Gọi:** `/viet-typo-capcut <tên hoặc đường dẫn project> [ghi chú]` (hoặc gõ `DỰNG TYPO: <project>`).
Đối số lần này: `$ARGUMENTS` — phần đầu là project, phần sau (nếu có) là ghi chú của Việt (preset muốn dùng, timeline,
đoạn cần dựng, brief). Lệnh gọi này **chính là sự cho phép**: chạy ngay quy trình bên dưới trong phiên hiện tại.

**LUẬT CHUNG MỌI SKILL (Việt chốt):** Việt dẫn vào project có clip gốc chưa cắt; skill **copy nguyên clip gốc sang một
timeline MỚI tên "TYPO"** (tự đánh số nếu trùng) và dựng chữ trong đó. Không bao giờ sửa timeline gốc. Tự chọn nguồn thì bỏ
qua timeline do skill tạo (TYPO/CẮT THÔ/MG/B-ROLL…); Việt chỉ định timeline khác (vd. bản cắt thô) thì dùng `--source`.

→ Claude có **toàn quyền thư mục project đó** và tự làm hết:
đọc auto caption → chia cụm → kéo preset theo timing → cài timeline mới vào project → báo kết quả. Không hỏi lại từng bước.
Trong lúc đó Việt mở và làm **project CapCut khác** bình thường. Không làm motion graphic, không SFX.

Style: `reference/style-guide.md` · Plan: `reference/plan-format.md` · Kỹ thuật/an toàn: `reference/capcut-format.md`.

## 0. Giới hạn quyền (luôn đúng)
- Chỉ đụng **đúng project được gọi tên**. Project khác: chỉ được đọc tên (find_project.js), không đọc/ghi gì khác.
- **My Preset** (`G:\Duc Viet\setup\Preset\JianyingPro Presets`): chỉ ĐỌC, không bao giờ ghi.
- Không sửa/xoá timeline có sẵn: luôn tạo **timeline mới** (bản sao timeline có caption + chữ), chỉ ghi đè 2 file chỉ mục.
  `install_typo.ps1` tự backup, kiểm, và tạo `rollback.ps1`.
- Nếu `install_typo.ps1` báo CapCut đã ghi vào project đó trong phiên hiện tại → dừng, nhờ Việt đóng project đó
  (khởi động lại CapCut) rồi chạy lại. Không ép.
- Không dùng lệnh ghi của capcut-cli. Không cài phần mềm mới khi chưa hỏi.

## 1. Quy trình (SK = `G:\Duc Viet\CLAUDE CODE\.claude\skills\viet-typo-capcut`, làm việc trong `G:\Duc Viet\CLAUDE CODE\work\<tên>`)
Nếu chưa truy cập được thư mục project (bị chặn quyền) → báo Việt chạy lệnh trong `G:\Duc Viet\CLAUDE CODE\work\SETUP-QUYEN.md` rồi dừng.
1. **Tìm project:** `node SK\scripts\find_project.js "<tên hoặc đường dẫn>"` → in đường dẫn (nhiều kết quả → hỏi Việt).
2. **Đọc caption:** `node SK\scripts\read_captions.js "<project>" --tsv work\<tên>\words.tsv`
   → danh sách timeline, câu caption có timecode, bảng từng từ. Không có caption → báo Việt bấm Auto captions rồi lưu.
   Nhiều timeline có caption → dùng timeline nhiều caption nhất, hoặc timeline Việt chỉ định (`--timeline`).
3. **Preset:** mặc định dùng mẫu chuẩn `main` (chữ chính: RANDOM POUND UP vàng ×1.7, Glow 2, Blur viền) và `sec`
   (chữ phụ: RANDOM POUND UP trắng). Việt chỉ định preset nào thì dùng đúng tên trong My Preset —
   xem danh sách: `node SK\scripts\list_presets.js`. Preset của Việt dùng **nguyên như Việt làm** (chỉ thay chữ, vị trí,
   cỡ, timing, speed; tự thêm Fade Out nếu preset chưa có).
4. **Chia cụm** theo `reference/style-guide.md` §2 (gần như toàn bộ lời, 4–5 chữ/cụm, 1 chữ chính vàng + 1–2 chữ phụ
   trắng, chữ phụ vào trước, chữ chính vào đúng lúc từ khoá được nói). Viết `work\<tên>\plan.json`.
5. **Build:** `node SK\scripts\build_typo.js --plan plan.json --project "<project>" --out work\<tên>\staging`
   (thêm `--source "<tên timeline>"` nếu cần). Đọc WARN; sửa plan và build lại vào thư mục staging MỚI nếu cần.
5b. **KHÔNG ĐỂ CHỮ CHE MẶT (bắt buộc, Việt yêu cầu 2026-11-08):**
   - Có video xem được của timeline (bản export / clip tham khảo cùng timing): quét mặt
     `powershell -File G:\Duc Viet\CLAUDE CODE\tools\faces.ps1 -Video <mp4> -Out faces.json` (bộ nhận diện mặt có sẵn của Windows).
   - Đặt từng cụm bằng `"anchor": [x, y]` (px từ tâm, y xuống) vào **khoảng trống cạnh đầu / trời / dưới cằm**, không mặc định
     giữa khung khi có mặt người. Video ngang 16:9: chữ chính ~100–150 px, chữ phụ ~55 px (scale 1.8–3 / 1.0).
   - Kiểm: `node SK\scripts\check_faces.js <staging> faces.json` phải "OK" (lề 3%); lỗi → dời anchor, build lại.
   - Preview trên khung thật: `preview.ps1 -Staging <staging> -BgVideo <mp4>`.
   - Có clip hoàn chỉnh tham khảo → xem (frames.ps1 mỗi 1 s) để bám vị trí/nhịp chữ của bản đó.
6. **Tự kiểm:** `node SK\scripts\check_staging.js <staging> "<project>"` (phải exit 0) và
   `powershell -File SK\scripts\preview.ps1 -Staging <staging>` → tự xem `preview\sheet.png` (Read): chồng nhẹ nhưng đọc
   được, trong 2 vạch safe zone. Có lỗi → sửa plan, build lại.
7. **Cài:** `powershell -ExecutionPolicy Bypass -File SK\scripts\install_typo.ps1 -Staging <staging> -Project "<project>"`.
8. **Báo Việt (ngắn):** tên tab timeline mới, số cụm, preset đã dùng, cảnh báo nếu có, đường dẫn ảnh preview và
   `rollback.ps1`. Nhắc: mở project → tab timeline mới; footage/voice giữ nguyên, auto caption đã bỏ khỏi timeline mới
   (timeline gốc vẫn còn caption).
9. Góp ý của Việt (cỡ chữ, độ chồng, nhịp) → cập nhật `CFG` trong `build_typo.js` và §Hiệu chỉnh của style-guide.

## 2. Ghi chú kỹ thuật ngắn
- Timeline mới = bản sao đầy đủ timeline nguồn (kể cả compound lồng nhau, id mới, thư mục subdraft mới) trừ auto caption,
  cộng các track chữ ở trên cùng. Không có nguồn (`--no-base`) → thêm 1 khung giữ chỗ vô hình ở track chính.
- Cỡ chữ là ước lượng (`PX_PER_UNIT`), chỉnh theo phản hồi. Chữ chính mặc định giữa khung; đè mặt thì dời `anchor`.

## 3. File
| File | Việc |
|---|---|
| `scripts/find_project.js` | tên/đường dẫn → thư mục project |
| `scripts/read_captions.js` | đọc auto caption → câu + từng từ có timecode |
| `scripts/list_presets.js` | liệt kê preset chữ trong My Preset |
| `scripts/build_typo.js` | plan → timeline mới (staging) + build_info.json + preview.json |
| `scripts/check_staging.js` | kiểm đường dẫn compound + id trùng |
| `scripts/preview.ps1` | ảnh trạng thái đứng yên từng cụm (SFU Futura) + vạch safe zone |
| `scripts/install_typo.ps1` | cài vào project (chỉ thêm), backup, verify, rollback |
| `scripts/inspect_layout.js` | đọc mọi chữ của 1 timeline (kiểm tra sau cài / học project) |
| `scripts/fontmetrics.js`, `scripts/extract_templates.js` | đo font; trích mẫu chuẩn từ snapshot (1 lần) |
| `templates/` | mẫu chuẩn `main`/`sec` (từ Timeline 01 project CLAUDE HỌC) + khung timeline |
| `examples/test_plan.json` | plan mẫu |
