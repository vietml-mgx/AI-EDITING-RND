<# urls.ps1 — PURPOSE: list GitHub/GitLab repo URLs mentioned in owner notes (md/txt/json). OUTPUT: data\repo_urls.csv. Read-only. Skips _RIENG-TU, assets, runtimes, repos, node_modules. #>
$d = Join-Path $PSScriptRoot 'data'
$targets = @()
foreach($x in Get-ChildItem -LiteralPath 'D:\claude' -Force){ if($x.Name -notin @('_RIENG-TU','07_asset')){ $targets += $x.FullName } }
foreach($x in @('00_HUONG-DAN','01_PLUGIN','02_KIEN-THUC\notes-capcut','03_SETTING','04_CAI-DAT\notes','04_CAI-DAT\scripts','04_CAI-DAT\README.md','04_CAI-DAT\xuong-thu\src','04_CAI-DAT\xuong-thu\CLAUDE.md','04_CAI-DAT\xuong-thu\HUONG-DAN.md','04_CAI-DAT\xuong-thu\NOTICE.md','05_DONG-GOI','BAN-DO.md')){ $targets += (Join-Path 'D:\EDITOR-THOIDAIMOI' $x) }
$files = foreach($t in $targets){ if(Test-Path -LiteralPath $t -PathType Leaf){ Get-Item -LiteralPath $t } else { Get-ChildItem -LiteralPath $t -Recurse -File -Force -ErrorAction SilentlyContinue | ? { $_.Extension -in @('.md','.txt','.json','.ts','.tsx','.js','.mjs','.py','.ps1') -and $_.FullName -notmatch '\\(node_modules|capcut-tools\\work)\\' -and $_.Length -lt 5MB } } }
$hits = @{}
foreach($f in $files){
  $m = Select-String -LiteralPath $f.FullName -Pattern '(github\.com|gitlab\.com)/([A-Za-z0-9_.-]+)/([A-Za-z0-9_.-]+)' -AllMatches -ErrorAction SilentlyContinue
  foreach($mm in $m){ foreach($g in $mm.Matches){
    $o=$g.Groups[2].Value; $n=$g.Groups[3].Value -replace '\.git$','' -replace '[.)]+$',''
    if($o -in @('sponsors','user-attachments','orgs','features','topics','settings','apps','marketplace','codespaces')){ continue }
    $key = $g.Groups[1].Value + '/' + $o + '/' + $n
    if(-not $hits.ContainsKey($key)){ $hits[$key] = New-Object System.Collections.Generic.List[string] }
    $rel = $f.FullName; if(-not $hits[$key].Contains($rel)){ $hits[$key].Add($rel) }
  } }
}
$hits.GetEnumerator() | % { [pscustomobject]@{Url='https://'+$_.Key; Files=$_.Value.Count; FirstFile=$_.Value[0]} } | sort Url | Export-Csv -NoTypeInformation -Encoding UTF8 (Join-Path $d 'repo_urls.csv')
"files scanned: $($files.Count); urls: $($hits.Count)"
