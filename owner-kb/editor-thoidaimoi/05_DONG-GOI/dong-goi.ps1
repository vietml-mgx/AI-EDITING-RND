# dong-goi.ps1: đóng gói plugin editor-thoidaimoi thành zip để chia cho người trong công ty.
# Chạy: powershell -ExecutionPolicy Bypass -File "D:\EDITOR-THOIDAIMOI\05_DONG-GOI\dong-goi.ps1"
# Bỏ thông tin riêng: ref 107 (style cá nhân), REF@ANTLON (transcript bên thứ 3), báo cáo cá nhân, gu riêng,
# đường dẫn máy cá nhân, tên tài khoản. Kết quả: 06_PHAT-HANH\EDITOR-THOIDAIMOI_v<version>.zip
$ErrorActionPreference = 'Stop'
$root = 'D:\EDITOR-THOIDAIMOI'
$py = Join-Path $root '04_CAI-DAT\tools\python\cpython-3.12.16-windows-x86_64-none\python.exe'
if (-not (Test-Path $py)) { $py = 'G:\Duc Viet\setup\CLAUDE\tools\python\cpython-3.12.16-windows-x86_64-none\python.exe' }
$ver = (Get-Content "$root\01_PLUGIN\plugins\editor-thoidaimoi\.claude-plugin\plugin.json" -Raw | ConvertFrom-Json).version
$free = [math]::Round((Get-PSDrive D).Free / 1GB, 1); if ($free -lt 11) { throw "DỪNG: ổ D còn $free GB" }

# 1. tài liệu docx
& $py -I -X utf8 "$root\05_DONG-GOI\md2docx.py" "$root\00_HUONG-DAN\HUONG-DAN-SU-DUNG.md" "$root\00_HUONG-DAN\HUONG-DAN-SU-DUNG.docx"

# 2. dựng thư mục tạm
$stage = Join-Path $env:TEMP "etdm-build\EDITOR-THOIDAIMOI"
if (Test-Path (Split-Path $stage)) { Remove-Item (Split-Path $stage) -Recurse -Force }
New-Item -ItemType Directory -Force $stage | Out-Null
Copy-Item "$root\00_HUONG-DAN\HUONG-DAN-SU-DUNG.docx", "$root\00_HUONG-DAN\HUONG-DAN-SU-DUNG.md" $stage
$xd = @('107_*', 'REF@ANTLON', '__pycache__')
$xf = @('_BAO-CAO*', '_KIEN-THUC-gu-viet*', '*.pyc', 'Thumbs.db')
robocopy "$root\01_PLUGIN" "$stage\01_PLUGIN" /E /XJ /NFL /NDL /NJH /NJS /NP /XD $xd /XF $xf | Out-Null
if ($LASTEXITCODE -ge 8) { throw "robocopy lỗi $LASTEXITCODE" }

# 3. làm sạch thông tin riêng trong file chữ
$n = 0
Get-ChildItem $stage -Recurse -File -Include *.md, *.js, *.jsx, *.json, *.txt, *.ps1, *.py | ForEach-Object {
	$t = [IO.File]::ReadAllText($_.FullName, [Text.Encoding]::UTF8); $o = $t
	$t = [regex]::Replace($t, '[A-Z]:\\Duc Viet\\[^`\r\n|)\]"]*', '<thư mục nội bộ>')
	$t = $t -replace '/vietnguyenduc795/', '/<tai-khoan>/' -replace 'vietnguyenduc795', '<tai-khoan>'
	$t = [regex]::Replace($t, '[\w.+-]+@gmail\.com', '<email>')
	$t = [regex]::Replace($t, '[A-Z]:\\Users\\[^\\\s`"|)]+', 'C:\Users\<user>')
	$t = [regex]::Replace($t, '[A-Z]:\\viet-work\\[^`\r\n|)\]"]*', '<thư mục tạm dự án>')
	$t = $t -replace 'ceomg', '<user>'
	if ($_.Name -eq 'INDEX.md') { $t = (($t -split "`r?`n") | Where-Object { $_ -notmatch '107_|_BAO-CAO|gu-viet|REF@ANTLON' }) -join "`r`n" }
	if ($t -ne $o) { [IO.File]::WriteAllText($_.FullName, $t, (New-Object Text.UTF8Encoding($false))); $n++ }
}
$left = Get-ChildItem $stage -Recurse -File -Include *.md, *.js, *.jsx, *.json, *.ps1, *.py | Select-String -Pattern 'Duc Viet|vietnguyenduc|@gmail|ceomg|viet-work' -List
"đã làm sạch $n file; còn sót: $(@($left).Count)"; $left | ForEach-Object { "  sót: $($_.Path):$($_.LineNumber)" }

# 4. nén
New-Item -ItemType Directory -Force "$root\06_PHAT-HANH" | Out-Null
$zip = "$root\06_PHAT-HANH\EDITOR-THOIDAIMOI_v$ver.zip"
if (Test-Path $zip) { Remove-Item $zip -Force }
Add-Type -AssemblyName System.IO.Compression.FileSystem
Add-Type -AssemblyName System.IO.Compression
$base = Split-Path $stage
$fs = [IO.File]::Open($zip, [IO.FileMode]::CreateNew)
$za = New-Object IO.Compression.ZipArchive($fs, [IO.Compression.ZipArchiveMode]::Create, $false, [Text.Encoding]::UTF8)
Get-ChildItem $base -Recurse -File | ForEach-Object {
	$name = $_.FullName.Substring($base.Length + 1).Replace("\", "/")   # dấu "/" để giải nén đúng trên mọi máy
	[void][IO.Compression.ZipFileExtensions]::CreateEntryFromFile($za, $_.FullName, $name, [IO.Compression.CompressionLevel]::Optimal)
}
$za.Dispose(); $fs.Dispose()
Remove-Item (Split-Path $stage) -Recurse -Force
"ZIP: $zip  ({0:N1} MB)" -f ((Get-Item $zip).Length / 1MB)
