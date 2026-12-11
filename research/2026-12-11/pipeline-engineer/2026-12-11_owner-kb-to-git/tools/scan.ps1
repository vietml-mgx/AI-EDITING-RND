<#
 scan.ps1 — PURPOSE: secret / personal-data scan over files classified A or B (text-like only). Values are MASKED in output; raw secrets are never written.
 INPUTS: data\classified.csv. OUTPUTS: data\secret_findings.csv (Root,RelPath,Class,Line,Type,Masked), data\secret_summary.csv
 DEPENDENCIES: PowerShell 5.1 (Select-String). USAGE: powershell -File scan.ps1
 LIMITATIONS: regex-based; generic "key=value" hits include false positives (placeholders, variable names). Binary files and files > 5 MB are skipped.
 SECURITY: read-only on sources; output masks every matched value (first 3 chars + length).
#>
$d = Join-Path $PSScriptRoot 'data'
$textExt = @('.md','.txt','.csv','.tsv','.json','.jsonl','.yaml','.yml','.toml','.ini','.cfg','.conf','.xml','.html','.htm','.srt','.vtt','.log','.py','.js','.ts','.tsx','.jsx','.mjs','.cjs','.ps1','.psm1','.bat','.cmd','.sh','.css','.lua','.swift','.plist','.env','.gitignore','')
$pats = [ordered]@{
 'private-key'='-----BEGIN [A-Z ]*PRIVATE KEY-----'
 'anthropic-key'='sk-ant-[A-Za-z0-9_\-]{20,}'
 'openai-style-key'='\bsk-[A-Za-z0-9_\-]{20,}'
 'aws-access-key'='\bAKIA[0-9A-Z]{16}\b'
 'google-api-key'='\bAIza[0-9A-Za-z_\-]{35}\b'
 'github-token'='\b(ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{20,}'
 'slack-token'='\bxox[abprs]-[A-Za-z0-9\-]{10,}'
 'huggingface-token'='\bhf_[A-Za-z0-9]{30,}'
 'replicate-token'='\br8_[A-Za-z0-9]{30,}'
 'jwt'='\beyJ[A-Za-z0-9_\-]{10,}\.[A-Za-z0-9_\-]{10,}\.[A-Za-z0-9_\-]{5,}'
 'generic-secret-assign'='(?i)\b(api[_\-]?key|secret|token|passw(or)?d|pwd|access[_\-]?key|client[_\-]?secret|bearer)\b["'']?\s*[:=]\s*["'']?[A-Za-z0-9_\-\./+=]{12,}'
 'cookie'='(?i)\b(set-cookie|cookie|sessionid|csrftoken)\b\s*[:=]\s*["'']?[^\s"'';]{12,}'
 'email'='[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}'
 'phone-vn'='(?<![\d.])(\+84|84|0)(3|5|7|8|9)\d{8}(?![\d.])'
 'user-path'='(?i)[A-Z]:\\{1,2}Users\\{1,2}[^\\\s"''/]+|/Users/[^/\s"'']+|/home/[^/\s"'']+'
}
function Mask($v){ if($v.Length -le 4){ return ('*' * $v.Length) }; return $v.Substring(0,3) + '***(' + $v.Length + ' ký tự)' }
function MaskEmail($v){ $a=$v.Split('@'); return ($a[0].Substring(0,[Math]::Min(1,$a[0].Length)) + '***@' + $a[1]) }
function MaskPath($v){ return [regex]::Replace($v, '(?i)(Users[\\/]{1,2}|home/)([^\\/\s]+)', [System.Text.RegularExpressions.MatchEvaluator]{ param($m) $u=$m.Groups[2].Value; $m.Groups[1].Value + $u.Substring(0,1) + '***' }) }  # PS 5.1: -replace does not accept scriptblocks
$rows = Import-Csv (Join-Path $d 'classified.csv') | ? { ($_.Class -eq 'A' -or $_.Class -eq 'B') -and ($textExt -contains $_.Ext) -and [int64]$_.Bytes -lt 5MB }
$out = New-Object System.Collections.Generic.List[object]
foreach($r in $rows){
  $full = Join-Path ('D:\' + $r.Root) $r.RelPath
  $i = 0
  foreach($line in [IO.File]::ReadLines($full)){
    $i++
    if($line.Length -gt 20000){ $line = $line.Substring(0,20000) }
    foreach($k in $pats.Keys){
      foreach($m in [regex]::Matches($line, $pats[$k])){
        $v = $m.Value
        if($k -eq 'email'){
          if($v -match '(?i)@(example\.(com|org)|users\.noreply\.github\.com|[0-9]+\.[0-9]+\.[0-9]+)$' -or $v -match '(?i)\.(png|jpg|webp|svg|js|ts|tsx|json|md)$' -or $v -match '^[^@]+@[0-9]'){ continue }
          $mv = MaskEmail $v
        } elseif($k -eq 'user-path'){ $mv = MaskPath $v }
        elseif($k -eq 'phone-vn'){ $mv = $v.Substring(0,3) + '*******' }
        else { $mv = Mask $v }
        $out.Add([pscustomobject]@{Root=$r.Root;RelPath=$r.RelPath;Class=$r.Class;Line=$i;Type=$k;Masked=$mv})
      }
    }
  }
}
$out | Export-Csv -NoTypeInformation -Encoding UTF8 (Join-Path $d 'secret_findings.csv')
$out | group Type,Class | % { $f=$_.Group[0]; [pscustomobject]@{Type=$f.Type;Class=$f.Class;Hits=$_.Count;Files=(($_.Group | % { $_.Root+'\'+$_.RelPath } | sort -Unique) | measure).Count} } | sort Type,Class | Export-Csv -NoTypeInformation -Encoding UTF8 (Join-Path $d 'secret_summary.csv')
"scanned files: $($rows.Count); findings: $($out.Count)"
