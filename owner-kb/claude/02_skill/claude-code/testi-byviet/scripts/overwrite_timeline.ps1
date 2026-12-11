# Ghi đè MỘT timeline Claude đã dựng (chỉ khi Việt bảo "sửa ngay trên timeline đó") bằng draft_content.json mới từ staging.
# Backup timeline + draft_meta_info trước, viết rollback.ps1, so hash sau khi ghi. Không đụng timeline khác.
#   powershell -File overwrite_timeline.ps1 -Project "<dir>" -TimelineName "<tên>" -Draft <staging draft_content.json> [-AllowIfIdleMinutes 2]
param([Parameter(Mandatory)][string]$Project, [Parameter(Mandatory)][string]$TimelineName, [Parameter(Mandatory)][string]$Draft,
      [double]$AllowIfIdleMinutes = 2, [string]$BackupRoot = 'G:\Duc Viet\CLAUDE CODE\backups')
$ErrorActionPreference = 'Stop'
$pj = Get-Content (Join-Path $Project 'Timelines\project.json') -Raw -Encoding UTF8 | ConvertFrom-Json
$t = @($pj.timelines | Where-Object { $_.name -eq $TimelineName }); if ($t.Count -ne 1) { throw "không thấy đúng 1 timeline tên '$TimelineName'" }
$tl = Join-Path $Project "Timelines\$($t[0].id)"; if (-not (Test-Path (Join-Path $tl 'draft_content.json'))) { throw "thiếu draft_content.json ở $tl" }
$newest = Get-ChildItem $Project -Recurse -File | Sort-Object LastWriteTime -Descending | Select-Object -First 1
$idle = ((Get-Date) - $newest.LastWriteTime).TotalMinutes
if ($idle -lt $AllowIfIdleMinutes) { throw ("project vừa bị ghi lúc {0} ({1}) — CapCut có thể đang mở project này. Đóng project rồi chạy lại." -f $newest.LastWriteTime, $newest.FullName) }
# giữ id nội bộ của draft đang có
$live = Get-Content (Join-Path $tl 'draft_content.json') -Raw -Encoding UTF8 | ConvertFrom-Json
$tmp = Join-Path $env:TEMP ("draft_" + [guid]::NewGuid().ToString('N') + '.json')
node -e "const fs=require('fs');const d=JSON.parse(fs.readFileSync(process.argv[1],'utf8').replace(/^\uFEFF/,''));d.id=process.argv[2];fs.writeFileSync(process.argv[3],JSON.stringify(d));" $Draft $live.id $tmp
if (-not (Test-Path $tmp)) { throw 'không tạo được draft tạm' }
$leaf = Split-Path $Project -Leaf; $stamp = Get-Date -Format 'yyyyMMdd_HHmmss'
$bk = Join-Path $BackupRoot ("{0}_{1}_{2}_overwrite" -f $stamp, ($leaf -replace '[^\w-]', '_'), ($TimelineName -replace '[^\w-]', '_'))
New-Item -ItemType Directory -Force $bk | Out-Null
$files = 'draft_content.json', 'draft_content.json.bak', 'template-2.tmp'
foreach ($f in $files) { $src = Join-Path $tl $f; if (Test-Path $src) { Copy-Item $src (Join-Path $bk $f) } }
Copy-Item (Join-Path $Project 'draft_meta_info.json') (Join-Path $bk 'draft_meta_info.json')
$restore = @"
# Khôi phục timeline '$TimelineName' về trước lần ghi $stamp (chỉ chạy khi Việt đồng ý, CapCut đã đóng project)
foreach (`$f in 'draft_content.json','draft_content.json.bak','template-2.tmp') { if (Test-Path "$bk\`$f") { Copy-Item "$bk\`$f" "$tl\`$f" -Force } }
Copy-Item "$bk\draft_meta_info.json" "$Project\draft_meta_info.json" -Force
"@
Set-Content -Path (Join-Path $bk 'rollback.ps1') -Value $restore -Encoding UTF8
foreach ($f in $files) { Copy-Item $tmp (Join-Path $tl $f) -Force }
$h1 = (Get-FileHash $tmp).Hash; foreach ($f in $files) { if ((Get-FileHash (Join-Path $tl $f)).Hash -ne $h1) { throw "hash sau khi ghi không khớp: $f" } }
Remove-Item $tmp -Force
Write-Output "OK: đã ghi đè timeline '$TimelineName' ($($t[0].id)). Backup + rollback: $bk"
