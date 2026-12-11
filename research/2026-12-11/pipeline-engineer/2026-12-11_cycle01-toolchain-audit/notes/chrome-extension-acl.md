# Ghi nhận cho Director: lỗi cài Chrome extension trên tài khoản owner

Chỉ tài liệu. Lab KHÔNG chạy gì trên máy/tài khoản owner, KHÔNG chạy `openclaw browser extension …` trong phiên này.

## Lỗi owner gặp
`Refusing unsafe Windows owner or ACL at C:\Program Files\WindowsApps\OpenClawFoundation.OpenClawGateway_...\app\dist\extensions\browser\chrome-extension`

## Tài liệu đã đọc (bản đi kèm gói 2026.12.11113.0, đọc 2026-12-11 ~03:40)
- D1 `app\docs\tools\chrome-extension.md` (38 KB)
- D2 `app\docs\cli\browser.md` (31 KB)
- D3 `app\docs\platforms\windows.md` (33 KB)
- D4 `app\docs\gateway\security\browser-control.md` (8 KB)
- Có tìm thêm trong toàn bộ `app\docs` cụm "unsafe Windows owner", "Windows owner or ACL", "WindowsApps": **không có kết quả**. Chỉ có 2 chỗ nhắc "MSIX" nhưng không liên quan extension.

## Docs nói gì (trích ngắn, kèm dòng)
1. **Cơ chế từ chối là cố ý.** D1 dòng 42–43: "Missing/incompatible executables or unsafe ACLs keep setup blocked; there is no script fallback or copied-key prompt." D4 dòng 45–46: "OpenClaw refuses symlinks, unsafe ownership/modes, wildcard origins, and foreign registrations using the same host name." (L1)
2. **Windows dùng `OpenClaw.BrowserBootstrap.exe`.** D1 dòng 30–32: "Windows uses `OpenClaw.BrowserBootstrap.exe`, not a batch or PowerShell launcher. Setup discovers the packaged helper or the Windows companion installation. Portable installations can select its absolute local path with `--native-host-executable`." D2 dòng 197–206 nói tương tự và thêm: "Setup checks owned context/ACLs and actual framed subprocess responses before user-level registry registration … No executable or no proof means no automatic bootstrap; it never falls back to a script host or bypasses Chrome approval." (L1)
3. **`--no-store`.** D1 dòng 125–138 / D2 dòng 207–209: `openclaw browser extension install --no-store` "copies the bundled extension to a stable OpenClaw-owned directory and registers the native host"; sau đó chrome://extensions → Developer mode → Load unpacked → **chọn đường dẫn lệnh in ra**. D1 dòng 663–665: chỉ load unpacked bản mình tin; dùng bản Chrome Web Store cho dùng thường ngày. (L1)
4. **`extension path`** (D2 dòng 224–225): chỉ đọc; in "stable installed copy when present and the bundled source directory otherwise". (L1)
5. **Thứ tự cài đúng** (D1 dòng 689–698): Chrome phải từng được mở một lần; chạy `extension install` TRƯỚC khi thêm extension; nếu extension đã thêm trước khi có native host thì khởi động lại Chrome một lần rồi chạy lại. Dòng 706–709: "On Windows, first check that the packaged native executable and matching local CLI are installed and that their private ACL/context checks succeed." (L1)
6. **Windows companion** (D1 dòng 36–37, D3 dòng 22–41): Companion (Windows Hub, WinUI) có "managed-WSL mode" riêng; "Neither mode falls back to the other when unavailable." D3 cho link tải `OpenClawCompanion-Setup-x64.exe` (github.com/openclaw/openclaw-windows-node/releases). (L1)
7. **Lệnh chẩn đoán docs đề xuất** (D1 dòng 683–687): `openclaw browser extension status --json`, `openclaw browser doctor --browser-profile chrome`, `openclaw doctor`. (L1)
8. **Mâu thuẫn trong docs**: D4 dòng 46–48 viết "Windows uses the manual pairing fallback until an executable native-host path is supported", trong khi D1/D2 mô tả `OpenClaw.BrowserBootstrap.exe` + `--native-host-executable` đã có. Có thể D4 cũ hơn. (L1, ghi nhận mâu thuẫn)

## Docs KHÔNG nói
- Docs không nói gì về câu lỗi cụ thể "Refusing unsafe Windows owner or ACL", không nhắc thư mục `C:\Program Files\WindowsApps\…`, không nói bản cài MSIX (Store) có hay không có `OpenClaw.BrowserBootstrap.exe`.
- Docs không hướng dẫn đổi ACL/ownership của thư mục WindowsApps (và lab KHÔNG đề xuất làm việc đó).

## SUY ĐOÁN (chưa kiểm, cần Director/owner xác nhận)
- Đường dẫn trong lỗi là **thư mục nguồn bundled bên trong gói MSIX** (WindowsApps thường thuộc TrustedInstaller, không thuộc user). Có thể lệnh/thao tác của owner đang trỏ Chrome hoặc setup thẳng vào bản bundled đó (vd Load unpacked vào thư mục WindowsApps, hoặc `extension path` in ra bundled source vì chưa có "stable installed copy"), và kiểm tra ownership từ chối vì owner không phải user hiện tại.
- Nếu đúng vậy, hướng hợp lệ theo docs là để `extension install` (hoặc `install --no-store`) **tự copy** sang thư mục OpenClaw-owned của user rồi Load unpacked từ **đường dẫn lệnh in ra**, hoặc dùng bản Chrome Web Store sau khi native host đăng ký xong. Nếu bản MSIX không có `OpenClaw.BrowserBootstrap.exe` thì theo docs cần Windows companion hoặc `--native-host-executable <đường dẫn tuyệt đối>`.

## Các lựa chọn hợp lệ (đúng docs) để Director trình owner
| # | Lựa chọn | Docs | Ghi chú |
|---|---|---|---|
| 1 | Chạy chẩn đoán trước: `openclaw browser extension status --json` + `openclaw browser doctor --browser-profile chrome` | D1 683–687 | Chỉ đọc; xem dòng refusal cụ thể |
| 2 | Mở Chrome 1 lần → `openclaw browser extension install` → thêm OpenClaw từ Chrome Web Store | D1 51–60, 106–109 | Cách "dùng thường" docs khuyên |
| 3 | `openclaw browser extension install --no-store` → Load unpacked **đường dẫn in ra** (không phải thư mục WindowsApps) | D1 125–142 | Bản phát triển |
| 4 | `--native-host-executable <đường dẫn tuyệt đối tới OpenClaw.BrowserBootstrap.exe>` | D1 31–32, D2 199–200 | Cho cài đặt portable/local |
| 5 | Cài Windows companion (Windows Hub) | D3 22–41 | Chế độ managed-WSL riêng, không tự fallback |
| ✗ | Đổi owner/ACL thư mục WindowsApps, chạy script launcher thay exe | D1 43 ("no script fallback") | KHÔNG làm |
