# tools — owner-KB-to-Git (2026-12-11)

Môi trường: Windows 11, Windows PowerShell 5.1, Git for Windows ở C:\Users\V2-M4\tools\git\cmd (không có git-lfs). Mọi script chỉ ĐỌC D:\claude và D:\EDITOR-THOIDAIMOI; bỏ qua hoàn toàn D:\claude\_RIENG-TU; không script nào xoá file.

| Thứ tự | Script | Làm gì | Đầu ra |
|---:|---|---|---|
| 1 | inventory.ps1 | Liệt kê mọi file (không theo junction) | data/files.csv, data/gitdirs.txt |
| 2 | summarize.ps1 | Gom theo thư mục cấp 1–3 và loại file | data/tree.csv, cats.csv, cats_top.csv, other_ext.csv |
| 3 | classify.ps1 | Gán nhóm A/B/C/R + lý do | data/classified.csv, class_summary.csv |
| 4 | scan.ps1 | Quét bí mật/dữ liệu cá nhân trên A+B (giá trị bị che) | data/secret_findings.csv, secret_summary.csv |
| 5 | copy-staging.ps1 [-DryRun] | Copy nhóm A vào _staging\owner-kb (bỏ file có bí mật/email cá nhân), idempotent theo SHA-256 | _MANIFEST-STAGING.csv, data/staging_skipped.csv |
| 6 | urls.ps1 | Gom link GitHub/GitLab trong ghi chú | data/repo_urls.csv |
| 7 | clone-repos.ps1 -List -Dest | git clone --depth 1 ẩn danh, LFS tắt, ghi _MANIFEST.md | thư mục repo + _clone-log.csv trong Download Vault |
| 8 | tables.ps1 | Bảng theo thư mục cho PUSH-PLAN | data/tableA/B/C.md |

Kiểm thử đã chạy (2026-12-11): 263.828 file kiểm kê; 4.959 file quét; 1.911 file copy (18,63 MB), 3 file bỏ qua; 30 repo clone OK (1 lần đầu lỗi LFS, đã sửa bằng checkout với LFS tắt).
Lỗi đã gặp và sửa: (1) biến PowerShell không phân biệt hoa thường ($E trùng $e) làm sai phân loại; (2) file .ps1 có tiếng Việt phải lưu UTF-8 có BOM cho PS 5.1; (3) -replace không nhận scriptblock trong PS 5.1 → dùng MatchEvaluator.
Giới hạn: phân loại theo đuôi + đường dẫn; quét bí mật bằng regex (có thể sót/dương tính giả); không quét .docx/.pdf/ảnh.
Bảo mật: script clone dùng mạng (github.com, ẩn danh, GIT_TERMINAL_PROMPT=0, không credential); không script nào đọc/ghi token hay xoá file.
