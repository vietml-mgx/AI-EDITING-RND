# sao-luu-setting.ps1: chép BẢN SAO các file setting/luật bắt buộc nằm chỗ khác vào 03_SETTING (bản gốc giữ nguyên chỗ cũ).
# Chạy lại mỗi khi đổi setting.  powershell -ExecutionPolicy Bypass -File "D:\EDITOR-THOIDAIMOI\05_DONG-GOI\sao-luu-setting.ps1"
$d = 'D:\EDITOR-THOIDAIMOI\03_SETTING'
$map = @(
	@('C:\Users\ceomg\.claude\settings.json', 'claude-user\settings.json'),
	@('C:\Users\ceomg\.claude\plugins\known_marketplaces.json', 'claude-user\known_marketplaces.json'),
	@('G:\Duc Viet\CLAUDE CODE\CLAUDE.md', 'du-an-CLAUDE-CODE\CLAUDE.md'),
	@('G:\Duc Viet\CLAUDE CODE\.claude\settings.json', 'du-an-CLAUDE-CODE\.claude\settings.json'),
	@('G:\Duc Viet\CLAUDE CODE\viet-motion\viet-motion\CLAUDE.md', 'xuong-viet-motion\CLAUDE.md')
)
foreach ($m in $map) {
	if (Test-Path $m[0]) { $t = Join-Path $d $m[1]; New-Item -ItemType Directory -Force (Split-Path $t) | Out-Null; Copy-Item $m[0] $t -Force; "chép  $($m[0])" } else { "thiếu $($m[0])" }
}
robocopy 'C:\Users\ceomg\.claude\projects\G--Duc-Viet-CLAUDE-CODE-viet-motion\memory' "$d\memory" /MIR /NFL /NDL /NJH /NJS /NP | Out-Null
"memory → $d\memory"
"xong: $((Get-Date).ToString('yyyy-MM-dd HH:mm'))" | Set-Content "$d\_LAN-SAO-LUU.txt" -Encoding UTF8
