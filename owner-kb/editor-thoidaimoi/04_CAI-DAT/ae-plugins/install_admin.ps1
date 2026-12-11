# Cài plugin AE miễn phí (Plugin Everything) — chạy 1 lần với quyền admin. Tạo thư mục riêng _CLAUDE trong Plug-ins của AE 2027,
# cấp quyền Modify cho user DESKTOP-SK3PN4T\ceomg (lần sau chép .aex không cần admin), rồi chép các .aex từ setup\CLAUDE\ae-plugins\aex. Gỡ: xoá thư mục _CLAUDE.
$dst = 'C:\Program Files\Adobe\Adobe After Effects 2027\Support Files\Plug-ins\_CLAUDE'
New-Item -ItemType Directory -Force $dst | Out-Null
icacls $dst /grant 'DESKTOP-SK3PN4T\ceomg:(OI)(CI)M' | Out-Null
Copy-Item 'G:\Duc Viet\setup\CLAUDE\ae-plugins\aex\*.aex' $dst -Force
(Get-ChildItem $dst -Name) -join ', ' | Out-File -Encoding utf8 'G:\Duc Viet\setup\CLAUDE\ae-plugins\_admin_done.txt'