# Install a staged typography timeline into a CapCut project — ADDITIVE ONLY, with checks, backup, verification, rollback.
# Only run after Việt has (1) allowed this exact project folder and (2) approved the preview.
# Usage: powershell -ExecutionPolicy Bypass -File install_typo.ps1 -Staging <dir> -Project <CapCut project dir>
param([Parameter(Mandatory)][string]$Staging, [Parameter(Mandatory)][string]$Project, [string]$BackupRoot = 'G:\Duc Viet\CLAUDE CODE\backups',
  [int]$AllowIfIdleMinutes = 0)   # >0: Việt confirmed the project is CLOSED; allow if nothing in it changed for N minutes
$ErrorActionPreference = 'Stop'
$Project = (Resolve-Path $Project).Path.TrimEnd('\'); $Staging = (Resolve-Path $Staging).Path.TrimEnd('\')
$info = Get-Content (Join-Path $Staging 'build_info.json') -Raw -Encoding UTF8 | ConvertFrom-Json
if ($info.project.TrimEnd('\') -ne $Project) { throw "staging được build cho project khác: $($info.project)" }

# 1) CapCut must not be holding this project
New-Item -ItemType Directory -Force $BackupRoot | Out-Null
$ledgerPath = Join-Path $BackupRoot 'install_ledger.csv'   # files written by THIS script (excluded from the CapCut check)
$ours = @{}; if (Test-Path $ledgerPath) { Import-Csv $ledgerPath | Where-Object { $_.project -eq $Project } | ForEach-Object { $ours[$_.p] = $_.t } }
$cc = Get-Process | Where-Object { $_.ProcessName -match 'CapCut' } | Sort-Object StartTime | Select-Object -First 1
if ($cc) {
  $touched = Get-ChildItem $Project -Recurse -File | Where-Object { $_.LastWriteTime -gt $cc.StartTime -and $ours[$_.FullName.Substring($Project.Length)] -ne [string]$_.LastWriteTimeUtc.Ticks } | Select-Object -First 3
  if ($touched) {
    $newest = (Get-ChildItem $Project -Recurse -File | Sort-Object LastWriteTime -Descending | Select-Object -First 1).LastWriteTime
    $idle = ((Get-Date) - $newest).TotalMinutes
    if ($AllowIfIdleMinutes -gt 0 -and $idle -ge $AllowIfIdleMinutes) { Write-Output ("CẢNH BÁO: CapCut đã ghi vào project lúc {0} (phiên CapCut này) nhưng project đã im {1:N0} phút và Việt xác nhận đã đóng -> tiếp tục" -f $newest, $idle) }
    else { throw "CapCut đang chạy và đã ghi vào project này trong phiên hiện tại ($($touched[0].FullName)). Tắt hẳn CapCut (hoặc đóng project rồi khởi động lại CapCut) rồi chạy lại." }
  }
  Write-Output "CapCut đang chạy nhưng chưa đụng project này kể từ $($cc.StartTime) -> tiếp tục. KHÔNG mở project này cho tới khi cài xong."
}
# 2) index files must be exactly what the build read
$pj = Join-Path $Project 'Timelines\project.json'; $tl = Join-Path $Project 'timeline_layout.json'
if ((Get-FileHash $pj).Hash -ne $info.sourceIndexHashes.project_json -or (Get-FileHash $tl).Hash -ne $info.sourceIndexHashes.timeline_layout_json) { throw 'project.json / timeline_layout.json đã đổi kể từ lúc build -> build lại.' }
foreach ($rel in $info.newDirs) { if (Test-Path (Join-Path $Project $rel)) { throw "đã tồn tại: $rel" } }
# 3) backup + manifest
$bk = Join-Path $BackupRoot ((Get-Date -Format 'yyyyMMdd_HHmmss_fff') + '_' + (Split-Path $Project -Leaf) + '_' + $info.timelineId.Substring(0, 8))
if (Test-Path -LiteralPath $bk) { throw "thư mục backup đã tồn tại: $bk" }
New-Item -ItemType Directory -Force (Join-Path $bk 'Timelines') | Out-Null
Copy-Item $pj (Join-Path $bk 'Timelines\project.json'); Copy-Item $tl (Join-Path $bk 'timeline_layout.json')
$manifest = { param($root) Get-ChildItem $root -Recurse -File | ForEach-Object { [pscustomobject]@{ p = $_.FullName.Substring($root.Length); s = $_.Length; t = $_.LastWriteTimeUtc.Ticks } } }
$before = & $manifest $Project; $before | Export-Csv (Join-Path $bk 'manifest_before.csv') -NoTypeInformation -Encoding UTF8
$rb = @("# Rollback for timeline $($info.timelineId) ($($info.name)) — chỉ chạy khi Việt đồng ý", "`$ErrorActionPreference='Stop'")
foreach ($rel in $info.newDirs) { $rb += "Remove-Item -LiteralPath '$(Join-Path $Project $rel)' -Recurse -Force -Confirm:`$false" }
$rb += "Copy-Item -LiteralPath '$(Join-Path $bk 'Timelines\project.json')' -Destination '$pj' -Force"
$rb += "Copy-Item -LiteralPath '$(Join-Path $bk 'timeline_layout.json')' -Destination '$tl' -Force"
$rb | Out-File (Join-Path $bk 'rollback.ps1') -Encoding utf8
# 4) copy new folders (never overwrite), then the two index files
foreach ($rel in $info.newDirs) {
  robocopy (Join-Path $Staging $rel) (Join-Path $Project $rel) /E /XC /XN /XO /R:1 /W:1 /NP /NJH /NJS | Out-Null
  if ($LASTEXITCODE -ge 8) { throw "robocopy lỗi ($LASTEXITCODE) ở $rel — chạy $bk\rollback.ps1" }
}
Copy-Item (Join-Path $Staging 'Timelines\project.json') $pj -Force; Copy-Item (Join-Path $Staging 'timeline_layout.json') $tl -Force
# 5) verify: only the 2 index files changed, nothing missing, expected number of new files
$after = & $manifest $Project; $old = @{}; foreach ($x in $before) { $old[$x.p] = $x }
$changed = @(); $new = @()
foreach ($x in $after) { if ($old.ContainsKey($x.p)) { $o = $old[$x.p]; if ($o.s -ne $x.s -or $o.t -ne $x.t) { $changed += $x.p }; $old.Remove($x.p) } else { $new += $x.p } }
$okChanged = @('\Timelines\project.json', '\timeline_layout.json')
$bad = $changed | Where-Object { $okChanged -notcontains $_ }
"changed: $($changed -join ', ')"; "missing: $($old.Count)"; "new files: $($new.Count) (expected $($info.newFileCount))"
if ($bad -or $old.Count -or $new.Count -ne $info.newFileCount) { throw "KIỂM TRA THẤT BẠI — xem $bk, rollback: $bk\rollback.ps1" }
$after | Where-Object { $new -contains $_.p -or $changed -contains $_.p } | ForEach-Object { [pscustomobject]@{ project = $Project; p = $_.p; t = [string]$_.t } } | Export-Csv $ledgerPath -Append -NoTypeInformation -Encoding UTF8
"OK: đã thêm timeline '$($info.name)' vào $Project. Backup + rollback: $bk"
$global:LASTEXITCODE = 0

# 2026-11-09: register every new compound in draft_meta_info.json (type 18 'Subprojects') like CapCut does — otherwise CapCut shows 'Media Not Found'
& node (Join-Path $PSScriptRoot 'register_subdrafts.js') $Project $Staging --from-install
if ($LASTEXITCODE -ne 0) { throw 'đăng ký compound vào draft_meta_info.json thất bại' }
