<#
Run-WhisperTest.ps1 — RÚT LẠI (2026-12-11 03:50). KHÔNG DÙNG.
Lý do: bản đầu gọi "python -m whisper --model large-v3-turbo --model_dir D:\EDITOR-THOIDAIMOI\04_CAI-DAT\models\whisper".
Whisper thấy SHA256 file model khác hash trong URL → cảnh báo "re-downloading the file" và (theo mã nguồn _download)
mở file model ở chế độ "wb" = GHI ĐÈ model của owner. Lần chạy đó bị PowerShell dừng (stderr + ErrorAction Stop) trước khi ghi;
đã kiểm file model: 1 617 941 637 byte, LastWriteTime 2026-11-13 14:19:44 — KHÔNG ĐỔI.
Thay bằng: whisper_words.py (nạp model bằng đường dẫn file → không kiểm checksum, không tải, không ghi).
#>
Write-Error "Deprecated: use whisper_words.py (see header)."; exit 2
