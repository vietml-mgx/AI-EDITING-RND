# 🔒 Vault — owner-only

Thư mục này chứa dữ liệu **riêng tư** của owner, đã mã hoá bằng [age](https://github.com/FiloSottile/age):

| File | Nội dung |
|------|----------|
| `owner-memory.md.age` | Memory cá nhân của agent khi làm việc với owner (preferences, quyết định, context) |
| `error-log.md.age` | Error log: lỗi của agent/lab, nguyên nhân, cách khắc phục |
| `feedback-log.md.age` | Feedback log: nhận xét của owner và hành động tương ứng |

- Repo là public nên ai cũng tải được file `.age`, nhưng **không ai đọc được** nếu không có private key tương ứng với một public key trong `recipients.txt`.
- Bản plaintext **không bao giờ** nằm trong repo (`.gitignore` chặn `vault/**/*.md`, scripts từ chối thư mục bên trong repo).
- Tên file và kích thước gần đúng là công khai; nội dung thì không.

> Key hiện tại là **post-quantum hybrid** (`age1pq1...`) do age v1.4.0 tạo. Dùng age bản mới (khuyến nghị v1.4.0+) để giải mã.

## Giải mã (owner)

```powershell
./scripts/vault-unlock.ps1 -Identity <path-to-your-age-private-key> -OutDir <folder-outside-repo>
```
```bash
./scripts/vault-unlock.sh <path-to-your-age-private-key> <folder-outside-repo>
```

## Thêm thiết bị / key mới

1. Trên máy của bạn: `age-keygen -o owner.key` → giữ `owner.key` bí mật, backup offline.
2. Thêm dòng public key (`age1...`) vào `recipients.txt`.
3. Chạy `vault-lock.ps1` để mã hoá lại cho tất cả recipients.

Gỡ một key: xoá dòng khỏi `recipients.txt` rồi lock lại. Lưu ý: ai đã giải mã được bản cũ thì vẫn giữ được bản cũ (lịch sử Git không bị xoá).
