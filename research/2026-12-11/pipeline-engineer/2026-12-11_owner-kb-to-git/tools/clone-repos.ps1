<#
 clone-repos.ps1 — PURPOSE: shallow-clone (depth 1) public third-party repos referenced by the owner KB into the Download Vault, one folder per repo, with _MANIFEST.md.
 INPUTS: -List <file with owner/repo per line>, -Dest <vault folder>. OUTPUTS: <Dest>\<owner>__<repo>\ (git checkout) + _MANIFEST.md; <Dest>\_clone-log.csv
 DEPENDENCIES: Git for Windows (C:\Users\V2-M4\tools\git\cmd). Network: github.com (public, anonymous). No credentials used: GIT_TERMINAL_PROMPT=0 so private/missing repos fail instead of prompting.
 SAFETY: never deletes; skips a target folder that already exists (idempotent). LFS disabled (git-lfs is not installed here; LFS files stay as small pointer files, no large binaries downloaded). Hooks are not executed by clone.
 USAGE: powershell -File clone-repos.ps1 -List repos.txt -Dest "D:\r&d OpenClaw\EDITING LAB\06_PIPELINE\2026-12-11_owner-kb-repos"
 LIMITATIONS: size limit (500 MB) must be pre-checked by caller; shallow clone has no history.
#>
param([string]$List,[string]$Dest)
$env:PATH = 'C:\Users\V2-M4\tools\git\cmd;' + $env:PATH
$env:GIT_TERMINAL_PROMPT = '0'; $env:GIT_LFS_SKIP_SMUDGE = '1'; $env:GCM_INTERACTIVE='never'
New-Item -ItemType Directory -Force $Dest | Out-Null
$log = Join-Path $Dest '_clone-log.csv'
$today = Get-Date -Format 'yyyy-MM-dd HH:mm'
foreach($line in Get-Content $List){
  $line=$line.Trim(); if(-not $line -or $line.StartsWith('#')){ continue }
  $o,$n = $line.Split('/'); $t = Join-Path $Dest ($o + '__' + $n)
  if(Test-Path -LiteralPath $t){ "$line,SKIP_EXISTS" | Add-Content $log; continue }
  $url = "https://github.com/$o/$n.git"
  $sw = [Diagnostics.Stopwatch]::StartNew()
  $res = & git -c core.longpaths=true -c credential.helper= -c filter.lfs.smudge= -c filter.lfs.process= -c filter.lfs.required=false clone --depth 1 --single-branch --no-tags $url $t 2>&1
  $ok = ($LASTEXITCODE -eq 0); $sw.Stop()
  if(-not $ok){ "$line,FAIL,$([int]$sw.Elapsed.TotalSeconds),""$(($res | Out-String).Trim() -replace '"','''' -replace '\r?\n',' | ')""" | Add-Content $log; continue }
  $sha = & git -C $t rev-parse HEAD; $br = & git -C $t rev-parse --abbrev-ref HEAD; $cd = & git -C $t log -1 --format=%cI
  $files = Get-ChildItem -LiteralPath $t -Recurse -File -Force | ? { $_.FullName -notmatch '\\\.git\\' }
  $mb = [math]::Round((($files | measure Length -Sum).Sum)/1MB,1)
  $lic = (Get-ChildItem -LiteralPath $t -File | ? { $_.Name -match '^(LICEN[CS]E|COPYING)' } | % Name) -join ', '
  if(-not $lic){ $lic = '(không có file LICENSE ở gốc repo)' }
  $m = @("# $o/$n","","- URL: https://github.com/$o/$n","- Branch: $br","- Commit (HEAD): $sha","- Commit date: $cd","- Clone: git clone --depth 1 (shallow), ngày $today (Asia/Saigon), PIPELINE ENGINEER","- Kích thước working tree: $mb MB, $($files.Count) file","- File license trong repo: $lic","- License (GitHub/đọc file): xem PUSH-PLAN.md, bảng repo","- Mục đích: nguồn tham khảo được nhắc trong kho kiến thức owner (D:\EDITOR-THOIDAIMOI\04_CAI-DAT\repos hoặc ghi chú).","- Không chạy, không cài gì từ repo này. Không sửa nội dung.")
  $m | Set-Content -Encoding UTF8 (Join-Path $t '_MANIFEST.md')
  "$line,OK,$([int]$sw.Elapsed.TotalSeconds),$br,$sha,$cd,$mb" | Add-Content $log
}
'done'
