# Mở quyền cho skill /viet-typo-capcut (Việt tự chạy 1 lần)

Claude không được tự sửa `.claude\settings.json` (auto mode chặn tự sửa quyền), nên Việt chạy lệnh này trong ô chat
Claude Code (có dấu `!` ở đầu):

```
! Copy-Item "G:\Duc Viet\CLAUDE CODE\work\settings.new.json" "G:\Duc Viet\CLAUDE CODE\.claude\settings.json" -Force
```

Thay đổi so với bản cũ:
- Bỏ 2 dòng cấm đọc/ghi `G:\Duc Viet\setup\CapCut Drafts\**` → khi Việt gọi `/viet-typo-capcut <project>`, Claude vào được.
- Bỏ dòng cấm ĐỌC thư viện preset (giữ dòng cấm GHI) → Claude kéo được preset trong My Preset.
- Thêm 2 thư mục vào `additionalDirectories`: `G:\Duc Viet\setup\CapCut Drafts` và `G:\Duc Viet\setup\Preset\JianyingPro Presets`.
- Giữ nguyên: cấm mọi lệnh ghi của capcut-cli, cấm kho draft mặc định trong AppData.

Sau khi chạy: **thoát và mở lại phiên Claude Code** (hoặc tab Code trong Claude Desktop) để quyền mới có hiệu lực.
Phạm vi vẫn theo `CLAUDE.md`: Claude chỉ đụng đúng project Việt gọi tên.
