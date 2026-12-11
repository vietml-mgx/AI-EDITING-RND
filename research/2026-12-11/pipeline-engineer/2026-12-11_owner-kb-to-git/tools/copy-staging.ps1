<#
 copy-staging.ps1 — PURPOSE: copy every class-A file (see classify.ps1) into the clean staging area, keeping the folder structure; skip files flagged with hard secrets by scan.ps1.
 INPUTS: data\classified.csv, data\secret_findings.csv. OUTPUTS: <Dest>\claude\..., <Dest>\editor-thoidaimoi\..., <Dest>\_MANIFEST-STAGING.csv (path, bytes, sha256), data\staging_skipped.csv
 DEPENDENCIES: PowerShell 5.1. USAGE: powershell -File copy-staging.ps1 -Dest C:\Users\V2-M4\RND-EDITING\_staging\owner-kb [-DryRun]
 SAFETY: source is read-only (Copy-Item only). Never deletes anything. Existing destination files with identical SHA-256 are left untouched (idempotent). -DryRun lists actions without copying.
 LIMITATIONS: Windows path length — uses \\?\ prefix-free Copy-Item; paths > 260 chars may fail and are logged.
#>
param([string]$Dest='C:\Users\V2-M4\RND-EDITING\_staging\owner-kb',[switch]$DryRun)
$d = Join-Path $PSScriptRoot 'data'
$hard = @('private-key','anthropic-key','openai-style-key','aws-access-key','google-api-key','github-token','slack-token','huggingface-token','replicate-token','jwt','generic-secret-assign','cookie')
$flag = @{}
if(Test-Path (Join-Path $d 'secret_findings.csv')){ Import-Csv (Join-Path $d 'secret_findings.csv') | ? { $_.Class -eq 'A' -and ($hard -contains $_.Type -or ($_.Type -eq 'email' -and $_.Masked -notlike '*@ant.lon')) } | % { $flag[$_.Root + '\' + $_.RelPath] = $_.Type } }  # personal e-mail => owner decides (not staged)
$map = @{ 'claude'='claude'; 'EDITOR-THOIDAIMOI'='editor-thoidaimoi' }
$rows = Import-Csv (Join-Path $d 'classified.csv') | ? { $_.Class -eq 'A' }
$man = New-Object System.Collections.Generic.List[object]; $skip = New-Object System.Collections.Generic.List[object]
foreach($r in $rows){
  $key = $r.Root + '\' + $r.RelPath
  if($flag.ContainsKey($key)){ $skip.Add([pscustomobject]@{File=$key;Reason='secret-scan: ' + $flag[$key]}); continue }
  $src = Join-Path ('D:\' + $r.Root) $r.RelPath
  $dst = Join-Path (Join-Path $Dest $map[$r.Root]) $r.RelPath
  if($DryRun){ $man.Add([pscustomobject]@{Path=$map[$r.Root]+'\'+$r.RelPath;Bytes=$r.Bytes;Sha256='(dry-run)'}); continue }
  try {
    New-Item -ItemType Directory -Force (Split-Path $dst) | Out-Null
    $h = (Get-FileHash -LiteralPath $src -Algorithm SHA256).Hash
    if(-not (Test-Path -LiteralPath $dst) -or (Get-FileHash -LiteralPath $dst -Algorithm SHA256).Hash -ne $h){ Copy-Item -LiteralPath $src -Destination $dst -Force }
    $man.Add([pscustomobject]@{Path=$map[$r.Root]+'\'+$r.RelPath;Bytes=$r.Bytes;Sha256=$h})
  } catch { $skip.Add([pscustomobject]@{File=$key;Reason='copy-error: ' + $_.Exception.Message}) }
}
if(-not $DryRun){ $man | Export-Csv -NoTypeInformation -Encoding UTF8 (Join-Path $Dest '_MANIFEST-STAGING.csv') }
$skip | Export-Csv -NoTypeInformation -Encoding UTF8 (Join-Path $d 'staging_skipped.csv')
"copied/listed: $($man.Count) files, $([math]::Round((($man | measure Bytes -Sum).Sum)/1MB,2)) MB; skipped: $($skip.Count)"
