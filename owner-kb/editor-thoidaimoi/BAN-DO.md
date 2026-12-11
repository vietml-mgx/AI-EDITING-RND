# BẢN ĐỒ: D:\EDITOR-THOIDAIMOI

Kho tổng: mọi kiến thức, skill, setting và đồ cài đặt của Claude dồn về đây (Việt chốt 08/12/2026).

| Thư mục | Chứa gì | Ghi chú |
|---|---|---|
| `00_HUONG-DAN\` | `HUONG-DAN-SU-DUNG.md` / `.docx` | Cách cài, cách dùng, tư duy người dựng |
| `01_PLUGIN\` | Marketplace local `editor-thoidaimoi` | Claude Code đọc plugin **trực tiếp từ đây**. Đừng đổi tên hay di chuyển |
| `01_PLUGIN\plugins\editor-thoidaimoi\skills\dung-mg-ae\` | Skill dựng MG trong AE: luật keyframe, workflow, script AE (`kf.jsx`, `audit-keys.jsx`, `ae-run.ps1`…) | Sửa skill ở đây |
| `01_PLUGIN\plugins\editor-thoidaimoi\skills\kho-ref\` | Skill tra cứu / học ref | |
| `01_PLUGIN\plugins\editor-thoidaimoi\kho-ref\` | **Kho ref** (122 ref, INDEX.md, thư viện look) | Bản thật nằm ở đây |
| `02_KIEN-THUC\kho-ref` | Đường tắt tới kho ref ở trên | junction |
| `02_KIEN-THUC\notes-capcut\` | Ghi chú học CapCut (trước ở `CLAUDE CODE\notes`) | |
| `03_SETTING\` | **Bản sao lưu** settings.json, CLAUDE.md, settings dự án, memory | Bản gốc vẫn ở chỗ cũ. Chạy lại `05_DONG-GOI\sao-luu-setting.ps1` để cập nhật |
| `04_CAI-DAT\` | Toàn bộ đồ cài trước ở `G:\Duc Viet\setup\CLAUDE`: tools, Python, venv, models, cache, repos, ae-plugins, scripts, xuong-thu, notes, `env.ps1` | Cài thêm gì thì cài vào đây |
| `05_DONG-GOI\` | `dong-goi.ps1` (tạo zip), `md2docx.py`, `sao-luu-setting.ps1` | |
| `06_PHAT-HANH\` | `EDITOR-THOIDAIMOI_v<x>.zip` | **File để gửi người khác** (đã bỏ thông tin riêng) |
| `_log\` | Log chuyển file | |

## Đường dẫn cũ vẫn dùng được (junction)
- `G:\Duc Viet\setup\CLAUDE` → `04_CAI-DAT`
- `G:\Duc Viet\CLAUDE CODE\notes` → `02_KIEN-THUC\notes-capcut`
- `G:\Duc Viet\CLAUDE CODE\viet-motion\viet-motion\refs` → kho ref trong plugin

## Bắt buộc ở chỗ khác (không chuyển được)
| Ở đâu | Vì sao |
|---|---|
| `C:\Users\ceomg\.claude\settings.json`, `.claude\plugins\` | Claude Code chỉ đọc ở đây |
| `C:\Users\ceomg\.claude\projects\...\memory\` | Memory của Claude (có bản sao trong `03_SETTING`) |
| `C:\Program Files\Adobe\...\Plug-ins\_CLAUDE\` + `Documents\Adobe\After Effects 2027\User Presets\` | After Effects chỉ nạp plugin/preset ở đây |
| `G:\Duc Viet\CLAUDE CODE\CLAUDE.md` + `.claude\skills\` (3 skill CapCut) + `snapshots\` | Luật an toàn CapCut và skill CapCut gắn với project này |
| `D:\viet-work\` | File trung gian của từng dự án (render tạm), không phải kiến thức |

## Còn sót (cần Việt xử lý)
- `G:\Duc Viet\setup\_CLAUDE_CU_CHO-XOA\` (khoảng 30 MB) chứa 1 thư mục bị hỏng trên ổ G, nên không xoá được. Bản đủ đã nằm ở `04_CAI-DAT`.
- Cách xử lý: mở PowerShell **Run as administrator**, chạy `chkdsk G: /f`, rồi xoá thư mục trên.

## Việc thường làm
- **Sửa skill:** sửa file trong `01_PLUGIN\...`, tăng `version` trong `plugin.json`, mở phiên Claude mới.
- **Tạo zip mới:** `powershell -ExecutionPolicy Bypass -File "D:\EDITOR-THOIDAIMOI\05_DONG-GOI\dong-goi.ps1"`
- **Sao lưu setting:** `powershell -ExecutionPolicy Bypass -File "D:\EDITOR-THOIDAIMOI\05_DONG-GOI\sao-luu-setting.ps1"`
