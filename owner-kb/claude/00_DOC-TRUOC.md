# Bộ não Claude của Việt — ĐỌC TRƯỚC

Xuất ngày **16/11/2026** từ máy của Việt (Claude Code + claude.ai). Việt duyệt phạm vi trong phiên "Bộ não Claude", chốt nơi xuất **D:\claude**. Ban đầu định xuất vào E:\claude, nhưng USB E: báo lỗi ghi rồi rớt kết nối, nên chuyển sang D:.

## Dùng thế nào
- **Cho Claude đọc:** mở Claude Code ở thư mục này (hoặc đưa [CLAUDE.md](CLAUDE.md) vào dự án) → Claude đọc [BO-NAO.md](BO-NAO.md) là hiểu Việt.
- **Cài sang máy / tài khoản khác:** [HUONG-DAN-CAI.md](HUONG-DAN-CAI.md).
- **Tìm file gốc từ đường dẫn cũ (`G:\…`, `C:\Users\ceomg\…`):** [BAN-DO-DUONG-DAN.md](BAN-DO-DUONG-DAN.md).
- **Cập nhật bộ não khi Claude học thêm:** chạy `powershell -ExecutionPolicy Bypass -File "D:\claude\XUAT-LAI.ps1"` (hoặc bảo Claude chạy). Chỉ thêm / cập nhật, không xoá, so SHA-256, có log trong `_log\`.
- **Nén zip:** bản nén đầy đủ nằm cạnh thư mục này (`D:\claude_bo-nao_20261116.zip`).

## Mục lục
| Mục | Có gì |
|---|---|
| [CLAUDE.md](CLAUDE.md) | Luật + nguyên tắc làm việc, gọn, không gắn ổ đĩa |
| [BO-NAO.md](BO-NAO.md) | **Tổng hợp toàn bộ kiến thức**: A. CapCut · B. Motion / MG / 3D · C. AI video, prompt, nhạc, content |
| [01_luat/](01_luat) | CLAUDE.md gốc ×3, HUONG-DAN, settings (quyền), .mcp.json, env.ps1 |
| [02_skill/](02_skill) | 4 skill Claude Code của Việt · 13 skill claude.ai Việt tải lên · 13 skill Remotion |
| [03_memory/](03_memory) | 50 file memory của 3 dự án (CapCut, viet-motion, content) |
| [04_kien-thuc/](04_kien-thuc) | Ghi chú học CapCut, ghi chú công cụ A–J, nghiên cứu content, tài liệu gốc `skill ai` của Việt, 2 file Drive "claude knowledge" |
| [05_kho-ref/](05_kho-ref/INDEX.md) | Kho REF: 119 ref có DNA + tờ frame, kiến thức `_KIEN-THUC-*`, thư viện LOOK, REF@ANTLON |
| [06_xuong/](06_xuong) | Code: xưởng Remotion viet-motion + xưởng thử, script Python/Blender, builder CapCut, kit After Effects theo dự án, manifest runtime |
| [07_asset/](07_asset/README.md) | Preset CapCut, font, logo MagentX, SFX (~1 GB) |
| [08_hoi-thoai/](08_hoi-thoai/INDEX.md) | Bản trích hội thoại dễ đọc (lời Việt + Claude, câu hỏi / trả lời chốt) |
| [_LUU-TRU/](_LUU-TRU/README.md) | 3 skill cũ đã xoá (chuẩn VIỆT POP) |
| [_RIENG-TU/](_RIENG-TU/README.md) | **Không đẩy production**: transcript gốc .jsonl, lịch sử gõ, ảnh đã gửi |
| `_cong-cu/` | Script phụ: trích hội thoại, quét bí mật, kiểm link, manifest runtime |
| `_log/` | Log robocopy, báo cáo quét bí mật / link, file phải chép lại |
| `MANIFEST.csv` | Mọi file: đường dẫn, dung lượng, SHA-256 |

## KHÔNG có trong bộ (Việt chọn bỏ, vẫn nằm trên máy gốc)
- Video đã xuất, ảnh soát, snapshot project CapCut, backup cài đặt (~7 GB).
- Runtime nặng (~42 GB): node_modules, model AI, venv Python, Blender, cache → ghi phiên bản ở [06_xuong/runtime-manifest](06_xuong/runtime-manifest/README.md).
- Kho draft CapCut; media và file .aep của dự án; token đăng nhập Claude (`.credentials.json`).

## Lưu ý trước khi đẩy ra ngoài
- `_RIENG-TU/` có dữ liệu thô (đường dẫn máy, tên học viên, nội dung web). Giữ riêng.
- SFU Futura và SF Pro là font thương mại: không phát hành lại ([07_asset/README.md](07_asset/README.md)).
- Remotion miễn phí cho cá nhân / tổ chức ≤ 3 người; công ty từ 4 người cần Company License.
- Skill claude.ai `higgsfield-*` có ghi phương pháp của người khác (Tigran — acting, Victor — fight). Hỏi quyền trước khi bán / chia sẻ.
